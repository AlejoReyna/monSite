import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const ts = require('typescript');
const here = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/**
 * Compiles only the chat modules in memory, following their own imports: no Next build, no server.
 * `root` may point at another checkout, so the same questions can be asked of an older version.
 */
export function chatModules(root = here, { stubs = {}, globals = {} } = {}) {
  const cache = new Map();
  function load(relativePath) {
    if (cache.has(relativePath)) return cache.get(relativePath);
    const exports = {};
    cache.set(relativePath, exports);
    const { outputText } = ts.transpileModule(readFileSync(path.join(root, relativePath), 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
    });
    vm.runInNewContext(outputText, {
      exports,
      require(name) {
        if (name in stubs) return stubs[name];
        if (name.startsWith('@/')) return load(`src/${name.slice(2)}.ts`);
        if (name.startsWith('.')) return load(`${path.posix.join(path.posix.dirname(relativePath), name)}.ts`);
        throw new Error(`Unexpected import: ${name}`);
      },
      Response, ReadableStream, TextEncoder, TextDecoder, Date, console,
      ...globals,
    });
    return exports;
  }
  return load;
}

const MOCK_CHUNKS = ['A grounded ', 'reply.'];

/** The real /api/chat route with a stand-in provider. `complete(params)` may answer for the model. */
export function chatRoute({ root, provider = 'kimi', chunks = MOCK_CHUNKS, complete, env = {} } = {}) {
  let captured;
  class MockResponse extends Response {
    cookies = { set() {} };
    static json(body, options) { return new MockResponse(JSON.stringify(body), options); }
  }
  class MockClient {
    responses = { create: async params => {
      captured = params;
      return { output_text: complete ? await complete(params) : chunks.join('') };
    } };
    chat = { completions: { create: async params => {
      captured = params;
      const parts = complete ? [await complete(params)] : chunks;
      if (!params.stream) return { choices: [{ message: { content: parts.join('') } }] };
      return {
        controller: { abort() {} },
        async *[Symbol.asyncIterator]() { for (const content of parts) yield { choices: [{ delta: { content } }] }; },
      };
    } } };
  }
  const load = chatModules(root, {
    stubs: {
      'next/server': { NextResponse: MockResponse },
      'next/headers': { cookies: async () => ({ get: () => undefined }) },
      openai: MockClient,
    },
    globals: { process: { env: { CHAT_PROVIDER: provider, OPENAI_API_KEY: 'test-only', MOONSHOT_API_KEY: 'test-only', ...env } } },
  });
  const route = load('src/app/api/chat/route.ts');
  return {
    route,
    captured: () => captured,
    /** The instructions the provider actually received. */
    instructions: () => captured?.instructions ?? captured?.messages?.[0]?.content,
  };
}

export const chatRequest = body => ({ json: async () => body, headers: new Headers() });
