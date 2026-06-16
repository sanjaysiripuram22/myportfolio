const words = [
"Embedded Engineer",
"Firmware Developer",
"Electronics Engineer",
"C Programmer"
];

let index = 0;
let charIndex = 0;

const typingElement = document.querySelector(".typing");

function typeEffect() {

if(charIndex < words[index].length){

typingElement.textContent += words[index].charAt(charIndex);

charIndex++;

setTimeout(typeEffect,100);

}
else{

setTimeout(eraseEffect,1500);

}
}

function eraseEffect(){

if(charIndex > 0){

typingElement.textContent =
words[index].substring(0,charIndex-1);

charIndex--;

setTimeout(eraseEffect,50);

}
else{

index++;

if(index >= words.length)
index = 0;

setTimeout(typeEffect,300);

}
}

typeEffect();

window.addEventListener("scroll",()=>{

const reveals =
document.querySelectorAll(".reveal");

reveals.forEach(section=>{

const windowHeight =
window.innerHeight;

const revealTop =
section.getBoundingClientRect().top;

if(revealTop < windowHeight - 100){

section.classList.add("active");

}

});

});