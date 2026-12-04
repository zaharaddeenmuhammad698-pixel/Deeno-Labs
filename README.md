# Deeno Labs

Website for Deeno Labs, a company in Bauchi, Nigeria that builds apps for shops, companies, and business owners. Visitors see our work and request their own app. Requests open WhatsApp with the details already written.

## Files

```
deeno-labs/
├── index.html   Page structure and text
├── style.css    All styling (colors are variables at the top, in :root)
├── script.js    Menu, language switch, request form (WhatsApp, optional save to a list)
├── translations.js  Hausa text (key = English text, value = Hausa)
├── favicon.svg  Browser tab icon
├── demo.html    Live shop ordering demo (opened from "Our work")
├── logo.svg     Deeno Labs logo
└── images/      (add your own photos here later)
```

Keep all files in the same folder, or the page will not find its styles and script.

## Run it

Open `index.html` in a browser. No install or build step is needed.

## Common edits

| What to change | Where |
| --- | --- |
| Hausa wording | `translations.js` (change the text after the colon) |
| Colors | `:root` (light) and `:root[data-theme="dark"]` (dark) at the top of `style.css` |
| Text, projects, About section | `index.html` |
| WhatsApp number | `const WA` at the top of `script.js` (country code, no `+`) |
| Add a project photo | Put the image in `images/`, then add `style="--img:url(images/name.jpg)"` to that project's `thumb` div in `index.html` |

## Save requests to a Google Sheet

Requests already go to WhatsApp. To also keep a list:

1. Create a Google Sheet with headers in row 1: `Time`, `Name`, `Business`, `Phone`, `Sells`, `Needs`.
2. Open **Extensions > Apps Script** and paste:

   ```js
   function doPost(e) {
     var d = JSON.parse(e.postData.contents);
     SpreadsheetApp.getActiveSpreadsheet().getActiveSheet()
       .appendRow([new Date(), d.name, d.biz, d.phone, d.sell, d.type]);
     return ContentService.createTextOutput("ok");
   }
   ```

3. Click **Deploy > New deployment > Web app**. Set "Who has access" to **Anyone**, deploy, and copy the web app URL.
4. Paste that URL into `const SAVE_URL=''` in `script.js`.

The list only saves when the page is hosted on your own site (see below).

## Host it for free

- **Netlify:** go to app.netlify.com/drop and drag the project folder in.
- **GitHub Pages:** upload the files to a repository, then turn on Pages in the repository settings.

## Contact

Deeno Labs, Bauchi, Nigeria
