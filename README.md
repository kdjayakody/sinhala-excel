# Sinhala Excel AI Builder

Generate formatted Excel (`.xlsx`) spreadsheets by typing or speaking a request in Sinhala or English. Gemini turns the request into a workbook structure, and the app builds and downloads the file in the browser.

**Live demo:** [https://kdjayakody.github.io/sinhala-excel/](https://kdjayakody.github.io/sinhala-excel/)

The GitHub Pages demo is a static client-side app. It does not ship with a shared Gemini API key. Paste your own key in the page; it is stored only in your browser.

## Features

- Describe the spreadsheet you want in Sinhala or English, for example: "ගිය මාසේ වියදම් ටික හදාගන්න Excel එකක් හදලා දෙන්න."
- **Voice input** using the browser's Web Speech API, set to Sinhala (`si-LK`). The microphone button is hidden if the browser does not support speech recognition.
- Gemini (`gemini-2.5-flash`) returns a structured workbook: file name, a short summary, and one or more sheets.
- Supports **data sheets** (styled header row, frozen header, zebra striping) and **dashboard sheets** (gridlines hidden, large title, card-style KPI blocks).
- Cells whose values start with `=` are written as Excel formulas, so dashboards can calculate totals from the data sheets.
- Merged cell ranges are applied for titles and dashboard blocks.
- The `.xlsx` file is created with [ExcelJS](https://github.com/exceljs/exceljs) and downloaded with [FileSaver](https://github.com/eligrey/FileSaver.js/). A **Download Again** button lets you download the same file again.

## Tech stack

- React 19 + TypeScript
- Vite 6
- [`@google/genai`](https://www.npmjs.com/package/@google/genai) (Google Gemini API)
- [`exceljs`](https://www.npmjs.com/package/exceljs), [`file-saver`](https://www.npmjs.com/package/file-saver)
- [`lucide-react`](https://lucide.dev/) icons
- Web Speech API for voice input

## Use the live demo

1. Open [https://kdjayakody.github.io/sinhala-excel/](https://kdjayakody.github.io/sinhala-excel/).
2. Create a Gemini API key at [Google AI Studio](https://aistudio.google.com/apikey).
3. Paste the key into **Gemini API key** and click **Save key**. The key stays in `localStorage` on that browser only.
4. Type or speak a request, then click **Generate Excel**.

## Local setup

**Prerequisites:** Node.js 18+

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root and set your Gemini API key:

   ```bash
   GEMINI_API_KEY=your_gemini_api_key
   ```

   `vite.config.ts` exposes `GEMINI_API_KEY` to the app as `process.env.API_KEY`. If that variable is missing, the UI asks for a key and saves it in the browser.

3. Start the development server (runs on port 3000):

   ```bash
   npm run dev
   ```

Other scripts:

```bash
npm run build     # typecheck and production build
npm run preview   # preview the production build
npm run typecheck # TypeScript only
```

The production build uses Vite `base: '/sinhala-excel/'` so assets load on GitHub Pages. `npm run preview` therefore serves the app at `http://localhost:4173/sinhala-excel/`.

## GitHub Pages

Pushes to `main` run [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml), which builds `dist/` and deploys it with GitHub Pages Actions.

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions** if it is not already enabled.

> This project was generated with Google AI Studio. The original AI Studio project link from the previous README: https://ai.studio/apps/drive/1nlE79kxZKDf0O0JE2_ZKE8UenhSCZNzj

## Project structure

```
App.tsx                      Main screen: API key, prompt input, voice input, status and result
components/ApiKeyPanel.tsx   Browser-only Gemini API key entry for the public demo
components/VoiceInput.tsx    Sinhala speech-to-text input (Web Speech API)
services/apiKey.ts           Reads the env key or the key saved in localStorage
services/geminiService.ts    Asks Gemini for the workbook structure (JSON schema)
services/excelService.ts     Builds the styled .xlsx file and downloads it
types.ts                     Workbook, sheet and column types
```

## License

This project is licensed under the [MIT License](LICENSE).
