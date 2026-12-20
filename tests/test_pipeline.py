"""Testes do pipeline. Rodam sobre os dados reais baixados em data/raw (python -m pipeline.download)."""
import json

import pandas as pd
import pytest

from pipeline import config
from pipeline.build import classificar, construir, faixa_porte, haversine_km

RAW_OK = all((config.RAW / f["arquivo"]).exists() for f in config.FONTES.values())
pytestmark = pytest.mark.skipif(not RAW_OK, reason="rode python -m pipeline.download antes dos testes")


@pytest.fixture(scope="session")
def saida(tmp_path_factory):
    pasta = tmp_path_factory.mktemp("site_data")
    df = construir(config.RAW, pasta)
    return pasta, df


def carregar_municipio(pasta, cod):
    cod = int(cod)
    for arq in (pasta / "uf").glob("*.json"):
        dados = json.loads(arq.read_text(encoding="utf-8"))
        if str(cod) in dados["municipios"]:
            return dados["municipios"][str(cod)]
    raise KeyError(cod)


# ---------- regras puras ----------

def test_distancia_sao_paulo_rio():
    # São Paulo (-23.5505, -46.6333) e Rio de Janeiro (-22.9068, -43.1729): cerca de 360 km
    d = haversine_km(-23.5505, -46.6333, -22.9068, -43.1729)
    assert 355 < float(d) < 365


def test_distancia_zero():
    assert float(haversine_km(-10.0, -50.0, -10.0, -50.0)) == 0.0


@pytest.mark.parametrize("pop,esperado", [
    (1, "ate_20k"), (20_000, "ate_20k"), (20_001, "20k_50k"), (50_000, "20k_50k"),
    (50_001, "50k_100k"), (100_000, "50k_100k"), (100_001, "100k_500k"),
    (500_000, "100k_500k"), (500_001, "mais_500k"),
])
def test_faixas_de_porte(pop, esperado):
    assert faixa_porte(pop)[0] == esperado


def test_classificacao_nunca_vira_nao_tem_por_omissao():
    assert classificar("Sim") == "tem"
    assert classificar("Não") == "nao_ha"
    for v in ("-", "Não informou", None, float("nan")):
        assert classificar(v) == "sem_info"


# ---------- dataset ----------

def test_5570_municipios_codigos_unicos(saida):
    _, df = saida
    assert len(df) == 5570
    assert df["CodMun"].is_unique
    assert df["CodMun"].between(1_000_000, 5_999_999).all()


def test_sem_nulos_criticos(saida):
    _, df = saida
    for col in ["CodMun", "Mun", "UF", "pop_total", "pop_fem", "lat", "lon", "faixa", "st_delegacia"]:
        assert df[col].notna().all(), col
    assert (df["pop_fem"] > 0).all() and (df["pop_fem"] < df["pop_total"]).all()
    assert df["lat"].between(-34, 6).all()
    # Fernando de Noronha (PE) fica em torno de -32,4 de longitude
    fora = df[~df["lon"].between(-74, -32)]
    assert fora.empty, fora[["Mun", "UF", "lon"]].to_dict("records")


def test_totais_do_censo_2022(saida):
    _, df = saida
    assert df["pop_total"].sum() == 203_080_756
    assert df["pop_fem"].sum() == 104_548_325


def test_contagens_da_munic(saida):
    _, df = saida
    assert (df["MSEG168"] == "Sim").sum() == 551
    assert (df["MSEG168"] == "-").sum() == 1331
    assert (df["st_delegacia"] == "tem").sum() == 551


def test_traco_vira_sem_informacao_com_nota(saida):
    pasta, df = saida
    assert (df.loc[df["traco"], "st_delegacia"] == "sem_info").all()
    item = carregar_municipio(pasta, 2408805)  # Parazinho (RN), traço na fonte
    dm = item["rede"]["delegacia_mulher"]
    assert dm["status"] == "sem_info" and dm["valor_fonte"] == "-" and "traço" in dm["nota"]


def test_nenhum_texto_diz_nao_tem(saida):
    pasta, _ = saida
    for arq in pasta.rglob("*.json"):
        assert "Não tem" not in arq.read_text(encoding="utf-8")


