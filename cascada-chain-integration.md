# Cascada chain integration

## Runtime decisions

Replace `data` with the resolver's `Chain`. Remove the legacy data operations and method registry, and rewrite their callers and tests to use resolver semantics. This phase uses `export` for outgoing data and `snapshot()` for script reads. Direct lookup replaces `snapshot()` when `data` and `var` are unified.

Share one `Execution` per `RenderState`. Pass `op = { execution, errorContext }` from the source operation and route fatal errors to the render. Issue mutations and observations from the current command buffer in source order. Independent observations between mutations can finish in any order. Each sees the state at its own command position.

| Operation | Resolver API |
| --- | --- |
| Declare, assign, delete | `new Chain({}, op)`, `assignPath(chain, path, value, op)`, `deletePath(chain, path, op)`. An empty path selects the root. |
| Call a method | Use `run(chain, path, method, args, op, { mutationScopeDepth, repair: false })` for supported Array, String, record, and class methods. An unmarked call observes with `mutationScopeDepth` set to `undefined`. Side effects require `!` at the intended prefix. Extend the parser to accept `d.items!.push(1, 2)`, which uses depth `1` and appends both items. |
| Snapshot | `export(chain, [], op)` captures the root at the command's position. Any reachable poison becomes the snapshot result. Final data delivery exports at completion. |
| Guard rollback | Save the root with `capturePath(chain, [], op)` and restore that holder on rollback. |

`import(value, op)` protects JS-owned managed data through copy-on-write. JS treats admitted originals as read-only. `export` detaches managed records and arrays and preserves the identity of observation-only external leaves.

### Poison and diagnostics

- **Assigned value.** The latest assignment wins, including a resolver `PoisonError`. `repairPath` leaves a stored poison value in place. Assigning `d.bad = 42` replaces it. An ordinary JS `Error` supplied as data is healthy.
- **Poisoned path.** `poisonPath` retains the first cause at that location. Repair or replace a flagged `d.x` before writing `d.x.y`. `repairPath` clears only the selected flag and exposes the retained value. Assigning to `d.x` replaces its value and clears its flag. Healthy siblings remain accessible.
- **`d.isError()`** maps to `hasError(chain, [], op)`, which checks the whole data tree. The resolver's `isPoisoned(chain, path, op)` checks the selected value and path status without scanning descendants.
- **`d.getErrors()`** replaces `d.getError()` for `data` and maps to `getErrors(chain, [], op)`. It returns `null`, the single original poison error, or a `CompoundPoisonError` whose `.errors` contains the distinct errors present at that command position. Both diagnostics may complete asynchronously.

## Repository

- Finish the resolver in `cascada-chain-resolution`. Import it at `packages/chain-resolution/` with its `package.json`, public entry point, and tests.
- Commit the work intended for `main` and retain divergent branches separately. Keep the full-history `git subtree add` merge on Cascada's `master` to preserve commit IDs.
- Ship the resolver with the packed Node, browser, and precompiled entry points.
