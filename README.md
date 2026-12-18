# Voice Link – Vietnamese ↔ Traditional Chinese

A responsive translation website inspired by the pink mist, jade mountains and classical garden architecture in the reference artwork.

## Features

- Two-way translation:
  - Vietnamese (`vi`) → Traditional Chinese (`zh-TW`)
  - Traditional Chinese (`zh-TW`) → Vietnamese (`vi`)
- Direction switch button. When a result exists, switching direction swaps the source and translated text like a translation app.
- Speech recognition follows the selected source language (`vi-VN` or `zh-TW`).
- Manual translation button and automatic translation after typing pauses.
- Copy result, clear input, clear all, character counter.
- Interface language selector: Vietnamese, English and Traditional Chinese.
- Responsive layout for desktop and mobile.

## Project files

```text
voice-link-github/
├── index.html
├── Code.gs
├── README.md
└── assets/
    └── garden-banner.webp
```

## 1. Set up the translation API

GitHub Pages only hosts static files. The translation request therefore needs a backend. This project uses Google Apps Script's `LanguageApp.translate()` service.

1. Open [Google Apps Script](https://script.google.com/).
2. Create a new project.
3. Replace the contents of `Code.gs` with the `Code.gs` file included here.
4. Save the project.
5. Select **Deploy → New deployment**.
6. Choose **Web app** as the deployment type.
7. Set **Execute as** to **Me**.
8. Set access to **Anyone** if you intend the public GitHub Pages website to use it. Only publish a script you are comfortable making publicly callable.
9. Deploy, authorize the script when prompted, and copy the web app URL ending in `/exec`.

The script accepts `text`, `source` and `target` query parameters and returns JSON in this shape:

```json
{
  "translation": "translated text",
  "source": "vi",
  "target": "zh-TW"
}
```

It allows only the two language pairs used by this project and limits text to 5000 characters.

## 2. Connect the website to the API

Open `index.html` and find:

```js
const GAS_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";
```

Replace the placeholder with your deployed Apps Script `/exec` URL. Keep the quotation marks.

## 3. Publish on GitHub Pages

1. Create a GitHub repository.
2. Upload `index.html`, `Code.gs`, `README.md` and the `assets` folder while keeping the same structure.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Open the GitHub Pages URL shown on the Pages settings screen.

## Notes

- The Apps Script deployment URL must be configured before translation will work.
- Microphone speech recognition is browser-dependent. Use a supported browser and grant microphone permission. GitHub Pages is served over HTTPS, which is suitable for browser microphone permissions.
- The interface language selector changes website labels. The direction switch changes the actual translation source and target languages.
- Apps Script quotas and availability apply to the translation backend.
