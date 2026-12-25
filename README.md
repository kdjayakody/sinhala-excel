# Sinhala Excel AI Builder

Generate formatted Excel (`.xlsx`) spreadsheets by typing or speaking a request in Sinhala or English. Gemini turns the request into a workbook structure, and the app builds and downloads the file in the browser.

**Live demo:** [https://kdjayakody.github.io/sinhala-excel/](https://kdjayakody.github.io/sinhala-excel/)

The GitHub Pages demo is a static client-side app. Paste your own Gemini API key in the page. The key is stored only in that browser (`localStorage`) and is never committed to this repository.

## Features

- Describe the spreadsheet you want in Sinhala or English, for example: "ගිය මාසේ වියදම් ටික හදාගන්න Excel එකක් හදලා දෙන්න."
- **Voice input** using the browser's Web Speech API, set to Sinhala (`si-LK`). The microphone button is hidden if the browser does not support speech recognition.
- Gemini (`gemini-2.5-flash`) returns a structured workbook: file name, a short summary, and one or more sheets.
- Supports **data sheets** (styled header row, frozen header, zebra striping) and **dashboard sheets** (gridlines hidden, large title, card-style KPI blocks).
- Cells whose values start with `=` are written as Excel formulas, so dashboards can calculate totals from the data sheets.
- Merged cell ranges are applied for titles and dashboard blocks.
- The `.xlsx` file is created with [ExcelJS](https://github.com/exceljs/exceljs) and downloaded with [FileSaver](https://github.com/eligrey/FileSaver.js/). A **Download Again** button lets you download the same file again.

## Use the live demo

1. Open [https://kdjayakody.github.io/sinhala-excel/](https://kdjayakody.github.io/sinhala-excel/).
2. Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/apikey).
3. Paste the key into **Gemini API key** and click **Save key**.
4. Type or speak a spreadsheet request, then click **Generate Excel**.

To remove a saved key later, click **Clear** in the same panel.

## Local setup

**Prerequisites:** Node.js 20+ and a Gemini API key.

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/kdjayakody/sinhala-excel.git
   cd sinhala-excel
   npm install
   ```

2. Create a `.env.local` file in the project root:

   ```bash
   GEMINI_API_KEY=your_gemini_api_key
   ```

   You can also skip the env file and paste a key in the app UI. A key saved in the browser takes priority over the local environment key.

3. Start the development server (runs on port 3000):

   ```bash
   npm run dev
   ```

Other scripts:

```bash
npm run typecheck  # TypeScript check
npm run build      # production build for GitHub Pages
npm run preview    # preview the production build
```

The production build uses the `/sinhala-excel/` base path so assets load on GitHub Pages. Preview that build at `http://localhost:4173/sinhala-excel/`.

## GitHub Pages deploy

Pushes to `main` run [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml). The workflow builds `dist/` and publishes it with GitHub Pages.

In the repository settings, set **Pages** → **Build and deployment** → **Source** to **GitHub Actions**. Do not add `GEMINI_API_KEY` as a Pages or Actions secret for the public demo; visitors supply their own key in the UI.

## Tech stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4
- [`@google/genai`](https://www.npmjs.com/package/@google/genai) (Google Gemini API)
- [`exceljs`](https://www.npmjs.com/package/exceljs), [`file-saver`](https://www.npmjs.com/package/file-saver)
- [`lucide-react`](https://lucide.dev/) icons
- Web Speech API for voice input

## Project structure

```
App.tsx                         Main screen: API key, prompt input, voice input, status and result
components/ApiKeyPanel.tsx      Browser-only Gemini API key form
components/VoiceInput.tsx       Sinhala speech-to-text input (Web Speech API)
services/apiKey.ts              Reads the key from localStorage or local env
services/geminiService.ts       Asks Gemini for the workbook structure (JSON schema)
services/excelService.ts        Builds the styled .xlsx file and downloads it
types.ts                        Workbook, sheet and column types
.github/workflows/deploy-pages.yml
```

## License

This project is licensed under the [MIT License](LICENSE).
