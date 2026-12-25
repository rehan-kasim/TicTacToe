const clickSound = new Audio("/sounds/click.mp3");
const slashSound = new Audio("/sounds/slash.mp3");

function playSound(sound) {
  sound.currentTime = 0;
  sound.play();
}

export function playWinSound() {
  playSound(slashSound);
}

export function playMarkSound() {
  playSound(clickSound);
}
