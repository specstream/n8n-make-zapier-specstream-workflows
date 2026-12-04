# n8n, Make and Zapier workflows for SpecStream

Ready workflows that put [SpecStream](https://specstream.ai/?src=gh-automation-workflows), the live web data engine, inside n8n, Make and Zapier: live web search, page text as Markdown, and weekly feeds of new rows from SpecStream's lists (SEC Form D startups, FDA warning letters, WARN layoffs, commercial permits, sanctions and thousands more).

| File | Tool | What it does |
|---|---|---|
| [`n8n/live-web-search-digest-to-slack.json`](n8n/live-web-search-digest-to-slack.json) | n8n | Every morning, searches the live web for your questions and posts each answer with its top sources to Slack |
| [`n8n/urls-to-markdown-google-sheets.json`](n8n/urls-to-markdown-google-sheets.json) | n8n | Reads a sheet of URLs, 20 per call, and writes each page's title, date and Markdown text to another tab |
| [`n8n/weekly-new-list-rows-to-slack.json`](n8n/weekly-new-list-rows-to-slack.json) | n8n | Every Monday, posts the rows of a SpecStream list your account has not had yet |
| [`make/live-web-search-to-slack.blueprint.json`](make/live-web-search-to-slack.blueprint.json) | Make | A live web search, one Slack message per source |
| [`make/new-fda-warning-letters-to-slack.blueprint.json`](make/new-fda-warning-letters-to-slack.blueprint.json) | Make | New FDA warning letters, one Slack message each, with the letter's link |
| [`zapier/code-web-search.js`](zapier/code-web-search.js) | Zapier | A Code by Zapier step: answer and top sources for a question from your trigger |
| [`zapier/code-new-list-rows.js`](zapier/code-new-list-rows.js) | Zapier | A Code by Zapier step: one Zapier item per new row of a list |

## Your key

Get a key under Agents & API at [specstream.ai/workspace](https://specstream.ai/workspace). New accounts get $2 of free credit, which is 2,000 fast searches, with no card. Give the key a spending limit when you create it, so a busy workflow stays inside the amount you chose.

## n8n

1. In n8n, open **Workflows**, then **Import from File**, and pick a file from `n8n/`.
2. On each **HTTP Request** node, choose or create a **Bearer Auth** credential named SpecStream with your key.
3. Connect Slack or Google Sheets on their nodes, pick the channel or sheet, and run it once.

SpecStream also has its own n8n community node: [`n8n-nodes-specstream`](https://github.com/specstream/n8n-nodes-specstream). Guide: [specstream.ai/docs/mcp/n8n](https://specstream.ai/docs/mcp/n8n).

## Make

1. Create a scenario, open the **...** menu at the bottom, choose **Import Blueprint** and pick a file from `make/`.
2. In the first HTTP module, replace `YOUR_SPECSTREAM_KEY` in the Authorization header with your key.
3. In the last HTTP module, paste your Slack incoming webhook address in place of `https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK`.

Change `page` in the FDA blueprint to any list path on [specstream.ai/data](https://specstream.ai/data) and edit the message fields to that list's columns. Guide: [specstream.ai/docs/mcp/make](https://specstream.ai/docs/mcp/make).

## Zapier

Live web search in a Zap, in four steps:

1. Trigger: any app (a new HubSpot company, a new form entry, a new row).
2. Action: **Code by Zapier**, **Run JavaScript**. Paste [`zapier/code-web-search.js`](zapier/code-web-search.js).
3. Input Data: `q` mapped from your trigger (for example `Latest funding news about {{Company name}}`) and `key` with your SpecStream key.
4. Next step: Slack, Gmail, Sheets or your CRM, with `answer`, `answer_page` and `sources_text` mapped in.

A weekly feed: **Schedule by Zapier** (every week), then **Code by Zapier** with [`zapier/code-new-list-rows.js`](zapier/code-new-list-rows.js) and Input Data `page` (such as `/data/layoffs`), `max_cents` and `key`. The step returns one item per new row, so the next step runs once for each.

SpecStream's tools also run in a Zap through **MCP Client by Zapier**: [specstream.ai/docs/mcp/zapier](https://specstream.ai/docs/mcp/zapier).

## Feeds and monitors

The weekly workflows ask `GET /v1/data/lists/rows` with `new_only=true`, so each run gets only the rows your account has not had from that list. A row costs 5¢ the first time and rows you had come again free. `max_cents` caps each run, and nothing above it is charged. For a request in your own words, checked again on a schedule, see [specstream.ai/monitoring](https://specstream.ai/monitoring).

Lists worth a weekly feed:

* SEC Form D startups: `/data/funded-startups`
* FDA warning letters: `/data/fda-warning-letters`
* WARN layoff notices: `/data/layoffs`
* US commercial building permits, $250K and up: `/data/commercial-permits`
* OFAC sanctioned entities and vessels: `/data/sanctions`

## Prices

| | Price |
|---|---|
| Free credit on sign-up | $2, which is 2,000 fast searches, no card |
| Fast search | $1 per 1,000 |
| Extract API, page text as Markdown | $0.80 per 1,000 pages |
| List rows by API | 5¢ a row the first time, free after |
| [Monthly Pro Pass](https://specstream.ai/v1/billing/credit-plans/checkout?plan=starter) | $49 a month: 5,000 ready list rows a month and $49 of API credit |

## Links

* Monitoring: [specstream.ai/monitoring](https://specstream.ai/monitoring)
* Docs: [specstream.ai/docs](https://specstream.ai/docs)
* Prices: [specstream.ai/pricing](https://specstream.ai/pricing)

## Compare and switch

* Side by side: [SerpApi alternative](https://specstream.ai/alternatives/serpapi), [Exa alternative](https://specstream.ai/alternatives/exa), [Tavily alternative](https://specstream.ai/alternatives/tavily), [Firecrawl alternative](https://specstream.ai/alternatives/firecrawl)
* Scores and method on public benchmarks: [specstream.ai/benchmarks](https://specstream.ai/benchmarks)
* Live web search and page text inside Clay tables: [specstream.ai/integrations/clay](https://specstream.ai/integrations/clay)
* Current offers: [specstream.ai/deals](https://specstream.ai/deals)
* Every request ready to run in Postman: [SpecStream API collection](https://www.postman.com/specstream-9463290/specstream/collection/b1o0cmn/specstream-api)
* Monthly plans: Starter $49, Growth $199 and Scale $499, each fee paid back as API credit; Enterprise from $2,500 a month. Every new account starts with $2 of credit, no card: [specstream.ai/pricing](https://specstream.ai/pricing)

## License

MIT
