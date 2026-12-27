import type { Scene } from '../game/types.js';

export const endings: Scene[] = [
    {
        id: 'e_vanish', chapter: 6, title: 'No Name at All', art: 'forest_road', ending: { id: 'vanish', title: 'No Name at All' },
        text: [
            { text: 'By noon you are over the border. A woman at a well asks your name, and you give her the first one that comes to mind. It does as well as any.' },
            { when: { flags: ['wren_taken'] }, text: 'You hear about Ashveil a month later, from a peddler. They hanged a girl there who carved spoons. You buy one from him. You could not say why.' },
            { when: { flags: ['rebels_saved'] }, text: 'You hear that there is fighting in the hills behind Ashveil, and that their banner is a wooden bird. They tell a story about someone who opened the pit. They have got the hair wrong.' },
            { when: { has: { ledger: 1 } }, text: 'The black book props up one leg of your table. The table does not wobble. You do not sit there much.' },
            { text: 'You are free. You are quite sure of it. You check, every night, that the door is not locked.' },
        ],
        choices: [],
    },
    {
        id: 'e_expose', chapter: 6, title: 'Read Aloud', art: 'throne', cast: [{ sprite: 'maud', when: { flags: ['maud_friend'] } }, { sprite: 'hale', when: { flags: ['hale_spared'] } }, { sprite: 'isolde', when: { flags: ['isolde_ally'] } }], ending: { id: 'expose', title: 'Read Aloud' },
        text: [
            { text: 'It is not the soldiers who take Vane. It is the baker, and the smith, and a laundress with arms like a ship\'s ropes. They sit him on his own scaffold steps, and they wait with him for a magistrate, very politely.' },
            { when: { flags: ['hale_spared'] }, text: 'Hale hangs up his grey coat on the scaffold. He asks for his brother\'s name to be read out too, and it is.' },
            { when: { flags: ['wren_taken'] }, text: 'Somebody cuts Wren loose. She says you took your time.' },
            { when: { flags: ['nan_free'] }, text: 'All through it, at the edge of the crowd, an old woman hums eight notes. You feel that you have forgotten one last thing.' },
            { when: { not: ['nan_free'] }, text: 'They search the pit at Mythrodor by evening. They find an old woman\'s shawl, folded very neatly, and nobody in it.' },
            { text: 'Your name is in the ledger, as it turns out, on the last page, in Vane\'s own hand. It is a good name. You try it on, and it fits.' },
        ],
        choices: [],
    },
    {
        id: 'e_sell', chapter: 6, title: 'A Sensible Sum', art: 'throne', cast: [{ sprite: 'vane' }], ending: { id: 'sell', title: 'A Sensible Sum' },
        text: [
            { text: 'It is a very large sum. He counts it out himself, and he does not cheat you by a single crown. The book goes into the brazier. You both watch.' },
            { when: { flags: ['wren_taken'] }, text: 'Outside, a drum begins. "You needn\'t stay for that," says Vane, and he has them bring your horse to the back.' },
            { when: { flags: ['rebels_saved'] }, text: 'You pass Wren on the way out. She looks at the purse, and then at you, and takes the bird off her collar as if it had gone bad.' },
            { text: 'You buy a house with eleven rooms. On the first of every month a servant brings you a gift from the Regent, with his compliments: a blue bottle, very old, very fine.' },
            { text: 'You have not opened one. Not yet. But there are nights.' },
        ],
        choices: [],
    },
    {
        id: 'e_rebel', chapter: 6, title: 'The Wooden Bird', art: 'ashveil', cast: [{ sprite: 'wren' }, { sprite: 'prisoner' }], ending: { id: 'rebel', title: 'The Wooden Bird' },
        text: [
            { when: { not: ['rebel_hills'] }, text: 'By noon the orange is down from the Assize Hall. By evening somebody has hung a spoon over the door, carved into a bird, and nobody can agree who did it.' },
            { when: { flags: ['rebel_hills'] }, text: 'It takes two winters. You sleep in barns. You learn all their names, and you bury some of them. On the second spring you walk into Ashveil again, by the front gate, with four thousand people.' },
            { when: { flags: ['isolde_ally'] }, text: 'You see Isolde find her daughter in the crowd. You look away, because it is not yours to watch.' },
            { text: 'They want to know what to call you. You tell them the truth: that you do not know. "Then you can choose," says Wren, as if that were a perfectly ordinary thing to be given.' },
            { text: 'Vane got away over the border with one horse and no hat. There will be more to do. There are plenty of you to do it.' },
        ],
        choices: [],
    },
    {
        id: 'e_trade', chapter: 6, title: 'One for One', art: 'ashveil', cast: [{ sprite: 'wren' }], ending: { id: 'trade', title: 'One for One' },
        text: [
            { text: 'It goes very quiet. Vane, up on his steps, does the sum, and likes it. They cut Wren\'s ropes and use the same ones on you.' },
            { when: { flags: ['abandoned'] }, text: '"You left us," Wren says, as you pass her. "I came back," you say. It is not much. It is everything you have.' },
            { when: { not: ['abandoned'] }, text: '"You idiot," says Wren, crying. "I had a plan." You tell her you are sure it was a good one.' },
            { when: { has: { ledger: 1 } }, text: 'You shake her hand, and there is a black book in hers when you let go. You always did have quick hands.' },
            { text: 'There are thirteen steps. From the top you can see right over the wall, to the river, and the pines, and the sun just coming up behind them.' },
            { text: 'You remember, now that it does not matter, what your name was. You say it out loud. And down in the square, one after another, they begin to say it back.' },
        ],
        choices: [],
    },
    {
        id: 'e_queen', chapter: 6, title: 'The Ninth Note', art: 'throne', cast: [{ sprite: 'queen' }, { sprite: 'vane' }], ending: { id: 'queen', title: 'The Ninth Note' },
        text: [
            { text: 'They bring her up the steps in her borrowed shawl. Vane has gone the color of candle wax. "That is a washerwoman," he says.' },
            { text: '"She has been one," you say. "You paid forty crowns a month for it. Queen Maren never died. You only made her forget that she was alive."' },
            { text: 'You know what is behind that door, because you have been behind it. So you do not tell her who she is. You kneel down, and you hum eight notes, and you stop.' },
            { text: 'The whole hall holds its breath.' },
            { text: 'And the old woman looks at you, and at the chair, and at the man beside it; and in a voice they have not heard for three years, but which every one of them would know in the dark, Queen Maren sings the ninth.' },
            { text: 'Later, she asks what they should call you. You tell her. You remembered it on the steps.' },
        ],
        choices: [],
    },
];
