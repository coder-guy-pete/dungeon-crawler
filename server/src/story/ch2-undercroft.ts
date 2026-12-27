import type { Choice, Scene } from '../game/types.js';

const toJunction: Choice = { id: 'on', text: 'Move on before your luck turns.', to: 'c2_junction' };

export const chapter2: Scene[] = [
    {
        id: 'c2_corridor', chapter: 2, title: 'Two Directions', art: 'corridor',
        text: [
            { when: { not: ['alarm'] }, text: 'The undercroft sleeps. To the left the passage bends toward lamplight and a murmur of voices. To the right there is nothing at all, and a great deal of it.' },
            { when: { flags: ['alarm'] }, text: 'Somewhere above, a door bangs and men start asking each other questions. To the left, lamplight and voices. To the right, darkness that does not ask anything.' },
        ],
        choices: [
            { id: 'light', text: 'Creep toward the light.', to: 'c2_voices' },
            { id: 'dark', text: 'Go into the dark.', once: true, to: 'c2_dark' },
        ],
    },
    {
        id: 'c2_dark', chapter: 2, title: 'The Long Dark', art: 'corridor_dark', cast: [{ sprite: 'rat' }],
        text: [
            { text: 'You walk with one hand on the wall until the wall stops you. A dead end. Something small runs over your foot and stops to consider you.' },
        ],
        choices: [
            {
                id: 'feel', text: 'Search the dead end by touch.', once: true,
                check: {
                    approach: 'notice', dc: 13,
                    success: { to: 'c2_niche', text: 'One brick is warmer than its neighbors. It turns.' },
                    fail: {
                        to: 'c2_dark', text: 'You find the rat again. The rat finds you more thoroughly.',
                        effects: { harm: { amount: 3, cause: 'vermin' } },
                    },
                },
            },
            { id: 'shine', text: 'Raise the lantern to the brickwork.', when: { wears: 'lantern' }, to: 'c2_niche' },
            { id: 'back', text: 'Turn back toward the light.', to: 'c2_voices' },
        ],
    },
    {
        id: 'c2_niche', chapter: 2, title: 'The One Who Nearly Left', art: 'corridor_dark',
        text: [
            { text: 'Behind the bricks sits a skeleton in a good grey cloak, knees drawn up, as if it had only stopped to rest. In its lap are a roll of linen and a coin bent nearly double.' },
            { text: 'Scratched in the mortar beside it: STAIRS TO THE PIT. SEWER UNDER THE CISTERN. DO NOT GO ALONE. I WENT ALONE.' },
        ],
        enter: { give: { 'travellers-cloak': 1, 'bent-coin': 1, bandage: 1 } },
        choices: [
            { id: 'thank', text: 'Thank the dead, and take what they left.', to: 'c2_voices', effects: { set: ['knows_sewer'] } },
        ],
    },
    {
        id: 'c2_voices', chapter: 2, title: 'The Guard Room', art: 'corridor_lit',
        redirect: [{ when: { flags: ['c2:past_guards'] }, to: 'c2_junction' }],
        text: [
            { text: 'Two guards at a card table. Behind them hang a ring of keys, a spare livery coat and a lit lantern. On a shelf by itself sits a small iron strongbox with HALE burned into the lid.' },
            { text: '"Four to hang at Ashveil, then," says one. "The spoon-carver out of the pit, too. Vane wants the town to watch."' },
            { text: '"She\'s nineteen," says the other. Nobody plays a card for a while.' },
        ],
        choices: [
            {
                id: 'sneak', text: 'Slip in while they stare at the table.', 
                check: {
                    approach: 'sneak', dc: 13,
                    success: { to: 'c2_guardroom', text: 'You cross the floor on the sides of your feet. Nobody has ever been so quiet.' },
                    fail: { to: 'c2_caught', text: 'A chair leg. Of course there is a chair leg.' },
                },
            },
            {
                id: 'wait', text: 'Wait for the watch to change.', to: 'c2_guardroom_late',
                effects: { set: ['late'] },
            },
            {
                id: 'past', text: 'Leave them to it, and steal past the doorway.', to: 'c2_junction',
                effects: { set: ['c2:past_guards'] },
            },
        ],
    },
    {
        id: 'c2_guardroom', chapter: 2, title: 'Within Arm\'s Reach', art: 'guard_room', cast: [{ sprite: 'guard' }], tense: true,
        text: [
            { text: 'The keys come off the hook without a sound. They are heavier than they look; that is how you know they are the right ones.' },
            { text: 'You have time for one more thing.' },
        ],
        enter: { give: { 'master-key': 1 }, set: ['c2:past_guards'] },
        choices: [
            { id: 'coat', text: 'Take the livery coat.', to: 'c2_guardroom2', effects: { give: { 'guards-livery': 1 } } },
            { id: 'lamp', text: 'Take the lantern.', to: 'c2_guardroom2', effects: { give: { lantern: 1 } } },
            { id: 'box', text: "Take Hale's strongbox down from the shelf.", to: 'c2_strongbox', effects: { set: ['c2:box'] } },
            { id: 'go', text: 'Enough. Go.', to: 'c2_junction' },
        ],
    },
    {
        id: 'c2_guardroom_late', chapter: 2, title: 'Change of the Watch', art: 'guard_room',
        text: [
            { text: 'You wait. It costs you most of an hour of a night that has few to spare. At last the two men stretch and go to wake their replacements.' },
            { text: 'The room is empty, for as long as it takes a sleepy man to find his boots.' },
        ],
        enter: { give: { 'master-key': 1 }, set: ['c2:past_guards'] },
        choices: [
            { id: 'coat', text: 'Take the livery coat.', to: 'c2_guardroom2', effects: { give: { 'guards-livery': 1 } } },
            { id: 'lamp', text: 'Take the lantern.', to: 'c2_guardroom2', effects: { give: { lantern: 1 } } },
            { id: 'box', text: "Open Hale's strongbox.", to: 'c2_strongbox', effects: { set: ['c2:box'] } },
        ],
    },
    {
        id: 'c2_guardroom2', chapter: 2, title: 'Greed', art: 'guard_room', tense: true,
        text: [
            { text: 'A sensible person would leave now. You look at what is still on the wall.' },
        ],
        choices: [
            {
                id: 'coat', text: 'Reach for the livery coat.', when: { lacks: ['guards-livery'] },
                check: {
                    approach: 'sneak', dc: 13,
                    success: { to: 'c2_junction', text: 'The coat is warm. You try not to think about whose it is.', effects: { give: { 'guards-livery': 1 } } },
                    fail: { to: 'c2_caught', text: 'The peg squeals.', effects: { give: { 'guards-livery': 1 } } },
                },
            },
            {
                id: 'lamp', text: 'Reach for the lantern.', when: { lacks: ['lantern'] },
                check: {
                    approach: 'sneak', dc: 12,
                    success: { to: 'c2_junction', text: 'You close the shutter and carry the light away in secret.', effects: { give: { lantern: 1 } } },
                    fail: { to: 'c2_caught', text: 'Every shadow in the room swings with it.', effects: { give: { lantern: 1 } } },
                },
            },
            {
                id: 'box', text: "Go back for Hale's strongbox.", when: { not: ['c2:box'] }, to: 'c2_strongbox',
                effects: { set: ['c2:box'] },
            },
            { id: 'go', text: 'Be sensible.', to: 'c2_junction' },
        ],
    },
    {
        id: 'c2_strongbox', chapter: 2, title: "Hale's Secret", art: 'guard_room', tense: true,
        text: [
            { text: 'The lock is small and mean. Inside, something rolls when you tilt it: something round, something heavy.' },
        ],
        choices: [
            {
                id: 'open', text: 'Tease the lock open.',
                check: {
                    approach: 'tinker', dc: 13,
                    success: { to: 'c2_ring', text: 'Click. You were born for this, or at least trained for it.' },
                    fail: { to: 'c2_caught', text: 'The lid flies up, strikes the shelf, and announces you.', effects: { give: { 'signet-ring': 1 } } },
                },
            },
            { id: 'leave', text: 'Leave it, and go.', to: 'c2_junction' },
        ],
    },
    {
        id: 'c2_ring', chapter: 2, title: 'The Heron', art: 'guard_room',
        text: [
            { text: 'A signet ring: a heron cut in black stone. Under it is a pressed flower, and a child\'s drawing of a cook in a tall hat, signed Your Brother.' },
            { text: 'You slide the ring on. The cold of it goes up your arm, and a door opens in your head.' },
            { text: 'A cabinet. Blue bottles. You, lifting this ring off a sleeping man\'s finger, and a black account book from under his pillow. You are smiling. You were good at this. You were the best there was.' },
        ],
        enter: { give: { 'signet-ring': 1 }, set: ['memory:vault'], recap: "You took back the Regent's ring, and remembered the night you stole it." },
        choices: [toJunction],
    },
    {
        id: 'c2_caught', chapter: 2, title: 'Seen', art: 'guard_room', cast: [{ sprite: 'guard' }], tense: true,
        text: [
            { text: 'A young guard stands in the doorway with a bowl of soup in each hand. For one long moment, the two of you share the same expression.' },
        ],
        choices: [
            {
                id: 'fight', text: 'Get to him before the bowls hit the floor.',
                check: {
                    approach: 'fight', dc: 14,
                    success: {
                        to: 'c2_junction', text: 'Soup everywhere. He is asleep in it, breathing. You take the sword he never drew.',
                        effects: { give: { 'guards-sword': 1 }, set: ['c2:past_guards'] },
                    },
                    fail: {
                        to: 'c2_junction', text: 'He drops the soup and draws, and is better at the second thing. You break past him bleeding.',
                        effects: { harm: { amount: 11, cause: 'blade' }, set: ['alarm', 'c2:past_guards'] },
                    },
                },
            },
            {
                id: 'bluff', text: '"Finally. Is one of those mine?"',
                check: {
                    approach: 'talk', dc: 15, mods: [{ when: { wears: 'guards-livery' }, bonus: 6, label: 'You are in uniform' }],
                    success: {
                        to: 'c2_junction', text: 'He hands you one. You thank him. You eat it as you walk away, and it is the best soup in the world.',
                        effects: { heal: 4, set: ['c2:past_guards'], recap: 'You talked a guard out of his supper.' },
                    },
                    fail: {
                        to: 'c2_junction', text: 'He throws it instead. It is very hot soup.',
                        effects: { harm: { amount: 7, cause: 'beating' }, set: ['alarm', 'c2:past_guards'] },
                    },
                },
            },
            {
                id: 'run', text: 'Go through him, and keep going.',
                check: {
                    approach: 'move', dc: 13,
                    success: { to: 'c2_junction', text: 'You go under the soup. It is the finest thing you have ever done.', effects: { set: ['alarm', 'c2:past_guards'] } },
                    fail: { to: 'c2_junction', text: 'His sword finds your side on the way by.', effects: { harm: { amount: 9, cause: 'blade' }, set: ['alarm', 'c2:past_guards'] } },
                },
            },
        ],
    },
    {
        id: 'c2_junction', chapter: 2, title: 'Where the Ways Part', art: 'corridor',
        text: [
            { text: 'Four ways meet here under a smoking torch. An iron-bound door. A plank door that smells of cellars. A stair, going down, with a sound on it like many people breathing. And from the last arch, running water.' },
            { when: { flags: ['alarm'] }, text: 'Behind you, the shouting has begun to organize itself.' },
            { when: { flags: ['late'] }, text: 'Through a grating overhead, the sky is no longer quite black.' },
        ],
        choices: [
            { id: 'armory', text: 'Unlock the iron-bound door.', when: { has: { 'master-key': 1 }, not: ['c2:armory'] }, to: 'c2_armory', effects: { set: ['c2:armory'] } },
            {
                id: 'armory_force', text: 'Force the iron-bound door.', when: { lacks: ['master-key'], not: ['c2:armory'] },
                check: {
                    approach: 'force', dc: 16,
                    success: { to: 'c2_armory', text: 'The lock is iron, but the frame is only wood.', effects: { set: ['c2:armory'] } },
                    fail: { to: 'c2_junction', text: 'The door wins. Your shoulder will remember it, and so will anyone within earshot.', effects: { harm: { amount: 2, cause: 'beating', raw: true }, set: ['c2:armory', 'alarm'] } },
                },
            },
            { id: 'store', text: 'Unlock the plank door.', when: { has: { 'master-key': 1 } }, locked: 'Needs the master key.', once: true, to: 'c2_storeroom' },
            { id: 'pit', text: 'Go down the stair, toward the breathing.', to: 'c3_arrive' },
            { id: 'dark', text: 'Take the lantern back to that long dark passage.', when: { wears: 'lantern', lacks: ['travellers-cloak'] }, once: true, to: 'c2_dark' },
            { id: 'water', text: 'Follow the sound of water.', to: 'c2_cistern' },
        ],
    },
    {
        id: 'c2_armory', chapter: 2, title: 'The Armory', art: 'armory',
        text: [
            { text: 'Steel, in rows, waiting. The castle keeps its weapons better than its people.' },
            { text: 'You can carry one good thing out of here quietly. Two, if you are quick. What will you be: sharp, or safe, or neither?' },
        ],
        choices: [
            { id: 'sword', text: 'Take a sword.', when: { lacks: ['guards-sword'] }, to: 'c2_armory2', effects: { give: { 'guards-sword': 1 } } },
            { id: 'mail', text: 'Take the chain hauberk.', to: 'c2_armory2', effects: { give: { 'chain-hauberk': 1 } } },
            { id: 'shield', text: 'Take a leather shield.', to: 'c2_armory2', effects: { give: { 'leather-shield': 1 } } },
            { id: 'picks', text: 'Take the lockpicks from the drawer.', to: 'c2_armory2', effects: { give: { lockpicks: 1 } } },
        ],
    },
    {
        id: 'c2_armory2', chapter: 2, title: 'Steps in the Passage', art: 'armory', tense: true,
        text: [
            { text: 'Boots outside, and a jingle of keys. Someone has come to count the swords.' },
        ],
        choices: [
            {
                id: 'sword', text: 'Snatch a sword on the way out.', when: { lacks: ['guards-sword'] },
                check: {
                    approach: 'sneak', dc: 13,
                    success: { to: 'c2_junction', text: 'You are out the far door as the near one opens. Behind you, a voice begins to count.', effects: { give: { 'guards-sword': 1 } } },
                    fail: { to: 'c2_armory_fight', text: 'One sword leaves the rack. The other eleven follow it.', effects: { give: { 'guards-sword': 1 } } },
                },
            },
            {
                id: 'mail', text: 'Drag the hauberk off its stand.', when: { lacks: ['chain-hauberk'] },
                check: {
                    approach: 'sneak', dc: 15,
                    success: { to: 'c2_junction', text: 'You carry it out like a sleeping snake.', effects: { give: { 'chain-hauberk': 1 } } },
                    fail: { to: 'c2_armory_fight', text: 'Ten thousand little rings say your name.', effects: { give: { 'chain-hauberk': 1 } } },
                },
            },
            {
                id: 'shield', text: 'Unhook a shield as you pass.', when: { lacks: ['leather-shield'] },
                check: {
                    approach: 'sneak', dc: 12,
                    success: { to: 'c2_junction', text: 'It comes down soft as a hat.', effects: { give: { 'leather-shield': 1 } } },
                    fail: { to: 'c2_armory_fight', text: 'It rolls. It rolls a remarkably long way.', effects: { give: { 'leather-shield': 1 } } },
                },
            },
            { id: 'go', text: 'Be satisfied, and leave.', to: 'c2_junction' },
        ],
    },
    {
        id: 'c2_armory_fight', chapter: 2, title: 'The Man Who Counts Swords', art: 'armory', cast: [{ sprite: 'guard' }], tense: true,
        text: [
            { text: 'A guard, grey at the temples, sword already out. He does not grin and he does not shout. He has done this before.' },
        ],
        choices: [
            {
                id: 'fight', text: 'Stand and fight.',
                check: {
                    approach: 'fight', dc: 15,
                    success: { to: 'c2_junction', text: 'It is ugly, and it is quick. He sits down against the wall, holding his arm, and nods to you as if you had passed something.', effects: { give: { coins: 3 }, stat: { strength: 1 }, recap: 'You beat the old armorer sword to sword, and let him live.' } },
                    fail: { to: 'c2_junction', text: 'He opens you up twice before you find the door.', effects: { harm: { amount: 14, cause: 'blade' }, set: ['alarm'] } },
                },
            },
            {
                id: 'rack', text: 'Pull the weapon rack down between you.',
                check: {
                    approach: 'force', dc: 13,
                    success: { to: 'c2_junction', text: 'It takes him some time to climb out from under forty swords. You do not wait.' , effects: { set: ['alarm'] } },
                    fail: { to: 'c2_junction', text: 'It falls the wrong way. You leave through it, more or less.', effects: { harm: { amount: 9, cause: 'blade' }, set: ['alarm'] } },
                },
            },
        ],
    },
    {
        id: 'c2_storeroom', chapter: 2, title: 'Bad Things in Barrels', art: 'storeroom',
        text: [
            { text: 'Salt pork, lamp oil, linen, and behind them a dozen casks marked with a red hand. You lick a finger, touch the dust, and taste it. Black powder.' },
            { text: 'Through the floorboards you hear low voices. The pit is right below you.' },
        ],
        choices: [
            { id: 'powder', text: 'Fill a small cask, and pocket flint and steel.', once: true, to: 'c2_storeroom', effects: { give: { 'black-powder': 1 } } },
            { id: 'linen', text: 'Roll up some clean linen.', once: true, to: 'c2_storeroom', effects: { give: { bandage: 2 } } },
            {
                id: 'fuse', text: 'Lay a fuse along the far wall, and light it.', when: { has: { 'black-powder': 1 } },
                check: {
                    approach: 'tinker', dc: 13, mods: [{ when: { wears: 'lantern' }, bonus: 2, label: 'A good flame' }],
                    success: { to: 'c3_arrive', text: 'You count to nine from behind the pork barrels. The far wall goes away, and every guard in Mythrodor runs toward the hole you are not in. A gap in the floor yawns down into the pit.', effects: { set: ['breached'], take: { 'black-powder': 1 }, recap: 'You blew a hole in Castle Mythrodor.' } },
                    fail: { to: 'c3_arrive', text: 'You count to four. You had meant to count to nine. The floor drops you into the pit along with most of the pork.', effects: { set: ['breached', 'alarm'], take: { 'black-powder': 1 }, harm: { amount: 14, cause: 'powder' }, recap: 'You blew a hole in Castle Mythrodor, with yourself in it.' } },
                },
            },
            { id: 'back', text: 'Return to the crossing.', to: 'c2_junction' },
        ],
    },
    {
        id: 'c2_cistern', chapter: 2, title: 'The Cistern', art: 'cistern',
        text: [
            { text: 'Black water falls out of the wall into blacker water below, and leaves through a drain just wide enough for shoulders. That way lies the river. That way lies out.' },
            { text: 'Through a grating by your feet comes a thin sound. Down in the pit, somebody is humming.' },
        ],
        choices: [
            { id: 'drain', text: 'Climb into the drain, and do not look back.', to: 'c2_sewer' },
            {
                id: 'grate', text: 'Lift the grating, and climb down to the humming.',
                check: {
                    approach: 'move', dc: 12,
                    success: { to: 'c3_arrive', text: 'You go down the chain hand over hand.' },
                    fail: { to: 'c3_arrive', text: 'The chain is shorter than the drop.', effects: { harm: { amount: 7, cause: 'fall' } } },
                },
            },
            { id: 'back', text: 'Return to the crossing.', to: 'c2_junction' },
        ],
    },
    {
        id: 'c2_sewer', chapter: 2, title: 'Alone', art: 'sewer',
        text: [
            { text: 'You crawl. The humming follows you for a while, and then it does not.' },
            { when: { wears: 'chain-hauberk' }, text: 'The mail drags at you with every yard. The water ahead sounds deep.' },
            { text: 'The drain ends at a lip of stone. Below it there is a long drop, and a white roar.' },
        ],
        enter: { set: ['abandoned', 'wren_taken'], recap: 'You left the prisoners in the pit, and went out through the drain alone.' },
        choices: [
            {
                id: 'climb', text: 'Climb down the wet stones.',
                check: {
                    approach: 'move', dc: 14,
                    success: { to: 'c4_bank', text: 'Toe, finger, toe. The river takes you gently by the ankles.' },
                    fail: { to: 'c4_bank', text: 'A stone turns. The fall takes longer than you would like.', effects: { harm: { amount: 11, cause: 'fall' } } },
                },
            },
            { id: 'jump', text: 'Trust the water, and jump.', when: { notWears: 'chain-hauberk' }, locked: 'Not in forty pounds of chain.', to: 'c4_bank', effects: { harm: { amount: 3, cause: 'water', raw: true } } },
        ],
    },
];
