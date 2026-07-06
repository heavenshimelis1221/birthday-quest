const bootText=document.getElementById("bootText");

const bar=document.getElementById("bar");

let i=0;

function boot(){

if(i<bootMessages.length){

bootText.innerHTML+=bootMessages[i]+"<br>";

bar.style.width=((i+1)/bootMessages.length)*100+"%";

i++;

setTimeout(boot,900);

}

else{

setTimeout(()=>{

window.location="level1.html";

},1500);

}

}

boot();