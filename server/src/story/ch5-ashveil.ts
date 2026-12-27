import type { Scene } from '../game/types.js';

export const chapter5: Scene[] = [
    {
        id: 'c5_gate', chapter: 5, title: 'The Gate of Ashveil', art: 'castle_gate', cast: [{ sprite: 'guard' }],
        text: [
            { text: 'Ashveil shuts its gate at night and opens it for money. Tonight there are twice the usual guards, and carts of new timber going in. You can hear hammering.' },
        ],
        choices: [
            { id: 'livery', text: 'Straighten your grey and orange coat, and march in.', when: { wears: 'guards-livery' }, to: 'c5_street', effects: { recap: "You walked into Ashveil in the Regent's own colors." } },
            { id: 'maud', text: 'Ride in under Maud\'s laundry.', when: { flags: ['maud_friend'] }, to: 'c5_street' },
            {
                id: 'talk', text: '"Carpenter. I\'m late. You want to be the one who tells him why?"',
                check: {
                    approach: 'talk', dc: 14,
                    success: { to: 'c5_street', text: 'They wave you through. Nobody wants to be the one.' },
                    fail: { to: 'c5_chase', text: '"Where\'s your hammer?" says the guard.' },
                },
            },
            { id: 'pay', text: 'Shake hands with the guard, with four coins in your palm.', when: { has: { coins: 4 } }, locked: 'Needs 4 coins.', to: 'c5_street', effects: { take: { coins: 4 } } },
            {
                id: 'sneak', text: 'Walk in on the blind side of a timber cart.',
                check: {
                    approach: 'sneak', dc: 14,
                    success: { to: 'c5_street', text: 'You are a shadow, then a plank, and then you are in Ashveil.' },
                    fail: { to: 'c5_chase', text: 'The cart stops. You do not.' },
                },
            },
        ],
    },
    {
        id: 'c5_chase', chapter: 5, title: 'Over the Rooftops', art: 'ashveil', cast: [{ sprite: 'guard' }], tense: true,
        text: [
            { text: 'Shouting. A whistle. An alley, a water butt, a low roof, and a gap between two chimneys that you could certainly have jumped when you were younger.' },
        ],
        choices: [
            {
                id: 'jump', text: 'Jump it.',
                check: {
                    approach: 'move', dc: 13,
                    success: { to: 'c5_street', text: 'You were never younger than this.' },
                    fail: { to: 'c5_street', text: 'You make most of it.', effects: { harm: { amount: 11, cause: 'fall' } } },
                },
            },
            {
                id: 'turn', text: 'Turn, and make them sorry they caught up.',
                check: {
                    approach: 'fight', dc: 14,
                    success: { to: 'c5_street', text: 'It is a narrow roof. They come one at a time, and leave the same way.', effects: { give: { coins: 3 } } },
                    fail: { to: 'c5_street', text: 'You take a cut and a fall, in that order, and lie behind a tannery until they give up.', effects: { harm: { amount: 13, cause: 'blade' } } },
                },
            },
        ],
    },
    {
        id: 'c5_street', chapter: 5, title: 'Before Dawn', art: 'ashveil',
        text: [
            { when: { not: ['c5:here'] }, text: 'Lamps are lit in windows that should be dark. In the square they are building something with a stair on one side and a drop on the other. In front of it, hung with orange, stands the Assize Hall, where Regent Vane will sit in judgment at sunrise.' },
            { when: { flags: ['c5:here'] }, text: 'The hammering has stopped. That is worse.' },
            { when: { flags: ['wren_taken'] }, text: 'A closed wagon rolls by with a grey guard at each corner. Between the slats, somebody is whittling.' },
            { when: { flags: ['rebels_saved'] }, text: 'A woman selling bread before anyone is awake to buy it gives you a slow wink. There is a bird carved on her basket.' },
        ],
        choices: [
            { id: 'tavern', text: 'Go to the Drowned Heron tavern.', once: true, to: 'c5_tavern', effects: { set: ['c5:here'] } },
            { id: 'forge', text: 'Go to the forge, where the fire is still lit.', to: 'c5_forge', when: { not: ['c5:forge_done'] }, effects: { set: ['c5:here'] } },
            { id: 'square', text: 'It is time. Go to the square.', to: 'c5_square', effects: { set: ['c5:here'] } },
        ],
    },
    {
        id: 'c5_tavern', chapter: 5, title: 'The Drowned Heron', art: 'tavern', cast: [{ sprite: 'isolde' }],
        text: [
            { text: 'Smoke, spilled ale, nobody\'s business but their own. In the corner booth a hooded woman lifts her head, and all the color goes out of her face.' },
            { text: '"You\'re alive," she says. There is ink on her fingers.' },
            { when: { not: ['memory:hand'] }, text: '"I\'m Isolde. We were... friends. Sit. There is a tunnel under the south wall, and I can have you out of the kingdom by sunrise. But tell me first: where did you hide the ledger?"' },
            { when: { flags: ['memory:hand'] }, text: 'You unfold the poster on the table between you, and smooth it flat. She does not look at it. She knows what it looks like.' },
        ],
        choices: [
            { id: 'accuse', text: '"You sold me."', when: { flags: ['memory:hand'] }, to: 'c5_confession' },
            { id: 'token', text: 'Say nothing. Set the carved bird on the table.', when: { has: { 'wrens-token': 1 } }, to: 'c5_confession', effects: { set: ['showed_token'] } },
            { id: 'flue', text: '"Under the cold flue. Whatever that means."', when: { flags: ['flue'], not: ['memory:hand'] }, to: 'c5_street', effects: { set: ['ledger_warned'], recap: 'You told Isolde where the ledger was, before you knew who she was.' } },
            {
                id: 'read', text: 'Watch her hands while she talks.', when: { not: ['memory:hand'] },
                check: {
                    approach: 'notice', dc: 14,
                    success: { to: 'c5_confession', text: 'Ink on her fingers. Your face on every wall. Oh.', effects: { set: ['memory:hand'] } },
                    fail: { to: 'c5_street', text: 'She is hiding something. But then, everyone in here is. You say you will think about it.', effects: { set: ['tunnel'] } },
                },
            },
            { id: 'leave', text: '"Just the tunnel. Where is it?"', to: 'c5_street', effects: { set: ['tunnel'] } },
        ],
    },
    {
        id: 'c5_confession', chapter: 5, title: 'What It Cost', art: 'tavern', cast: [{ sprite: 'isolde' }],
        text: [
            { when: { flags: ['showed_token'] }, text: 'She picks up the bird as if it might fly. It takes her two tries to speak. "She made the first one when she was six."' },
            { text: '"Vane took my daughter," says Isolde. "He put her in the pit and sent me one of her spoons. You, or Wren. I had one night to choose."' },
            { text: '"I would do it again," she says. "I have wished every day since that I were someone who wouldn\'t."' },
        ],
        enter: { set: ['tunnel'] },
        choices: [
            { id: 'forgive', text: '"So would I. Help me finish it."', to: 'c5_street', effects: { set: ['isolde_ally', 'flue'], recap: 'You forgave Isolde.' } },
            { id: 'leave', text: 'Get up, and leave her there with it.', to: 'c5_street', effects: { set: ['flue'], recap: 'You left Isolde alone with what she had done.' } },
            { id: 'purse', text: 'Hold out your hand. "Sixty coins, wasn\'t it?"', to: 'c5_street', effects: { give: { coins: 8 }, recap: 'You made Isolde pay you what she had been paid for you.' } },
        ],
    },
    {
        id: 'c5_forge', chapter: 5, title: "Tobin's Forge", art: 'forge', cast: [{ sprite: 'tobin' }],
        text: [
            { when: { not: ['c5:tobin'] }, text: 'The smith is a wide man with a burned forearm. He looks at you, puts down his hammer, and hugs you off the ground. Then he sees your face. "Ah," he says. "They gave you the cup. I\'m Tobin. You owe me eleven coins, but it\'ll keep."' },
            { when: { flags: ['c5:tobin'] }, text: 'Tobin works the bellows and pretends not to watch the street for you.' },
            { text: 'Two chimneys rise over the workshop. One roars. The other is swept clean and stone cold.' },
        ],
        choices: [
            { id: 'hone', text: '"Can you put a real edge on this?"', when: { armed: true, has: { coins: 2 }, not: ['honed'] }, locked: 'Needs a weapon in hand, and 2 coins.', once: true, to: 'c5_forge', effects: { take: { coins: 2 }, set: ['honed', 'c5:tobin'] } },
            { id: 'shield', text: 'Buy the shield on the wall.', when: { has: { coins: 3 }, lacks: ['leather-shield'] }, locked: 'Needs 3 coins, and an arm without a shield.', once: true, to: 'c5_forge', effects: { take: { coins: 3 }, give: { 'leather-shield': 1 }, set: ['c5:tobin'] } },
            { id: 'flue', text: 'Reach up into the cold flue.', when: { flags: ['flue'], not: ['ledger_warned'] }, to: 'c5_ledger', effects: { set: ['c5:tobin', 'c5:forge_done'] } },
            { id: 'flue_late', text: 'Reach up into the cold flue.', when: { flags: ['ledger_warned'] }, to: 'c5_race', effects: { set: ['c5:tobin', 'c5:forge_done'] } },
            {
                id: 'look', text: 'Something about this room itches. Look around.', when: { not: ['flue'] }, once: true,
                check: {
                    approach: 'notice', dc: 13, mods: [{ when: { flags: ['memory:vault'] }, bonus: 3, label: 'You remember the book' }],
                    success: { to: 'c5_ledger', text: 'Why would a smith keep one chimney cold?', effects: { set: ['c5:forge_done'] } },
                    fail: { to: 'c5_forge', text: 'It is a forge. It is hot. "You had a look like that before," says Tobin sadly.', effects: { set: ['c5:tobin'] } },
                },
            },
            { id: 'back', text: 'Go back to the street.', to: 'c5_street', effects: { set: ['c5:tobin'] } },
        ],
    },
    {
        id: 'c5_race', chapter: 5, title: 'A Moment Too Late', art: 'forge', cast: [{ sprite: 'guard' }, { sprite: 'isolde' }], tense: true,
        text: [
            { text: 'There is already an arm up the chimney, and it is wearing grey and orange. Isolde stands by the door. She will not look at you. "He has my daughter," she says.' },
            { text: 'The guard pulls out a black book, furred with soot.' },
        ],
        choices: [
            {
                id: 'fight', text: 'Take it from him.',
                check: {
                    approach: 'fight', dc: 14, mods: [{ when: {}, bonus: 2, label: 'Tobin has a hammer' }],
                    success: { to: 'c5_ledger', text: 'Tobin hits him once. You catch the book.' },
                    fail: { to: 'c5_street', text: 'Into the fire it goes, and you nearly after it. All that proof makes a very small flame.', effects: { harm: { amount: 11, cause: 'blade' }, set: ['ledger_burned'] } },
                },
            },
            {
                id: 'snatch', text: 'Snatch it, and run.',
                check: {
                    approach: 'move', dc: 14,
                    success: { to: 'c5_ledger', text: 'You always did have quick hands.' },
                    fail: { to: 'c5_street', text: 'The spine tears. He has the pages, and the fire has them next.', effects: { harm: { amount: 8, cause: 'blade' }, set: ['ledger_burned'] } },
                },
            },
        ],
    },
    {
        id: 'c5_ledger', chapter: 5, title: 'The Black Book', art: 'forge', cast: [{ sprite: 'tobin' }],
        text: [
            { text: 'Soot, a loose brick, and oilcloth. The ledger falls open where you must have opened it a hundred times.' },
            { text: 'To the apothecary, for blue bottles, forty crowns. To the physician, for his silence, two hundred. To four bearers, for the carrying of an empty box.' },
            { text: 'An empty box. The payments for blue bottles do not stop when the Queen dies. They go on every month for three years. You do not go on dosing the dead.' },
        ],
        enter: { give: { ledger: 1 }, set: ['memory:ledger'], recap: 'You took the ledger down from the cold flue, and understood it at last.' },
        choices: [
            { id: 'go', text: 'Wrap it up, and go out into the street.', to: 'c5_patrol' },
        ],
    },
    {
        id: 'c5_patrol', chapter: 5, title: 'A Patrol in the Lane', art: 'ashveil', cast: [{ sprite: 'hale', when: { not: ['hale_dead'] } }, { sprite: 'guard' }], tense: true,
        text: [
            { when: { flags: ['hale_spared'] }, text: 'A patrol turns the corner, with Sergeant Hale at the head of it. He sees you. He sees the black book under your arm. He turns around. "Nothing down here, lads," he says. "Try the river."' },
            { when: { flags: ['hale_dead'] }, text: 'A patrol turns the corner. They are not grinning. They served under Hale for nine years, and they know exactly who you are.' },
            { when: { not: ['hale_spared', 'hale_dead'] }, text: 'A patrol turns the corner, with Sergeant Hale at the head of it. The grin comes up like the sun. "There\'s my one too many," he says.' },
        ],
        choices: [
            { id: 'nod', text: 'Nod to him, and walk on.', when: { flags: ['hale_spared'] }, to: 'c5_street', effects: { set: ['hale_witness'], recap: 'Sergeant Hale saw you with the ledger, and looked the other way.' } },
            { id: 'salute', text: 'Salute, and keep your face down.', when: { wears: 'guards-livery', not: ['hale_spared'] },
                check: {
                    approach: 'talk', dc: 11,
                    success: { to: 'c5_street', text: 'The coat goes by them. Nobody looks at who is in it.' },
                    fail: { to: 'c5_street', text: '"Where are your boots, soldier?" You leave him to think about it, and lose some skin on a wall.', effects: { harm: { amount: 11, cause: 'blade' } } },
                },
            },
            {
                id: 'fight', text: 'Cut your way through.', when: { not: ['hale_spared'] },
                check: {
                    approach: 'fight', dc: 15, mods: [{ when: { flags: ['hale_dead'] }, bonus: -2, label: 'They want revenge' }],
                    success: { to: 'c5_street', text: 'You come out the other side with the book still under your arm.' },
                    fail: { to: 'c5_street', text: 'You come out the other side. Not all of the blood is theirs.', effects: { harm: { amount: 14, cause: 'blade' } } },
                },
            },
            {
                id: 'hide', text: 'Become part of the wall.', when: { not: ['hale_spared'] },
                check: {
                    approach: 'sneak', dc: 14,
                    success: { to: 'c5_street', text: 'They pass so close that you can smell the onions.' },
                    fail: { to: 'c5_street', text: 'A lantern swings your way. The chase costs you.', effects: { harm: { amount: 11, cause: 'arrow' } } },
                },
            },
        ],
    },
    {
        id: 'c5_square', chapter: 5, title: 'Sunrise', art: 'ashveil',
        text: [
            { text: 'The whole town has come, because the whole town was told to. The scaffold smells of fresh pine. The doors of the Assize Hall stand open.' },
            { when: { flags: ['wren_taken'] }, text: 'Wren is at the foot of the steps, hands tied, chin up.' },
            { when: { flags: ['rebels_saved'] }, text: 'You begin to see them in the crowd: a carved bird on a basket, on a collar, on the handle of a scythe. Wren catches your eye from under a hood, and waits.' },
            { when: { flags: ['nan_free'] }, text: 'At the edge of the crowd the woodcutters have brought an old woman in a shawl. She is humming.' },
        ],
        choices: [
            { id: 'hall', text: 'Walk up the steps, and into the hall.', to: 'c5_hall' },
            { id: 'rise', text: 'Nod to Wren.', when: { flags: ['rebels_saved'] }, to: 'c5_rising' },
            { id: 'trade', text: '"Let her go. I\'m the one you want."', when: { flags: ['wren_taken'] }, to: 'e_trade' },
            { id: 'tunnel', text: 'Turn your back on all of it, and take the south tunnel.', when: { flags: ['tunnel'] }, to: 'e_vanish' },
            { id: 'crowd', text: 'Pull up your collar, and walk out through the open gate.', when: { not: ['tunnel'] }, to: 'e_vanish' },
        ],
    },
    {
        id: 'c5_hall', chapter: 5, title: 'Regent Vane', art: 'throne', cast: [{ sprite: 'vane' }, { sprite: 'guard' }], tense: true,
        text: [
            { text: 'He is smaller than his portraits. He has a tidy beard, tired eyes, and a pale band on one finger where a ring used to be.' },
            { when: { has: { ledger: 1 } }, text: 'Then he sees what is under your arm, and he stops being tired. "Ah," says Vane. "My book. Shall we be sensible? Name a sum."' },
            { when: { lacks: ['ledger'] }, text: '"And here is the murderer," says Vane, to the room. "How considerate. We are ahead of schedule."' },
            { when: { memories: 5, flags: ['nan_free'] }, text: 'From the square, through the open doors, come eight notes. And everything you have remembered turns over, all at once, like a key.' },
        ],
        choices: [
            { id: 'queen', text: '"Bring in the old woman who hums."', when: { memories: 5, flags: ['nan_free'] }, to: 'e_queen' },
            {
                id: 'expose', text: 'Read the ledger aloud, to everyone.', when: { has: { ledger: 1 } }, locked: 'You have no proof.',
                check: {
                    approach: 'talk', dc: 20, mods: [
                        { when: { flags: ['hale_witness'] }, bonus: 4, label: 'Hale bears witness' },
                        { when: { flags: ['maud_friend'] }, bonus: 3, label: 'Maud speaks up' },
                        { when: { flags: ['isolde_ally'] }, bonus: 3, label: 'Isolde confesses' },
                        { when: { wears: 'signet-ring' }, bonus: 2, label: 'His ring, on your hand' },
                        { when: { flags: ['robbed_maud'] }, bonus: -2, label: 'Maud knows you' },
                    ],
                    success: { to: 'e_expose', text: 'You read the date. You read the sum. You read "for the carrying of an empty box." By then you could hear a feather land.' },
                    fail: { to: 'c5_guards', text: '"A forgery," says Vane, "by a thief." You see them decide to believe him. It is so much less trouble. "Guards."' },
                },
            },
            { id: 'sell', text: 'Name a sum.', when: { has: { ledger: 1 } }, to: 'e_sell' },
            {
                id: 'bluff', text: 'Hold up his ring. "Would you like to tell them, or shall I?"', when: { lacks: ['ledger'], wears: 'signet-ring' },
                check: {
                    approach: 'talk', dc: 19, mods: [
                        { when: { flags: ['hale_spared'] }, bonus: 4, label: 'Hale steps forward' },
                        { when: { flags: ['maud_friend'] }, bonus: 3, label: 'Maud speaks up' },
                        { when: { flags: ['isolde_ally'] }, bonus: 3, label: 'Isolde confesses' },
                    ],
                    success: { to: 'e_expose', text: 'You have no book at all. But he does not know that, and he looks, just once, toward the forge. Everybody sees him look.' },
                    fail: { to: 'c5_guards', text: '"There is my ring," says Vane warmly. "And there is my thief. Guards."' },
                },
            },
            { id: 'lunge', text: 'Enough talking. Go for him.', to: 'c5_guards' },
        ],
    },
    {
        id: 'c5_guards', chapter: 5, title: 'The Last Argument', art: 'throne', cast: [{ sprite: 'guard' }, { sprite: 'vane' }, { sprite: 'guard' }], tense: true,
        text: [
            { text: 'They come from both sides of the hall. Vane has stepped behind his chair. It is thirty feet to him, and thirty feet to the door.' },
        ],
        choices: [
            {
                id: 'fight', text: 'Thirty feet to Vane.',
                check: {
                    approach: 'fight', dc: 17, mods: [
                        { when: { flags: ['hale_spared'] }, bonus: 3, label: 'Hale draws beside you' },
                        { when: { flags: ['rebels_saved'] }, bonus: 3, label: 'The doors burst in' },
                    ],
                    success: { to: 'e_expose', text: 'You put him against the wall by his tidy collar. "Tell them," you say. And with the whole town in the doorway, he does.' },
                    fail: { to: 'c5_out', text: 'You get within an arm\'s length. You will remember that arm\'s length.', effects: { harm: { amount: 17, cause: 'blade' } } },
                },
            },
            {
                id: 'door', text: 'Thirty feet to the door.',
                check: {
                    approach: 'move', dc: 13,
                    success: { to: 'c5_out', text: 'You go through a window, in the end. It seemed quicker.' },
                    fail: { to: 'c5_out', text: 'You go through a window. You had not been intending to.', effects: { harm: { amount: 11, cause: 'fall' } } },
                },
            },
        ],
    },
    {
        id: 'c5_out', chapter: 5, title: 'What Is Left', art: 'ashveil',
        text: [
            { text: 'You are on your hands and knees on the cobbles, with your breath coming in pieces. The crowd has opened around you. Nobody is helping, but nobody is shouting for the guards, either.' },
            { text: 'There is still a road out. There may still be something else.' },
        ],
        choices: [
            { id: 'rise', text: 'Get up. Find Wren\'s eye. Nod.', when: { flags: ['rebels_saved'] }, to: 'c5_rising' },
            { id: 'trade', text: '"Take me. Let the girl go."', when: { flags: ['wren_taken'] }, to: 'e_trade' },
            { id: 'go', text: 'Take the road.', to: 'e_vanish' },
        ],
    },
    {
        id: 'c5_rising', chapter: 5, title: 'The Birds Take Wing', art: 'ashveil', cast: [{ sprite: 'wren' }, { sprite: 'prisoner' }, { sprite: 'guard' }], tense: true,
        text: [
            { text: 'Wren throws back her hood and whistles eight notes. All across the square, bread baskets turn out not to have bread in them.' },
            { text: 'The guards close up in front of the hall, shield to shield. Everyone is looking at you.' },
        ],
        choices: [
            {
                id: 'charge', text: 'Go first.',
                check: {
                    approach: 'fight', dc: 16, mods: [
                        { when: { wears: 'wrens-token' }, bonus: 3, label: 'They see the bird on you' },
                        { when: { flags: ['hale_spared'] }, bonus: 2, label: "Hale's men hang back" },
                        { when: { has: { ledger: 1 } }, bonus: 1, label: 'You know why' },
                    ],
                    success: { to: 'e_rebel', text: 'You hit the line, and the line is only people, and it breaks.' },
                    fail: { to: 'c5_barricade', text: 'You hit the line, and the line holds.', effects: { harm: { amount: 13, cause: 'blade' } } },
                },
            },
            {
                id: 'speak', text: 'Speak to the guards. "You have to live here afterward."',
                check: {
                    approach: 'talk', dc: 17, mods: [
                        { when: { flags: ['hale_spared'] }, bonus: 5, label: 'Hale puts down his sword' },
                        { when: { flags: ['hale_dead'] }, bonus: -4, label: 'You killed their sergeant' },
                        { when: { wears: 'wrens-token' }, bonus: 2, label: 'They see the bird on you' },
                    ],
                    success: { to: 'e_rebel', text: 'One shield lowers. Then another. Then it is just a row of tired men, stepping aside.' },
                    fail: { to: 'c5_barricade', text: 'An arrow answers you.', effects: { harm: { amount: 11, cause: 'arrow' } } },
                },
            },
        ],
    },
    {
        id: 'c5_barricade', chapter: 5, title: 'The Bread Carts', art: 'ashveil', cast: [{ sprite: 'wren' }, { sprite: 'guard' }], tense: true,
        text: [
            { text: 'You are behind an overturned cart with Wren and eleven others. "They\'re coming again," she says. "Do we hold?"' },
        ],
        choices: [
            {
                id: 'hold', text: '"We hold."',
                check: {
                    approach: 'fight', dc: 14, mods: [{ when: { wears: 'leather-shield' }, bonus: 2, label: 'Your shield closes the gap' }, { when: { wears: 'wrens-token' }, bonus: 2, label: 'They see the bird on you' }],
                    success: { to: 'e_rebel', text: 'They come again. They do not come a third time.' },
                    fail: { to: 'c5_scatter', text: 'You hold, and hold, and then there is nothing left to hold with.', effects: { harm: { amount: 16, cause: 'blade' } } },
                },
            },
            { id: 'break', text: '"No. Get them out."', to: 'c5_scatter', effects: { recap: 'At the bread carts, you chose their lives over the hall.' } },
        ],
    },
    {
        id: 'c5_scatter', chapter: 5, title: 'The Hills Again', art: 'ashveil', cast: [{ sprite: 'wren' }],
        text: [
            { text: 'You get most of them to the gate. Wren is bleeding from the scalp, and smiling. "He had to use every guard he\'s got," she says. "Everybody saw. Next time they\'ll all come."' },
        ],
        choices: [
            { id: 'with', text: '"There\'ll be a next time, then." Go with her.', to: 'e_rebel', effects: { set: ['rebel_hills'] } },
            { id: 'go', text: 'Shake her hand, and take the other road.', to: 'e_vanish' },
        ],
    },
];
