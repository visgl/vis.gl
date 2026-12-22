import assert from 'node:assert/strict';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {appendProjectIndex, findBrokenLinks, removeDuplicatedMountPath} from './llms-docs.mjs';

async function makeOutput(t, files) {
  const directory = await mkdtemp(path.join(tmpdir(), 'visgl-llms-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  for (const [name, content] of Object.entries(files)) {
    await mkdir(path.dirname(path.join(directory, name)), {recursive: true});
    await writeFile(path.join(directory, name), content);
  }
  return directory;
}

test('removes the duplicated mount path from page links', async t => {
  const directory = await makeOutput(t, {
    'math.gl/docs.md':
      '[a](https://vis.gl/math.gl/math.gl/docs/a.md#top) [b](https://vis.gl/math.gl/docs/b.md)',
    'math.gl/docs/a.md': 'No links'
  });
  assert.equal(await removeDuplicatedMountPath(path.join(directory, 'math.gl'), '/math.gl'), 1);
  assert.equal(
    await readFile(path.join(directory, 'math.gl/docs.md'), 'utf8'),
    '[a](https://vis.gl/math.gl/docs/a.md#top) [b](https://vis.gl/math.gl/docs/b.md)'
  );
});

test('indexes mounted projects, preferring their own llms.txt', async t => {
  const directory = await makeOutput(t, {
    'llms.txt': '# vis.gl\n',
    'math.gl/llms.txt': '# math.gl\n'
  });
  await appendProjectIndex(directory, [
    {name: 'math.gl', mountPath: '/math.gl', description: 'Math.'},
    {name: 'dev-tools', mountPath: '/dev-tools'}
  ]);
  assert.equal(
    await readFile(path.join(directory, 'llms.txt'), 'utf8'),
    '# vis.gl\n- [math.gl](https://vis.gl/math.gl/llms.txt): Math.\n- [dev-tools](https://vis.gl/dev-tools/)\n'
  );
});

test('reports missing pages and ignores code, external links and clean URLs', async t => {
  const directory = await makeOutput(t, {
    'math.gl/docs.md': [
      '[page](https://vis.gl/math.gl/docs/a#top) [folder](https://vis.gl/math.gl/)',
      '[page with a slash](https://vis.gl/math.gl/docs/a/)',
      '[missing](https://vis.gl/math.gl/docs/b.md) [external](https://deck.gl/none)',
      '`[code](https://vis.gl/math.gl/c)`',
      '```',
      '[fenced](https://vis.gl/math.gl/d)',
      '```'
    ].join('\n'),
    'math.gl/docs/a.html': '',
    'math.gl/index.html': ''
  });
  assert.deepEqual(await findBrokenLinks(directory), [
    {file: 'math.gl/docs.md', link: 'https://vis.gl/math.gl/docs/b.md'}
  ]);
});

test('reports links that cannot be decoded instead of throwing', async t => {
  const directory = await makeOutput(t, {
    'math.gl/docs.md': '[bad](https://vis.gl/math.gl/docs/100%)'
  });
  assert.deepEqual(await findBrokenLinks(directory), [
    {file: 'math.gl/docs.md', link: 'https://vis.gl/math.gl/docs/100%'}
  ]);
});
