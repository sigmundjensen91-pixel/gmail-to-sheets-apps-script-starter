# Free Google Apps Script Gmail to Google Sheets Starter (WPForms Lite, Real Estate OpenImmo XML & Zapier Alternative)

A lightweight, **100% native Google Apps Script** starter that extracts structured leads from labeled Gmail messages directly into Google Sheets—with **$0/month in Zapier, Make, n8n, or email parser subscriptions**.

- **Strict Least-Privilege OAuth:** Locked to `gmail.readonly` and `spreadsheets.currentonly` in [`appsscript.json`](./appsscript.json).
- **Built-In Deduplication:** Tracks processed `Message-ID`s in a hidden `Processed_IDs` tab so re-runs never duplicate rows.
- **100% Client-Owned:** Runs privately inside your own Google account with zero external servers.

---

## 3-Step Setup

1. **Create a Google Sheet & Open Apps Script**
   - Open [sheets.new](https://sheets.new), then click **Extensions → Apps Script**.
   - Paste [`starter_parser.gs`](./starter_parser.gs) into `Code.gs`.
2. **Lock OAuth Scopes (`appsscript.json`)**
   - In Apps Script **Project Settings**, enable *"Show appsscript.json manifest file in editor"*.
   - Replace its contents with [`appsscript.json`](./appsscript.json) so permissions are strictly read-only.
3. **Authorize & Run**
   - Reload your Google Sheet and click **Gmail to Sheets → Initialize Sheets**.
   - Label a test email `FLOWLINE_TO_PROCESS` in Gmail, then click **Gmail to Sheets → Run Extraction Now**.

---

## Need a Custom Production Setup?

If you need multi-portal regex, **DACH OpenImmo 1.2.5 XML** (`XmlService`), **Shopify Admin API / Flow** enrichment, **5-minute AutoSync**, or **Error_Log** alerts:

- **Real Estate & OpenImmo XML:** https://www.fiverr.com/s/50A0a8z
- **Shopify & WPForms CRM:** https://www.fiverr.com/s/zAzrpwv
- **Replace Zapier / Make / n8n:** https://www.fiverr.com/s/K3kdbx8
- **Full Profile:** https://www.fiverr.com/sigmundjensen
