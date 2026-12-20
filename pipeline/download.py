"""Baixa as fontes públicas para data/raw.

Uso: python -m pipeline.download [--force]
"""
import sys
import urllib.request

from .config import FONTES, RAW


def baixar(chave: str, forcar: bool = False) -> None:
    fonte = FONTES[chave]
    destino = RAW / fonte["arquivo"]
    if destino.exists() and destino.stat().st_size >= fonte["tamanho_minimo"] and not forcar:
        print(f"ok (já existe): {destino.name}")
        return
    RAW.mkdir(parents=True, exist_ok=True)
    print(f"baixando {destino.name} de {fonte['url']}")
    req = urllib.request.Request(fonte["url"], headers={"User-Agent": "rede-prometida-pipeline"})
    parcial = destino.with_suffix(destino.suffix + ".parte")
    with urllib.request.urlopen(req, timeout=300) as resp, open(parcial, "wb") as saida:
        while True:
            bloco = resp.read(1 << 20)
            if not bloco:
                break
            saida.write(bloco)
    if parcial.stat().st_size < fonte["tamanho_minimo"]:
        parcial.unlink()
        raise RuntimeError(f"{destino.name}: arquivo menor que o esperado, download incompleto")
    parcial.replace(destino)
    print(f"salvo: {destino} ({destino.stat().st_size / 1e6:.1f} MB)")


def garantir_fontes(forcar: bool = False) -> None:
    for chave in FONTES:
        baixar(chave, forcar)


if __name__ == "__main__":
    garantir_fontes("--force" in sys.argv)
