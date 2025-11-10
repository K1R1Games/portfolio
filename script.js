AOS.init({duration:1000,once:true});
VanillaTilt.init(document.querySelectorAll(".tilt"), {max:15,speed:400,glare:true,"max-glare":0.3});

// Частицы
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const particlesArray = [];
class Particle{constructor(){this.x=Math.random()*canvas.width;this.y=Math.random()*canvas.height;this.size=Math.random()*3+1;this.speedX=Math.random()*1-0.5;this.speedY=Math.random()*1-0.5;}
update(){this.x+=this.speedX;this.y+=this.speedY;if(this.size>0.2)this.size-=0.01;}
draw(){ctx.fillStyle='rgba(88,101,242,0.5)';ctx.beginPath();ctx.arc(this.x,this.y,this.size,0,Math.PI*2);ctx.fill();}}
function init(){for(let i=0;i<100;i++){particlesArray.push(new Particle());}}
function animate(){ctx.clearRect(0,0,canvas.width,canvas.height);particlesArray.forEach(p=>{p.update();p.draw();});requestAnimationFrame(animate);}
init();animate();
window.addEventListener('resize',()=>{canvas.width=window.innerWidth;canvas.height=window.innerHeight;});

// Тема
document.getElementById('theme-toggle').addEventListener('change',e=>document.body.classList.toggle('light'));

// Фейк-загрузка
document.getElementById('fakeDownload').addEventListener('click',e=>{
  e.preventDefault();
  const bar=document.querySelector('.progress-bar');
  const fill=document.querySelector('.fill');
  bar.style.display='block';
  let width=0;
  const interval=setInterval(()=>{
    if(width>=100){clearInterval(interval);bar.style.display='none';alert('Скачивание завершено!');}
    else{width+=2;fill.style.width=width+'%';}
  },50);
});

// Модалка
const modal=document.getElementById('modal');
document.getElementById('openModal').addEventListener('click',e=>{e.preventDefault();modal.style.display='flex';});
document.querySelector('.close').addEventListener('click',()=>{modal.style.display='none';});
window.addEventListener('click',e=>{if(e.target===modal)modal.style.display='none';});

// Карусель
let slideIndex=0;
const slides=document.querySelectorAll('.slide');
document.querySelector('.next').addEventListener('click',()=>{slides[slideIndex].classList.remove('active');slideIndex=(slideIndex+1)%slides.length;slides[slideIndex].classList.add('active');});
document.querySelector('.prev').addEventListener('click',()=>{slides[slideIndex].classList.remove('active');slideIndex=(slideIndex-1+slides.length)%slides.length;slides[slideIndex].classList.add('active');});

// Аккордеон
document.querySelectorAll('.question').forEach(q=>{
  q.addEventListener('click',()=>{
    const answer=q.nextElementSibling;
    const icon=q.querySelector('i');
    answer.classList.toggle('active');
    icon.classList.toggle('fa-plus');
    icon.classList.toggle('fa-minus');
  });
});

// Счётчики
document.querySelectorAll('.count').forEach(c=>{
  const target=+c.innerText.replace(/[^0-9]/g,'');
  let count=0;
  const inc=target/200;
  const update=()=>{if(count<target){count+=inc;c.innerText=Math.ceil(count).toLocaleString();setTimeout(update,15);}else{c.innerText=target.toLocaleString();}};
  const observer=new IntersectionObserver(entries=>{if(entries[0].isIntersecting)update();},{threshold:0.5});
  observer.observe(c.parentElement);
});

// Плавная прокрутка + активное меню
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();document.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth'});}));
window.addEventListener('scroll',()=>{
  let current='';
  document.querySelectorAll('section').forEach(s=>{if(scrollY>=s.offsetTop-100)current=s.getAttribute('id');});
  document.querySelectorAll('.nav-link').forEach(l=>{l.classList.remove('active');if(l.getAttribute('href').slice(1)===current)l.classList.add('active');});
});