import { SparklesIcon } from 'lucide-react';

import type { Skill } from '@/types';

import { skillsSource } from '@/lib/source';

import { OTHER_SKILLS_GROUP, SKILL_GROUPS } from '../../_constants';

const getSkill = (
  skill: Skill,
  icon: React.ComponentType<{ className?: string }> = SparklesIcon,
  descriptionPath?: string
) => ({
  ...skill,
  url: skillsSource.getPage(skill.key.split('/'))?.url ?? skill.url,
  descriptionPath,
  icon,
  angle: [...skill.key].reduce((value, char) => (value * 37 + char.charCodeAt(0)) % 360, 0)
});

export const getSkillGroups = (catalog: Skill[]) => {
  const remaining = new Map(catalog.map((skill) => [skill.key, skill]));

  const groups = Object.values(SKILL_GROUPS).map(({ skills, ...group }) => {
    const items = skills.flatMap(({ key, icon }) => {
      const skill = remaining.get(key);
      if (!skill) return [];

      remaining.delete(key);
      return [getSkill(skill, icon, `page.skills.${key}.description` as MessagePath)];
    });

    return { ...group, items, recommended: items.find(({ key }) => key === skills[0].key) };
  });

  if (!remaining.size) return groups;

  return [
    ...groups,
    {
      ...OTHER_SKILLS_GROUP,
      items: Array.from(remaining.values(), (skill) => getSkill(skill)),
      recommended: undefined
    }
  ];
};
