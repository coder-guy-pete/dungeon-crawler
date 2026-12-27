/** 16x16 pictures for the satchel, gear slots and stats. */
export const ICONS: Record<string, string[]> = {
    'sharp-stone': [
        '................', '..........kk....', '.........kwlk...', '........kwllk...', '.......kwlllk...', '......kwllGlk...', '......kllGGlk...', '.....kllGGGk....',
        '.....klGGGGk....', '....klGGGgk.....', '....kGGGggk.....', '...kGGGggk......', '...kGGggk.......', '....kggk........', '.....kk.........', '................'],
    'iron-bar': [
        '................', '............kkk.', '...........kGlk.', '..........kGlgk.', '.........kGlgk..', '........kGlgk...', '.......kGlgk....', '......kGogk.....',
        '.....kGlgk......', '....kGlgk.......', '...kGogk........', '..kGlgk.........', '.kGlgk..........', '.kggk...........', '..kk............', '................'],
    'guards-sword': [
        '.............kkk', '............kwlk', '...........kwlGk', '..........kwlGk.', '.........kwlGk..', '........kwlGk...', '.......kwlGk....', '..k...kwlGk.....',
        '.kOk.kwlGk......', '..kOkwlGk.......', '...kOOGk........', '...kbOOk........', '..kbBkkOk.......', '.kbBk..kOk......', 'kOBk....k.......', 'kkk.............'],
    'hunters-dagger': [
        '................', '................', '...........kkk..', '..........kGGk..', '.........kGgk...', '........kGgk....', '....k..kGgk.....', '...kRkkGgk......',
        '....kRRgk.......', '.....kRRk.......', '....kKkRRk......', '...kKnk.kRk.....', '..kKnk...k......', '..kRk...........', '...k............', '................'],
    'leather-shield': [
        '....kkkkkkkk....', '..kktttttttBkk..', '.kttBBBBBBBttBk.', '.ktBttttttttBBk.', 'kttBttttttttBtBk', 'ktBtttkkkkttBtBk', 'ktBttkGllGktBtBk', 'ktBttkllGGktBtBk',
        'ktBttkGGGgktBtBk', 'ktBtttkkkkttBtBk', 'kttBttttttttBtBk', '.ktBttttttttBBk.', '.kttBBBBBBBtBBk.', '..kkBBBBBBBBkk..', '....kkkkkkkk....', '................'],
    'lantern': [
        '......kkkk......', '.....k....k.....', '.....k....k.....', '....kkkkkkkk....', '...kbBBBBBBbk...', '...kkkkkkkkkk...', '...kbkOYYOkbk...', '...kbkYwwYkbk...',
        '...kbkYwwYkbk...', '...kbkYwwYkbk...', '...kbkOYYOkbk...', '...kbkoOOokbk...', '...kkkkkkkkkk...', '...kbBBBBBBbk...', '....kkkkkkkk....', '................'],
    'chain-hauberk': [
        '...kkk....kkk...', '..kGlGkkkkGlGk..', '.kGlGlGkkGlGlGk.', 'kGlGlGlGlGlGlGlk', 'klGlGlGlGlGlGlGk', 'kGlGklGlGlGkGlGk', 'klGlkGlGlGlklGlk', '.kkk.klGlGk.kkk.',
        '....kGlGlGlk....', '....klGlGlGk....', '....kGlGlGlk....', '....klGlGlGk....', '....kGlGlGlk....', '....kgGgGgGk....', '.....kkkkkk.....', '................'],
    'guards-livery': [
        '...kkk....kkk...', '..kgggkkkkgggk..', '.kggggoOOoggggk.', 'kgggggoOOogggggk', 'kngggnoOOonggngk', 'kngkggoOOoggkgnk', 'koOkggoOOoggkOok', '.kk.ngoOOogn.kk.',
        '....kgoOOogk....', '....kYYYYYYk....', '....kgoOOogk....', '....kgoOOogk....', '....kgoOOogk....', '....knoooonk....', '.....kkkkkk.....', '................'],
    'travellers-cloak': [
        '......kkkk......', '....kkaAAakk....', '...kaAkkkkAak...', '...kakKKKKkak...', '...kakKKKKkak...', '...kaAkKKkAak...', '...kkaAYYAakk...', '..kaaeaAAaeaak..',
        '..kaAeaAAaeAak..', '.kaAAeaAAaeAAak.', '.kaAAeaAAaeAAak.', '.kaAeeaAAaeeAak.', 'kaAAeaaAAaaeAAak', 'kaAeeaaAAaaeeAak', 'kkkkkkkkkkkkkkkk', '................'],
    'signet-ring': [
        '................', '.....kkkkkk.....', '....kKnnnnKk....', '....knwnwwnk....', '....knwwwnnk....', '....kKnwnnKk....', '.....kkOOkk.....', '....kYOkkOYk....',
        '...kYk....kOk...', '...kYk....kOk...', '...kYk....kOk...', '...kYYk..kOok...', '....kYYOOOok....', '.....kkoookk....', '.......kkk......', '................'],
    'wrens-token': [
        '................', '.......kk.......', '......k..k......', '.......kk.......', '.....kkkk.......', '....khhhhk......', '.kkkhkhhhtk.....', 'kOOhhhhhhttkkk..',
        '.kkkhhhtttthhtk.', '...khhttttthttk.', '...kthhhhhhttk..', '....ktthhttkk...', '.....kktttk.....', '.......kbk......', '.......kbk......', '................'],
    'bent-coin': [
        '................', '.........kkkk...', '.......kkYYYYk..', '......kYYOOOYk..', '.....kYOOoOOYk..', '....kYOOooOYk...', '...kYOOoOOYk....', '..kkkkkkkkk.....',
        '..kYOOOOYYk.....', '..kYOooOOYk.....', '..kYOOooOYk.....', '...kYOOOOYk.....', '...kYYYYYk......', '....kkkkk.......', '................', '................'],
    'bandage': [
        '................', '................', '....kkkkkkkk....', '...kwwwwwwwwk...', '..kwwlllllwwwk..', '..kwlwwwwwlwwk..', '..kwlwllwwlwRk..', '..kwlwlwwwlRRkk.',
        '..kwlwwwwwlwRwwk', '..kwwlllllwwwwwk', '...kwwwwwwwwlwwk', '....kkkkkkkkwwlk', '...........klwwk', '............kkk.', '................', '................'],
    'lockpicks': [
        '................', '..kkk......kk...', '.klllk....kllk..', '.klkGk....klkk..', '.kkkGk....kGk...', '...kGk....kGk...', '...kGk....kGk...', '...kGk....kGk...',
        '...kGk....kGk...', '...kGk....kGk...', '..kkBkk..kkBkk..', '..kBtBk..kBtBk..', '..kBtBk..kBtBk..', '..kBBBk..kBBBk..', '...kkk....kkk...', '................'],
    'black-powder': [
        '..........kk....', '.........kYwk...', '......kkk.kOk...', '.....khhhk.k....', '....khk.khk.....', '...kkkkkkkkk....', '..kBtttttttBk...', '..kggGGGGGggk...',
        '..kBttRRRttBk...', '..kBtRkRkRtBk...', '..kBtRRRRRtBk...', '..kBttRRRttBk...', '..kggGGGGGggk...', '..kBtttttttBk...', '...kkkkkkkkk....', '................'],
    'coins': [
        '................', '................', '.......kkkk.....', '.....kkYYYYkk...', '....kYYOOOOYYk..', '....kOOYYYYOok..', '....kkoooookkk..', '..kkkkkkkkkkok..',
        '.kYYYYkkOOOook..', 'kYOOOOYYkkkkkk..', 'kOYYYYOokYYYYkk.', 'kkoooookYOOOOYYk', 'kOkkkkkkOYYYYOok', '.koooookkoooookk', '..kkkkk..kkkkk..', '................'],
    'master-key': [
        '................', '...kkkk.........', '..kYYYOk........', '.kYOkkOOk.......', '.kYk..kOk.......', '.kYk..kOk.......', '.kYOkkOOk.......', '..kOOOOOk.......',
        '...kkkkOOk......', '......kOOok.....', '.......kOOok.k..', '........kOOokOk.', '.........kOOOok.', '..........kOOok.', '.........kOkkk..', '..........k.....'],
    'ledger': [
        '................', '..kkkkkkkkkkk...', '.kKKKKKKKKKKhk..', '.kKnnnnnnnnKhk..', '.kKnOkkkkOnKhk..', '.kKnkOnnOknKhk..', '.kKnknYYnknKhk..', '.kKnknYYnknKhk..',
        '.kKnkOnnOknKhk..', '.kKnOkkkkOnKhk..', '.kKnnnnnnnnKhk..', '.kKKKKKKKKKKhk..', '.kKhhhhhhhhhhk..', '.kkwhwhwhwhwhk..', '..kkkkkkkkkkkk..', '................'],
    heart: [
        '................', '................', '..kkkk....kkkk..', '.kRRRRk..kRRRRk.', 'kRwwRRRkkRRRRRrk', 'kRwRRRRRRRRRRRrk', 'kRRRRRRRRRRRRRrk', 'kRRRRRRRRRRRRrrk',
        '.kRRRRRRRRRRrrk.', '..kRRRRRRRRrrk..', '...kRRRRRRrrk...', '....kRRRRrrk....', '.....kRRrrk.....', '......krrk......', '.......kk.......', '................'],
    luck: [
        '................', '....kkk..kkk....', '...kLLLkkLLEk...', '..kLLLLLLLLEEk..', '..kLLLELLELLEk..', '...kLLLEELLEk...', '..kkkLEEEELkkk..', '.kLLLLEEEELLLEk.',
        'kLLLLEELLEELLEEk', 'kLLEELLLLLEELEEk', '.kLLLLEkkLLLEEk.', '..kEEEk..kEEEk..', '...kkkkEkkkkk...', '......kEEk......', '.......kEk......', '........k.......'],
    strength: [
        '................', '................', '....kkkkkkkk....', '...kyykyykyyk...', '..kysskskskssk..', '..kysskskskssk..', '..kysskskskssk..', '..kykkkkkkkysk..',
        '..kSyssssskysk..', '..kSyyyyykyysk..', '...kSyyyyyyyk...', '....kSyyyyyk....', '....kkkkkkkk....', '....kRRRRRRk....', '....krrrrrrk....', '.....kkkkkk.....'],
    dexterity: [
        '................', '......kkkkkk....', '.ww...kttttBk...', '......kttttBk...', 'www...ktttBBk...', '......ktttBBk...', '.ww...ktttBk....', '......ktttBk....',
        'www...ktttBkk...', '.....kttttttBkk.', '.ww.ktttttttttBk', '....ktttttttttBk', '....kbbbbbbbbbbk', '....kkkkkkkkkkk.', '................', '................'],
    wisdom: [
        '................', '................', '................', '.....kkkkkk.....', '...kkwwwwwwkk...', '..kwwwUUUUwwwk..', '.kwwwUUccUUwwwk.', 'kwwwwUckkcUwwwwk',
        'kwwwwUckkwUwwwwk', '.kwwwUUccUUwwwk.', '..kwwwUUUUwwwk..', '...kklwwwwlkk...', '.....kkkkkk.....', '................', '................', '................'],
    charm: [
        '................', '...kkkkkkkkkk...', '..kwwwwwwwwwwk..', '.kwwwwwwwwwwwwk.', '.kwwwwwwwwwwwwk.', '.kwwkkwkkwkkwwk.', '.kwwkkwkkwkkwwk.', '.kwwwwwwwwwwwwk.',
        '.kwwwwwwwwwwwwk.', '..kwwwwwwwwwwk..', '...kkkwwkkkkk...', '.....kwwk.......', '.....kwk........', '.....kk.........', '................', '................'],
    memory: [
        '................', '.....kkkkkk.....', '...kkCCCCCCkk...', '..kCCwCCCCCCck..', '..kCwCCCCCCCck..', '.kCCCCCmmCCCcck.', '.kCCCCmVVmCCcck.', '.kCCCCmVVmCCcck.',
        '.kCCCCCmmCCCcck.', '..kCCCCCCCCcck..', '..kcCCCCCCccck..', '...kkcccccckk...', '....kkkkkkkk....', '...kBttttttBk...', '...kkkkkkkkkk...', '................'],
    empty: [
        '................', '................', '................', '................', '................', '......nnnn......', '.....n....n.....', '.....n....n.....',
        '.....n....n.....', '.....n....n.....', '......nnnn......', '................', '................', '................', '................', '................'],
};
