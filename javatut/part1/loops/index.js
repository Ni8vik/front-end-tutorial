for (var i = 0; i < 15; i++) {
  console.log("index", i);
}

const names = ["ali", "mohamad", "fatemeh", "maryam"];

for (var i = 0; i < names.length; i++) {
  console.log("the name is : ", names[i]);
}

names.forEach(function (name, index) {
  console.log(
    "the name in the foreach vertion is :",
    name,
    ", with the index",
    index,
  );
});

var modified_names = names.map(function (name) {
  return name + " changed";
});
console.log(modified_names);

for (name in names) {
  console.log("name = ", names[name], ", with the index =", name);
}

var count = 0;
while (count < 10) {
  console.log("count with while is : ", count);
  count++;
}

var count = 0;
while (count < names.length) {
  console.log("name with while is : ", names[count]);
  count++;
}
