import type { Story } from '../game/engine.js';
import { chapter1 } from './ch1-cell.js';
import { chapter2 } from './ch2-undercroft.js';
import { chapter3 } from './ch3-breaking.js';
import { chapter4 } from './ch4-road.js';
import { chapter5 } from './ch5-ashveil.js';
import { endings } from './endings.js';

export const SCENES = [...chapter1, ...chapter2, ...chapter3, ...chapter4, ...chapter5, ...endings];
export const STORY: Story = Object.fromEntries(SCENES.map((scene) => [scene.id, scene]));
export const START = 'c1_wake';
export const ENDINGS = endings.map((scene) => scene.ending!);
