# Visitor counter setup

The "457 Views" in the footer comes from a private Google Sheet. A small Google Apps Script sits between the two: the website asks the script, and only the script can open the sheet.

| Part | Where it lives |
| --- | --- |
| Frontend code | `src/services/visitorCount.js` and `src/components/VisitorCounter.jsx` |
| Apps Script code | `google-apps-script/Code.gs`, which you paste into Google |
| Manual steps | Everything below |

Do the steps in order, because the count must exist before the website starts using it.

## Part 1: Create the spreadsheet

1. Go to [sheets.new](https://sheets.new), signed in to the Google account that should own the counter.
2. Name the spreadsheet (top left) `Portfolio Visitor Counter`. This name is only for you.
3. Double-click the tab at the bottom called `Sheet1` and rename it to exactly `VisitorCounter`, with no space.
4. Leave the cells empty and do not press **Share**. The spreadsheet stays private.

The script fills in the cells in Part 2. The result looks like this, with 457 in cell **A2**:

| | A | B |
| --- | --- | --- |
| **1** | Total Views | Last Updated |
| **2** | 457 | 20 Dec 2026, 3:15:00 pm |

## Part 2: Add the script

1. In the spreadsheet, open **Extensions > Apps Script**. A new browser tab opens with a file called `Code.gs`.
2. Delete everything in that file, then paste in the whole of `google-apps-script/Code.gs` from this project.
3. Press **Save** (the disk icon).
4. In the toolbar, choose **setup** in the function list, then press **Run**.
5. Google asks for permission. Choose **Review permissions**, pick your account, and allow access. Because you wrote this app yourself, Google may say it has not verified it. In that case choose **Advanced**, then **Go to … (unsafe)**.
6. The execution log should say `Ready. Current count: 457`. Check the spreadsheet: A2 should now show 457.

You do not need to add any Script Properties by hand. `setup` saves the spreadsheet's ID there itself.

**About the permission:** Google words it as access to all your spreadsheets, because it offers no narrower permission for the method a web app has to use. The script only ever opens this one sheet, and you can read every line of it.

## Part 3: Deploy it as a web app

1. At the top right, choose **Deploy > New deployment**.
2. Press the gear next to **Select type** and choose **Web app**.
3. Fill in:
   - **Description:** `Visitor counter`
   - **Execute as:** **Me**
   - **Who has access:** **Anyone** (not "Anyone with Google account")
4. Press **Deploy** and copy the **Web app URL**. It ends in `/exec`.

"Anyone" lets visitors ask the script for the count without signing in. It does not share the spreadsheet.

**Check it:** open the URL in a private browser window. You should see `{"success":true,"views":457}`. Opening it only reads the count, so you can do this as often as you like. If you see a Google sign-in page instead, **Who has access** is set wrongly.

## Part 4: Test on your computer

1. In the project's main folder, create a file called `.env`, or open it if you already have one. Git ignores this file.
2. Add this line with your own URL:

   ```
   VITE_VISITOR_COUNTER_URL=https://script.google.com/macros/s/YOUR_ID/exec
   ```

3. Run `npm run dev` (restart it if it was already running) and open the site. The footer should show **457 Views**.

Your computer only ever reads the count. Visits are recorded only on `anjiladhikari.com.np` and `www.anjiladhikari.com.np`, so refreshing here changes nothing.

### Optional: test counting without touching the real number

1. In the spreadsheet, choose **File > Make a copy**. The script is copied with it.
2. In the copy, open **Extensions > Apps Script**, run **setup**, and deploy it as in Part 3. The copy gets its own URL.
3. In a terminal, send one visit to the **copy's** URL:

   ```
   curl -L -H "Content-Type: text/plain" -d "$(openssl rand -hex 16)" "COPY_URL"
   ```

   Each run should add one to the copy. The real spreadsheet stays at 457.
4. Delete the copy when you have finished.

## Part 5: Put it on the live site

1. On GitHub, open the repository and go to **Settings > Secrets and variables > Actions**.
2. Open the **Variables** tab (not Secrets) and choose **New repository variable**.
   - **Name:** `VITE_VISITOR_COUNTER_URL`
   - **Value:** the web app URL ending in `/exec`
3. Then commit your changes and get them onto `main`. The site builds and deploys itself.
4. Open the live site in a private window. The footer should show **458 Views**, and A2 in the spreadsheet should say the same (or higher if someone else has visited).
5. Refresh the page. The number should not go up because of you.

The URL is not a secret, because every visitor's browser can see it. That is why it is a variable and not a secret.

## Changing the script later

The count lives in the spreadsheet, not in the script, so updating the script never resets it.

1. Paste the new code into Apps Script and press **Save**.
2. Choose **Deploy > Manage deployments**, select the active deployment, and press **Edit** (the pencil).
3. Under **Version**, choose **New version**, then press **Deploy**.

Do not use **New deployment** for an update: it creates a different URL, and the website would keep using the old script.

Running `setup` again is safe. It writes 457 only when A2 is empty.

## If the counter does not show

The footer hides the counter whenever it cannot get a valid number, so nothing else on the site breaks.

| Check | What to look for |
| --- | --- |
| Open the `/exec` URL in a private window | A sign-in page means **Who has access** is not **Anyone** |
| It says `"success":false` | Open **Executions** in Apps Script to see the real reason |
| The URL works but the site shows nothing | The GitHub variable is missing or misspelt, or was added after the last deployment |
| A2 was changed by accident | Use **File > Version history** in the spreadsheet to find the last number and type it back |
