const canvas=document.getElementById("board");
const ctx=canvas.getContext("2d");
const scoreEl=document.getElementById("score");
const highEl=document.getElementById("high");
const startBtn=document.getElementById("start");
const pauseBtn=document.getElementById("pause");
const resetBtn=document.getElementById("reset");
const size=20;
const cells=20;
let snake;
let dir;
let nextDir;
let food;
let score;
let high=Number(localStorage.getItem("snake_high")||0);
let running=false;
let loopId=null;
function init(){
 snake=[{x:10,y:10}];
 dir={x:1,y:0};
 nextDir={x:1,y:0};
 food=spawnFood();
 score=0;
 updateScore();
 highEl.textContent=String(high);
 draw();
}
function spawnFood(){
 while(true){
  const x=Math.floor(Math.random()*cells);
  const y=Math.floor(Math.random()*cells);
  if(!snake.some(s=>s.x===x&&s.y===y)) return {x,y};
 }
}
function updateScore(){
 scoreEl.textContent=String(score);
}
function draw(){
 ctx.fillStyle="#0a0d18";
 ctx.fillRect(0,0,canvas.width,canvas.height);
 ctx.fillStyle="#e84a5f";
 ctx.fillRect(food.x*size,food.y*size,size,size);
 for(let i=0;i<snake.length;i++){
  ctx.fillStyle=i===0?"#7cf17c":"#48c774";
  const s=snake[i];
  ctx.fillRect(s.x*size,s.y*size,size,size);
 }
}
function step(){
 dir=nextDir;
 const head={x:snake[0].x+dir.x,y:snake[0].y+dir.y};
 const isWall=head.x<0||head.y<0||head.x>=cells||head.y>=cells;
 const isSelf=snake.some(s=>s.x===head.x&&s.y===head.y);
 if(isWall||isSelf){
  running=false;
  clearInterval(loopId);
  if(score>high){
   high=score;
   localStorage.setItem("snake_high",String(high));
   highEl.textContent=String(high);
  }
  if(isWall){
   score=0;
   updateScore();
  }
  return;
 }
 snake.unshift(head);
 if(head.x===food.x&&head.y===food.y){
  score+=1;
  updateScore();
  food=spawnFood();
 }else{
  snake.pop();
 }
 draw();
}
function start(){
 if(running) return;
 running=true;
 clearInterval(loopId);
 loopId=setInterval(step,120);
}
function pause(){
 if(!running) return;
 running=false;
 clearInterval(loopId);
}
function reset(){
 running=false;
 clearInterval(loopId);
 init();
}
document.addEventListener("keydown",e=>{
 const k=e.key;
 if(k==="ArrowUp"&&dir.y!==1) nextDir={x:0,y:-1};
 else if(k==="ArrowDown"&&dir.y!==-1) nextDir={x:0,y:1};
 else if(k==="ArrowLeft"&&dir.x!==1) nextDir={x:-1,y:0};
 else if(k==="ArrowRight"&&dir.x!==-1) nextDir={x:1,y:0};
});
startBtn.addEventListener("click",start);
pauseBtn.addEventListener("click",pause);
resetBtn.addEventListener("click",reset);
init();
