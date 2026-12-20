const canvas = document.querySelector('#snow');
const ctx = canvas.getContext('2d');
const lightsContainer = document.querySelector('#lights');
const treeWrap = document.querySelector('.tree-wrap');
const wishButton = document.querySelector('#wishButton');
let width = 0, height = 0, flakes = [];

function resize() {
  const ratio = window.devicePixelRatio || 1;
  width = window.innerWidth; height = window.innerHeight;
  canvas.width = width * ratio; canvas.height = height * ratio;
  canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  const count = Math.min(220, Math.floor((width * height) / 9000));
  flakes = Array.from({length: count}, () => createFlake(true));
}

function createFlake(randomY = false) {
  return { x: Math.random()*width, y: randomY ? Math.random()*height : -12,
    r: .8+Math.random()*2.6, speed: .35+Math.random()*1.15,
    drift: -.35+Math.random()*.7, alpha: .35+Math.random()*.65 };
}

function drawSnow() {
  ctx.clearRect(0, 0, width, height);
  for (let i=0;i<flakes.length;i++) {
    const flake=flakes[i];
    ctx.beginPath(); ctx.fillStyle=`rgba(255,255,255,${flake.alpha})`;
    ctx.arc(flake.x,flake.y,flake.r,0,Math.PI*2); ctx.fill();
    flake.y += flake.speed; flake.x += flake.drift+Math.sin(flake.y*.018)*.12;
    if (flake.y>height+12) flakes[i]=createFlake();
  }
  requestAnimationFrame(drawSnow);
}

const palette=['#ffef87','#ff6b78','#65d6ff','#9cff83','#ff9bd5','#ffffff'];
for(let i=0;i<38;i++){
  const light=document.createElement('span');
  const row=i%9, band=i%4, y=20+band*14+(row%3)*2, spread=8+band*17;
  const x=50+(row-4)*(spread/4.2)+(Math.random()-.5)*5;
  light.className='light'; light.style.left=`${Math.max(6,Math.min(94,x))}%`; light.style.top=`${y}%`;
  light.style.setProperty('--color',palette[i%palette.length]);
  light.style.setProperty('--delay',`${(i%7)*-.23}s`); light.style.setProperty('--speed',`${1+(i%5)*.18}s`);
  lightsContainer.appendChild(light);
}

wishButton.addEventListener('click',()=>{
  const lit=treeWrap.classList.toggle('lit');
  wishButton.textContent=lit?'圣诞快乐！':'点亮圣诞树';
  wishButton.setAttribute('aria-pressed',String(lit));
});
window.addEventListener('resize',resize); resize(); drawSnow();
