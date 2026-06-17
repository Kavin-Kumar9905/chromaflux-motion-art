/* ==========================
   CANVAS SETUP
========================== */

const canvas =
document.getElementById("flow-field");

const ctx =
canvas.getContext("2d");

let width;
let height;

function resizeCanvas(){

  width =
  canvas.width =
  window.innerWidth;

  height =
  canvas.height =
  window.innerHeight;

}

resizeCanvas();

window.addEventListener(
  "resize",
  resizeCanvas
);

/* ==========================
   MOUSE
========================== */

const mouse = {

  x: window.innerWidth / 2,
  y: window.innerHeight / 2

};

window.addEventListener(
  "mousemove",
  (e)=>{

    mouse.x = e.clientX;
    mouse.y = e.clientY;

  }
);

/* ==========================
   PARTICLES
========================== */

const particles = [];

const colors = [

  "#ff006e",
  "#00f5ff",
  "#ff7b00",
  "#d9ff00",
  "#7b2cff"

];

const particleCount = 1000;

class Particle{

  constructor(){

    this.reset();

  }

  reset(){

    this.x =
    Math.random() * width;

    this.y =
    Math.random() * height;

    this.prevX =
    this.x;

    this.prevY =
    this.y;

    this.speed =
    Math.random() * 1.5 + 0.5;

    this.color =
    colors[
      Math.floor(
        Math.random() *
        colors.length
      )
    ];

    this.lineWidth =
    Math.random() * 1.4 + 0.2;

  }

  update(time){

    this.prevX = this.x;
    this.prevY = this.y;

    const angle =

      Math.sin(
        this.x * 0.003 +
        time * 0.0002
      ) *

      Math.cos(
        this.y * 0.003 +
        time * 0.0003
      ) *

      Math.PI * 4;

    let vx =
    Math.cos(angle) *
    this.speed;

    let vy =
    Math.sin(angle) *
    this.speed;

    const dx =
    mouse.x - this.x;

    const dy =
    mouse.y - this.y;

    const distance =
    Math.sqrt(
      dx * dx +
      dy * dy
    );

    if(
      distance > 0 &&
      distance < 180
    ){

      const force =
      (180 - distance)
      / 180;

      vx +=
      (dx / distance)
      * force
      * 1.5;

      vy +=
      (dy / distance)
      * force
      * 1.5;

    }

    this.x += vx;
    this.y += vy;

    if(
      this.x < -50 ||
      this.x > width + 50 ||
      this.y < -50 ||
      this.y > height + 50
    ){

      this.reset();

    }

  }

  draw(){

    ctx.beginPath();

    ctx.strokeStyle =
    this.color;

    ctx.lineWidth =
    this.lineWidth;

    ctx.moveTo(
      this.prevX,
      this.prevY
    );

    ctx.lineTo(
      this.x,
      this.y
    );

    ctx.stroke();

  }

}

/* ==========================
   CREATE PARTICLES
========================== */

for(
  let i = 0;
  i < particleCount;
  i++
){

  particles.push(
    new Particle()
  );

}

/* ==========================
   CLEANER TRAILS
========================== */

function fadeCanvas(){

  ctx.fillStyle =
  "rgba(5,0,17,0.12)";

  ctx.fillRect(
    0,
    0,
    width,
    height
  );

}

/* ==========================
   ANIMATION LOOP
========================== */

function animate(time){

  fadeCanvas();

  particles.forEach(
    particle => {

      particle.update(time);

      particle.draw();

    }
  );

  requestAnimationFrame(
    animate
  );

}

animate(0);

/* ==========================
   SECTION REVEALS
========================== */

const revealElements =

document.querySelectorAll(
`
.section-label,
.section h2,
.section p,
.card,
.art-panel,
.statement-content
`
);

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(!entry.isIntersecting)
return;

entry.target.animate(

[
{
opacity:0,
transform:
"translateY(60px)"
},

{
opacity:1,
transform:
"translateY(0)"
}
],

{
duration:900,
easing:
"cubic-bezier(.22,1,.36,1)",
fill:"forwards"
}

);

observer.unobserve(
entry.target
);

});

},

{
threshold:0.15
}

);

revealElements.forEach(
element=>{

element.style.opacity = "0";

observer.observe(
element
);

}
);

/* ==========================
   CARD FLOATING
========================== */

const cards =
document.querySelectorAll(
".card"
);

cards.forEach(
(card,index)=>{

card.animate(

[
{
transform:
"translateY(0px)"
},

{
transform:
"translateY(-12px)"
},

{
transform:
"translateY(0px)"
}
],

{
duration:
5000 +
(index * 700),

iterations:
Infinity,

easing:
"ease-in-out"
}

);

}
);

/* ==========================
   HERO PARALLAX
========================== */

const hero =
document.querySelector(
".hero-content"
);

window.addEventListener(
"scroll",
()=>{

const scrollY =
window.scrollY;

hero.style.transform =

`translateY(${
scrollY * 0.15
}px)`;

}
);

/* ==========================
   ART PANELS
========================== */

const panels =
document.querySelectorAll(
".art-panel"
);

panels.forEach(
(panel,index)=>{

panel.addEventListener(
"mouseenter",
()=>{

panel.style.transform =
"scale(1.03)";

});

panel.addEventListener(
"mouseleave",
()=>{

panel.style.transform =
"scale(1)";

});

}
);