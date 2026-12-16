const cv=document.getElementById('cv'),ctx=cv.getContext('2d');
let mode=1,controlMode='joy',paused=false,running=false,timerInt=null,timeLeft=60;
let score1=0,score2=0,keys={};
let players=[],ball={x:450,y:200,vx:0,vy:0,r:12};
let joyActive=false,joyDX=0;

function setControlMode(m){
  controlMode=m;
  document.getElementById('joyChoice').classList.toggle('selected',m==='joy');// Botoes
document.getElementById('jump1').addEventListener('touchstart',e=>{e.preventDefault();let p=players[0];if(p&&p.onGround){p.vy=-13;p.onGround=false;}});
document.getElementById('kick1').addEventListener('touchstart',e=>{e.preventDefault();let p=players[0];if(p&&Math.abs(ball.x-p.x)<50){ball.vx=(p.team===0?1:-1)*10;ball.vy=-5;}});
document.getElementById('jump2').addEventListener('touchstart',e=>{e.preventDefault();let p=mode===2?players[1]:players[2];if(p&&p.onGround){p.vy=-13;p.onGround=false;}});
document.getElementById('kick2').addEventListener('touchstart',e=>{e.preventDefault();let p=mode===2?players[1]:players[2];if(p&&Math.abs(ball.x-p.x)<50){ball.vx=(p.team===0?1:-1)*10;ball.vy=-5;}});
document.getElementById('left1').addEventListener('touchstart',()=>keys['ArrowLeft']=true);
document.getElementById('left1').addEventListener('touchend',()=>keys['ArrowLeft']=false);
document.getElementById('right1').addEventListener('touchstart',()=>keys['ArrowRight']=true);
document.getElementById('right1').addEventListener('touchend',()=>keys['ArrowRight']=false);
document.getElementById('left2').addEventListener('touchstart',()=>keys['a']=true);
document.getElementById('left2').addEventListener('touchend',()=>keys['a']=false);
document.getElementById('right2').addEventListener('touchstart',()=>keys['d']=true);
document.getElementById('right2').addEventListener('touchend',()=>keys['d']=false);

// Joystick
let joy=document.getElementById('joy1'),stick=document.getElementById('stick1');
joy.addEventListener('touchmove',e=>{
  let r=joy.getBoundingClientRect();
  let dx=(e.touches[0].clientX-(r.left+r.width/2))/30;
  joyDX=Math.max(-1,Math.min(1,dx));
  stick.style.transform=`translate(${joyDX*18}px,0)`;
});
joy.addEventListener('touchend',()=>{joyDX=0;stick.style.transform='translate(0,0)';});
