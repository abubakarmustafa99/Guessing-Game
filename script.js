let maximum = parseInt(prompt("Enter the Maximum num!"));
while(!maximum){
    maximum = parseInt(prompt("Enter a valid Num!"));
}

const targetNum = Math.floor(Math.random() * 10)+1;
console.log(targetNum)

let guess = prompt("Enter Your guess! or (q to quit the Game)");
let attempts= 1;

while(parseInt(guess) !== targetNum){
    if(guess ==='q') break ;
    guess = parseInt(guess);
    if (guess> targetNum) {
        guess = prompt("Too high! Enter a New Guess!")
         attempts++;
    }else if(guess<targetNum){
         guess = prompt("Too low! Enter a New Guess!")
          attempts++;
    }else{
        guess = prompt("Invalid Guess. Enter a Number or (q to quit the Game)")
    }
}
if(guess ==='q'){
    console.log("Ok Quitting!")
}else{
    console.log("Congrats")
console.log(`You Got It! It took ${attempts} guesses`);
}