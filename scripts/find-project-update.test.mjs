import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';

import {findProjectUpdate} from './find-project-update.mjs';

/** Stands in for npm and GitHub, with math.gl 5.0.7 as the latest release. */
function createApi(overrides = {}) {
  const branches = {'5.0-release': 'aaa', '4.1-release': 'bbb', master: 'ccc'};
  return {
    getLatestVersion: async () => '5.0.7',
    getBranchCommit: async (_project, branch) => branches[branch] ?? null,
    includesTag: async () => true,
    ...overrides
  };
}

const releaseSite = {name: 'math.gl', npmPackage: '@math.gl/core'};

test('follows the release branch of the latest npm version', async () => {
  assert.deepEqual(await findProjectUpdate(releaseSite, createApi()), {
    branch: '5.0-release',
    commit: 'aaa'
  });
});

test('follows a fixed branch without asking npm', async () => {
  const api = createApi({getLatestVersion: () => assert.fail('npm must not be used')});
  assert.deepEqual(await findProjectUpdate({name: 'tangram.gl', branch: 'master'}, api), {
    branch: 'master',
    commit: 'ccc'
  });
});

test('fails when the release branch does not exist', async () => {
  const api = createApi({getLatestVersion: async () => '5.1.0'});
  await assert.rejects(findProjectUpdate(releaseSite, api), /no 5\.1-release branch/);
});

test('fails when the release branch lacks the latest release', async () => {
  const checked = [];
  const api = createApi({
    includesTag: async (...args) => {
      checked.push(args);
      return false;
    }
  });
  await assert.rejects(findProjectUpdate(releaseSite, api), /does not include v5\.0\.7/);
  assert.deepEqual(checked, [['math.gl', 'v5.0.7', 'aaa']]);
});

test('every project site says which branch to follow', async () => {
  const {sites} = JSON.parse(
    await readFile(new URL('../project-sites.json', import.meta.url), 'utf8')
  );
  for (const site of sites) {
    assert.ok(Boolean(site.npmPackage) !== Boolean(site.branch), site.name);
  }
});
