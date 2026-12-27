import type { Scene } from '../game/types.js';

export const chapter1: Scene[] = [
    {
        id: 'c1_wake', chapter: 1, title: 'A Cell in Mythrodor', art: 'cell_closed',
        text: [
            { when: { not: ['c1:stirred'] }, text: 'You wake to dripping water and the taste of pennies. Stone above you, straw below. Your head throbs in time with a torch you cannot see.' },
            { when: { not: ['c1:stirred'] }, text: 'You reach for your name, and your hand closes on nothing.' },
            { when: { flags: ['c1:stirred'] }, text: 'The cell has not grown any larger. A door, a cot, a tin cup of water. Somewhere above, a bell counts off another hour of the night.' },
            { when: { flags: ['c1:hanging'] }, text: 'You hang at dawn. You would like very much to know what for.' },
        ],
        choices: [
            {
                id: 'wall', text: 'Feel your way along the wall.', once: true, to: 'c1_wall',
                effects: { set: ['c1:stirred'] },
            },
            {
                id: 'listen', text: 'Press your ear to the door.', once: true, to: 'c1_listen',
                effects: { set: ['c1:stirred'] },
            },
            {
                id: 'cup', text: 'Look at the cup of water.', once: true, to: 'c1_cup',
                effects: { set: ['c1:stirred'] },
            },
            {
                id: 'cot', text: 'Turn your attention to the cot.', once: true, to: 'c1_cot',
                when: { flags: ['c1:stirred'] },
            },
            {
                id: 'door', text: 'Try the door.', to: 'c1_door',
                when: { flags: ['c1:stirred'] },
            },
            {
                id: 'shout', text: 'Shout until somebody comes.', to: 'c1_hale',
                effects: { set: ['c1:stirred'] },
            },
        ],
    },
    {
        id: 'c1_wall', chapter: 1, title: 'What the Wall Keeps', art: 'cell_closed',
        text: [
            { text: 'Your fingers find a loose stone, and behind it a second one, long and wickedly sharp. Somebody worked at this for months.' },
            { text: 'Below the gap, letters are scratched into the wall. They are fresh. You press your fingertips into them, and they fit: this is your own writing.' },
            { text: 'DO NOT DRINK.' },
        ],
        enter: { give: { 'sharp-stone': 1 }, set: ['warned'] },
        choices: [
            { id: 'back', text: 'Take the stone, and step back.', to: 'c1_wake' },
        ],
    },
    {
        id: 'c1_listen', chapter: 1, title: 'Voices Through Oak', art: 'cell_closed',
        text: [
            { text: 'Two voices. One is young and unhappy. The other one is smiling; you can hear it.' },
            { text: '"Regent rides for Ashveil before first light, and he wants this one hanged before breakfast. Does it even know what it did?"' },
            { text: '"Not a thing, lad. That\'s what the water is for."' },
        ],
        enter: { set: ['c1:hanging', 'warned'], luck: 1 },
        choices: [
            { id: 'back', text: 'Let the footsteps fade.', to: 'c1_wake' },
        ],
    },
    {
        id: 'c1_cup', chapter: 1, title: 'A Kindness in Tin', art: 'cell_closed',
        text: [
            { text: 'Clear water in a dented cup, set neatly where a waking hand would find it. Your throat is a dry road.' },
            { when: { flags: ['warned'] }, text: 'You think about that. Nothing else in this place has been set down neatly.' },
        ],
        choices: [
            {
                id: 'drink', text: 'Drink it all.', to: 'c1_wake',
                effects: { heal: 4, set: ['drank'], recap: 'You drank from the cup, and something slipped further away.' },
            },
            {
                id: 'smell', text: 'Smell it first, and think.', when: { flags: ['warned'] }, to: 'c1_draught',
            },
            { id: 'pour', text: 'Pour it out on the floor.', to: 'c1_wake' },
        ],
    },
    {
        id: 'c1_draught', chapter: 1, title: 'The First Memory', art: 'cell_closed',
        text: [
            { text: 'Pennies, and under them something sweet, like flowers left too long in a vase.' },
            { text: 'And there it is, whole: a shelf of blue bottles in a rich man\'s cabinet. Lethe-water. A sip takes an evening. A cup takes a year. You remember reading the label, and you remember being afraid, though not for yourself.' },
            { text: 'They have not beaten the truth out of you. They have been rinsing it out.' },
        ],
        enter: { set: ['memory:draught'], recap: 'You refused the cup, and began to remember.' },
        choices: [
            { id: 'pour', text: 'Pour it slowly down the drain.', to: 'c1_wake' },
        ],
    },
    {
        id: 'c1_cot', chapter: 1, title: 'Four Iron Legs', art: 'cell_closed',
        text: [
            { text: 'The cot is a plank on four iron legs. Three are sound. The fourth has been rusting since before you were born.' },
        ],
        choices: [
            {
                id: 'wrench', text: 'Wrench the leg free.',
                check: {
                    approach: 'force', dc: 11,
                    success: {
                        to: 'c1_wake', text: 'It comes away with one soft crack. The bar is as long as your forearm and a good deal more persuasive.',
                        effects: { give: { 'iron-bar': 1 } },
                    },
                    fail: {
                        to: 'c1_wake', text: 'It comes away all at once, takes the skin off your knuckles, and rings on the floor like a dinner bell. But it is yours.',
                        effects: { give: { 'iron-bar': 1 }, harm: { amount: 2, cause: 'beating', raw: true }, set: ['alarm'] },
                    },
                },
            },
            { id: 'leave', text: 'Leave it. You might want to lie down again someday.', to: 'c1_wake' },
        ],
    },
    {
        id: 'c1_door', chapter: 1, title: 'The Door', art: 'cell_closed',
        text: [
            { text: 'Oak, banded with iron. The lock is old and proud. The hinges are only old.' },
        ],
        choices: [
            {
                id: 'pick', text: 'Work the sharp stone into the lock.', when: { wears: 'sharp-stone' },
                locked: 'Needs something thin and sharp in your hand.',
                check: {
                    approach: 'tinker', dc: 14,
                    success: {
                        to: 'c1_open', text: 'Your hands know this. They tilt, wait, tilt again, and the lock gives up with a sigh.',
                        effects: { set: ['quiet_exit'], recap: 'You picked the lock of your cell with a stone.' },
                    },
                    fail: { to: 'c1_steps', text: 'The stone snaps in the lock with a sound like a tooth.' },
                },
            },
            {
                id: 'pry', text: 'Set the bar under the hinges and heave.', when: { wears: 'iron-bar' },
                locked: 'Needs a lever in your hand.',
                check: {
                    approach: 'force', dc: 14,
                    success: {
                        to: 'c1_open', text: 'The pins jump out one after another. You catch the door before it falls, and set it down like a sleeping child.',
                        effects: { recap: 'You took your cell door off its hinges.' },
                    },
                    fail: {
                        to: 'c1_open', text: 'The hinges burst, and so does the silence. The whole corridor hears that door come down.',
                        effects: { set: ['alarm'], harm: { amount: 2, cause: 'beating', raw: true }, recap: 'You broke down your cell door, and all Mythrodor heard it.' },
                    },
                },
            },
            { id: 'back', text: 'Step away from the door.', to: 'c1_wake' },
        ],
    },
    {
        id: 'c1_steps', chapter: 1, title: 'Footsteps', art: 'cell_closed', tense: true,
        text: [
            { text: 'Boots in the corridor, in no hurry at all. A key ring. Someone whistling through his teeth.' },
        ],
        choices: [
            {
                id: 'sleep', text: 'Drop to the straw and breathe like a sleeper.', to: 'c1_hale_in',
                effects: { set: ['ambush'] },
            },
            { id: 'stand', text: 'Meet him on your feet.', to: 'c1_hale' },
        ],
    },
    {
        id: 'c1_hale', chapter: 1, title: 'Sergeant Hale', art: 'cell_closed', cast: [{ sprite: 'hale' }], tense: true,
        text: [
            { text: 'A face fills the little window in the door. It belongs to a big man with a grin that got there before he did.' },
            { text: '"Awake! And making noise. I am Sergeant Hale. We have met four times now, and you have been polite in every one of them."' },
        ],
        choices: [
            {
                id: 'ask', text: '"Four times? Then tell me what I did."',
                check: {
                    approach: 'talk', dc: 13,
                    success: {
                        to: 'c1_hale_in', text: '"Do you know," says Hale, "nobody else ever asks." The grin slips. He looks up and down the corridor, and turns the key to say it quietly.',
                        effects: { set: ['hale_talked', 'c1:hanging'] },
                    },
                    fail: { to: 'c1_hale_in', text: '"You asked that last time." The key turns. "I\'ll give you last time\'s answer."' },
                },
            },
            {
                id: 'insult', text: 'Tell him what you think of his grin.', to: 'c1_hale_in',
                effects: { set: ['hale_angry'] },
            },
        ],
    },
    {
        id: 'c1_hale_in', chapter: 1, title: 'The Door Opens', art: 'cell_open', cast: [{ sprite: 'hale' }], tense: true,
        text: [
            { when: { flags: ['hale_talked'] }, text: '"You robbed the Regent. A book and a ring. The ring we found. Vane does not sleep for want of the book." He says the Regent\'s name as if it had a bone in it.' },
            { when: { flags: ['hale_angry'] }, text: 'He is still grinning, but now he is also rolling up his sleeves.' },
            { when: { flags: ['ambush'], not: ['hale_talked', 'hale_angry'] }, text: 'He stands over you, humming. He nudges you with a boot. Then he turns to look at the scratches on the lock.' },
            { text: 'His keys swing at his belt. The door behind him is open by the width of one thin person.' },
        ],
        choices: [
            {
                id: 'strike', text: 'Hit him, hard, now.',
                check: {
                    approach: 'fight', dc: 14,
                    mods: [{ when: { flags: ['ambush'] }, bonus: 4, label: 'His back is turned' }],
                    success: {
                        to: 'c1_open', text: 'Hale goes down like a sack of turnips, still smiling. You lock him in with his own dinner.',
                        effects: { set: ['hale_struck'], recap: 'You laid out Sergeant Hale on the floor of your own cell.' },
                    },
                    fail: { to: 'c3_thrown', text: 'He catches your wrist the way you would catch a moth.', effects: { harm: { amount: 5, cause: 'beating' } } },
                },
            },
            {
                id: 'slip', text: 'Duck under his arm and run.',
                check: {
                    approach: 'move', dc: 14,
                    success: {
                        to: 'c1_open', text: 'You are past him before the grin can change. You drag the door shut, and his own weight turns the lock.',
                        effects: { set: ['alarm'], recap: 'You slipped past Sergeant Hale and shut him in your cell.' },
                    },
                    fail: { to: 'c3_thrown', text: 'A hand closes on your collar.', effects: { harm: { amount: 4, cause: 'beating' } } },
                },
            },
            {
                id: 'reason', text: '"You hate him too. The Regent."', when: { flags: ['hale_talked'] },
                check: {
                    approach: 'talk', dc: 14,
                    success: {
                        to: 'c1_open', text: 'A long quiet. "My supper is getting cold," says Hale at last, and walks away. He has forgotten to lock the door. He is not a forgetful man.',
                        effects: { set: ['hale_doubts'], stat: { charm: 1 }, recap: 'You found the crack in Sergeant Hale, and he left your door open.' },
                    },
                    fail: { to: 'c3_thrown', text: '"Hate is for people who can afford it," he says, almost kindly, and hits you.', effects: { harm: { amount: 3, cause: 'beating' } } },
                },
            },
        ],
    },
    {
        id: 'c1_open', chapter: 1, title: 'Over the Threshold', art: 'cell_open',
        text: [
            { text: 'The corridor breathes on you: wet stone, lamp oil, old fear. You have no name, no shoes, and until dawn.' },
            { text: 'It is more than you had an hour ago.' },
        ],
        choices: [
            { id: 'go', text: 'Step out into the dark.', to: 'c2_corridor' },
        ],
    },
];
