# Website leads → Google Sheet

Every Contact, Enrolment and Corporate inquiry form submission is saved to
Neon **and** appended to a Google Sheet for the admissions team. The sheet
link is never public; only the script URL is called by the website, and it
only accepts requests carrying the shared secret.

## 1. Create the sheet and script (company Google account)

1. Create a new Google Sheet, e.g. **PTCA Website Leads**.
2. **Extensions → Apps Script**. Delete the sample code and paste the whole
   of `leads-apps-script.gs`. Save.
3. **Project Settings (gear) → Script properties → Add script property**
   - Property: `SECRET`
   - Value: a long random password (20+ characters). Keep it private.
4. Back in the editor, choose `testAppend` and click **Run**. Approve the
   permission prompt. A `Leads` tab with headers and one "Test Lead" row
   should appear. Delete that row.
5. **Deploy → New deployment → Select type: Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Deploy, then copy the **Web app URL** (ends in `/exec`).

## 2. Add two secrets to the Cloudflare Worker

Cloudflare dashboard → **Workers & Pages → ptcapakistan → Settings →
Variables and Secrets → Add** (type **Secret**):

| Name | Value |
|---|---|
| `GOOGLE_SHEETS_WEBHOOK_URL` | optional: a default is set in `wrangler.jsonc` as `GOOGLE_SHEETS_DEFAULT_URL`; add this secret only to override it |
| `GOOGLE_SHEETS_SECRET` | the same value as `SECRET` in step 1.3 |

Save and deploy. No code change or rebuild is needed.

## 3. Test

Submit the contact form on the live site. A new row appears within a few
seconds. If not, check Worker logs for `[leads] Google Sheet append failed`.

## Notes

- **Status** column has a dropdown (New, Contacted, Follow-up, Enrolled, Not
  interested). Add your own columns to the right of **Notes**.
- Editing the script later? Use **Deploy → Manage deployments → Edit → New
  version** so the URL stays the same.
- Share the sheet only with staff who need it; it contains personal data.
