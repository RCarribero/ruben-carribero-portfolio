import { z } from 'zod';

export const ExperienceSchema = z.object({
  order: z.number(),
  company: z.string(),
  role: z.string(),
  role_en: z.string(),
  location: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  description: z.string(),
  description_en: z.string(),
  technologies: z.array(z.string()),
});

export const ProjectSchema = z.object({
  order: z.number(),
  title: z.string(),
  title_en: z.string(),
  summary: z.string(),
  summary_en: z.string(),
  description: z.string(),
  description_en: z.string(),
  technologies: z.array(z.string()),
  links: z.array(z.object({ label: z.string(), url: z.string() })).optional(),
  featured: z.boolean(),
});

export const SkillSchema = z.object({
  order: z.number(),
  category: z.string(),
  category_en: z.string(),
  items: z.array(z.string()),
});

export const EducationSchema = z.object({
  order: z.number(),
  institution: z.string(),
  degree: z.string(),
  degree_en: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  description: z.string().optional(),
  description_en: z.string().optional(),
});

export type Experience = z.infer<typeof ExperienceSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type Skill = z.infer<typeof SkillSchema>;
export type Education = z.infer<typeof EducationSchema>;
