const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("click",()=>{

card.classList.toggle("flip");

});

});

document.getElementById("finish").onclick=()=>{

window.location="birthday.html";

}