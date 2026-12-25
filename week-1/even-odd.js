
const readline = require("readline");


const input = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

input.question("Type a number: ", (answer)=> {
  const number = Number(answer)

  if(number % 2 === 0){
    console.log(number + " Is an Even number!")
  }else{
    console.log(number + " Is an Odd number!")
  }
  input.close();
})




