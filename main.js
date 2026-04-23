var random = Math.floor(Math.random() * 100) + 1;
var attempts = 4;

function play() {
  var user = document.getElementById("num").value;
  var message = document.getElementById("msg");
  var tries = document.getElementById("tries");

  if (attempts > 0) {

    if (user == random) {
      message.innerText = "You Win 🎉";
    }

    else if (user > random) {
      message.innerText = "Less 👇";
    }

    else if (user < random) {
      message.innerText = "More 👆";
    }

    attempts = attempts - 1;
    tries.innerText = "Attempts left: " + attempts;

    if (attempts == 0 && user != random) {
      message.innerText = "Game Over 💀, number was " + random;
    }

  } else {
    message.innerText = "Game Over 💀";
  }
}