import { Lesson } from '../types/academy';
import { UNIT1_LESSONS } from './lessonsUnit1';
import { UNIT2_LESSONS } from './lessonsUnit2';

export const LESSONS: Lesson[] = [...UNIT1_LESSONS, ...UNIT2_LESSONS];
