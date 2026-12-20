"""Gera os JSON e o CSV do site a partir de data/raw.

Uso: python -m pipeline.build [--saida CAMINHO]
"""
import argparse
import json
from pathlib import Path

import numpy as np
import pandas as pd

from . import config
from .download import garantir_fontes

SERVICOS_NA_FONTE = ("delegacia_mulher", "casa_abrigo", "centro_referencia")
NOTA_TRACO = (
    "A prefeitura marcou \"Nenhuma das citadas\" na lista de delegacias existentes no município, "
    "e a MUNIC registra traço nas demais linhas. O dicionário do IBGE não define o traço, "
    "por isso o site mostra \"Sem informação\"."
)
NOTA_SEM_PERGUNTA = "A MUNIC 2023 não pergunta sobre este serviço."


# ---------- leitura ----------

def ler_munic(caminho: Path) -> pd.DataFrame:
    seg = pd.read_excel(
        caminho, sheet_name="Segurança Pública",
        usecols=["CodMun", "UF", "Mun", "PopMun", "MSEG161", "MSEG168", "MSEG1611"],
    )
    mul = pd.read_excel(
        caminho, sheet_name="Política para Mulheres",
        usecols=["CodMun", "MPPM20", "MPPM24a1"],
    )
    return seg.merge(mul, on="CodMun", how="outer", validate="1:1")


def ler_sidra(caminho: Path) -> pd.DataFrame:
    dados = json.loads(Path(caminho).read_text(encoding="utf-8"))
    linhas = {}
    for res in dados[0]["resultados"]:
        sexo = list(res["classificacoes"][0]["categoria"].values())[0]
        for serie in res["series"]:
            cod = int(serie["localidade"]["id"])
            linhas.setdefault(cod, {})[sexo] = int(serie["serie"]["2022"])
    df = pd.DataFrame.from_dict(linhas, orient="index").rename_axis("CodMun").reset_index()
    return df.rename(columns={"Total": "pop_total", "Mulheres": "pop_fem", "Homens": "pop_masc"})


def ler_coordenadas(caminho: Path) -> pd.DataFrame:
    geo = pd.read_csv(caminho, encoding="utf-8")
    return geo[["codigo_ibge", "latitude", "longitude"]].rename(
        columns={"codigo_ibge": "CodMun", "latitude": "lat", "longitude": "lon"}
    )


# ---------- regras ----------

def faixa_porte(pop: int) -> tuple[str, str]:
    for chave, rotulo, limite in config.FAIXAS:
        if pop <= limite:
            return chave, rotulo
    raise ValueError(pop)


def classificar(valor: object) -> str:
    """Sim, Não e demais respostas viram tem, nao_ha e sem_info."""
    if valor == "Sim":
        return "tem"
    if valor == "Não":
        return "nao_ha"
    return "sem_info"


def haversine_km(lat1, lon1, lat2, lon2):
    """Distância em linha reta (km) entre pontos em graus. Aceita escalares e arrays."""
    p = np.pi / 180.0
    a = (np.sin((lat2 - lat1) * p / 2) ** 2
         + np.cos(lat1 * p) * np.cos(lat2 * p) * np.sin((lon2 - lon1) * p / 2) ** 2)
    return 2 * config.RAIO_TERRA_KM * np.arcsin(np.sqrt(a))


def montar_base(raw: Path) -> pd.DataFrame:
    munic = ler_munic(raw / config.FONTES["munic"]["arquivo"])
    sidra = ler_sidra(raw / config.FONTES["sidra"]["arquivo"])
    geo = ler_coordenadas(raw / config.FONTES["coordenadas"]["arquivo"])
    df = munic.merge(sidra, on="CodMun", how="inner", validate="1:1")
    df = df.merge(geo, on="CodMun", how="inner", validate="1:1")
    df = df.sort_values("CodMun").reset_index(drop=True)
    df[["faixa", "faixa_rotulo"]] = [faixa_porte(p) for p in df["pop_total"]]
    df["st_delegacia"] = df["MSEG168"].map(classificar)  # traço cai em sem_info
    df["st_abrigo"] = df["MPPM20"].map(classificar)
    df["st_centro"] = df["MPPM24a1"].map(classificar)
    df["traco"] = df["MSEG168"].eq("-")
    return df


def calcular_proximas(df: pd.DataFrame) -> pd.DataFrame:
    tem = df[df["st_delegacia"] == "tem"]
    lat_t, lon_t = tem["lat"].to_numpy(), tem["lon"].to_numpy()
    cods, nomes, ufs = tem["CodMun"].to_numpy(), tem["Mun"].to_numpy(), tem["UF"].to_numpy()
    prox = {"prox_cod": [], "prox_nome": [], "prox_uf": [], "prox_km": []}
    for r in df.itertuples():
        if r.st_delegacia == "tem":
            for k in prox:
                prox[k].append(None)
            continue
        d = haversine_km(r.lat, r.lon, lat_t, lon_t)
        i = int(np.argmin(d))
        prox["prox_cod"].append(int(cods[i]))
        prox["prox_nome"].append(str(nomes[i]))
        prox["prox_uf"].append(str(ufs[i]))
        prox["prox_km"].append(round(float(d[i]), 1))
    return df.assign(**prox)


