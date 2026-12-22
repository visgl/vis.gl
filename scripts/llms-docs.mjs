import {readdir, readFile, stat, writeFile} from 'node:fs/promises';
import path from 'node:path';

const SITE_URL = 'https://vis.gl';

/** Lists the generated Markdown pages and llms.txt indexes under a directory. */
async function listMarkdownFiles(directory) {
  const entries = await readdir(directory, {recursive: true, withFileTypes: true});
  return entries
    .filter(entry => entry.isFile() && (entry.name.endsWith('.md') || entry.name === 'llms.txt'))
    .map(entry => path.join(entry.parentPath, entry.name));
}

async function isFile(filePath) {
  try {
    return (await stat(filePath)).isFile();
  } catch {
    return false;
  }
}

/**
 * Rewrites `https://vis.gl/math.gl/math.gl/docs` to `https://vis.gl/math.gl/docs`.
 *
 * `@signalwire/docusaurus-plugin-llms-txt` 1.x prepends the site URL, base path included, to links
 * that already start with the base path. That breaks every page link of a site mounted on a subpath.
 * Returns the number of files changed.
 */
export async function removeDuplicatedMountPath(siteDirectory, mountPath) {
  let changedFiles = 0;
  for (const file of await listMarkdownFiles(siteDirectory)) {
    const original = await readFile(file, 'utf8');
    const repaired = original.replaceAll(
      `${SITE_URL}${mountPath}${mountPath}/`,
      `${SITE_URL}${mountPath}/`
    );
    if (repaired !== original) {
      await writeFile(file, repaired);
      changedFiles++;
    }
  }
  return changedFiles;
}

/** Adds the mounted projects to the root llms.txt, linking to their own llms.txt if they have one. */
export async function appendProjectIndex(outputDirectory, sites) {
  const indexPath = path.join(outputDirectory, 'llms.txt');
  if (!(await isFile(indexPath))) {
    return;
  }

  const lines = [];
  for (const {name, mountPath, description} of sites) {
    const hasIndex = await isFile(path.join(outputDirectory, mountPath, 'llms.txt'));
    const url = `${SITE_URL}${mountPath}/${hasIndex ? 'llms.txt' : ''}`;
    lines.push(`- [${name}](${url})${description ? `: ${description}` : ''}`);
  }
  const index = await readFile(indexPath, 'utf8');
  await writeFile(indexPath, `${index.trimEnd()}\n${lines.join('\n')}\n`);
}

/** Returns the output path a vis.gl link points to, or null if the link cannot be decoded. */
function getLinkTarget(outputDirectory, link) {
  try {
    return path
      .join(outputDirectory, decodeURIComponent(new URL(link).pathname))
      .replace(/\/$/, '');
  } catch {
    return null;
  }
}

/** Finds links from the Markdown docs to vis.gl pages that are not in the assembled output. */
export async function findBrokenLinks(outputDirectory) {
  const brokenLinks = [];
  for (const file of await listMarkdownFiles(outputDirectory)) {
    const prose = (await readFile(file, 'utf8'))
      .replace(/^(```|~~~)[\s\S]*?^\1/gm, '')
      .replace(/`[^`\n]*`/g, '');
    const links = new Set([...prose.matchAll(/\]\((https:\/\/vis\.gl\/[^)\s]*)/g)].map(m => m[1]));

    for (const link of links) {
      const target = getLinkTarget(outputDirectory, link);
      const candidates = target ? [target, `${target}.html`, path.join(target, 'index.html')] : [];
      const matches = await Promise.all(candidates.map(isFile));
      if (!matches.includes(true)) {
        brokenLinks.push({file: path.relative(outputDirectory, file), link});
      }
    }
  }
  return brokenLinks;
}
