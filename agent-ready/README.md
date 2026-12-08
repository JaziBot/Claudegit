# Making abby-and-company.com agent-ready

## What we found

- **abbybooking.com** is the real website: WordPress + Elementor (Astra theme) with the
  Rank Math SEO plugin, hosted on **Hostinger**.
- **abby-and-company.com** is also managed at Hostinger. It only redirects to abbybooking.com,
  but it sends **every** address to the abbybooking.com homepage. So `/robots.txt`,
  `/sitemap.xml`, `/llms.txt` and made-up pages all return the homepage. That one redirect
  causes most of the failures in the scan (fixes 1, 2, 3, 4 and 7).
- abbybooking.com itself already has a working sitemap (Rank Math), a robots.txt that
  declares it, and real 404 pages.

## Files in this folder

| File | Where it goes |
|---|---|
| `abby-and-company.com/.htaccess` | public_html of **abby-and-company.com** (step 1) |
| `abbybooking.com/llms.txt` | public_html of **abbybooking.com** (step 2) |
| `abbybooking.com/index.md` | public_html of **abbybooking.com** (step 2) |
| `abbybooking.com/htaccess-top.txt` | top of public_html/.htaccess of **abbybooking.com** (step 3) |
| `abbybooking.com/robots.txt` | Rank Math's robots.txt editor (step 4) |

All the `.htaccess` rules were tested on an Apache server before publishing.
Hostinger runs LiteSpeed, which reads the same rules.

---

## Step 1: Fix the abby-and-company.com redirect (fixes 1, 2, 3, 4, 7)

1. Log in to **hPanel** (hpanel.hostinger.com).
2. Find where the current redirect is set up and **remove it**. It is usually in one of these places:
   **Domains → abby-and-company.com → Redirects**, or **Websites → abby-and-company.com → Redirects**.
3. Go to **Websites → abby-and-company.com → File Manager**, open `public_html`, and upload
   `abby-and-company.com/.htaccess` from this folder. If a `.htaccess` is already there, replace its contents.

   It contains:
   ```
   RewriteEngine On
   RewriteRule ^(.*)$ https://abbybooking.com/$1 [R=301,L]
   ```
   This still sends visitors to abbybooking.com, but now keeps the rest of the address,
   so abby-and-company.com/robots.txt goes to abbybooking.com/robots.txt.

**If abby-and-company.com has no website or File Manager in hPanel:** in hPanel open the
**abbybooking.com** website → **Domains → Parked domains** (also called "alias") and add
abby-and-company.com there. WordPress then forwards each address to the same page on
abbybooking.com by itself.

**Check:** open https://abby-and-company.com/robots.txt. You should see a few lines of text,
not the homepage.

## Step 2: Upload llms.txt and the Markdown homepage (fixes 7, 8, 9)

hPanel → **Websites → abbybooking.com → File Manager** → `public_html` → upload
`llms.txt` and `index.md` from the `abbybooking.com` folder.

If Rank Math's own **LLMS Txt** module is ever switched on, turn it off. Otherwise there would be two versions of the file.

**Check:** https://abbybooking.com/llms.txt shows plain text that starts with `# ABBY & Company`.

## Step 3: Serve Markdown when agents ask for it (fix 9)

In the same File Manager, edit `public_html/.htaccess` (it's a hidden file; turn on
"Show hidden files" if you can't see it). Paste the whole contents of
`abbybooking.com/htaccess-top.txt` at the **very top**, above `# BEGIN LSCACHE` and
`# BEGIN WordPress`. Don't change anything else in the file. Save.

**Make a copy of the original `.htaccess` first.** If the site shows an error after saving,
put the copy back.

Then in WordPress → **LiteSpeed Cache → Purge All**.

## Step 4: Content Signals in robots.txt (fix 10)

WordPress → **Rank Math → General Settings → Edit robots.txt**, replace the contents with
`abbybooking.com/robots.txt`:

```
User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php

Sitemap: https://abbybooking.com/sitemap_index.xml
```

`ai-train=no` means "don't use our content to train AI models". Change it to `yes` if you don't mind.

## Step 5: Business details in the structured data (fix 11)

WordPress → **Rank Math → Titles & Meta → Local SEO**:

| Field | Value |
|---|---|
| Person or Company | Company |
| Name | ABBY & Company |
| Business Type | Beauty Salon |
| Email | contact@abbybooking.com |
| Phone | +1-855-222-9555 |
| Address | 25801 Harper Avenue, Suite ABBY · Saint Clair Shores · MI · 48081 · US |
| Opening hours | your hours (optional) |

Save. (ABBY on a phone keypad is 2229, so 1-855-ABBY-555 = 1-855-222-9555.)

## Step 6: Edit the homepage in Elementor (fixes 5, 6, 12)

WordPress → **Pages → Home → Edit with Elementor**.

1. **One H1 (fix 12):** click the **"Artistry"** heading → **Content** tab → **HTML Tag** →
   change **H1** to **H2**. Keep **"Abby & Company"** as the only H1. If "Artistry" changes
   size, set its size back under **Style → Typography**.
2. **Clickable phone and email (fix 5):** in the **Contact Us** section near the bottom,
   select the phone number, click the link icon and enter `tel:+18552229555`. Select the email
   and enter `mailto:contact@abbybooking.com`.
3. **Terms link (fix 6):** in the footer, rename the **"Policies"** link to
   **"Terms & Policies"**. It can keep pointing to /policies/, which already has the booking,
   cancellation, refund and privacy terms. The footer is under **Appearance → Menus**, or
   under **Appearance → Elementor Header & Footer Builder** if it's an Elementor template.
4. Click **Update**.

## Also worth fixing (found during the scan)

- **Broken links:** on the homepage, the words "brows", "skin" and "face and body waxing
  services" link to https://abbybooking.com/services/, which doesn't exist (404). Point them to
  https://abbybooking.com/contact-us-2/ (the "Our Services" page).
- **Contact page phone link** is `tel:1-855-ABBY-555 ` (letters plus a trailing space), which many
  phones can't dial. Change it to `tel:+18552229555`.

## Fix 1: MCP Server Card

This check only applies to businesses that run an MCP server (a programmatic API for AI agents).
ABBY & Company doesn't run one, so there's nothing to publish. After step 1 the address returns a
proper 404 instead of the homepage, which is the honest answer, but this one check will keep
showing as not passed.

## Final check

Open each of these after steps 1 to 6:

- https://abby-and-company.com/robots.txt → robots text with `Content-Signal` and `Sitemap`
- https://abby-and-company.com/sitemap.xml → the sitemap
- https://abby-and-company.com/llms.txt → plain text
- https://abby-and-company.com/no-such-page → "Page Not Found"
- https://abbybooking.com/index.md → the Markdown homepage

Then run the agent-readiness scan again.