def calcular_comparacao(df: pd.DataFrame) -> pd.DataFrame:
    """Percentual de cidades da mesma faixa com delegacia da mulher.

    Denominador: só as cidades com informação na fonte (tem ou nao_ha). As sem_info
    ficam fora da conta, para não tratar "sem informação" como "não há".
    """
    df = df.copy()
    ci = df[df["st_delegacia"] != "sem_info"].assign(_tem=lambda x: (x["st_delegacia"] == "tem").astype(int))
    br = ci.groupby("faixa")["_tem"].agg(["sum", "count"])
    uf = ci.groupby(["UF", "faixa"])["_tem"].agg(["sum", "count"])
    tot_uf = df.groupby(["UF", "faixa"]).size()
    tot_br = df.groupby("faixa").size()
    chaves = list(zip(df["UF"], df["faixa"]))

    def pct(s, n):
        return round(100 * s / n, 1) if n else None

    df["n_br"] = df["faixa"].map(br["count"]).astype(int)
    df["n_br_total"] = df["faixa"].map(tot_br).astype(int)
    df["pct_br"] = [pct(br.loc[f, "sum"], br.loc[f, "count"]) for f in df["faixa"]]
    df["n_uf"] = [int(uf.loc[k, "count"]) if k in uf.index else 0 for k in chaves]
    df["n_uf_total"] = [int(tot_uf.loc[k]) for k in chaves]
    df["pct_uf"] = [pct(uf.loc[k, "sum"], uf.loc[k, "count"]) if k in uf.index else None for k in chaves]
    return df


# ---------- saída ----------

def _servico(valor, status, coluna=None, nota=None):
    item = {"status": status, "valor_fonte": None if pd.isna(valor) else str(valor)}
    if coluna:
        item["coluna"] = coluna
    if nota:
        item["nota"] = nota
    return item


def registro(r) -> dict:
    rede = {
        "delegacia_mulher": _servico(r.MSEG168, r.st_delegacia, "MSEG168", NOTA_TRACO if r.traco else None),
        "casa_abrigo": _servico(r.MPPM20, r.st_abrigo, "MPPM20"),
        "centro_referencia": _servico(r.MPPM24a1, r.st_centro, "MPPM24a1"),
        "patrulha": _servico(None, "sem_info", nota=NOTA_SEM_PERGUNTA),
        "juizado": _servico(None, "sem_info", nota=NOTA_SEM_PERGUNTA),
    }
    com_info = sum(rede[s]["status"] != "sem_info" for s in SERVICOS_NA_FONTE)
    prox = None
    if r.prox_cod is not None and not pd.isna(r.prox_cod):
        prox = {"cod_ibge": int(r.prox_cod), "nome": r.prox_nome, "uf": r.prox_uf, "km": float(r.prox_km)}
    return {
        "cod_ibge": int(r.CodMun), "nome": r.Mun, "uf": r.UF,
        "pop_total": int(r.pop_total), "pop_fem": int(r.pop_fem),
        "faixa_porte": r.faixa, "faixa_rotulo": r.faixa_rotulo,
        "lat": float(r.lat), "lon": float(r.lon),
        "rede": rede,
        "cobertura": {"com_informacao": com_info, "de": len(SERVICOS_NA_FONTE)},
        "mais_proxima": prox,
        "comparacao": {
            "denominador": "cidades da mesma faixa com informação na fonte (tem ou não há)",
            "pct_uf_porte": None if pd.isna(r.pct_uf) else float(r.pct_uf),
            "n_cidades_porte_uf": int(r.n_uf), "n_total_porte_uf": int(r.n_uf_total),
            "pct_brasil_porte": float(r.pct_br),
            "n_cidades_porte_brasil": int(r.n_br), "n_total_porte_brasil": int(r.n_br_total),
        },
    }


def resumo(df: pd.DataFrame) -> dict:
    def bloco(g):
        tem, nao, sem = (int((g["st_delegacia"] == s).sum()) for s in ("tem", "nao_ha", "sem_info"))
        sem_del = g[g["st_delegacia"] != "tem"]
        return {
            "n_municipios": int(len(g)), "tem": tem, "nao_ha": nao, "sem_info": sem,
            "n_com_informacao": tem + nao,
            "pct_com_delegacia_mulher": round(100 * tem / (tem + nao), 1) if tem + nao else None,
            "pct_se_sem_info_contasse_como_nao_ha": round(100 * tem / len(g), 1),
            "mediana_km_ate_a_mais_proxima": None if sem_del.empty else round(float(sem_del["prox_km"].median()), 1),
        }

    por_faixa = [{"faixa": c, "rotulo": r, **bloco(df[df["faixa"] == c])} for c, r, _ in config.FAIXAS]
    ate_100 = df[df["pop_total"] <= 100_000]
    return {
        "n_municipios": int(len(df)),
        "pop_fem_brasil": int(df["pop_fem"].sum()),
        "denominador_percentuais": "somente municípios com informação na fonte (tem ou não há); sem informação fica fora",
        "ate_100_mil": bloco(ate_100),
        "traco_mseg168_por_faixa": {k: int(v) for k, v in df[df["traco"]].groupby("faixa").size().items()},
        "por_faixa": por_faixa,
        "fontes": {
            "rede": config.FONTE_REDE, "ano_rede": config.ANO_FONTE,
            "populacao": "IBGE, Censo Demográfico 2022, SIDRA tabela 9514",
            "coordenadas": "Repositório kelvins/Municipios-Brasileiros (MIT), pontos de referência dos municípios",
        },
        "aviso_distancia": "cerca de X km em linha reta entre pontos de referência dos municípios, não é o trajeto, ligue antes",
    }


