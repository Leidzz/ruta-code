const reader = require("readline");

const input = reader.createInterface({
  input: process.stdin,
  output: process.stdout
});

input.question("Please Enter a Number: ", (answer) => {
  input.question("Please Enter a Second Number: ", (answertwo) => {
    const number = Number(answer)
    const numbertwo = Number(answertwo)

    if (number > numbertwo) {
      console.log(number + " is bigger")
    } else if (number === numbertwo) {
      console.log("they are equal")
    } else {
      console.log(numbertwo + " is bigger")
    }
    input.close();

  })
});



