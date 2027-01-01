# Resume Download Setup

The live download button serves this file:

```
public/Pavan_Kusunuri_Resume.pdf
```

## Update the resume

1. Replace `public/Pavan_Kusunuri_Resume.pdf` with your latest PDF
2. Keep the filename exactly `Pavan_Kusunuri_Resume.pdf` (the site links to that path)
3. Downloaded filename for users: `Pavan_Kusunuri_Resume.pdf` (set in `src/utils/resumeDownload.js`)

## Verify

```bash
npm run dev
```

Click **Download Resume** in the navbar or hero and confirm the PDF opens/downloads.
