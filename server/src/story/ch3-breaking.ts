import type { Scene } from '../game/types.js';

export const chapter3: Scene[] = [
    {
        id: 'c3_thrown', chapter: 3, title: 'Down the Stairs', art: 'corridor_dark', cast: [{ sprite: 'hale' }], tense: true,
        text: [
            { text: 'You do not walk to the pit. You are dragged there by the heels, and counted off against every stair. Hale turns out your pockets on the way.' },
            { text: '"No more private rooms for you," he says. "You can wait for morning with the rest."' },
        ],
        enter: { take: { 'sharp-stone': 1, 'iron-bar': 1 }, set: ['searched'], recap: 'Sergeant Hale threw you into the pit.' },
        choices: [{ id: 'fall', text: 'Land as well as you can.', to: 'c3_pit' }],
    },
    {
        id: 'c3_arrive', chapter: 3, title: 'The Pit', art: 'pit',
        redirect: [{ when: { wears: 'guards-livery' }, to: 'c3_livery' }],
        text: [
            { text: 'You come down among them in the half dark. A dozen faces turn up to you, all bones and eyes.' },
        ],
        choices: [{ id: 'on', text: 'Show them your empty hands.', to: 'c3_pit' }],
    },
    {
        id: 'c3_livery', chapter: 3, title: 'The Wrong Coat', art: 'pit', cast: [{ sprite: 'prisoner' }, { sprite: 'wren' }], tense: true,
        text: [
            { text: 'They see the grey and orange first. They have been waiting a long time for one of those coats to come down here alone.' },
        ],
        choices: [
            { id: 'strip', text: 'Tear the coat off and throw it down.', to: 'c3_pit', effects: { take: { 'guards-livery': 1 } }, },
            {
                id: 'talk', text: '"It\'s stolen! Smell it! I\'ve been in it an hour!"',
                check: {
                    approach: 'talk', dc: 14,
                    success: { to: 'c3_pit', text: 'Somebody does smell it. Somebody laughs. It has been a while since anyone did that here.', effects: { set: ['wren_likes'] } },
                    fail: { to: 'c3_pit', text: 'They are thin, but there are twelve of them. A young woman pulls them off you at last.', effects: { harm: { amount: 13, cause: 'beating' } } },
                },
            },
        ],
    },
    {
        id: 'c3_pit', chapter: 3, title: 'The Spoon-Carver', art: 'pit', cast: [{ sprite: 'wren' }, { sprite: 'nan' }],
        text: [
            { when: { not: ['c3:met'] }, text: 'A young woman with a shaved head and a sharpened spoon looks you over. "Wren," she says. "That\'s Old Nan, who hums. The rest will tell you if they live. You\'re the one who talks in your sleep; we hear you through the pipe."' },
            { when: { not: ['c3:met'], flags: ['breached'] }, text: 'She looks up at the smoking hole you came through. "And I see you know how to knock."' },
            { when: { flags: ['c3:met'] }, text: 'Wren is whittling, very fast. Old Nan hums the same eight notes, and stops, every time, in the same place.' },
            { text: 'There is a weak place low in the north wall, and past it the kitchen yard. Hale comes to count heads on the hour.' },
        ],
        choices: [
            { id: 'sleep', text: '"What do I say in my sleep?"', once: true, to: 'c3_sleep', effects: { set: ['c3:met'] } },
            { id: 'nan', text: 'Sit down beside Old Nan.', once: true, to: 'c3_nan', effects: { set: ['c3:met'] } },
            { id: 'rest', text: 'Close your eyes for a few minutes.', once: true, to: 'c3_pit', effects: { heal: 3, set: ['c3:met'] } },
            { id: 'plan', text: '"Tell me about that wall."', to: 'c3_wall', effects: { set: ['c3:met'] } },
        ],
    },
    {
        id: 'c3_sleep', chapter: 3, title: 'Through the Pipe', art: 'pit', cast: [{ sprite: 'wren' }],
        text: [
            { text: '"Mostly you say sorry," says Wren. "And there\'s one you say over and over, like you were afraid of dropping it. Under the cold flue. Under the cold flue."' },
            { text: 'She looks at you for a while, then presses something small into your hand: a bird, carved from a spoon handle. "My mother has one like it, out in Ashveil. If I don\'t get there, you could show her."' },
        ],
        enter: { set: ['flue', 'wren_likes'], give: { 'wrens-token': 1 }, recap: 'Wren gave you a carved bird to carry to her mother.' },
        choices: [{ id: 'back', text: '"You can show her yourself."', to: 'c3_pit' }],
    },
    {
        id: 'c3_nan', chapter: 3, title: 'Eight Notes', art: 'pit', cast: [{ sprite: 'nan' }],
        text: [
            { text: 'Old Nan has fine hands, ruined by lye. She does not know her name either. "It went into the cup," she tells you, quite calmly. Three years of cups, the others say.' },
            { text: 'She hums her eight notes, and stops, and waits, looking at you like someone holding a door.' },
        ],
        choices: [
            {
                id: 'listen', text: 'Reach for the note that should come next.',
                check: {
                    approach: 'notice', dc: 12, mods: [{ when: { flags: ['memory:draught'] }, bonus: 3, label: 'You know the cup' }],
                    success: { to: 'c3_song' , text: 'You open your mouth, and it is there.' },
                    fail: { to: 'c3_pit', text: 'You hum something. It is not right. She pats your cheek, forgiving you, and begins again.' },
                },
            },
            { id: 'hold', text: 'Just hold her hand for a while.', to: 'c3_pit', effects: { luck: 1 } },
        ],
    },
    {
        id: 'c3_song', chapter: 3, title: 'The Coronation Hymn', art: 'pit', cast: [{ sprite: 'nan' }],
        text: [
            { text: 'You are nine years old, on somebody\'s shoulders, and the whole street is singing it. A white horse. A young queen with flour on her sleeve, because she has stopped to help a baker right his cart.' },
            { text: 'Queen Maren. Dead of a fever three years ago, or so the bells said.' },
            { text: 'Old Nan sings the last line along with you, every word, and weeps, and cannot tell you why.' },
        ],
        enter: { set: ['memory:song'], recap: 'You sang the coronation hymn with Old Nan, all the way to the end.' },
        choices: [{ id: 'back', text: 'Let go of her hand, gently.', to: 'c3_pit' }],
    },
    {
        id: 'c3_wall', chapter: 3, title: 'The Weak Place', art: 'pit', cast: [{ sprite: 'wren' }, { sprite: 'prisoner' }],
        text: [
            { when: { not: ['breached'] }, text: '"Three courses of bad stone," says Wren. "We\'ve been at it with spoons since harvest."' },
            { when: { flags: ['breached'] }, text: 'Your explosion has done half the work already. Cold air whistles through the cracks. "One good push," says Wren.' },
        ],
        choices: [
            {
                id: 'heave', text: 'Put your back into it.',
                check: {
                    approach: 'force', dc: 15, mods: [{ when: { flags: ['breached'] }, bonus: 6, label: 'Already cracked' }, { when: { flags: ['wren_likes'] }, bonus: 2, label: 'Wren pushes too' }],
                    success: { to: 'c3_hale', text: 'The wall leans, thinks about it, and goes. Night air pours in. And behind you, a key turns.', effects: { set: ['wall_down'] } },
                    fail: { to: 'c3_hale', text: 'A stone slides out onto your foot. The noise brings the rest down, and it brings Hale.', effects: { harm: { amount: 3, cause: 'beating', raw: true }, set: ['alarm'] } },
                },
            },
            { id: 'powder', text: 'Pack the cracks with black powder.', when: { has: { 'black-powder': 1 } }, locked: 'Needs black powder.', to: 'c3_hale', effects: { take: { 'black-powder': 1 }, set: ['wall_down', 'dazed'], recap: 'You opened the pit with black powder.' } },
            { id: 'pick', text: 'Forget the wall. Pick the gate.', when: { has: { lockpicks: 1 } }, locked: 'Needs lockpicks.', to: 'c3_hale', effects: { set: ['wall_down', 'gate_open'] } },
            { id: 'back', text: '"Not yet." Go back to the others.', to: 'c3_pit' },
        ],
    },
    {
        id: 'c3_hale', chapter: 3, title: 'The Count', art: 'pit', cast: [{ sprite: 'hale' }, { sprite: 'wren' }], tense: true,
        text: [
            { when: { not: ['hale_struck', 'hale_doubts'] }, text: 'Sergeant Hale stands in the gate with a lantern and a drawn sword. "I make it one too many," he says, "and one too few of you in bed."' },
            { when: { flags: ['hale_struck'] }, text: 'Sergeant Hale stands in the gate with a lump on his head the size of an egg. For the first time, he is not grinning. "You," he says.' },
            { when: { flags: ['hale_doubts'] }, text: 'Sergeant Hale stands in the gate. "I left one door open," he says quietly. "One. For one."' },
            { when: { flags: ['dazed'] }, text: 'He is coughing on powder smoke, and one hand is over his ear.' },
        ],
        choices: [
            {
                id: 'fight', text: 'Take him head-on.',
                check: {
                    approach: 'fight', dc: 16, mods: [{ when: { flags: ['dazed'] }, bonus: 3, label: 'He is half deaf' }],
                    success: { to: 'c3_hale_down', text: 'His sword goes one way and he goes the other.' },
                    fail: { to: 'c3_yard', text: 'He is far better than you. It takes six prisoners to pull him down, and two of them do not get up.', effects: { harm: { amount: 14, cause: 'blade' }, set: ['many_died'] } },
                },
            },
            {
                id: 'talk', text: '"Your brother was the Queen\'s cook."', when: { flags: ['memory:vault'] },
                check: {
                    approach: 'talk', dc: 13, mods: [{ when: { flags: ['hale_doubts'] }, bonus: 4, label: 'He is already wavering' }, { when: { flags: ['hale_struck'] }, bonus: -3, label: 'You hit him' }],
                    success: { to: 'c3_yard', text: '"They hanged him for the poison," says Hale. "He couldn\'t have poisoned soup if you\'d paid him." He looks past you, at Nan, for a long time. Then he steps aside. "Go on. I can\'t count tonight."', effects: { set: ['hale_spared'], recap: 'You spoke of Hale\'s brother, and he let the pit go free.' } },
                    fail: { to: 'c3_yard', text: 'Wrong night to say it. He comes at you roaring, and it takes the whole pit to stop him.', effects: { harm: { amount: 13, cause: 'blade' }, set: ['many_died'] } },
                },
            },
            { id: 'rush', text: '"All of you! Now!"', to: 'c3_yard', effects: { set: ['many_died'], recap: 'You sent the prisoners at Hale\'s sword, and stepped over what was left.' } },
        ],
    },
    {
        id: 'c3_hale_down', chapter: 3, title: 'Mercy, or Not', art: 'pit', cast: [{ sprite: 'hale' }],
        text: [
            { text: 'Hale is on his knees. Behind you the pit has gone quiet, and is waiting to see what sort of person you are. You would like to know yourself.' },
        ],
        enter: { stat: { strength: 1 } },
        choices: [
            { id: 'spare', text: 'Lower your hand. "Go home, Sergeant."', to: 'c3_yard', effects: { set: ['hale_spared'], recap: 'You had Sergeant Hale at your mercy, and you showed him some.' } },
            { id: 'rob', text: 'Take his mail and his sword, and lock him in.', to: 'c3_yard', effects: { set: ['hale_robbed'], give: { 'chain-hauberk': 1, 'guards-sword': 1, coins: 4 }, recap: 'You locked Sergeant Hale in his own pit in his underclothes.' } },
            { id: 'kill', text: 'Finish it.', to: 'c3_yard', effects: { set: ['hale_dead'], give: { 'guards-sword': 1 }, recap: 'You killed Sergeant Hale while he knelt.' } },
        ],
    },
    {
        id: 'c3_yard', chapter: 3, title: 'The Kitchen Yard', art: 'castle_gate', cast: [{ sprite: 'wren' }, { sprite: 'nan' }, { sprite: 'prisoner' }], tense: true,
        text: [
            { text: 'Night air. Actual sky. Forty yards of cobbles lie between you and the gate, and the bells have started.' },
            { when: { flags: ['many_died'] }, text: 'There are fewer of you than there were.' },
            { text: 'Old Nan has stopped in the middle of the yard to look at the stars. She is not going to move by herself.' },
        ],
        choices: [
            {
                id: 'lead', text: 'Climb on a barrel and bring them out together.',
                check: {
                    approach: 'talk', dc: 14, mods: [
                        { when: { flags: ['wren_likes'] }, bonus: 2, label: 'Wren backs you' },
                        { when: { flags: ['many_died'] }, bonus: -3, label: 'You spent their lives' },
                        { when: { flags: ['hale_spared'] }, bonus: 2, label: 'They saw your mercy' },
                    ],
                    success: { to: 'c3_free', text: 'You do not know where the voice comes from. It fills the yard. They lift Nan between them, they lift each other, and they go.', effects: { set: ['rebels_saved', 'nan_free'], stat: { charm: 1 }, recap: 'You led the whole pit out through the front gate.' } },
                    fail: { to: 'c3_torn', text: 'Half of them run left. The archers were hoping somebody would.', effects: { harm: { amount: 9, cause: 'arrow' }, set: ['nan_free', 'many_died'] } },
                },
            },
            {
                id: 'hold', text: 'Hold the kitchen door while they run.',
                check: {
                    approach: 'fight', dc: 15,
                    success: { to: 'c3_free', text: 'The door is narrow, and so, tonight, are you. Nobody gets by.', effects: { set: ['rebels_saved', 'nan_free'], stat: { strength: 1 }, recap: 'You held a doorway alone while the pit ran for its life.' } },
                    fail: { to: 'c3_torn', text: 'You hold it for a slow count of thirty. It is not quite enough.', effects: { harm: { amount: 14, cause: 'blade' }, set: ['nan_free'] } },
                },
            },
            {
                id: 'carry', text: 'Pick up Old Nan and run.',  to: 'c3_torn',
                effects: { set: ['nan_free'], harm: { amount: 8, cause: 'arrow' }, recap: 'You carried an old woman across a yard full of arrows.' },
            },
            {
                id: 'alone', text: 'Nobody is looking at you. Go over the wall.', to: 'c3_wall_top',
                effects: { set: ['abandoned', 'wren_taken'], recap: 'You used the prisoners as cover, and went over the wall alone.' },
            },
        ],
    },
    {
        id: 'c3_free', chapter: 3, title: 'Out', art: 'castle_exit', cast: [{ sprite: 'wren' }, { sprite: 'nan' }],
        text: [
            { text: 'The gate is behind you, and you are still running, and so are they. Under the pines Wren counts heads, and then counts again, because she does not believe it.' },
            { text: '"There are people in the hills who would follow somebody who did that," she says. "I\'ll find them. We\'ll be at Ashveil by dawn. Be there."' },
        ],
        choices: [{ id: 'go', text: '"I\'ll be there."', to: 'c4_bank', effects: { heal: 3 } }],
    },
    {
        id: 'c3_torn', chapter: 3, title: 'The One Who Went Back', art: 'castle_exit', cast: [{ sprite: 'nan' }],
        text: [
            { text: 'You reach the trees with Nan in your arms and a handful of others gasping behind you. Wren is not one of them.' },
            { text: 'You see her across the ditch. She had gone back for somebody who fell. Four men have hold of her, and she is still fighting when they take her inside.' },
            { text: '"We\'ll hide the old one with the woodcutters," someone whispers. "Go. They hang the rest at Ashveil."' },
        ],
        enter: { set: ['wren_taken'] },
        choices: [{ id: 'go', text: 'Go.', to: 'c4_bank' }],
    },
    {
        id: 'c3_wall_top', chapter: 3, title: 'From the Top of the Wall', art: 'castle_exit',
        text: [
            { text: 'It is a very good view. You can see all of it from up here: the yard, the torches, Wren standing over Nan with a spoon.' },
            { text: 'You see how it ends, too. Then you climb down the other side.' },
        ],
        choices: [{ id: 'go', text: 'Run for the river.', to: 'c4_bank' }],
    },
];
