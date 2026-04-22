type SkillMetadata = {
  hermes?: {
    tags?: string[];
    related_skills?: string[];
  };
};

export type SkillFrontmatter = {
  name: string;
  description: string;
  version?: string;
  author?: string;
  license?: string;
  metadata?: SkillMetadata;
};

export type SkillModule = {
  frontmatter: SkillFrontmatter;
  Content: unknown;
};

const skillModules = import.meta.glob<SkillModule>('../../skills/*/SKILL.md', {
  eager: true,
});

export type Skill = {
  slug: string;
  mg: number;
  mgLabel: string;
  name: string;
  description: string;
  profile: string;
  adherence: number;
  flexibility: number;
  invocation: string;
  installCmd: string;
  tags: string[];
  relatedSkills: string[];
  frontmatter: SkillFrontmatter;
  Content: unknown;
};

const PROFILES: Record<string, { label: string; adherence: number; flexibility: number }> = {
  '5': { label: 'exploration', adherence: 0.1, flexibility: 0.9 },
  '7.5': { label: 'guidance', adherence: 0.25, flexibility: 0.75 },
  '10': { label: 'balanced', adherence: 0.5, flexibility: 0.5 },
  '12.5': { label: 'high-adherence', adherence: 0.7, flexibility: 0.3 },
  '15': { label: 'near-strict', adherence: 0.85, flexibility: 0.15 },
  '20': { label: 'strict', adherence: 0.95, flexibility: 0.05 },
  '30': { label: 'literal', adherence: 1.0, flexibility: 0.0 },
};

function parseSlug(path: string): { slug: string; mgStr: string; mg: number } {
  const match = path.match(/\/(adderall-([\d.]+)mg)\/SKILL\.md$/);
  if (!match) {
    return { slug: '', mgStr: '0', mg: 0 };
  }
  return { slug: match[1], mgStr: match[2], mg: parseFloat(match[2]) };
}

export function formatMg(mg: number): string {
  const n = mg % 1 === 0 ? String(Math.round(mg)) : mg.toFixed(1);
  return `${n} mg`;
}

export const allSkills: Skill[] = Object.entries(skillModules)
  .map(([path, mod]) => {
    const { slug, mgStr, mg } = parseSlug(path);
    const profile = PROFILES[mgStr] ?? { label: 'custom', adherence: 0, flexibility: 0 };
    const fm = mod.frontmatter;
    return {
      slug,
      mg,
      mgLabel: formatMg(mg),
      name: fm.name,
      description: fm.description,
      profile: profile.label,
      adherence: profile.adherence,
      flexibility: profile.flexibility,
      invocation: `/${fm.name} /<target-skill> <task>`,
      installCmd: 'npx adderall install all',
      tags: fm.metadata?.hermes?.tags ?? [],
      relatedSkills: fm.metadata?.hermes?.related_skills ?? [],
      frontmatter: fm,
      Content: mod.Content,
    };
  })
  .filter((s) => s.slug !== '')
  .sort((a, b) => a.mg - b.mg);

export function getSkillBySlug(slug: string): Skill | undefined {
  return allSkills.find((s) => s.slug === slug);
}

export function buildSearchBlob(skill: Skill): string {
  return [
    skill.slug,
    skill.mgLabel,
    skill.name,
    skill.description,
    skill.profile,
    ...skill.tags,
    ...skill.relatedSkills,
  ]
    .join(' ')
    .toLowerCase();
}
