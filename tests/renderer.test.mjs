import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {createHash} from 'node:crypto';

const source = readFileSync(new URL('../print.js', import.meta.url), 'utf8');
const engine = runInNewContext(source + ';ColorBath');
const fixtures = [
  [1, 'fea3588d32c6eab1ec02aeb59d510a66fb5ccdf5f466e09e823c94c60bc25914'],
  [2, 'c7531a4d7059315db2966b557d9f7ea7277fee72a3ea9ba6667c39875ca0332e']
];
for (const [version, digest] of fixtures) {
  test('Recipe version ' + version + ' replays the reference sheet and detail', () => {
    const settings = {...engine.recipe(17, version), version};
    const render = engine.renderer(17, settings, 80, 100);
    const sheet = new Uint8ClampedArray(80 * 100 * 4);
    render(sheet, 0, 100);
    assert.equal(createHash('sha256').update(sheet).digest('hex'), digest);
    const patch = new Uint8ClampedArray(7 * 9 * 4);
    render(patch, 12, 9, 21, 7);
    for (let row = 0; row < 9; row++) {
      const start = ((row + 12) * 80 + 21) * 4;
      assert.deepEqual(patch.slice(row * 28, (row + 1) * 28), sheet.slice(start, start + 28));
    }
  });
}
