let score=JSON.parse(localStorage.getItem('score'))||{
    wins: 0,
    loss: 0,
    ties: 0
};
updateScore();
/* if( score === null ){
score={
    wins: 0,
    loss: 0,
    ties: 0
};
}*/
let isautoPlaying=false;
let intervalId;
function autoPlay(){
    
    if(!isautoPlaying){
        intervalId=setInterval(()=>{
            const playermove = func();
            fun2(playermove);
        }, 1000);
        isautoPlaying=true;
    }
    else{
        clearInterval(intervalId);
        isautoPlaying=false;
    }
}
function fun2(playermove){
const compmove = func();
let result='';
if (playermove === 'rock'){
    if(compmove==='rock'){
        score.ties+=1;
        result='Draw';
    }
    else if(compmove==='paper'){
        score.loss+=1;
        result='Lost';
    }
    else{
        score.wins+=1;
        result='Won';
    }
}
else if(playermove==='paper'){
    if(compmove==='rock'){
        score.wins+=1;
        result='Won';
    }
    else if(compmove==='paper'){
        score.ties+=1;
        result='Draw';
    }
    else{
        score.loss+=1;
        result='Lost';
    }
}
else{
    if(compmove==='rock'){
        score.loss+=1;
        result='Lost';
    }
    else if(compmove==='paper'){
        score.wins+=1;
        result='Won';
    }
    else{
        score.ties+=1;
        result='Draw';
    }
    
}
localStorage.setItem("score",JSON.stringify(score));
updateScore();
document.querySelector('.js-result').innerHTML = result; 
document.querySelector('.js-moves').innerHTML=`You <img src="${playermove}-emoji.png" class="move-icon">  <img src="${compmove}-emoji.png" class="move-icon"> Computer`;
}
function updateScore(){
document.querySelector('.js-score').innerHTML=`wins:${score.wins} loss:${score.loss} draws:${score.ties}`;   
}
function func(comp){ 
const random1=Math.random()
let compmove='';
if(random1 <= 1/3){
    compmove = 'rock';
}
else if(random1 > 1/3 && random1<=2/3){
    compmove='paper';
}
else{
    compmove='scissors';
}

return compmove;
}