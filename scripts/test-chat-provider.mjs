import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';

const require = createRequire(import.meta.url);
const ts = require('typescript');
const { outputText } = ts.transpileModule(readFileSync(new URL('../src/lib/ai/chat-provider.ts', import.meta.url), 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
});
const exports = {};
vm.runInNewContext(outputText, { exports, process: { env: {} } });
const { resolveChatProvider } = exports;

test('with no variables the default is OpenAI, and it is not ready without a key', () => {
  const config = resolveChatProvider({});
  assert.equal(config.provider, 'openai');
  assert.equal(config.api, 'responses');
  assert.equal(config.model, 'gpt-5-nano');
  assert.equal(config.ready, false);
  assert.equal(resolveChatProvider({ OPENAI_API_KEY: 'k' }).ready, true);
});

test('a Moonshot key selects Kimi with thinking off, as before', () => {
  const config = resolveChatProvider({ MOONSHOT_API_KEY: 'k' });
  assert.equal(config.provider, 'kimi');
  assert.equal(config.api, 'chat-completions');
  assert.equal(config.baseURL, 'https://api.moonshot.ai/v1');
  assert.equal(config.model, 'kimi-k2.6');
  assert.deepEqual(JSON.parse(JSON.stringify(config.extraParams)), { thinking: { type: 'disabled' } });
  assert.equal(config.ready, true);
  assert.equal(resolveChatProvider({ KIMI_API_KEY: 'k', KIMI_MODEL: 'kimi-x' }).model, 'kimi-x');
});

test('CHAT_PROVIDER wins over auto-detection', () => {
  assert.equal(resolveChatProvider({ CHAT_PROVIDER: 'openai', MOONSHOT_API_KEY: 'k' }).provider, 'openai');
  assert.equal(resolveChatProvider({ CHAT_PROVIDER: ' Kimi ' }).provider, 'kimi');
  assert.equal(resolveChatProvider({ CHAT_PROVIDER: 'custom', CHAT_BASE_URL: 'https://x.test/v1', CHAT_MODEL: 'm' }).provider, 'compatible');
});

test('an OpenAI-compatible endpoint needs a base URL and a model', () => {
  const config = resolveChatProvider({ CHAT_BASE_URL: 'https://gateway.test/v1', CHAT_MODEL: 'gemma', CHAT_API_KEY: 'k', CHAT_MAX_TOKENS: '400' });
  assert.equal(config.provider, 'compatible');
  assert.equal(config.api, 'chat-completions');
  assert.equal(config.apiKey, 'k');
  assert.equal(config.maxTokens, 400);
  assert.equal(config.extraParams, undefined);
  assert.equal(config.ready, true);
  assert.equal(resolveChatProvider({ CHAT_BASE_URL: 'https://gateway.test/v1' }).ready, false);
  assert.equal(resolveChatProvider({ CHAT_PROVIDER: 'compatible', CHAT_MODEL: 'm' }).ready, false);
  assert.equal(resolveChatProvider({ CHAT_BASE_URL: 'https://gateway.test/v1', CHAT_MODEL: 'm', CHAT_MAX_TOKENS: 'abc' }).maxTokens, 900);
});
