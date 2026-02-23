# Salón y Spa Saldívar Villar

Sitio web estático para **Salón y Spa Saldívar Villar**, ubicado en Toluca, Estado de México.

## Stack

- HTML5 puro
- CSS3 (sin frameworks)
- JavaScript vanilla (sin dependencias)

## Deploy

Este sitio está listo para deployment en Cloudflare Pages u otro hosting estático.

```bash
# Con Wrangler (Cloudflare)
npx wrangler pages deploy . --project-name=saldivarvillarsalonyspa
```

## Estructura

```
├── index.html          # Página principal
├── style.css           # Design system completo
├── main.js             # Datos + interactividad
├── assets/
│   └── images/
│       ├── logo-saldivar.jpeg
│       └── logo-smartizable.jpeg
├── .gitignore
└── README.md
```

---

Creado por [Smartizable](https://smartizable.com)
