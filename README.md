<div align="center">

<img src="src/assets/strategy.png" alt="" width="88">

# MindChess

**Play chess blindfolded with a friend, right in your browser.**

You type your moves and keep the position in your head. No account, no ads.

### [Play now at mindchess.pranav.dev](https://mindchess.pranav.dev)

<img src="docs/images/demo.gif" alt="Two players side by side typing the last moves of a game, then opening the board to see the final position" width="100%">

<sub>The end of Morphy's "Opera Game", played on two screens.</sub>

</div>

## Why blindfold?

Without a board to look at, you have to remember where every piece is and work out lines in your head. That trains memory, visualisation and calculation, and it carries over to ordinary games.

If you lose the thread, the board and score sheet are one click away. The host decides how many times each player can peek.

## Features

- **Play a friend with a code.** One player hosts, the other joins with a 4-character code.
- **Type your moves** in standard notation (`Nf3`, `O-O`, `Qxf7#`), or switch to picking from a list.
- **Limited peeks.** Turn the board and score sheet off, or allow 1, 3, 5, 7 or unlimited looks.
- **Set how strict it is.** Choose what happens on an illegal move, and whether takebacks are allowed.
- **Chat** with your opponent during the game.
- **Export the game** as PGN when it ends, ready for any analysis board.
- **Peer to peer.** Moves and chat go directly between the two browsers. Nothing is stored on a server.

## Screenshots

| Set the rules | Peek at the board |
| :---: | :---: |
| <img src="docs/images/lobby.png" alt="Lobby with game settings, the two players and the game code" width="420"> | <img src="docs/images/board.png" alt="Board tab showing the current position" width="420"> |
| **Check the score sheet** | **Chat as you play** |
| <img src="docs/images/scoresheet.png" alt="Score sheet listing each move for White and Black" width="420"> | <img src="docs/images/chat.png" alt="Chat window open over the board" width="420"> |

## How to play

1. Open [MindChess](https://mindchess.pranav.dev) and click **Play**.
2. Enter your name and click **Host Game**, then send your friend the game code.
3. Your friend enters their name and the code, and clicks **Join Game**.
4. The host picks the settings and clicks **Start Game**. Your friend then does the same.
5. Type a move and press **Submit**. White goes first.

## Run it locally

You need Node.js 18 or newer.

```bash
git clone https://github.com/pranavmodx/mindchess.git
cd mindchess
npm install
npm start
```

Then open **http://127.0.0.1:3000** in two windows to play against yourself.

> Use `127.0.0.1`, not `localhost`. On `localhost` the app looks for your own WebTorrent tracker at `ws://localhost:5000` instead of the public ones.

`npm run build` writes the production site to `build/`.

## How it works

MindChess is a static React app with no backend. The game code becomes a shared identifier that both browsers announce to public WebTorrent trackers. The trackers introduce the two players, and the game then runs over a direct WebRTC connection.

| Part | Built with |
| --- | --- |
| Interface | React 17, React Router, Sass |
| Chess rules | [chess.js](https://github.com/jhlywa/chess.js) |
| Board | [chessboard.jsx](https://github.com/willb335/chessboardjsx) |
| Connection | [P2PT](https://github.com/subins2000/p2pt) over WebRTC |

The tracker list is in [`src/config/constants.js`](src/config/constants.js). If players can't find each other, check there first: public trackers do go offline.

## Credits

Made by [@pranavmodx](https://pranav.dev). Icons and illustrations from [Freepik](https://www.freepik.com) and [Flaticon](https://www.flaticon.com).
