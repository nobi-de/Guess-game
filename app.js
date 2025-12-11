var secret = prompt("Guess the secret number from 1-10");

if (secret === "6" ){
    alert("Congratulation correct answer");
} 
if (secret < 6) {
    alert("Too low try again");
}
if (secret > 6) {
    alert("Too high try again");
}