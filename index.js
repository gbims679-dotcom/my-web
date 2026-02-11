

function flap(){
  if(!running) return;
  velocity = -7;
}

document.addEventListener("keydown", e=>{
  if(e.code==="Space" || e.code==="ArrowUp"){
    e.preventDefault();
    flap();
  }
});

function createPipe(){
  const gap = 150;
  const topH = Math.random()*220+40;
  const bottomH = game.clientHeight - topH - gap - 64;

  const top = document.createElement("div");
  top.className="pipe";
  top.style.height=topH+"px";
  top.style.top=0;
  top.style.left=game.clientWidth+"px";

  const bottom = document.createElement("div");
  bottom.className="pipe";
  bottom.style.height=bottomH+"px";
  bottom.style.bottom="64px";
  bottom.style.left=game.clientWidth+"px";

  game.append(top,bottom);
  pipes.push({top,bottom,passed:false});
}

setInterval(()=>{ if(running) createPipe(); },1400);

function loop(){
  if(!running) return requestAnimationFrame(loop);

  velocity += gravity;
  birdY += velocity;
  bird.style.top = birdY+"px";
  bird.style.transform = `rotate(${velocity*5}deg)`;

  pipes.forEach(p=>{
    let x = p.top.offsetLeft - 2.5;
    p.top.style.left = x+"px";
    p.bottom.style.left = x+"px";

    if(!p.passed && x < 90){
      p.passed = true;
      score++;
      scoreEl.textContent = score;
    }

    if(
      x < 138 && x+64 > 90 &&
      (birdY < p.top.offsetHeight ||
      birdY+36 > game.clientHeight - p.bottom.offsetHeight - 64)
    ) gameOver();
  });

  if(birdY < 0 || birdY > game.clientHeight - 100) gameOver();
  requestAnimationFrame(loop);
}

function gameOver(){
  running = false;
  overlay.style.display="flex";
  overlay.innerHTML = `
    <div class="overlay-box">
      <h1>Game Over</h1>
      <p>Score: <b>${score}</b></p>
      <button onclick="startGame()">Restart</button>
    </div>`;
}

loop();