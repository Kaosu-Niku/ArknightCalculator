import { resolveSkillAttackType } from '../subProfessionCombatRules';
import SubProfessionResolverModel from '../SubProfessionResolver';

describe('sub-profession combat rules', () => {
  test('branch metadata comes from local game data and known attack types stay explicit', () => {
    const index = SubProfessionResolverModel.buildIndex({ subProfDict: {
      funnel: { subProfessionName: '驭械术师' },
      incantationmedic: { subProfessionName: '咒愈师' },
    } });
    expect(SubProfessionResolverModel.resolve({ subProfessionId: 'funnel', position: 'RANGED' }, index))
      .toEqual({ chineseName: '馭械術師', attackType: '法術', position: '高台' });
    expect(SubProfessionResolverModel.resolve({ subProfessionId: 'incantationmedic', position: 'RANGED' }, index).attackType)
      .toBe('法術');
  });

  test('new branches default to physical damage without interpreting profession or description', () => {
    const member = {
      subProfessionId: 'future_branch', position: 'MELEE', profession: 'MEDIC',
      description: '攻击造成法术伤害',
    };
    const index = SubProfessionResolverModel.buildIndex({ subProfDict: {
      future_branch: { subProfessionName: '新分支' },
    } });
    expect(SubProfessionResolverModel.resolve(member, index))
      .toEqual({ chineseName: '新分支', attackType: '物理', position: '地面' });
    expect(SubProfessionResolverModel.resolve(member, {}))
      .toEqual({ chineseName: 'future_branch', attackType: '物理', position: '地面' });
  });

  test('arts protectors always deal arts damage during skills', () => {
    expect(resolveSkillAttackType({
      subProfessionId: 'artsprotector',
      baseAttackType: '物理',
      skillAttackType: '物理',
      streamAttackType: null,
    })).toBe('法術');
  });

  test('abjurers only heal during skills', () => {
    expect(resolveSkillAttackType({
      subProfessionId: 'blessing',
      baseAttackType: '法術',
      skillAttackType: '法術',
      streamAttackType: '物理',
    })).toBe('治療');
  });

  test('incantation medics retain their arts damage type', () => {
    expect(resolveSkillAttackType({
      subProfessionId: 'incantationmedic',
      baseAttackType: '法術',
      skillAttackType: null,
      streamAttackType: null,
    })).toBe('法術');
  });

  test('ordinary branches still honor skill and extra-stream overrides', () => {
    expect(resolveSkillAttackType({
      subProfessionId: 'corecaster',
      baseAttackType: '法術',
      skillAttackType: '不攻擊',
      streamAttackType: null,
    })).toBe('不攻擊');
    expect(resolveSkillAttackType({
      subProfessionId: 'corecaster',
      baseAttackType: '法術',
      skillAttackType: null,
      streamAttackType: '物理',
    })).toBe('物理');
  });
});
