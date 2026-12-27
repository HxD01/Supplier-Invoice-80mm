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

Enter the recipient WhatsApp number with its country code in the editor. The portable app opens WhatsApp Web in its own window; scan the WhatsApp QR with your phone, then the WhatsApp button opens a pre-filled Arabic chat. Attach the saved PDF and press Send in WhatsApp.

