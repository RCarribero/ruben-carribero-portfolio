import { z } from 'zod';
import {
  ExperienceSchema,
  ProjectSchema,
  SkillSchema,
  EducationSchema,
  type Experience,
  type Project,
  type Skill,
  type Education,
} from './schemas';

import controlnet from './json/controlnet.json';
import solutiaFullstack from './json/solutia-fullstack.json';
import ayuntamiento from './json/ayuntamiento.json';
import solutiaSistemas from './json/solutia-sistemas.json';
import beep from './json/beep.json';

import departiture from './json/departiture.json';
import multiagente from './json/multiagente.json';
import crm from './json/crm.json';
import ecommerce from './json/ecommerce.json';
import javaOop from './json/java-oop.json';
import flutterFashionShop from './json/flutter-fashion-shop.json';
import marketmoveApp from './json/marketmove-app.json';

import backend from './json/backend.json';
import frontend from './json/frontend.json';
import data from './json/data.json';
import devops from './json/devops.json';
import ai from './json/ai.json';

import dam from './json/dam.json';
import smr from './json/smr.json';

function validate<T>(items: unknown[], schema: z.ZodSchema<T>): T[] {
  return items.map((item, index) => {
    const result = schema.safeParse(item);
    if (!result.success) {
      throw new Error(`Validation error at index ${index}: ${result.error.message}`);
    }
    return result.data;
  });
}

export const experience: Experience[] = validate(
  [controlnet, solutiaFullstack, ayuntamiento, solutiaSistemas, beep],
  ExperienceSchema
).sort((a, b) => a.order - b.order);

export const projects: Project[] = validate(
  [departiture, multiagente, crm, ecommerce, javaOop, flutterFashionShop, marketmoveApp],
  ProjectSchema
).sort((a, b) => a.order - b.order);

export const skills: Skill[] = validate(
  [backend, frontend, data, devops, ai],
  SkillSchema
).sort((a, b) => a.order - b.order);

export const education: Education[] = validate([dam, smr], EducationSchema).sort(
  (a, b) => a.order - b.order
);
