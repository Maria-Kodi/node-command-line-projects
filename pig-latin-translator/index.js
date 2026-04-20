const userInput = process.argv[2];
const vowels = ["a", "e", "i", "o", "u"];

if (!userInput) {
    console.log("Please enter a word to translate!");
} else {
    const word = userInput.toLowerCase();
    const firstLetter = word[0];

    if (vowels.some(v => v === firstLetter)) {
        console.log(word + "ay");
    } else {
        console.log(word.slice(1) + firstLetter + "ay");
    }
}
