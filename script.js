const text = "I love you because you make me feel safe, happy, and loved. You are my favorite person, today and always ❤️";
let index = 0;

function typeEffect() {
  if (index < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 50);
  }
}

window.onload = typeEffect;

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

function showLove() {
  document.getElementById("surpriseText").innerHTML =
    "Will you be my Valentine? ❤️ Always and forever.";
}
