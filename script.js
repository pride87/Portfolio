const words = [
"Data Scientist",
"Full Stack Developer",
"Cloud Enthusiast",
"React Developer"
];

let i = 0;

function changeText(){
document.getElementById("typing").textContent =
words[i];

i++;

if(i === words.length){
i = 0;
}
}

changeText();

setInterval(changeText,2000);