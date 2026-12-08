# abby-and-company.com: agent-readiness kit

These are ready-made files for the 12 agent-readiness checks. They were written
without access to the live site, so check the items marked **VERIFY** before you deploy.

## What's here

| File | Fixes |
|---|---|
| `public/robots.txt` | 3 (Sitemap line), 10 (Content-Signal) |
| `public/sitemap.xml` | 2 |
| `public/llms.txt` | 7, 8 |
| `public/index.md` | 9 (Markdown version of the homepage) |
| `public/terms.html` | 6 (**DRAFT**: needs review) |
| `snippets/head-jsonld.html` | 11, 5 (LocalBusiness with telephone and address) |
| `snippets/footer.html` | 5 (tel: link), 6 (About / Contact / Terms links) |
| `snippets/one-h1.md` | 12 |
| `worker/` | 4 (real 404s), 7, 9, and the "returned HTML" part of 1 |

## How to deploy

**1. Edit the homepage in your site builder**
- Paste `snippets/head-jsonld.html` into the custom code / header code area.
- Add the footer content from `snippets/footer.html` (or add the same links and phone number in the builder's footer).
- Change the second H1 to Heading 2.
- Create an **About**, **Contact** and **Terms** page if they don't exist yet. Use `public/terms.html` as the Terms text.

**2. Files and status codes.** Most site builders can't serve real 404s, plain-text
`llms.txt` or Markdown. The Cloudflare Worker in `worker/` handles all of that in
front of any host. It needs the domain's DNS to be on Cloudflare (the free plan works):

```
cd agent-ready/worker
npx wrangler login
npx wrangler deploy
```

If your host can serve static files at the site root and set custom 404s (Netlify,
Vercel, GitHub Pages, your own server), you can upload `public/*` there instead.

## VERIFY before deploying
- **Business name**: "Abby & Company" was guessed from the domain.
- **Page list**: `/`, `/about`, `/contact`, `/terms` appears in `sitemap.xml`, `llms.txt` and
  `PAGES` in `worker/worker.js`. Add any other real pages (services, booking, gallery…)
  to all three. Any page missing from `PAGES` will return 404.
- **`llms.txt` / `index.md` summary**: add one sentence saying what the business does.
- **Booking site**: https://abbybooking.com/ is linked as the booking site (JSON-LD `sameAs` + `ReserveAction`, footer, llms.txt).
- **Email**: none added. If you have one, add `"email": "..."` to the JSON-LD and a `mailto:` link to the footer.
- **Content-Signal**: set to `search=yes, ai-input=yes, ai-train=no`. Change it if you prefer something else.

## Fix 1: MCP Server Card
This only applies if you run an MCP server. Until you do, the Worker makes
`/.well-known/mcp/*` return a real 404 instead of your homepage HTML, which is
correct. If you add a server later, publish `/.well-known/mcp/server-card.json`
with its name, version, endpoint URL and capabilities.