COLUNAS_CSV = [
    "cod_ibge", "municipio", "uf", "pop_total_censo2022", "pop_feminina_censo2022", "faixa_porte",
    "delegacia_mulher", "delegacia_mulher_valor_munic", "casa_abrigo_ou_acolhimento",
    "centro_referencia_ceam_niam", "patrulha_maria_da_penha", "juizado_especializado",
    "servicos_com_informacao_de_3", "mais_proxima_cod_ibge", "mais_proxima_municipio",
    "mais_proxima_uf", "mais_proxima_km_linha_reta", "pct_mesma_faixa_na_uf_com_delegacia",
    "n_com_informacao_mesma_faixa_na_uf", "pct_mesma_faixa_no_brasil_com_delegacia",
    "latitude", "longitude", "fonte_rede", "ano_fonte_rede", "fonte_populacao",
]


def gerar_csv(df: pd.DataFrame) -> pd.DataFrame:
    out = pd.DataFrame({
        "cod_ibge": df["CodMun"], "municipio": df["Mun"], "uf": df["UF"],
        "pop_total_censo2022": df["pop_total"], "pop_feminina_censo2022": df["pop_fem"],
        "faixa_porte": df["faixa_rotulo"],
        "delegacia_mulher": df["st_delegacia"], "delegacia_mulher_valor_munic": df["MSEG168"],
        "casa_abrigo_ou_acolhimento": df["st_abrigo"], "centro_referencia_ceam_niam": df["st_centro"],
        "patrulha_maria_da_penha": "sem_info", "juizado_especializado": "sem_info",
        "servicos_com_informacao_de_3": (
            (df["st_delegacia"] != "sem_info").astype(int) + (df["st_abrigo"] != "sem_info").astype(int)
            + (df["st_centro"] != "sem_info").astype(int)),
        "mais_proxima_cod_ibge": df["prox_cod"].astype("Int64"), "mais_proxima_municipio": df["prox_nome"],
        "mais_proxima_uf": df["prox_uf"], "mais_proxima_km_linha_reta": df["prox_km"],
        "pct_mesma_faixa_na_uf_com_delegacia": df["pct_uf"], "n_com_informacao_mesma_faixa_na_uf": df["n_uf"],
        "pct_mesma_faixa_no_brasil_com_delegacia": df["pct_br"],
        "latitude": df["lat"], "longitude": df["lon"],
        "fonte_rede": config.FONTE_REDE, "ano_fonte_rede": config.ANO_FONTE,
        "fonte_populacao": "IBGE, Censo 2022, SIDRA 9514",
    })
    return out[COLUNAS_CSV]


def _json(caminho: Path, obj) -> None:
    caminho.parent.mkdir(parents=True, exist_ok=True)
    caminho.write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")


def construir(raw: Path = config.RAW, saida: Path = config.SAIDA) -> pd.DataFrame:
    df = montar_base(raw)
    df = calcular_comparacao(calcular_proximas(df))
    regs = [registro(r) for r in df.itertuples()]

    _json(saida / "index.json", [[r["cod_ibge"], r["nome"], r["uf"]] for r in sorted(regs, key=lambda x: (x["nome"], x["uf"]))])
    for uf in sorted({r["uf"] for r in regs}):
        _json(saida / "uf" / f"{uf}.json", {"uf": uf, "municipios": {str(r["cod_ibge"]): r for r in regs if r["uf"] == uf}})
    _json(saida / "resumo.json", resumo(df))
    por_cod = {r["cod_ibge"]: r for r in regs}
    _json(saida / "vitrine.json", [
        {"cod_ibge": v["cod_ibge"], "papel": v["papel"], "nome": por_cod[v["cod_ibge"]]["nome"], "uf": por_cod[v["cod_ibge"]]["uf"]}
        for v in config.VITRINE
    ])
    csv = saida / "csv" / "municipios.csv"
    csv.parent.mkdir(parents=True, exist_ok=True)
    gerar_csv(df).to_csv(csv, index=False, encoding="utf-8-sig", lineterminator="\n")
    return df


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--saida", type=Path, default=config.SAIDA)
    args = ap.parse_args()
    garantir_fontes()
    df = construir(config.RAW, args.saida)
    print(f"{len(df)} municípios gerados em {args.saida}")


if __name__ == "__main__":
    main()
