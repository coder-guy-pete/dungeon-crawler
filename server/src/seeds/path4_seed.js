import mongoose from "mongoose";

// Chapter 2: "The Road Through Ashveil" (segments 100-127)
// Players arrive here from any Chapter 1 win (segs 43, 49, 85, 86).
// Inventory and stats from Chapter 1 carry forward.

export const path4Segments = [

    // ============================================================
    // ACT 2a — THE FOREST (100-108)
    // ============================================================

    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 100,
        text: "You collapse onto the river bank, lungs burning, the castle wall still visible through the trees. The guards will send a search party before dawn. Somewhere ahead lies the town of Ashveil — your only chance at disappearing before they find you. Two paths stretch before you: the road is faster but exposed, and the tree line is slower but offers cover.",
        choices: [
            {
                text: "Take the road. Speed is your best chance.",
                nextSegmentId: 101,
                effects: {},
                soundEffect: '648336',
            },
            {
                text: "Stay in the tree line. Cover over speed.",
                nextSegmentId: 102,
                effects: { stats: { Dexterity: 1 } },
                soundEffect: '648336',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/castle_exit.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 101,
        text: "You move along the road at a desperate pace. The night is quiet — too quiet. Ahead, you spot an abandoned merchant's cart, wheel broken and tipped into a ditch. It's been ransacked, but not thoroughly. Do you stop to search it?",
        choices: [
            {
                text: "Search the cart quickly.",
                nextSegmentId: 103,
                effects: {},
                soundEffect: '660335',
            },
            {
                text: "Keep moving. No time to stop.",
                nextSegmentId: 104,
                effects: { stats: { Dexterity: 1 } },
                soundEffect: '648336',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/castle_exit.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 102,
        text: "You move through the undergrowth in darkness, branches catching your arms. Progress is slow. Then you see it — a campfire through the trees. Could be travelers. Could be a patrol.",
        choices: [
            {
                text: "Creep closer to see who it is.",
                nextSegmentId: 105,
                effects: { stats: { Wisdom: 1 } },
                requirements: { stats: { Dexterity: 6 } },
                soundEffect: '648336',
            },
            {
                text: "Circle wide around it.",
                nextSegmentId: 106,
                effects: {},
                soundEffect: '648336',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/dungeon_corridor.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 103,
        text: "Under the wrecked canvas you find half a loaf of hard bread, a water skin, and a small purse of coin left in a hidden compartment. Someone was in a hurry when they left this behind. You also find a crude map scratched on hide — it shows the road to Ashveil.",
        choices: [
            {
                text: "Take what you can and get back on the road.",
                nextSegmentId: 104,
                effects: { inventory: { "Coins": 4 }, stats: { HP: 5, Wisdom: 1 } },
                soundEffect: '660335',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/castle_exit.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 104,
        text: "The road bends around a dark copse of trees — and then you hear hoofbeats behind you. A rider, moving fast and with purpose. He pulls alongside and blocks your path. He is not in castle livery, but his eyes are cold and his purse jangles with coin. A bounty hunter. 'Dead or alive,' he says. 'King pays either way.'",
        choices: [
            {
                text: "Stand your ground and fight.",
                nextSegmentId: 107,
                effects: { stats: { HP: -8 } },
                requirements: { stats: { Strength: 6 } },
                soundEffect: '493918',
            },
            {
                text: "Fight — you have a weapon.",
                nextSegmentId: 107,
                effects: { stats: { HP: -5 } },
                requirements: { inventory: { "Sword": 1 } },
                soundEffect: '493918',
            },
            {
                text: "Bolt into the trees.",
                nextSegmentId: 108,
                effects: { stats: { Dexterity: 1 } },
                soundEffect: '648336',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/guard_fight.png',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 105,
        text: "You ease through the bracken until you can see the fire. Three people — an old woman, a man with a lame leg, and a young girl. Travelers, not soldiers. When the woman spots you she doesn't scream. She just says, quietly, 'Sit down. You look half-dead.' They feed you and hide you in their wagon until morning.",
        choices: [
            {
                text: "Accept their help and rest.",
                nextSegmentId: 109,
                effects: { stats: { HP: 10, Charm: 1 } },
                soundEffect: '682879',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/dungeon_corridor.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 106,
        text: "You give the fire a wide berth, pushing through tangles of bracken for what feels like hours. You lose the road entirely for a stretch. By the time you find it again your ankle has twisted and the cold has seeped into your bones.",
        choices: [
            {
                text: "Push on. No choice.",
                nextSegmentId: 108,
                effects: { stats: { HP: -5, Dexterity: -1 } },
                soundEffect: '648336',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/dungeon_corridor.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 107,
        text: "The fight is brutal and short. He is skilled — but prison has sharpened something in you. You land the decisive blow and he crumples, knocked senseless. His horse bolts into the trees. You search his saddlebag: coin, a dagger, and a bounty notice with a poor likeness of your face. You take the coin and move on before he wakes.",
        choices: [
            {
                text: "Take his coin and press on by foot.",
                nextSegmentId: 111,
                effects: { inventory: { "Coins": 6 }, stats: { Strength: 1 } },
                soundEffect: '626259',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/guard_fight.png',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 108,
        text: "You crash through the trees with the bounty hunter crashing through behind you, close enough that you can hear him cursing. Ahead the sound of running water — a stream. You have one chance.",
        choices: [
            {
                text: "Wade across and keep running.",
                nextSegmentId: 111,
                effects: { stats: { HP: -3 } },
                requirements: { stats: { Dexterity: 5 } },
                soundEffect: '648336',
            },
            {
                text: "Slide down the bank and hide in the shadows beneath the overhang.",
                nextSegmentId: 112,
                effects: {},
                soundEffect: '682879',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/waterfall.gif',
    },

    // ============================================================
    // ACT 2b — ASHVEIL OUTSKIRTS (109-117)
    // ============================================================

    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 109,
        text: "Buried in the straw in the back of the travelers' wagon, you reach Ashveil's eastern gate as the sky lightens. The old woman gives you a nod when she drops you at the edge of the market district. 'Walk like you belong here,' she says. You are inside the walls.",
        choices: [
            {
                text: "Slip into the market district.",
                nextSegmentId: 118,
                effects: { stats: { Luck: 1 } },
                soundEffect: '648336',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/castle_entrance.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 110,
        text: "You arrive at the Ashveil gate mounted on the bounty hunter's stolen horse. Gate guards eye you. You look rough — escaped prisoner rough. But the horse buys a moment of doubt.",
        choices: [
            {
                text: "Ride in with confidence and a ready story.",
                nextSegmentId: 114,
                effects: {},
                requirements: { stats: { Charm: 5 } },
                soundEffect: '648336',
            },
            {
                text: "Leave the horse in the trees and walk in on foot.",
                nextSegmentId: 113,
                effects: {},
                soundEffect: '648336',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/castle_entrance.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 111,
        text: "You arrive at the Ashveil gate on foot, mud-covered and exhausted. The two gate guards are suspicious. The town gate is still manned at this hour — small blessing, since the night shift is usually less thorough. They size you up.",
        choices: [
            {
                text: "Spin a convincing story — merchant's assistant, delayed by road trouble.",
                nextSegmentId: 114,
                effects: { stats: { Charm: 1 } },
                requirements: { stats: { Charm: 4 } },
                soundEffect: '641692',
            },
            {
                text: "Bribe them without a word.",
                nextSegmentId: 115,
                effects: { inventory: { "Coins": -5 } },
                requirements: { inventory: { "Coins": 5 } },
                soundEffect: '641692',
            },
            {
                text: "Wait for a shift change and slip through unnoticed.",
                nextSegmentId: 116,
                effects: {},
                requirements: { stats: { Dexterity: 7 } },
                soundEffect: '648336',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/castle_entrance.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 112,
        text: "You press yourself into the cold mud beneath the overhanging bank. The bounty hunter splashes to the water's edge above you, stands there breathing hard for a long moment. Then his footsteps retreat. You wait until the silence is absolute before pulling yourself out, soaked through and shaking.",
        choices: [
            {
                text: "Get moving — you need to reach Ashveil before light.",
                nextSegmentId: 111,
                effects: { stats: { HP: -5, Wisdom: 1 } },
                soundEffect: '648336',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/waterfall.gif',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 113,
        text: "You approach the Ashveil gate on foot as dawn breaks. The guards are alert. One steps forward. 'State your business.' You look like exactly what you are.",
        choices: [
            {
                text: "Talk your way in — you were robbed on the road, just need a bed.",
                nextSegmentId: 114,
                effects: { stats: { Charm: 1 } },
                requirements: { stats: { Charm: 4 } },
                soundEffect: '641692',
            },
            {
                text: "Offer coin without explaining yourself.",
                nextSegmentId: 115,
                effects: { inventory: { "Coins": -5 } },
                requirements: { inventory: { "Coins": 5 } },
                soundEffect: '641692',
            },
            {
                text: "Slip through during the changeover when their attention shifts.",
                nextSegmentId: 116,
                effects: {},
                requirements: { stats: { Dexterity: 7 } },
                soundEffect: '648336',
            },
            {
                text: "Turn back — maybe there is another way.",
                nextSegmentId: 117,
                effects: {},
                soundEffect: '648336',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/castle_entrance.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 114,
        text: "The guard studies you for a long moment. You meet his gaze, steady as you can. Then he steps aside. 'Move along.' You walk into Ashveil without looking back.",
        choices: [
            {
                text: "Find somewhere to collect yourself.",
                nextSegmentId: 118,
                effects: { stats: { Luck: 1 } },
                soundEffect: '648336',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/castle_entrance.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 115,
        text: "You press the coins into the guard's hand without a word. He glances at his partner. His partner looks the other way. The gate swings open. Some doors, it turns out, are just a question of price.",
        choices: [
            {
                text: "Walk through.",
                nextSegmentId: 118,
                effects: {},
                soundEffect: '648336',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/castle_entrance.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 116,
        text: "You watch from the shadows as the night shift hands off to the morning patrol. In the confusion of keys being exchanged and pleasantries made, you walk through the gate behind a cart of grain, invisible.",
        choices: [
            {
                text: "Disappear into the town.",
                nextSegmentId: 118,
                effects: { stats: { Dexterity: 1 } },
                soundEffect: '648336',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/castle_entrance.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 117,
        text: "You turn back toward the forest — and walk directly into a mounted patrol from the castle. They have a bounty notice. One of them looks at it, then at you. 'That's him,' he says quietly. You are taken without a fight. Dragged back to the dungeon in chains, this time with no loose stones in the walls.",
        choices: [
            {
                text: "You Lose.",
                nextSegmentId: 0,
                effects: {},
                soundEffect: '533034',
            },
        ],
        ending: true,
        win: false,
        loss: true,
        backgroundImage: './imgs/game_over.png',
    },

    // ============================================================
    // ACT 2c — ASHVEIL TOWN (118-125)
    // ============================================================

    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 118,
        text: "You are inside Ashveil. The pre-dawn streets are nearly empty. A dog barks somewhere. The smell of a bakery is almost enough to make you weep. You need information and a way out of the kingdom before the town fills up and someone recognizes your face. The tavern is lit and loud. The blacksmith's forge at the end of the lane is still glowing.",
        choices: [
            {
                text: "Go to the tavern. Information travels through ale.",
                nextSegmentId: 119,
                effects: {},
                soundEffect: '648336',
            },
            {
                text: "Go to the blacksmith. Tradespeople know every road out of town.",
                nextSegmentId: 120,
                effects: {},
                soundEffect: '648336',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/castle_entrance.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 119,
        text: "The tavern is loud, smoky, and perfect. You blend in easily — everyone here is a stranger to someone. You hear talk of a merchant caravan departing at dawn for the border crossing. Then you notice a hooded figure in the corner booth watching you with too much interest — and then giving you the faintest nod.",
        choices: [
            {
                text: "Approach the hooded figure.",
                nextSegmentId: 121,
                effects: { stats: { Wisdom: 1 } },
                soundEffect: '655978',
            },
            {
                text: "Find the caravan leader and arrange passage.",
                nextSegmentId: 122,
                effects: {},
                requirements: { stats: { Charm: 4 } },
                soundEffect: '641692',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/castle_entrance.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 120,
        text: "The blacksmith is a heavy man with a burned forearm and a deeply unhappy expression. When you explain — vaguely — that you need to leave the kingdom quickly, he doesn't ask questions. 'I've helped others in your situation before,' he says. 'The old tunnels under the south wall. Smugglers built them. I'll show you the entrance.' He pauses. 'Or if you need your steel seen to first, I can do that as well.'",
        choices: [
            {
                text: "Ask him to show you the tunnel entrance.",
                nextSegmentId: 123,
                effects: { stats: { Wisdom: 1 } },
                soundEffect: '655978',
            },
            {
                text: "Have him work on your weapon first.",
                nextSegmentId: 124,
                effects: {},
                requirements: { inventory: { "Sword": 1 } },
                soundEffect: '450793',
            },
            {
                text: "Have him sharpen the metal bar.",
                nextSegmentId: 124,
                effects: {},
                requirements: { inventory: { "Metal Bar": 1 } },
                soundEffect: '450793',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/armory.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 121,
        text: "Up close, you can see it's a woman, middle-aged, with the careful stillness of someone who has spent years not being noticed. 'I escaped that castle eight years ago,' she says without preamble. 'I've helped others since. There's a tunnel under the south wall the smugglers use. I can get you to the entrance — but I'll need something for my trouble.'",
        choices: [
            {
                text: "Pay her.",
                nextSegmentId: 125,
                effects: { inventory: { "Coins": -3 } },
                requirements: { inventory: { "Coins": 3 } },
                soundEffect: '641692',
            },
            {
                text: "Ask her to explain the route instead so you can find it yourself.",
                nextSegmentId: 122,
                effects: {},
                soundEffect: '655978',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/dungeon_corridor.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 122,
        text: "The caravan leader is a stout woman with ink-stained fingers and no interest in your story. 'I don't need stories,' she says. 'I need someone who can load crates without complaining and stay invisible when the border guards search the wagon.' She gives you a time and a location. Dawn, south gate.",
        choices: [
            {
                text: "Agree. You'll be there.",
                nextSegmentId: 125,
                effects: { stats: { Charm: 1 } },
                soundEffect: '641692',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/castle_entrance.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 123,
        text: "The blacksmith leads you through a back alley to a cellar door beneath an abandoned tannery. He lifts the trapdoor to reveal stone steps going down. 'Follow the left passage. It comes out in the drainage ditch beyond the south wall.' He presses a small oil lamp into your hands. 'Don't thank me. Just don't get caught.'",
        choices: [
            {
                text: "Descend into the tunnel.",
                nextSegmentId: 126,
                effects: { stats: { Wisdom: 1 } },
                soundEffect: '468353',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/sewer.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 124,
        text: "The blacksmith takes your weapon and works it over the anvil with quiet expertise. When he hands it back the edge has a new authority to it. 'Whatever you're running from,' he says, 'it's better to run well-armed.' He points you toward the south wall tunnel without being asked.",
        choices: [
            {
                text: "Head for the south wall tunnel.",
                nextSegmentId: 126,
                effects: { stats: { Strength: 2 } },
                soundEffect: '450793',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/armory.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 125,
        text: "Dawn. The castle patrol has reached the north gate — you can hear the alarm bells from here, faint but unmistakable. Whatever your plan, it's now or never. The caravan is hitching horses at the south gate. The tunnel entrance is two alleys over.",
        choices: [
            {
                text: "Move fast — reach the tunnel before the patrol gets here.",
                nextSegmentId: 126,
                effects: { stats: { Dexterity: 1 } },
                requirements: { stats: { Dexterity: 5 } },
                soundEffect: '648336',
            },
            {
                text: "Stay calm and slip into the caravan as planned.",
                nextSegmentId: 126,
                effects: {},
                soundEffect: '648336',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/castle_entrance.webp',
    },

    // ============================================================
    // ACT 2 ENDINGS (126-127)
    // ============================================================

    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 126,
        text: "The tunnel is low and smells of old water and rats, but it holds. You crawl what feels like a quarter mile in the dark before you feel the air change. Then cold morning light hits your face. You pull yourself through a drainage grate and stand in a ditch beyond the south wall. Behind you, inside the town, the alarm bells are getting louder. You don't look back.",
        choices: [
            {
                text: "Walk into the hills beyond.",
                nextSegmentId: 127,
                effects: {},
                soundEffect: '626259',
            },
        ],
        ending: false,
        win: false,
        loss: false,
        backgroundImage: './imgs/sewer_exit.webp',
    },
    {
        _id: new mongoose.Types.ObjectId(),
        segmentId: 127,
        text: "You stand on a low hill as the sun clears the horizon. Far behind you, across the rolling countryside, the castle's towers are a dark smear against the dawn sky. The alarm bells are silent now — too far to hear. Ahead of you is open land, other kingdoms, other possibilities. The dungeon, the guards, the cold cell and the execution that was meant for you — all of it is behind you now. You are alive. You are free. You did it.",
        choices: [
            {
                text: "You Win!",
                nextSegmentId: 0,
                effects: {},
                soundEffect: '626259',
            },
        ],
        ending: true,
        win: true,
        loss: false,
        backgroundImage: './imgs/castle_exit.webp',
    },
];
