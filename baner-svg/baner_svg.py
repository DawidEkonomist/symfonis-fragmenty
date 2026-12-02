# -*- coding: utf-8 -*-
"""Animowany baner profilu GitHub: terminal buduje stronę. Same CSS i SVG, bez JavaScriptu.
Czcionki i zrzut strony są wklejone w plik (base64), bo GitHub nie wczyta do obrazka nic z zewnątrz.
Potrzebne obok skryptu: fonty/ (JetBrains Mono i Syne w woff2, licencja OFL) i zrzut.jpg (640 px szerokości).
Uruchom: python baner_svg.py  -> baner-terminal.svg"""
import base64
from pathlib import Path

TU = Path(__file__).resolve().parent
FONTY = TU / "fonty"
b64 = lambda p: base64.b64encode(Path(p).read_bytes()).decode()

css_fonty = "".join(
    f"@font-face{{font-family:'{rodz}';font-weight:{wag};src:url(data:font/woff2;base64,{b64(FONTY / plik)}) format('woff2');unicode-range:{zakres};}}"
    for rodz, wag, plik, zakres in [
        ("JB", "400 500", "jetbrains-mono-latin-15.woff2", "U+0000-00FF,U+2000-206F,U+2190-21FF,U+2500-25FF,U+2713"),
        ("JB", "400 500", "jetbrains-mono-latin-ext-14.woff2", "U+0100-02AF"),
        ("SY", "800", "syne-latin-17.woff2", "U+0000-00FF"),
        ("SY", "800", "syne-latin-ext-16.woff2", "U+0100-02AF"),
    ]
)
zrzut = b64(TU / "zrzut.jpg")

L = 12  # długość pętli w sekundach


def klatki(nazwa, od, do, z0, z1, prop="transform"):
    """od/do w sekundach; stan z0 przed, z1 po; na końcu pętli wraca."""
    a, b = od / L * 100, do / L * 100
    return (f"@keyframes {nazwa}{{0%,{a:.2f}%{{{prop}:{z0}}}{b:.2f}%,100%{{{prop}:{z1}}}}}")


style = f"""
{css_fonty}
.m{{font-family:JB,Consolas,Menlo,monospace}}
.p{{fill:#7FA898}} .k{{fill:#4DFFB4}} .t{{fill:#DDF5EC}} .s{{fill:#9FC4B6}} .c{{fill:#5CD6FF}}
.imie{{font-family:SY,'Arial Black',sans-serif;font-weight:800;fill:#E6FFF5}}
.scena{{animation:scena {L}s infinite}}
@keyframes scena{{0%,94%{{opacity:1}}98%,100%{{opacity:0}}}}
.typ{{transform-box:fill-box;transform-origin:0 50%}}
#c1{{animation:t1 {L}s infinite steps(9)}} {klatki('t1', .3, .9, 'scaleX(0)', 'scaleX(1)')}
#imie{{animation:imie {L}s infinite ease-out}}
@keyframes imie{{0%,9%{{opacity:0;filter:blur(8px)}}13.5%,100%{{opacity:1;filter:blur(0)}}}}
#c3{{animation:t3 {L}s infinite steps(32)}} {klatki('t3', 1.8, 2.9, 'scaleX(0)', 'scaleX(1)')}
#c4{{animation:t4 {L}s infinite steps(33)}} {klatki('t4', 3.3, 4.4, 'scaleX(0)', 'scaleX(1)')}
#pasek{{animation:pasek {L}s infinite linear}} {klatki('pasek', 4.6, 6.2, 'scaleX(0)', 'scaleX(1)')}
#proc{{animation:proc {L}s infinite}} @keyframes proc{{0%,37.5%{{opacity:0}}38.3%,51.6%{{opacity:1}}52%,100%{{opacity:0}}}}
#sto{{animation:sto {L}s infinite}} {klatki('sto', 6.2, 6.25, '0', '1', 'opacity')}
#ok{{animation:ok {L}s infinite}} {klatki('ok', 6.3, 6.5, '0', '1', 'opacity')}
.ram{{fill:none;stroke:#4DFFB4;stroke-width:1.6;stroke-dasharray:1;animation:ram {L}s infinite ease-in-out}}
@keyframes ram{{0%,38%{{stroke-dashoffset:1;opacity:1}}52%{{stroke-dashoffset:0;opacity:1}}58%,100%{{stroke-dashoffset:0;opacity:0}}}}
#foto{{animation:foto {L}s infinite ease-out}}
@keyframes foto{{0%,53%{{opacity:0}}60%,100%{{opacity:1}}}}
#url{{animation:url {L}s infinite}} {klatki('url', 6.3, 6.5, '0', '1', 'opacity')}
.kur{{animation:kur 1s infinite steps(1)}} @keyframes kur{{50%{{opacity:0}}}}
#kur{{animation:kur 1s infinite steps(1),kurok {L}s infinite steps(1)}}
@keyframes kurok{{0%,{6.5/L*100:.2f}%{{visibility:hidden}}{6.6/L*100:.2f}%,100%{{visibility:visible}}}}
@media (prefers-reduced-motion:reduce){{*{{animation:none!important}}.ram{{opacity:0}}}}
"""

