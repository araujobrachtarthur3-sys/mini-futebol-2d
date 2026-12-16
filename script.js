const cv=document.getElementById('cv');
const ctx=cv.getContext('2d');
let mode=1,controlMode='joy',paused=false,running=false,timeLeft=60,timerInt=null;
let score1=0,score2=0,keys={},joyDX=0;
let players=[],ball={x:450,y:200,vx:0,vy:0,r:12};

window.setControlMode=function(m){
  controlMode=m;
  document.getElementById('joyChoice').classList.toggle('selected',m==='joy');
  document.getElementById('arrowChoice').classList.toggle('selected',m==='arrows');
  document.getElementById('joy1').classList.toggle('hidden',m!=='joy');
  document.getElementById('leftControls').classList.toggle('hidden',m!=='arrows');
};
window.showMenu=function(){
  running=false;clearInterval(timerInt);
  document.getElementById('menu').classList.remove('hidden');
  document.getElementById('game').classList.add('hidden');
};
window.startGame=function(m){
  mode=m;score1=0;score2=0;timeLeft=60;paused=false;
  document.getElementById('menu').classList.add('hidden');
  document.getElementById('game').classList.remove('hidden');
  document.getElementById('endControls').classList.add('hidden');
  document.getElementById('p2Controls').classList.toggle('hidden',!(m===2||m===3));
  document.getElementById('gameMessage').classList.add('hidden');
  resetPositions();updateScore();updateTimer();
  running=true;clearInterval(timerInt);
  timerInt=setInterval(()=>{
    if(!paused&&running){
      timeLeft--;updateTimer();
      if(timeLeft<=0){
        if(score1===score2){showMsg('GOL DE OURO!');timeLeft=999;}
        else{endGame();}
      }
    }
  },1000);
  requestAnimationFrame(loop);
};
window.rematchGame=function(){window.startGame(mode);};
window.togglePause=function(){paused=!paused;showMsg(paused?'PAUSADO':'VAMOS!');};

function updateTimer(){document.getElementById('timer').textContent='01:00';if(timeLeft<999){let mm=String(Math.floor(timeLeft/60)).padStart(2,'0');let ss=String(timeLeft%60).padStart(2,'0');document.getElementById('timer').textContent=mm+':'+ss;}}
function resetPositions(){
  players=[
    {x:200,y:350,team:0,color:'#2563eb',vy:0,onGround:true,tag:'P1'},
    {x:300,y:350,team:0,color:'#60a5fa',vy:0,onGround:true,tag:'IA'},
    {x:600,y:350,team:1,color:'#ef4444',vy:0,onGround:true,tag:'IA'},
    {x:700,y:350,team:1,color:'#f87171',vy:0,onGround:true,tag:'IA'},
  ];
  if(mode===2)players[1].tag='P2';
  if(mode===3)players[2].tag='P2';
  ball={x:450,y:200,vx:0,vy:0,r:12};
}
function showMsg(t){let e=document.getElementById('gameMessage');e.textContent=t;e.classList.remove('hidden');setTimeout(()=>e.classList.add('hidden'),1500);}
function updateScore(){document.getElementById('s1').textContent=score1;document.getElementById('s2').textContent=score2;}
function endGame(){running=false;clearInterval
