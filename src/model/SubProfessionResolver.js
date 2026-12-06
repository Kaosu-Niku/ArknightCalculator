import { Converter } from 'opencc-js';
import attackTypes from './branchAttackTypes.json';

const toTraditional = Converter({ from: 'cn', to: 'tw' });
const positions = { MELEE: '地面', RANGED: '高台', ALL: '通用' };

const SubProfessionResolverModel = {
  buildIndex: (uniequipData) => Object.fromEntries(
    Object.entries(uniequipData.subProfDict ?? {}).map(([id, branch]) => [id, {
      chineseName: toTraditional(branch.subProfessionName || id),
      attackType: attackTypes[id] ?? '物理',
    }])
  ),

  resolve: (member, branchIndex = {}) => ({
    chineseName: member.subProfessionId,
    attackType: attackTypes[member.subProfessionId] ?? '物理',
    ...branchIndex[member.subProfessionId],
    position: positions[member.position] ?? member.position ?? '通用',
  }),
};

export default SubProfessionResolverModel;