def test_patrulha_e_juizado_sempre_sem_informacao(saida):
    pasta, _ = saida
    item = carregar_municipio(pasta, 3550308)
    assert item["rede"]["patrulha"]["status"] == "sem_info"
    assert item["rede"]["juizado"]["status"] == "sem_info"


# ---------- mais próxima ----------

def test_mais_proxima_so_para_quem_nao_consta(saida):
    _, df = saida
    tem = df["st_delegacia"] == "tem"
    assert df.loc[tem, "prox_km"].isna().all()
    assert df.loc[~tem, "prox_km"].notna().all()
    destinos = set(df.loc[tem, "CodMun"])
    assert set(df.loc[~tem, "prox_cod"].astype(int)) <= destinos
    assert (df.loc[~tem, "prox_km"] > 0).all()


# ---------- cidades vitrine (valores conferidos na planilha original, ver docs/m0-achados.md) ----------

VITRINE_ESPERADA = {
    4311502: ("Lavras do Sul", "RS", "ate_20k", "nao_ha", "nao_ha", "nao_ha", "Bagé"),
    5004700: ("Ivinhema", "MS", "20k_50k", "nao_ha", "nao_ha", "nao_ha", "Nova Andradina"),
    2302602: ("Camocim", "CE", "50k_100k", "nao_ha", "nao_ha", "tem", "Parnaíba"),
    3303401: ("Nova Friburgo", "RJ", "100k_500k", "tem", "nao_ha", "tem", None),
    4314902: ("Porto Alegre", "RS", "mais_500k", "tem", "tem", "tem", None),
}


@pytest.mark.parametrize("cod", list(VITRINE_ESPERADA))
def test_vitrine(saida, cod):
    pasta, _ = saida
    nome, uf, faixa, dm, ab, ce, prox = VITRINE_ESPERADA[cod]
    r = carregar_municipio(pasta, cod)
    assert (r["nome"], r["uf"], r["faixa_porte"]) == (nome, uf, faixa)
    assert r["rede"]["delegacia_mulher"]["status"] == dm
    assert r["rede"]["casa_abrigo"]["status"] == ab
    assert r["rede"]["centro_referencia"]["status"] == ce
    assert r["cobertura"] == {"com_informacao": 3, "de": 3}
    assert (r["mais_proxima"] or {}).get("nome") == prox


def test_vitrine_json_lista_as_cinco(saida):
    pasta, _ = saida
    v = json.loads((pasta / "vitrine.json").read_text(encoding="utf-8"))
    assert {x["cod_ibge"] for x in v} == set(VITRINE_ESPERADA)


# ---------- comparação e arquivos ----------

def test_comparacao_por_faixa(saida):
    pasta, df = saida
    r = carregar_municipio(pasta, 2302602)  # Camocim: 50 a 100 mil no CE
    assert r["comparacao"]["n_total_porte_uf"] == int(((df["UF"] == "CE") & (df["faixa"] == "50k_100k")).sum())
    assert r["comparacao"]["pct_brasil_porte"] == 44.7
    resumo = json.loads((pasta / "resumo.json").read_text(encoding="utf-8"))
    a = resumo["ate_100_mil"]
    # denominador: só cidades com informação na fonte; sem informação fica fora
    assert a["n_com_informacao"] == a["tem"] + a["nao_ha"] == 3915
    assert a["pct_com_delegacia_mulher"] == 7.2
    assert a["pct_se_sem_info_contasse_como_nao_ha"] == 5.4
    assert a["tem"] + a["nao_ha"] + a["sem_info"] == a["n_municipios"] == 5251


def test_indice_e_arquivos_por_uf(saida):
    pasta, _ = saida
    indice = json.loads((pasta / "index.json").read_text(encoding="utf-8"))
    assert len(indice) == 5570 and all(len(x) == 3 for x in indice)
    ufs = sorted(p.stem for p in (pasta / "uf").glob("*.json"))
    assert len(ufs) == 27
    assert (pasta / "index.json").stat().st_size < 400_000


def test_csv_nacional(saida):
    pasta, _ = saida
    csv = pd.read_csv(pasta / "csv" / "municipios.csv", encoding="utf-8-sig")
    assert len(csv) == 5570 and csv["cod_ibge"].is_unique
    assert set(csv["delegacia_mulher"]) <= {"tem", "nao_ha", "sem_info"}
    assert csv["ano_fonte_rede"].eq(2023).all()
