var originalarray = [6, 9, 3, 1, 10, 7, 2, 5, 8, 4];

var bublesort = function (array) {
  console.log("unsorted array: ", array);
  for (var i = 0; i < array.length; i++) {
    for (var j = 0; j < array.length; j++) {
      if (array[i] < array[j]) {
        var tmp = array[j];
        array[j] = array[i];
        array[i] = tmp;
      }
    }
  }
  return array;
};

console.log(
  "sorted array with bublesort function : ",
  bublesort(originalarray),
);

console.log(
  originalarray.sort(function (number1, number2) {
    return (number1, number2);
  }),
);
