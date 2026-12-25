# Sinhala Excel AI Builder

Generate formatted Excel (`.xlsx`) spreadsheets by typing or speaking a request in Sinhala or English. Gemini turns the request into a workbook structure, and the app builds and downloads the file in the browser.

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

## Getting started

**Prerequisites:** Node.js

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root and set your Gemini API key:

   ```bash
   GEMINI_API_KEY=your_gemini_api_key
   ```

   `vite.config.ts` exposes `GEMINI_API_KEY` to the app as `process.env.API_KEY`.

3. Start the development server (runs on port 3000):

   ```bash
   npm run dev
   ```

Other scripts:

```bash
npm run build    # production build
npm run preview  # preview the production build
```

> This project was generated with Google AI Studio. The original AI Studio project link from the previous README: https://ai.studio/apps/drive/1nlE79kxZKDf0O0JE2_ZKE8UenhSCZNzj

## Project structure

```
App.tsx                      Main screen: prompt input, voice input, status and result
components/VoiceInput.tsx    Sinhala speech-to-text input (Web Speech API)
services/geminiService.ts    Asks Gemini for the workbook structure (JSON schema)
services/excelService.ts     Builds the styled .xlsx file and downloads it
types.ts                     Workbook, sheet and column types
```

## License

This project is licensed under the [MIT License](LICENSE).
