# AB1 Muslim

> **Premium Islamic Companion** — Strengthen your faith by remembering Allah every day.

AB1 Muslim is a premium, mobile-first Islamic Progressive Web App (PWA) built with **React** and **Vite**. It is fully offline-capable, installable on any device, and compatible with Android Studio WebView for native app distribution.

---

## Features

| Category | Features |
|----------|----------|
| **Worship** | Adhkar (Morning, Evening & situational), Tasbih counter with goals, Dua collection |
| **Knowledge** | 99 Names of Allah, Hadith collection, Islamic Articles, Glossary, Manners |
| **History** | Islamic History articles, Interactive Timeline, Prophet Family Tree |
| **Learning** | Quiz (100 levels, 500+ questions), Offline Islamic Assistant, Ask AI |
| **Personal** | Profile with achievements, Notes, Favorites, Statistics, Streak tracking |
| **Utility** | Hijri Calendar, Global Search, Random Inspiration |
| **Customization** | 5 Premium Themes, Light/Dark mode, Font size control, Bilingual (EN/AR) |
| **Technical** | PWA installable, Offline support, Android WebView compatible, Service Worker |

---

## Screenshots

> *Screenshots coming soon*

---

## Technology Stack

- **Framework:** React 18
- **Build Tool:** Vite 5
- **Routing:** React Router (HashRouter for WebView compatibility)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **PWA:** vite-plugin-pwa (Service Worker, Manifest)
- **Storage:** LocalStorage (no backend required)
- **AI:** OpenRouter API (optional, for Ask AI feature)
- **Deployment:** Cloudflare Pages, Vercel, Netlify, or Android WebView

---

## Installation

```bash
# Clone the repository
git clone https://github.com/your-username/ab1-muslim.git
cd ab1-muslim

# Install dependencies
npm install

# Set up environment variables (optional, for Ask AI)
cp .env.example .env
# Edit .env with your OpenRouter API key
```

---

## Development

```bash
# Start development server
npm run dev

# Lint code
npm run lint

# Format code
npm run format

# Type check
npm run typecheck
```

---

## Production Build

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

The production build is output to the `dist/` directory.

---

## Deployment

### Cloudflare Pages

1. Build: `npm run build`
2. Deploy the `dist/` directory
3. Configure SPA routing (already set up in `wrangler.toml`)

### Android WebView

```bash
npm run build
# Copy dist/ to your Android project's assets/web/ directory
```

```kotlin
webView.settings.javaScriptEnabled = true
webView.settings.domStorageEnabled = true
webView.loadUrl("file:///android_asset/web/index.html")
```

HashRouter and relative asset paths (`base: './'`) ensure every route resolves correctly from `file://`.

### Netlify / Vercel

Deploy the `dist/` folder directly. Both support SPA redirects automatically.

---

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `VITE_OPENROUTER_API_KEY` | No | - | OpenRouter API key for Ask AI feature |
| `VITE_OPENROUTER_MODEL` | No | `tencent/hy3:free` | OpenRouter model to use |
| `VITE_AI_TEMPERATURE` | No | `0.7` | AI response creativity |
| `VITE_AI_MAX_TOKENS` | No | `2048` | Maximum response length |
| `VITE_AI_ENABLED` | No | `true` | Enable/disable AI feature |

Copy `.env.example` to `.env` and fill in your values.

---

## Folder Structure

```
ab1-muslim/
├── public/
│   ├── favicon.svg
│   ├── manifest.json
│   └── icons/
├── src/
│   ├── components/     # Reusable UI components
│   ├── config/         # App configuration
│   ├── context/        # React context providers
│   ├── data/           # Static content data
│   ├── hooks/          # Custom React hooks
│   ├── layouts/        # Page layouts
│   ├── pages/          # Route pages
│   ├── services/       # Service modules (AI, storage, notifications)
│   ├── styles/         # CSS styles
│   ├── utils/          # Utility functions
│   ├── App.jsx         # Root application component
│   └── main.jsx        # Application entry point
├── .env.example        # Environment variable template
├── .gitignore
├── .prettierrc
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
├── SECURITY.md
├── index.html
├── package.json
├── vite.config.js
└── wrangler.toml       # Cloudflare Pages configuration
```

---

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines and our [Code of Conduct](CODE_OF_CONDUCT.md).

---

## License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.

---

## Developer

**AB1**

- Email: abayobihqt@gmail.com

---

## Contact

For support, feature requests, or bug reports, please open an issue on GitHub or contact the developer.

---

## Powered by AB1

*Built with care. Assalamu alaikum.*

> "So remember Me; I will remember you." — Qur'an 2:152
