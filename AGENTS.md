# Game Data Updates

After pulling or changing local game JSON files, run `npm run data:branches`.
Report any unmapped branch IDs, names and affected operators to the user.
Unmapped branches intentionally default to physical damage; do not infer attack
types from professions or descriptions. Add explicit mappings to
`src/model/branchAttackTypes.json` only after the user confirms their types.
