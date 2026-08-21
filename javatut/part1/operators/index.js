var a = 4;
var b = 10;

console.log("a+b =", a + b);
console.log("a-b =", a - b);
console.log("a*b =", a * b);
console.log("a/b =", a / b);
console.log("a%b =", a % b);

var c = ++a;
console.log("c= a++  ", c);
console.log("a++: ", a++);

var a2 = 4;
var d = --a2;
console.log("d= a--  ", d);
console.log("a--: ", a2--);

var a = 2;
console.log("a**3 =", a ** 3);
console.log("a += 3: ", (a += 3));

var e = 5 + "5";
console.log(5 + "5", e);

console.log(a);
console.log("a == 6 :", a == 6);
console.log("a >= 6 :", a >= 6);
console.log("a < 6 :", a < 6);

var g = 2;
var j = 2;
console.log("g: ", g, ", j: ", j);
console.log("j==g : ", j == g);
console.log("j == '2': ", j == "2");
console.log("j === '2': ", j === "2");

// means if the first value is true the value of a would be the second value
var a = 2 && 3;
console.log("a= 2 && 3 :", a);

var a = false && 3;
console.log("a= false  && 3 :", a);

// means that which ever value is true it will put it as the value
var a = 3 || 5;
console.log("a = 3||5 : ", a);

var a = false || 5;
console.log("a = false||5 : ", a);

// reverse the true and false value
var a = !2;
console.log("a = !2: ", a);

var a = !false;
console.log("a = !false: ", a);
