console.log(window);

console.log(alert("salam"));

console.log(document);

var onsubmitt = function (event) {
  if (event) event.preventDefault();
  if (document.getElementsByName("username")[0].value) {
    var username = document.getElementsByName("username")[0].value;
  } else {
    document.getElementById("description").innerHTML = "please enter username";
  }

  if (document.getElementsByName("password")[0].value) {
    var password = document.getElementsByName("password")[0].value;
  } else {
    document.getElementById("description").innerHTML = "please enter password!";
  }

  console.log("username: ", username);
  console.log("password: ", password);

  console.log("with try and catch method:");

  try {
    var username1 = document.getElementsByName("username")[1].value;
    var password1 = document.getElementsByName("password")[1].value;

    console.log("username: ", username1);
    console.log("password: ", password1);
  } catch (error) {
    console.log("gives the error:  ", error);
    document.getElementById("description").innerHTML =
      "something went wrong please refreash the page";
  }
};
