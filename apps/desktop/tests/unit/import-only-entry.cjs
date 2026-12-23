'use strict';

const test = require('brittle');
const fs = require('node:fs');

const { importOnlyEntry } = require('../../shared/portable-lesson-imports.cjs');

test('import-only-entry - finds a dependency that require.resolve cannot', (t) => {
  t.exception(() => require.resolve('@qvac/rag'), 'the package has no CommonJS entry');
  const entry = importOnlyEntry('@qvac/rag');
  t.ok(entry && fs.existsSync(entry), 'its import entry is found');
});

test('import-only-entry - ignores subpaths and unknown names', (t) => {
  t.is(importOnlyEntry('@qvac/rag/errors'), null);
  t.is(importOnlyEntry('not-installed-package'), null);
});
