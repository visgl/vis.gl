import {spawnSync} from 'node:child_process';
import {appendFile, readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Fetches JSON, and throws if the request fails. */
async function fetchJson(url, headers = {}) {
  const response = await fetch(url, {headers});
  if (!response.ok) {
    throw new Error(`${url} returned ${response.status}`);
  }
  return response.json();
}

/** Returns the version that npm installs by default. */
async function getLatestVersion(npmPackage) {
  const {version} = await fetchJson(`https://registry.npmjs.org/${npmPackage}/latest`);
  return version;
}

/** Returns the newest commit of a branch, or null if the branch does not exist. */
async function getBranchCommit(project, branch) {
  const url = `https://github.com/visgl/${project}.git`;
  const {status, stdout} = spawnSync('git', ['ls-remote', url, `refs/heads/${branch}`], {
    encoding: 'utf8'
  });
  if (status !== 0) {
    throw new Error(`Could not read the branches of ${url}`);
  }
  return stdout.split('\t')[0] || null;
}

/** Checks that a commit includes everything in a tag. */
async function includesTag(project, tag, commit) {
  const token = process.env.GH_TOKEN;
  const {behind_by: missingCommits} = await fetchJson(
    `https://api.github.com/repos/visgl/${project}/compare/${tag}...${commit}`,
    token ? {authorization: `Bearer ${token}`} : {}
  );
  return missingCommits === 0;
}

/**
 * Finds the branch and commit that a project's docs should be built from.
 *
 * A site with an `npmPackage` follows the release branch of the latest npm version, such as
 * `5.0-release`, so patches to older releases are ignored. Other sites name their `branch`.
 */
export async function findProjectUpdate(
  site,
  api = {getLatestVersion, getBranchCommit, includesTag}
) {
  const {name, npmPackage, branch: fixedBranch} = site;
  if (Boolean(npmPackage) === Boolean(fixedBranch)) {
    throw new Error(`${name} must have either an npmPackage or a branch in project-sites.json`);
  }

  const version = npmPackage && (await api.getLatestVersion(npmPackage));
  const branch = fixedBranch ?? `${version.match(/^\d+\.\d+/)[0]}-release`;
  const commit = await api.getBranchCommit(name, branch);
  if (!commit) {
    throw new Error(`${name} has no ${branch} branch`);
  }
  if (version && !(await api.includesTag(name, `v${version}`, commit))) {
    throw new Error(`${branch} of ${name} does not include v${version}, the latest release on npm`);
  }
  return {branch, commit};
}

async function main() {
  const {sites} = JSON.parse(
    await readFile(path.join(repositoryRoot, 'project-sites.json'), 'utf8')
  );
  const name = process.argv[2];
  const site = sites.find(candidate => candidate.name === name);
  if (!site) {
    throw new Error(`Unknown project: ${name}. Use one of: ${sites.map(s => s.name).join(', ')}`);
  }

  const {branch, commit} = await findProjectUpdate(site);
  console.log(`${name} docs come from ${branch} at ${commit}`);
  if (process.env.GITHUB_OUTPUT) {
    await appendFile(process.env.GITHUB_OUTPUT, `branch=${branch}\ncommit=${commit}\n`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => {
    console.error(process.env.GITHUB_ACTIONS ? `::error::${error.message}` : error.message);
    process.exitCode = 1;
  });
}
