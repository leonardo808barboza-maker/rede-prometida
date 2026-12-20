"""Caminhos, URLs das fontes e constantes do pipeline."""
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
RAW = RAIZ / "data" / "raw"
SAIDA = RAIZ / "site" / "data"

# Fontes (todas conferidas em 20/12/2026, ver docs/fontes.md)
FONTES = {
    "munic": {
        "arquivo": "Base_MUNIC_2023.xlsx",
        "url": "https://ftp.ibge.gov.br/Perfil_Municipios/2023/Base_de_Dados/Base_MUNIC_2023.xlsx",
        "tamanho_minimo": 15_000_000,
    },
    "sidra": {
        "arquivo": "sidra_9514_censo2022_sexo_municipios.json",
        "url": (
            "https://servicodados.ibge.gov.br/api/v3/agregados/9514/periodos/2022/variaveis/93"
            "?localidades=N6[all]&classificacao=2[4,5,6794]|287[100362]|286[113635]"
        ),
        "tamanho_minimo": 1_000_000,
    },
    "coordenadas": {
        "arquivo": "kelvins_municipios.csv",
        "url": "https://raw.githubusercontent.com/kelvins/Municipios-Brasileiros/main/csv/municipios.csv",
        "tamanho_minimo": 200_000,
    },
}

ANO_FONTE = 2023
FONTE_REDE = "IBGE, MUNIC 2023 (respondida pela prefeitura)"

# Faixas de porte pelo Censo 2022 (limite superior inclusivo, como nas faixas da MUNIC).
FAIXAS = [
    ("ate_20k", "até 20 mil", 20_000),
    ("20k_50k", "20 a 50 mil", 50_000),
    ("50k_100k", "50 a 100 mil", 100_000),
    ("100k_500k", "100 a 500 mil", 500_000),
    ("mais_500k", "mais de 500 mil", float("inf")),
]

# Cidades vitrine: conferidas contra a planilha original (ver docs/m0-achados.md).
VITRINE = [
    {"cod_ibge": 4311502, "papel": "até 10 mil habitantes"},
    {"cod_ibge": 5004700, "papel": "20 a 50 mil habitantes"},
    {"cod_ibge": 2302602, "papel": "50 a 100 mil habitantes"},
    {"cod_ibge": 3303401, "papel": "100 a 500 mil habitantes"},
    {"cod_ibge": 4314902, "papel": "capital, mais de 500 mil habitantes"},
]

RAIO_TERRA_KM = 6371.0088
