var a = "string";
console.log(a);

var a = 4;
console.log(a);

var b = " type";
console.log(a + b);

let c = 6;

console.log("the type of c is", typeof c);
console.log("the type of b is", typeof b);
console.log("the type of a is", typeof a);

var d = a * c;
console.log(d);

var e = true;
console.log("the type of e is", typeof e);

var f = null;
console.log("the type of f is", typeof f);

var listobj = {
  int: 7,
  str: "hello !",
  bool: true,
};

console.log(listobj);
console.log("the first index of this list is: ", listobj.int);
console.log("the second index of this list is: ", listobj["str"]);
console.log("the third index of this list is: ", listobj.bool);
