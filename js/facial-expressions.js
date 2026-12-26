/* Expressões faciais subtis para as personagens existentes.
   Não altera silhuetas, cabelo, roupa, escala nem animações das outras personagens. */
(() => {
  const stroke = (ctx, color, width, draw) => {
    ctx.beginPath(); draw(); ctx.strokeStyle=color; ctx.lineWidth=width;
    ctx.lineCap="round"; ctx.lineJoin="round"; ctx.stroke();
  };
  const retiredWoman = (ctx, t=0, speaking=false) => {
    // Rugas de expressão, sobrancelhas móveis e sorriso que alterna entre
    // impaciência, desconfiança e uma fala mais aberta.
    const mood=Math.sin(t*.018);
    stroke(ctx,"rgba(105,65,49,.62)",1.15,()=>{
      ctx.moveTo(-14,-91);ctx.quadraticCurveTo(-10,-89,-7,-91);
      ctx.moveTo(7,-91);ctx.quadraticCurveTo(10,-89,14,-91);
      ctx.moveTo(-12,-79);ctx.quadraticCurveTo(-7,-77,-3,-79);
      ctx.moveTo(3,-79);ctx.quadraticCurveTo(7,-77,12,-79);
    });
    stroke(ctx,"#392b26",2.5,()=>{
      ctx.moveTo(-13,-106);ctx.quadraticCurveTo(-8,-109-mood*1.7,-3,-105);
      ctx.moveTo(3,-105);ctx.quadraticCurveTo(8,-109+mood*1.2,13,-106);
    });
    stroke(ctx,"#713d37",2.2,()=>{
      if(speaking){ctx.moveTo(-5,-84);ctx.quadraticCurveTo(0,-80,5,-84);}
      else if(mood>.45){ctx.moveTo(-7,-84);ctx.quadraticCurveTo(0,-79,7,-84);}
      else{ctx.moveTo(-7,-84);ctx.quadraticCurveTo(0,-86-mood*2,7,-84);}
    });
  };
  const fatMan = (ctx, headY, pose="lean", t=0) => {
    const sleeping=pose==="sleep"||pose==="standSleep";
    const complaining=pose==="complain";
    const mood=Math.sin(t*.025);
    // Bochechas e pregas nasolabiais dão volume ao rosto sem o redesenhar.
    ctx.fillStyle="rgba(151,83,65,.16)";
    ctx.beginPath();ctx.ellipse(-14,headY+10,5,3,0,0,Math.PI*2);
    ctx.ellipse(14,headY+10,5,3,0,0,Math.PI*2);ctx.fill();
    stroke(ctx,"rgba(117,73,56,.55)",1.2,()=>{
      ctx.moveTo(-15,headY+5);ctx.quadraticCurveTo(-12,headY+13,-8,headY+15);
      ctx.moveTo(15,headY+5);ctx.quadraticCurveTo(12,headY+13,8,headY+15);
    });
    stroke(ctx,"#4a352c",2.8,()=>{
      if(complaining){
        ctx.moveTo(-15,headY-5);ctx.quadraticCurveTo(-8,headY-11, -2,headY-5);
        ctx.moveTo(2,headY-5);ctx.quadraticCurveTo(8,headY-11,15,headY-5);
      }else{
        ctx.moveTo(-15,headY-5);ctx.quadraticCurveTo(-8,headY-7-mood*2,-2,headY-5);
        ctx.moveTo(2,headY-5);ctx.quadraticCurveTo(8,headY-7+mood*2,15,headY-5);
      }
    });
    stroke(ctx,"#713d37",2.8,()=>{
      if(sleeping){ctx.moveTo(-5,headY+14);ctx.quadraticCurveTo(0,headY+17,5,headY+14);}
      else if(complaining){ctx.moveTo(-6,headY+14);ctx.quadraticCurveTo(0,headY+24,6,headY+14);}
      else{ctx.moveTo(-7,headY+14);ctx.quadraticCurveTo(0,headY+17+Math.max(0,mood)*2,7,headY+14);}
    });
  };
  window.KiboasFacialExpressions=Object.freeze({retiredWoman,fatMan});
})();