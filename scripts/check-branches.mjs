import fs from 'node:fs';
import { findUnmappedBranches } from './branch-coverage.mjs';

const readData = file => JSON.parse(fs.readFileSync(
  new URL(`../public/json/${file}`, import.meta.url), 'utf8'
));
const missing = findUnmappedBranches(readData('character_table.json'), readData('uniequip_table.json'));
if (!missing.length) {
  console.log('All local character branches have explicit attack types.');
}
for (const branch of missing) {
  console.warn(`Unmapped branch: ${branch.id} (${branch.name}); default: physical; operators: ${branch.members.join(', ')}`);
}
