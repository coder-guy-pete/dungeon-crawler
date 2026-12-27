# Dungeon Crawler

 [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)  

## Description

  You wake in a cell under Castle Mythrodor with the taste of pennies in your mouth and no name. You hang at dawn.

  Dungeon Crawler is a storybook choose-your-own-adventure that plays like an 8-bit console RPG. Pick your path, pick what you carry, roll for the risky things, and try to remember who you were. It has five chapters, six endings, and one of those is well hidden. It runs on the MERN stack with a GraphQL API.

  Play it here: <https://dungeon-crawler-gl7l.onrender.com/>

![The hero, in a stolen mail shirt, meets Wren and Old Nan in the cells](./docs/screenshot.jpg)

## Table of Contents

* [Description](#description)
* [How to play](#how-to-play)
* [Installation](#installation)
* [How it is built](#how-it-is-built)
* [Sources](#sources)
* [Contributing](#contributing)
* [License](#license)
* [Questions](#questions)

## How to play

* **Risky choices** show their odds. The game rolls a d20, adds your stat and your gear, and compares it with a target. A 1 always fails and a 20 always succeeds.
* **Failing rarely ends the story.** It hurts, breaks things, or sends you somewhere worse.
* **Luck** re-rolls a failed check, one point at a time. You gain more with each chapter.
* **Gear** goes in four slots, and most of it has a price: a sword wins fights and ruins disguises, and mail stops blades and rings like a bell. Some choices only open with the right thing in hand. Dress before you walk into trouble, because you cannot change in the middle of it.
* **Death** sends you to the start of the chapter, or to a new tale.
* **Keyboard:** number keys choose, arrows move, Enter or Space skips the typing.

## Installation

**Prerequisites:** Node.js 22 or later. MongoDB only if you want to keep your saves.

1. Clone this repository and `cd` into it
2. `npm install`
3. `npm run play` starts the game on a temporary in-memory database at <http://localhost:3000>. The first run downloads a MongoDB binary.

To use a real database, create `server/.env` with `MONGODB_URI` and `JWT_SECRET_KEY`, then run `npm run start:dev`. If something else is using port 3001, set both `PORT` (server) and `API_PORT` (client) to another one.

| Command | What it does |
|---|---|
| `npm test` | Rules and story tests, then the Cypress component tests |
| `npm run build` | Builds the server and client |
| `npm run art` | Rebuilds the scene images and the sprite list |
| `npx tsx server/test/report.ts` | Simulates thousands of games and reports deaths and endings |

## How it is built

* `server/src/game` holds the rules, as plain functions with no database in them. The server decides everything; the browser only says which choice was made.
* `server/src/story` is the story, one file per chapter. To add a scene, write it there. The tests fail if a link is broken, a scene or choice can never be reached, or a reader could get stuck.
* `client/src/sprites` is the pixel art, typed out as letters in one shared palette. The hero is redrawn in whatever you are wearing.
* `scripts/scenes.mts` paints some scenes in code and converts the rest from `art/source`.

The first version grew out of [this decision tree](./docs/dungeon_crawler_decision_tree.jpg). It was only near the end that my instructor pointed out I had inadvertently built a linked list without knowing what one was.

## Sources

* Fonts: [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) and [VT323](https://fonts.google.com/specimen/VT323)
* [Skull icon from Flaticon](https://www.flaticon.com/free-icons/skull)

## Contributing

I am not accepting direct contributions at this time for this repository, but you are welcome to fork the repo and utilize this code as the basis for your own game.

## License

  This project is licensed under MIT. For more information, see (<https://opensource.org/licenses/MIT>)

## Questions

  **GitHub**: [coder-guy-pete](https://github.com/coder-guy-pete)

  For any questions, please contact me at: <hintze.peter@gmail.com>
