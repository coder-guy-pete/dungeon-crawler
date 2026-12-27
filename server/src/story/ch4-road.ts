import type { Scene } from '../game/types.js';

export const chapter4: Scene[] = [
    {
        id: 'c4_bank', chapter: 4, title: 'The River Bank', art: 'sewer_exit',
        text: [
            { text: 'You lie on real mud under real trees and laugh until it turns into something else. Then you get up. Ashveil is nine miles off, and dawn is nearer than that.' },
            { when: { flags: ['abandoned'] }, text: 'You find that you are humming eight notes. You stop.' },
            { when: { flags: ['rebels_saved'] }, text: 'Up on the ridge a light blinks twice. Wren\'s people are moving too.' },
        ],
        choices: [
            { id: 'road', text: 'Take the road. It is fast, and it is watched.', to: 'c4_road' },
            { id: 'trees', text: 'Keep to the trees. It is slow, and it is dark.', to: 'c4_trees' },
        ],
    },
    {
        id: 'c4_road', chapter: 4, title: 'The Broken Cart', art: 'forest_road',
        text: [
            { text: 'A merchant\'s cart lies on its side in the ditch with one wheel still ticking round. Whoever did this left in a hurry, and not long ago.' },
        ],
        choices: [
            {
                id: 'search', text: 'Search the wreck.', once: true,
                check: {
                    approach: 'notice', dc: 12,
                    success: { to: 'c4_milestone', text: 'A false bottom! A purse, clean linen, and a cloak that smells of cedar.', effects: { give: { coins: 5, bandage: 1, 'travellers-cloak': 1 } } },
                    fail: { to: 'c4_marrec', text: 'You find three coins, and spend far too long finding them.', effects: { give: { coins: 3 } } },
                },
            },
            { id: 'pass', text: 'Leave it, and keep moving.', to: 'c4_milestone' },
        ],
    },
    {
        id: 'c4_trees', chapter: 4, title: 'A Fire in the Pines', art: 'forest_road',
        text: [
            { text: 'Firelight between the trunks. Three shapes sit around it, and a wagon stands behind. You can smell onions. You had forgotten onions.' },
        ],
        choices: [
            { id: 'walk', text: 'Walk up openly, with your hands where they can see them.', when: { armed: false }, locked: 'Not with a weapon in your hand.', to: 'c4_fire', effects: { luck: 1 } },
            {
                id: 'creep', text: 'Creep closer and listen first.',
                check: {
                    approach: 'sneak', dc: 12,
                    success: { to: 'c4_fire', text: 'You hear an old woman say, "Whoever is standing behind that larch, the soup is getting cold."' },
                    fail: { to: 'c4_fire', text: 'A branch takes you across the eye. "Larch," says an old woman, not turning round. "Everybody walks into the larch."', effects: { harm: { amount: 3, cause: 'fall' } } },
                },
            },
            { id: 'wide', text: 'Go wide around it.', to: 'c4_marrec' },
        ],
    },
    {
        id: 'c4_fire', chapter: 4, title: 'Onion Soup', art: 'forest_road', cast: [{ sprite: 'maud' }, { sprite: 'campfire' }, { sprite: 'pip' }],
        text: [
            { text: 'Her name is Maud. The girl is Pip, who is seven and tells you so. Nobody asks about your bare feet. They give you a bowl, and then another.' },
            { text: '"I washed linen at Mythrodor for thirty years," says Maud. "I washed the Queen\'s own sheets the week she died. Do you know what was odd? They were clean. And four strong men carried that coffin as if it held a cat."' },
        ],
        enter: { heal: 8 },
        choices: [
            { id: 'truth', text: 'Tell her the truth: all of it that you have.', to: 'c4_wagon', effects: { set: ['maud_friend'], recap: 'You told the truth to a stranger over onion soup.' } },
            { id: 'coin', text: 'Leave a coin for Pip, and slip away.', when: { has: { coins: 1 } }, to: 'c4_milestone', effects: { take: { coins: 1 }, luck: 1 } },
            { id: 'rob', text: 'Wait until they sleep, and take their purse.', to: 'c4_marrec', effects: { give: { coins: 6 }, luck: -1, set: ['robbed_maud'], recap: 'You robbed the people who fed you.' } },
        ],
    },
    {
        id: 'c4_wagon', chapter: 4, title: 'Under the Straw', art: 'forest_road', cast: [{ sprite: 'maud' }],
        text: [
            { text: 'Maud listens to the end. Then she lifts a corner of the wagon straw. "In," she says.' },
            { when: { flags: ['nan_free'] }, text: '"An old woman with fine hands," she says after a mile, to nobody. "Who hums." She drives a little faster after that.' },
            { text: 'You are nearly asleep when the wagon stops, and a man\'s voice says, quite pleasantly, "Good evening. What\'s under the straw?"' },
        ],
        choices: [
            { id: 'out', text: 'Come out, before he hurts them.', to: 'c4_marrec' },
            {
                id: 'still', text: 'Lie still, and trust Maud.',
                check: {
                    approach: 'sneak', dc: 12, mods: [{ when: { not: ['robbed_maud'] }, bonus: 2, label: 'Maud lies beautifully' }],
                    success: { to: 'c4_milestone', text: '"Plague linen," says Maud. "Help yourself." The hoofbeats leave at some speed.' },
                    fail: { to: 'c4_marrec', text: 'A blade slides down through the straw and stops at your ribs.', effects: { harm: { amount: 8, cause: 'blade' } } },
                },
            },
        ],
    },
    {
        id: 'c4_marrec', chapter: 4, title: 'Marrec', art: 'forest_road', cast: [{ sprite: 'marrec' }], tense: true,
        text: [
            { text: 'He sits his horse in the middle of the road as if he had been painted there: black coat, black gloves, a folded paper. He compares the paper with your face, and is satisfied with both.' },
            { text: '"Marrec," he says, touching his hat. "The Regent pays sixty for you walking and fifty for you otherwise. I am not a greedy man."' },
        ],
        choices: [
            {
                id: 'fight', text: 'Pull him out of the saddle.',
                check: {
                    approach: 'fight', dc: 16,
                    success: { to: 'c4_marrec_down', text: 'He is very fast. But he learned to fight for money, and you have been learning for your life.' },
                    fail: { to: 'c4_river', text: 'The dagger is in and out before you see it. You fall backward off the road, and keep falling.', effects: { harm: { amount: 14, cause: 'blade' } } },
                },
            },
            {
                id: 'pay', text: 'Offer him ten more than nothing.', when: { has: { coins: 5 } }, locked: 'Needs 5 coins.',
                check: {
                    approach: 'talk', dc: 10,
                    success: { to: 'c4_milestone', text: '"An honest bribe," says Marrec, counting. "You\'d be surprised how rare that is." He tips his hat, and has never seen you.', effects: { take: { coins: 5 }, recap: 'You paid the hunter to be bad at his job.' } },
                    fail: { to: 'c4_river', text: 'He takes the purse. Then he draws anyway. "I said I wasn\'t greedy," he says. "I didn\'t say I was honest."', effects: { take: { coins: 5 }, harm: { amount: 9, cause: 'blade' } } },
                },
            },
            { id: 'rebels', text: 'Whistle, twice, toward the ridge.', when: { flags: ['rebels_saved'] }, to: 'c4_marrec_down', effects: { recap: 'You whistled, and the people you saved came down out of the trees.' } },
            {
                id: 'run', text: 'Run for the river.',
                check: {
                    approach: 'move', dc: 13,
                    success: { to: 'c4_river', text: 'Horses do not like bracken. You love bracken.' },
                    fail: { to: 'c4_river', text: 'He does not chase you. He only sighs, and unslings his bow.', effects: { harm: { amount: 11, cause: 'arrow' } } },
                },
            },
        ],
    },
    {
        id: 'c4_marrec_down', chapter: 4, title: 'The Hunter, Hunted', art: 'forest_road', cast: [{ sprite: 'marrec' }],
        text: [
            { text: 'Marrec sits in the road with his hat in his lap. "Well," he says. "This is instructive." His dagger is in the dirt between you, and his boots are about your size.' },
        ],
        enter: { give: { 'hunters-dagger': 1, coins: 4 } },
        choices: [
            { id: 'ask', text: '"Who gave you my description?"', to: 'c4_milestone', effects: { set: ['marrec_told'], recap: 'You beat Marrec the hunter, and asked him the right question.' } },
            { id: 'go', text: 'Take the boots, and wish him good night.', to: 'c4_milestone', effects: { stat: { dexterity: 1 }, recap: "You left Marrec the hunter in the road without his boots." } },
        ],
    },
    {
        id: 'c4_river', chapter: 4, title: 'Black Water', art: 'cistern', tense: true,
        text: [
            { text: 'The bank gives out, and the river takes you. It is so cold that it feels like being shouted at. Above you, a lantern moves along the shore.' },
        ],
        choices: [
            {
                id: 'swim', text: 'Strike out for the far bank.',
                check: {
                    approach: 'move', dc: 12,
                    success: { to: 'c4_milestone', text: 'You come up in reeds, blue and shaking and alone.' },
                    fail: { to: 'c4_milestone', text: 'You swallow a good deal of river before it gives you up.', effects: { harm: { amount: 4, cause: 'water', raw: true } } },
                },
            },
            {
                id: 'drop', text: 'Cut the hauberk loose, and swim light.', when: { wears: 'chain-hauberk' }, to: 'c4_milestone',
                effects: { take: { 'chain-hauberk': 1 }, recap: 'Your fine mail coat is at the bottom of the river.' },
            },
            { id: 'under', text: 'Go under, and stay under, until the light passes.', to: 'c4_milestone', effects: { harm: { amount: 2, cause: 'water', raw: true } } },
        ],
    },
    {
        id: 'c4_milestone', chapter: 4, title: 'One Mile to Ashveil', art: 'forest_road',
        text: [
            { text: 'A milestone, and nailed above it your own face, drawn in ink. WANTED FOR THE MURDER OF QUEEN MAREN.' },
            { text: 'You read that twice. It does not feel like yours. It feels like a coat somebody else has buttoned you into.' },
            { when: { flags: ['marrec_told'] }, text: '"A lady drew it," Marrec had told you. "Hooded. Hands like a clerk. She was crying on the paper."' },
        ],
        choices: [
            {
                id: 'study', text: 'Study the drawing.', once: true,
                check: {
                    approach: 'notice', dc: 13, mods: [{ when: { flags: ['marrec_told'] }, bonus: 5, label: 'Marrec talked' }],
                    success: { to: 'c4_hand', text: 'It is a very good likeness. It is too good.' },
                    fail: { to: 'c4_milestone', text: 'It is only a face. You are not even sure you like it.' },
                },
            },
            { id: 'ring', text: "Put on the Regent's ring, and hold it to the light.", once: true, when: { has: { 'signet-ring': 1 }, not: ['memory:vault'] }, to: 'c4_ring' },
            { id: 'go', text: 'Tear it down, and walk on.', to: 'c5_gate' },
        ],
    },
    {
        id: 'c4_hand', chapter: 4, title: 'The Hand That Drew You', art: 'forest_road',
        text: [
            { text: 'Whoever drew this knew the scar under your chin, and that you tilt your head when you are lying. Somebody has looked at you across a table for years.' },
            { text: 'A tavern. Two cups. A woman with ink on her fingers sketches you on the back of a map while she explains, for the third time, the plan. Isolde. Your partner. Your friend.' },
            { text: 'She is the only one who knew which night you would be in that room.' },
        ],
        enter: { set: ['memory:hand'], recap: 'You recognized the hand that drew your wanted poster.' },
        choices: [{ id: 'back', text: 'Fold it up small, and keep it.', to: 'c4_milestone' }],
    },
    {
        id: 'c4_ring', chapter: 4, title: 'The Heron', art: 'forest_road',
        text: [
            { text: 'The cold of it goes up your arm, and a door opens in your head.' },
            { text: 'A cabinet. Blue bottles. You, lifting this ring off a sleeping man\'s finger, and a black account book from under his pillow. You are smiling. You were good at this. You were the best there was.' },
        ],
        enter: { set: ['memory:vault'], recap: "You wore the Regent's ring, and remembered the night you stole it." },
        choices: [{ id: 'back', text: 'Come back to the road.', to: 'c4_milestone' }],
    },
];
