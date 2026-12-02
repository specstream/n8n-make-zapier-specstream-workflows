// Code by Zapier (JavaScript): the rows of a SpecStream list your account has not had yet.
// Put it after "Schedule by Zapier" (every week) and before Slack, Gmail, a sheet or your CRM.
// Input Data: page (a list path such as /data/funded-startups), max_cents (the most this run may cost) and key.
// A row costs 5 cents the first time your account takes it. Rows you already had come again free.
const params = new URLSearchParams({ page: inputData.page, new_only: "true", limit: "100", max_cents: inputData.max_cents || "500" });
const response = await fetch(`https://api.specstream.ai/v1/data/lists/rows?${params}`, {
  headers: { Authorization: `Bearer ${inputData.key}` },
});
const body = await response.json();
if (!response.ok) throw new Error(body.error ? body.error.message : `SpecStream answered HTTP ${response.status}`);
const rows = (body.rows || []).map((row) => (Array.isArray(row) ? Object.fromEntries(body.columns.map((c, i) => [c, row[i]])) : row));
// An array returns one Zapier item per row, so the next steps run once for each new row.
return rows.map(({ _id, _date, ...row }) => row);
