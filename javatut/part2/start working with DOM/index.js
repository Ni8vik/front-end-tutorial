console.log(window);

console.log(alert("salam"));

console.log(document);

var onsubmitt = function (event) {
  event.preventDefault();
  var username = document.getElementsByName("username")[0].value;
  var password = document.getElementsByName("password")[0].value;
  console.log("with getElementsByName:");
  console.log("username: ", username);
  console.log("password: ", password);

  console.log("===============================");

  console.log("with getElementById:");
  var username = document.getElementById("username").value;
  var password = document.getElementById("password").value;
  console.log("username: ", username);
  console.log("password: ", password);

  console.log("===============================");

  console.log("with getElementByTagName:");
  var username = document.getElementsByTagName("input")[0].value;
  var password = document.getElementsByTagName("input")[0].value;
  console.log("username: ", username);
  console.log("password: ", password);

  console.log("===============================");

  console.log("with getElementsByClassName:");
  var username = document.getElementsByClassName("myinput")[0].value;
  var password = document.getElementsByClassName("myinput")[1].value;
  console.log("username: ", username);
  console.log("password: ", password);

  console.log("===============================");

  document.getElementById("description").innerHTML =
    "thank you for sharing it with us (i changed the text :) )";
  document.getElementById("description").style.color = "green";
};
