// Advisory RAM check via the SDK's assessModelFit, run before loadModel.
// Disk space is checkDiskSpace's job in model-fetch.cjs; this is memory only.
'use strict';

/**
 * `unknown` (unsupported engine, missing catalog metadata) is treated as "can't say" and never blocks a load. A failed or
 * unavailable assessment degrades the same way, not as a block.
 * @param {{ modelSrc: unknown, modelConfig?: object }[]} candidates
 * @param {(input: object) => Promise<object>} [assessModelFitFn] override for tests
 * @returns {Promise<{ ok: boolean, name?: string, message?: string }>}
 */
async function checkMemoryFit(candidates, assessModelFitFn) {
  if (!Array.isArray(candidates) || candidates.length === 0) return { ok: true };

  let assess = assessModelFitFn;
  if (!assess) {
    try {
      assess = require('@qvac/sdk').assessModelFit;
    } catch {
      return { ok: true };
    }
  }
  if (typeof assess !== 'function') return { ok: true };

  let result;
  try {
    result = await assess({ models: candidates });
  } catch {
    return { ok: true };
  }

  // Results carry no names; they come back in candidate order.
  const index = result?.models?.findIndex((m) => m.status === 'does-not-fit') ?? -1;
  if (index < 0) return { ok: true };
  const name = /** @type {any} */ (candidates[index]?.modelSrc)?.name ?? 'This model';
  const { reason } = result.models[index];
  return {
    ok: false,
    name,
    message: `${name} is unlikely to fit in memory${reason ? `: ${reason}` : ''}`,
  };
}

module.exports = { checkMemoryFit };
