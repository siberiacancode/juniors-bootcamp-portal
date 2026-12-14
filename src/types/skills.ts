export interface Skill {
  command: string;
  description: string;
  key: string;
  url: string;
}

export interface SkillGroup {
  id: string;
  items: Skill[];
  title: string;
}
