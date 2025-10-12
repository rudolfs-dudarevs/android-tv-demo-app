import sectionsJson from '@mock/home.json';
import { Section } from './types';
import delay from '@lib/delay';

export async function fetchSections(): Promise<Section[]> {
  await delay(500);

  return sectionsJson.sections as Section[];
}
