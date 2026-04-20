const phrase = process.argv[2];
const shift = Number(process.argv[3]);

if (!phrase || Number.isNaN(shift)) {
  console.log("Please enter a phrase and a number!");
} else {
  const alphabet = "abcdefghijklmnopqrstuvwxyz".split("");

  function caesarCipher(text, shift) {
    let result = "";

    for (let i = 0; i < text.length; i++) {
      const originalChar = text[i];
      const char = originalChar.toLowerCase();

      const isLetter = alphabet.some(letter => letter === char);

      if (!isLetter) {
        result += originalChar;
        continue;
      }

      let index = -1;
      for (let j = 0; j < alphabet.length; j++) {
        if (alphabet[j] === char) {
          index = j;
          break;
        }
      }

      let newIndex = (index + shift) % 26;
      if (newIndex < 0) newIndex += 26;

      result += alphabet[newIndex];
    }

    return result;
  }

  console.log(caesarCipher(phrase, shift));
}