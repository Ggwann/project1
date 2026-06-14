window.addEventListener("load",()=>{

document.getElementById("loader").style.display="none";

});

const toggle=document.getElementById("themeToggle");

toggle.addEventListener("click",()=>{

document.body.classList.toggle("dark-mode");

});

const slides=document.querySelectorAll(".slide");

let current=0;

setInterval(()=>{

slides[current].classList.remove("active");

current=(current+1)%slides.length;

slides[current].classList.add("active");

},4000);

document.getElementById("contactForm")
.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Message Sent Successfully!");

});

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll("section")
.forEach(sec=>observer.observe(sec));