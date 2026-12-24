# Log report submissions to a Google Sheet

## 1. Create the sheet and script
1. Create a Google Sheet (e.g. "Report Submissions"). Share it as you like.
2. Extensions → Apps Script. Replace the code with:

```js
const TOKEN = "CHANGE-ME-TO-A-LONG-RANDOM-STRING"; // must match REACT_APP_SHEET_TOKEN
const HEADERS = ["Timestamp", "Report", "User", "Outlet", "From", "To", "User filter", "Pay mode", "Item"];

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.token !== TOKEN) {
    return ContentService.createTextOutput("forbidden");
  }
  const sheet = SpreadsheetApp.getActiveSheet();
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  sheet.appendRow([
    new Date(), d.report, d.submitted_by, d.outlet, d.from_dt, d.to_dt,
    d.userlist, d.paymentmode, d.item_lst,
  ]);
  return ContentService.createTextOutput("ok");
}
```

3. Deploy → New deployment → type **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Authorize when prompted, then copy the Web app URL (ends in `/exec`).

## 2. Configure the React app
Create `.env.local` in the project root (it is git-ignored):

```
REACT_APP_SHEET_URL=<the /exec URL>
REACT_APP_SHEET_TOKEN=<same string as TOKEN in the script>
```

Restart `npm start` (env vars are read at startup). If you change the script
later, use Deploy → Manage deployments → edit → New version, so the URL stays the same.

Note: the token ships inside the browser bundle, so it only deters casual abuse.
