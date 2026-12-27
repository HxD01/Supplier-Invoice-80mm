# Windows app

This project includes a desktop wrapper for the same Arabic 80mm invoice.

## Run in development

```powershell
npm install
npm start
```

## Build an installer and portable executable

```powershell
npm run dist
```

The installer and portable `.exe` are written to the `dist` folder.

The invoice canvas stays exactly 80mm for PDF export and printing. The modern editor shell is separate from the receipt, so the receipt layout remains faithful to the reference.

Enter a WhatsApp number with its country code in the editor. The app adds a WhatsApp QR code to the receipt and opens a pre-filled Arabic message from the WhatsApp button.

