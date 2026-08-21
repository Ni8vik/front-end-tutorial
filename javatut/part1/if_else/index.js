var a = 10;
var b = 15;

if (a < b) {
  console.log("b is larger than a");
}

if (a > 10) {
  console.log("a is bigger than 10");
} else if (a < 10) {
  console.log("a is smaller than 10");
} else {
  console.log("a is equal to 10");
}

var isdefiend = true;
var isnotdefiend = false;

if (isdefiend && isnotdefiend) {
  console.log("both isdefiend and isnotdefiend are true");
}

var isnotdefiend2 = true;
if (isdefiend && isnotdefiend2) {
  console.log("both isdefiend and isnotdefiend2 are true");
}

if (isdefiend || isnotdefiend) {
  console.log("only one is true");
}

if (isdefiend && isnotdefiend) {
  console.log("both isdefiend and isnotdefiend are true");
}

// second type of if else arg
var name = "gazanfar";
switch (name) {
  case "ali":
    console.log("the name is ali");
    break;
  case "mohamd":
    console.log("the name is mohamd");
    break;
  case "jafar":
    console.log("the name is jafar");
    break;
  default:
    console.log("your name is not in the list ");
}

// oneline version of if else (only one if and else not multiple)
isnotdefiend
  ? console.log("isdefiend is true")
  : console.log("isdefiend is false");
