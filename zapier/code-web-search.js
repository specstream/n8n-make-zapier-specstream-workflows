// Code by Zapier (JavaScript): search the live web with SpecStream.
// Input Data: q (the question, mapped from your trigger) and key (your SpecStream API key).
// Output: answer, answer_page, and sources_text with the top 5 sources, ready for Slack, Gmail or a sheet.
// One fast search: $1 per 1,000.
const params = new URLSearchParams({ q: inputData.q, speed: "fast" });
const response = await fetch(`https://api.specstream.ai/v1/web-search?${params}`, {
  headers: { Authorization: `Bearer ${inputData.key}` },
});
const body = await response.json();
if (!response.ok) throw new Error(body.error ? body.error.message : `SpecStream answered HTTP ${response.status}`);
const data = body.data || {};
const sources = (data.sources || []).slice(0, 5);
return {
  answer: data.answer ? data.answer.value : "",
  answer_page: data.answer ? data.answer.page : "",
  sources_text: sources.map((s) => `${s.title} ${s.url}`).join("\n"),
  first_url: sources.length ? sources[0].url : "",
};
