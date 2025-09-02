let userSeq=[];
let gameSeq=[];
let started=false;
let level=0;

let btns=["red","yellow","grey","purple"];
 
let h2=document.querySelector("h2");
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game started");
        started=true;
        levelUp();

    }
})

function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash")
    },250)
}

function userflash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash")
    },250)
}

function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`level ${level}`;
    let rndIdx=Math.floor(Math.random()*3);
    let rndColor=btns[rndIdx];
    gameSeq.push(rndColor);
    console.log(gameSeq)
    let rndBut=document.querySelector(`.${rndColor}`);
    btnflash(rndBut);
}

function checkAns(idx){
   
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }
    else{
        h2.innerHTML=`game over! your score is ${level} press any key to start`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },260);
        reset();

    }
}

function btnPress(){
    let btn=this;
    userflash(btn);

    usercolor=this.getAttribute("id");
    userSeq.push(usercolor);

    checkAns(userSeq.length-1);

}

let allbtn=document.querySelectorAll(".btn");
for( btn of allbtn){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    userSeq=[];
    gameSeq=[];
    
    level=0;
}