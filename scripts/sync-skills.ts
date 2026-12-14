import { strFromU8, unzipSync } from 'fflate';
import { mkdir, writeFile } from 'node:fs/promises';
import { parse } from 'yaml';
import { z } from 'zod';

import type { Skill } from '../src/types/skills';

import { reposDownloadZipballArchive } from '../generated/api/github';

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
if (!GITHUB_TOKEN) throw new Error('GITHUB_TOKEN is required for sync:skills');

const REPOSITORY = 'agent-skills';
const SKILL_GROUPS = ['workflow', 'shared', 'packages'];
const SKILL_PATH = /^[^/]+\/skills\/([^/]+\/[^/]+)\/SKILL\.md$/;
const OUTPUT = new URL('../public/skills/', import.meta.url);
const metadataSchema = z.object({
  name: z.string().trim().min(1),
  description: z.string().trim().min(1)
});

const reposDownloadZipballArchiveResponse = await reposDownloadZipballArchive({
  path: { owner: 'siberiacancode', repo: REPOSITORY, ref: 'main' },
  config: {
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      'User-Agent': 'juniors-bootcamp-portal-sync-skills'
    },
    parse: 'arrayBuffer'
  }
});

const archiveData: unknown = reposDownloadZipballArchiveResponse.data;

if (!(archiveData instanceof ArrayBuffer))
  throw new TypeError('GitHub response is not a ZIP archive');

const files = unzipSync(new Uint8Array(archiveData), {
  filter: (file) => SKILL_PATH.test(file.name) && SKILL_GROUPS.includes(file.name.split('/')[2])
});

const paths = Object.keys(files).sort();
const skills: Skill[] = SKILL_GROUPS.flatMap((group) =>
  paths.filter((path) => path.split('/')[2] === group)
).map((path) => {
  const key = SKILL_PATH.exec(path)![1];
  const frontmatter = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(
    strFromU8(files[path])
  );
  if (!frontmatter) throw new Error(`Missing frontmatter in ${path}`);

  const metadata = metadataSchema.safeParse(parse(frontmatter[1]));
  if (!metadata.success) throw new Error(`Invalid metadata in ${path}: ${metadata.error.message}`);

  return {
    key,
    command: `/${metadata.data.name}`,
    description: metadata.data.description,
    url: `https://github.com/siberiacancode/${REPOSITORY}/blob/main/skills/${key.split('/').map(encodeURIComponent).join('/')}/SKILL.md`
  };
});

if (!skills.length) throw new Error('No skills found in the repository archive');

await mkdir(OUTPUT, { recursive: true });
await writeFile(new URL('skills.json', OUTPUT), `${JSON.stringify(skills, null, 2)}\n`);
process.stdout.write(`Skills updated: ${skills.length}\n`);
