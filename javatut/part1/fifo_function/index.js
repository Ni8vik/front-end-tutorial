var tstarr = [1, 2, 3, 4, "ss"];

var fifo = {
  push: function (txt, arr) {
    var push_array = new Array();
    push_array[0] = txt;
    for (var i = 0; i < arr.length; i++) {
      push_array[i + 1] = arr[i];
    }
    return push_array;
  },

  pull: function (arr) {
    pull_array = new Array();
    for (var i = 0; i < arr.length - 1; i++) {
      pull_array[i] = arr[i];
    }
    return pull_array;
  },
};

console.log(
  "the push funcion of 'new' into [1, 2, 3, 4, 'ss']: ",
  fifo.push("new", tstarr),
);
console.log("the pull function of [1, 2 ,3, 4, 'ss']: ", fifo.pull(tstarr));
