let word = prompt("Введите слово");

newWord = word.toLowerCase();
newWord = newWord.replaceAll(" ", "");

if (newWord.split("").reverse().join("") == newWord) {
   alert("Слово " + word + " является палиндромом."); 
} else {
    alert("Слово " + word + " не является палиндромом.");
}