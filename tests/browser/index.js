const cascada = await import('./cascada-entry.js');
const compiler = await import('../../src/compiler/compiler.js');
const parser = await import('../../src/language/parser.js');
const lexer = await import('../../src/language/lexer.js');
const runtime = await import('../../src/runtime/runtime.js');
const lib = await import('../../src/lib.js');
const nodes = await import('../../src/language/nodes.js');

window.cascada = {...cascada, compiler, parser, lexer, runtime, lib, nodes};
window.nunjucks = window.cascada;
window.cascada.testing = true;
mocha.setup({
  ui: 'bdd',
  reporter: window.ConsoleReporter
});
mocha.checkLeaks();

await import('../util.js');
await import('../api.js');
await import('../pasync/calls.js');
await import('../pasync/conditional.js');
await import('../pasync/custom.js');
await import('../pasync/expressions.js');
await import('../pasync/loader.js');
await import('../pasync/loops.js');
await import('../pasync/macros.js');
await import('../pasync/race.js');
await import('../pasync/setblock.js');
await import('../pasync/structures.js');
await import('../lexer.js');
await import('../loader.js');
await import('../loader-acquisition.js');
await import('../loader-composition.js');
await import('../loader-cache-policy.js');
await import('../loader-events.js');
await import('../loader-listeners.js');
await import('../loader-lifecycle.js');
await import('../loader-not-found.js');
await import('../loader-origin-runtime.js');
await import('../loader-origin-api.js');
await import('../web-loader-relative.js');
await import('../parser.js');
await import('../compiler.js');
await import('../runtime.js');
await import('../filters.js');
await import('../globals.js');
await import('../jinja-compat.js');
await import('../tests.js');

await import('../pasync/shared-iterables.js');

window.cascadaBrowserTestsLoaded = true;
