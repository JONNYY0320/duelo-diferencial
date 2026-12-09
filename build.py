"""Une los archivos de src/ en un solo index.html listo para publicar (Netlify, GitHub Pages, etc.).
Uso:  python build.py
Si existe src/config.local.js (por ejemplo, con la clave de Gemini), se incluye después de config.js.
"""
from pathlib import Path

SRC = Path(__file__).parent / "src"
ORDEN_JUEGO = ["gen.js", "verify.js", "main.js", "prof.js"]

def leer(nombre):
    return (SRC / nombre).read_text(encoding="utf-8")

config = leer("config.js")
local = SRC / "config.local.js"
if local.exists():
    config += "\n" + local.read_text(encoding="utf-8")
    print("Usando src/config.local.js")
else:
    print("Aviso: no hay src/config.local.js; la lectura de fotos del profesor quedará desactivada.")

html = (
    leer("head.html")
    + "<script>\n" + config + "\n" + leer("shim-web.js") + "</script>\n"
    + "<script>\n{\n" + "".join(leer(f) for f in ORDEN_JUEGO) + "}\n</script></body></html>\n"
)
salida = Path(__file__).parent / "index.html"
salida.write_text(html, encoding="utf-8")
print(f"Listo: {salida} ({len(html) // 1024} KB)")
