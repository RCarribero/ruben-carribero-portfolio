import { describe, it, expect } from 'vitest';
import {
  ExperienceSchema,
  ProjectSchema,
  SkillSchema,
  EducationSchema,
} from '../src/data/schemas';
import { experience, projects, skills, education } from '../src/data';

describe('data validation', () => {
  describe('experience entries', () => {
    it('validates a complete experience entry (happy path)', () => {
      const result = ExperienceSchema.safeParse(experience[0]);
      expect(result.success).toBe(true);
    });

    it('fails when required field is missing (error case)', () => {
      const result = ExperienceSchema.safeParse({ company: 'Test' });
      expect(result.success).toBe(false);
    });

    it('contains at least one entry (edge case)', () => {
      expect(experience.length).toBeGreaterThan(0);
    });
  });

  describe('project entries', () => {
    it('validates a complete project entry (happy path)', () => {
      const result = ProjectSchema.safeParse(projects[0]);
      expect(result.success).toBe(true);
    });

    it('fails with invalid featured type (error case)', () => {
      const result = ProjectSchema.safeParse({ ...projects[0], featured: 'yes' });
      expect(result.success).toBe(false);
    });

    it('contains featured projects (edge case)', () => {
      const featured = projects.filter((p) => p.featured);
      expect(featured.length).toBeGreaterThan(0);
    });
  });

  describe('skill entries', () => {
    it('validates a skill category (happy path)', () => {
      const result = SkillSchema.safeParse(skills[0]);
      expect(result.success).toBe(true);
    });

    it('fails when items is not an array (error case)', () => {
      const result = SkillSchema.safeParse({ ...skills[0], items: 'Java' });
      expect(result.success).toBe(false);
    });
  });

  describe('education entries', () => {
    it('validates an education entry (happy path)', () => {
      const result = EducationSchema.safeParse(education[0]);
      expect(result.success).toBe(true);
    });

    it('allows missing optional description (edge case)', () => {
      const result = EducationSchema.safeParse({ ...education[0], description: undefined });
      expect(result.success).toBe(true);
    });
  });
});