ramki = [  # x, y, w, h wewnątrz okna przeglądarki (lewy górny róg treści = 0,0)
    (18, 14, 484, 14), (28, 62, 210, 36), (28, 108, 170, 12), (28, 128, 150, 12), (28, 156, 96, 28),
    (282, 52, 214, 176), (28, 214, 140, 56), (180, 236, 96, 34),
]

svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 430" width="1200" height="430" role="img" aria-label="Dawid Stępniewski: strony z AI, automatyzacje i analiza rynku. Terminal buduje stronę hotelu.">
<title>Dawid Stępniewski: strony z AI, automatyzacje i analiza rynku</title>
<style>{style}</style>
<defs>
  <pattern id="siatka" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#0E2B21" stroke-width="1"/></pattern>
  <pattern id="linie" width="4" height="3" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#000" opacity=".25"/></pattern>
  <radialGradient id="poswiata" cx="72%" cy="52%" r="55%"><stop offset="0" stop-color="#4DFFB4" stop-opacity=".16"/><stop offset="1" stop-color="#4DFFB4" stop-opacity="0"/></radialGradient>
  <filter id="blask" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <clipPath id="k1"><rect id="c1" class="typ" x="40" y="62" width="160" height="34"/></clipPath>
  <clipPath id="k3"><rect id="c3" class="typ" x="40" y="226" width="560" height="34"/></clipPath>
  <clipPath id="k4"><rect id="c4" class="typ" x="40" y="280" width="480" height="34"/></clipPath>
  <clipPath id="okno"><rect x="650" y="96" width="520" height="290" rx="4"/></clipPath>
</defs>
<rect width="1200" height="430" rx="14" fill="#04100C"/>
<rect width="1200" height="430" rx="14" fill="url(#siatka)"/>
<rect width="1200" height="430" rx="14" fill="url(#poswiata)"/>
<g class="scena">
  <g class="m" font-size="23">
    <g clip-path="url(#k1)"><text x="40" y="88"><tspan class="k">$</tspan><tspan class="t"> whoami</tspan></text></g>
    <text id="imie" class="imie" font-size="58" filter="url(#blask)"><tspan x="38" y="150">Dawid</tspan><tspan x="38" y="210">Stępniewski</tspan></text>
    <g clip-path="url(#k3)"><text x="40" y="252" class="s">strony z AI, automatyzacje, dane</text></g>
    <g clip-path="url(#k4)"><text x="40" y="306"><tspan class="k">$</tspan><tspan class="t"> build hotel --film-ai --mobile</tspan></text></g>
    <rect x="40" y="326" width="380" height="12" rx="3" fill="#0E2B21"/>
    <rect id="pasek" class="typ" x="40" y="326" width="380" height="12" rx="3" fill="#4DFFB4" filter="url(#blask)"/>
    <text id="proc" x="436" y="338" class="p" font-size="18">kompiluję…</text><text id="sto" x="436" y="338" class="k" font-size="18">100%</text>
    <text id="ok" x="40" y="382" font-size="22"><tspan class="k">✓</tspan><tspan class="t"> online: </tspan><tspan class="c">symfonis.pl/realizacje/hotel</tspan></text><rect id="kur" class="kur" x="552" y="366" width="12" height="22" fill="#4DFFB4"/>
  </g>
  <g>
    <rect x="640" y="56" width="540" height="340" rx="12" fill="#07130F" stroke="#1E4A3A"/>
    <circle cx="664" cy="76" r="5" fill="#1E4A3A"/><circle cx="682" cy="76" r="5" fill="#1E4A3A"/><circle cx="700" cy="76" r="5" fill="#1E4A3A"/>
    <rect x="724" y="66" width="430" height="20" rx="10" fill="#0B1E17"/>
    <text id="url" class="m p" x="740" y="81" font-size="13">https://symfonis.pl/realizacje/hotel</text>
    <g transform="translate(650 96)">
      {''.join(f'<rect class="ram" x="{x}" y="{y}" width="{w}" height="{h}" rx="3" pathLength="1"/>' for x, y, w, h in ramki)}
    </g>
    <image id="foto" href="data:image/jpeg;base64,{zrzut}" x="650" y="96" width="520" height="325" preserveAspectRatio="xMidYMin slice" clip-path="url(#okno)"/>
  </g>
</g>
<rect width="1200" height="430" rx="14" fill="url(#linie)" pointer-events="none"/>
<rect x=".5" y=".5" width="1199" height="429" rx="14" fill="none" stroke="#1E4A3A"/>
</svg>"""

(TU / "baner-terminal.svg").write_text(svg, encoding="utf-8")
print("zapisano", len(svg) // 1024, "KB")
