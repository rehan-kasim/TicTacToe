const DIGITS = "0123456789";

function makeCode() {
  let code = "";

  for (let i = 0; i < 4; i++){
    code = code + DIGITS[Math.floor(Math.random() * 10)];
  }

  return code;
}