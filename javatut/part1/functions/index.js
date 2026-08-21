var print = function () {
  console.log("print func");
};
print();

var sum = function (a, b) {
  return a + b;
};
console.log(sum(6, 7));

var fname = function (id) {
  return id.name;
};
var a = fname({ name: "ali", last_name: "mohamadi" });
console.log(a);

var payamount = function (amount) {
  var local_var = amount * 10;
  return local_var;
};
console.log(payamount(12300));
