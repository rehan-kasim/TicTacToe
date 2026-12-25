# Tic Tac Toe
A TicTacToe Made in React and tailwind With Peerjs As server

## Description
A TicTacToe Game MAde in React Tailwind With Peerjs ,Made with Very Clean And Minimal Animation.

The game has:
* **Vs computer** with Easy and Unbeatable modes
* **Pass & play** for two people
* **Online** play with a 4 digit room code, using PeerJS
* Sound effects and a dark mode toggle

### ScreenShots
![Bro dont read this shit raw](https://cdn.hackclub.com/01a2ad35-b602-7b42-9e71-c84bc02617a4/544f24df-e44f-4182-a309-ffcccd0ce432.png)
![Bro dont read this shit raw](https://user-cdn.hackclub-assets.com/01a2ad35-b53a-7478-a203-71ab307ad3a5/f4990613-4b99-4463-9713-f5e0489de87b.png)
## Getting Started
### Dependencies
* Node
* A modern browser
* VS Code optional

### Installing
* Download the GitHub repo as a zip
* Or do ```git clone https://github.com/rehan-kasim/tic-tac-toe```
```
npm install
```

### Executing Program
The game has two parts: the React and a small peer server. (peer server is only for online mode)

Or Just Open ```https://tictactoe-wheat-xi.vercel.app/``` online mode works in this

1. Start the frontend (in root):
```
npm run dev
```
Open the link Vite shows

2. Start the peer server (only for Online mode):
```
cd server
npm install
npm start
```

### Online Settings
The `.env` file tells the game where the server is. The default uses your own computer.
```
VITE_PEER_HOST=localhost
VITE_PEER_PORT=9000
VITE_PEER_SECURE=false
```
To use your own server on a VPS
```
VITE_PEER_HOST=your.domain.com
VITE_PEER_PORT=443
VITE_PEER_SECURE=true
```
Restart `npm run dev` after changing `.env`.

### Build
* Run ```npm run build``` to make the `dist/` folder
* Run ```npm run preview``` to test the build locally

### Help
* If you ran into any problem, just open an issue
* Or ask ChatGPT, I would do the same

## License
This project is licensed under the MIT License - see the LICENSE file for details