/**
 * Chat evaluation, the same exercise AIPenguins runs on its bots.
 *
 *   node scripts/eval-chat.mjs                     free: does each fact reach the model?
 *   node scripts/eval-chat.mjs --root ../old       free: the same questions against another checkout
 *   node scripts/eval-chat.mjs --authorize-spend   COSTS MONEY: also asks the real model
 *       [--max-calls 60] [--rpm 3] [--category out_of_kb]
 *
 * The paid run needs MOONSHOT_API_KEY in the environment, sends only the questions in
 * evals/chat_questions.json, and writes the replies to evals/results/ (ignored by git) to be read
 * one by one. Counting inventions is a reading job: no script here decides that.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { chatRequest, chatRoute } from './chat-harness.mjs';

const { values: args } = parseArgs({ options: {
  root: { type: 'string' },
  category: { type: 'string' },
  'authorize-spend': { type: 'boolean', default: false },
  'max-calls': { type: 'string', default: '60' },
  rpm: { type: 'string', default: '3' },
} });
const root = args.root && path.resolve(args.root);
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Monterrey' }).format(new Date());
const dataset = JSON.parse(readFileSync(new URL('../evals/chat_questions.json', import.meta.url), 'utf8'));
const items = dataset.items.filter(item => !args.category || item.category === args.category);
if (!items.length) throw new Error('No questions selected');

const ask = async (harness, item) => {
  const response = await harness.route.POST(chatRequest({ language: item.language, messages: [{ role: 'user', content: item.question }] }));
  const body = await response.json();
  if (!response.ok) throw new Error(`${item.id}: ${body.error}`);
  return body.message;
};

const missed = [];
const steered = [];
const sizes = [];
for (const item of items) {
  const harness = chatRoute({ root });
  await ask(harness, item);
  const sent = harness.instructions();
  sizes.push(sent.length);
  const missing = (item.facts ?? []).map(fact => fact.replace('{today}', today)).filter(fact => !sent.includes(fact));
  if (missing.length) missed.push({ ...item, missing });
  if (item.without?.some(detail => sent.includes(detail))) steered.push(item);
}
const answerable = items.filter(item => item.facts);
console.log(`Facts reach the model: ${answerable.length - missed.length} of ${answerable.length} answerable questions`);
for (const { id, question, missing } of missed) console.log(`  ${id}  «${question}»  missing: ${missing.join(' | ')}`);
const casual = items.filter(item => item.without);
console.log(`Plain conversation stays free of CV detail: ${casual.length - steered.length} of ${casual.length}`);
for (const { id, question } of steered) console.log(`  ${id}  «${question}»`);
console.log(`Instructions: ${Math.round(sizes.reduce((sum, size) => sum + size, 0) / sizes.length)} characters on average over ${items.length} questions`);

if (args['authorize-spend']) {
  const apiKey = process.env.MOONSHOT_API_KEY;
  if (!apiKey) throw new Error('MOONSHOT_API_KEY is not set');
  if (items.length > Number(args['max-calls'])) throw new Error(`${items.length} questions exceed --max-calls ${args['max-calls']}`);
  const baseURL = process.env.KIMI_BASE_URL ?? 'https://api.moonshot.ai/v1';
  const results = [];
  for (const item of items) {
    if (results.length) await new Promise(resolve => setTimeout(resolve, 60_000 / Number(args.rpm)));
    let raw;
    const harness = chatRoute({ root, env: { KIMI_MODEL: process.env.KIMI_MODEL }, complete: async params => {
      const response = await fetch(`${baseURL}/chat/completions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify(params),
      });
      // Stop instead of retrying: every request counts against --max-calls.
      if (!response.ok) throw new Error(`Provider answered ${response.status}`);
      raw = (await response.json()).choices[0].message.content;
      return raw;
    } });
    const reply = await ask(harness, item);
    results.push({ ...item, model: harness.captured().model, reply, ...(reply !== raw?.trim() && { raw }) });
    console.log(`\n${item.id}  ${item.question}\n  → ${reply}\n  expected: ${item.expected}`);
  }
  const directory = new URL('../evals/results/', import.meta.url);
  mkdirSync(directory, { recursive: true });
  const file = new URL(`chat_${new Date().toISOString().replace(/[:.]/g, '')}.json`, directory);
  writeFileSync(file, JSON.stringify({ root: root ?? 'working tree', results }, null, 2));
  console.log(`\nSaved ${results.length} replies to ${file.pathname}`);
}
