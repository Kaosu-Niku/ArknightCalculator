import fs from 'node:fs';

const attackTypes = JSON.parse(fs.readFileSync(
  new URL('../src/model/branchAttackTypes.json', import.meta.url), 'utf8'
));

export const findUnmappedBranches = (characters, uniequip) => {
  const missing = new Map();
  for (const [id, member] of Object.entries(characters)) {
    const branch = member.subProfessionId;
    if (!id.startsWith('char_') || !branch || Object.hasOwn(attackTypes, branch)) continue;
    if (!missing.has(branch)) {
      missing.set(branch, {
        id: branch,
        name: uniequip.subProfDict?.[branch]?.subProfessionName ?? branch,
        members: [],
      });
    }
    missing.get(branch).members.push(member.name ?? id);
  }
  return [...missing.values()];
};
