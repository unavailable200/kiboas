(function(){
'use strict';
function draw(ctx,frame){
 const t=frame;
 // Balde azul: pequenas oscilações e deslocação provocadas pelo movimento do rato.
 const bucketX=814+Math.sin(t*.012)*3, bucketY=477+Math.sin(t*.045)*2;
 ctx.save();ctx.translate(bucketX,bucketY);ctx.rotate(Math.sin(t*.045)*.045);
 ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(0,22,31,8,0,0,Math.PI*2);ctx.fill();
 const g=ctx.createLinearGradient(-24,-28,25,18);g.addColorStop(0,'#164c9b');g.addColorStop(.35,'#1769c7');g.addColorStop(.72,'#08428f');g.addColorStop(1,'#062b61');
 ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-25,-22);ctx.lineTo(24,-22);ctx.lineTo(19,17);ctx.quadraticCurveTo(0,25,-20,17);ctx.closePath();ctx.fill();
 ctx.strokeStyle='#8aa8c2';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,-22,25,6,0,0,Math.PI*2);ctx.stroke();
 ctx.strokeStyle='#9caebd';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,-22,29,Math.PI*1.08,Math.PI*1.92);ctx.stroke();
 ctx.fillStyle='rgba(255,255,255,.2)';ctx.beginPath();ctx.ellipse(-12,-5,4,15,-.1,0,Math.PI*2);ctx.fill();ctx.restore();
 // Rato aparece por trás do balde, corre em ziguezague e foge para a direita.
 const cycle=t%900, visible=cycle>220&&cycle<470;
 if(visible){const p=(cycle-220)/250,x=786+p*185+Math.sin(p*18)*9,y=474+p*88+Math.sin(p*24)*5;
 ctx.save();ctx.translate(x,y);ctx.scale(.8,.8);
 ctx.strokeStyle='#655c58';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-10,1);ctx.bezierCurveTo(-26,-8,-28,12,-43,5);ctx.stroke();
 ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(0,9,16,4,0,0,Math.PI*2);ctx.fill();
 const fur=ctx.createLinearGradient(-12,-10,13,9);fur.addColorStop(0,'#9b9189');fur.addColorStop(1,'#514b49');
 ctx.fillStyle=fur;ctx.beginPath();ctx.ellipse(0,0,13,8,-.12,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(10,-4,7,6,0,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#8f7774';ctx.beginPath();ctx.arc(7,-10,4,0,Math.PI*2);ctx.arc(15,-8,3,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#d9b7b0';ctx.beginPath();ctx.arc(7,-10,2,0,Math.PI*2);ctx.arc(15,-8,1.6,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#171313';ctx.beginPath();ctx.arc(14,-5,1.5,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle='#b9aaa1';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(15,-3);ctx.lineTo(24,-6);ctx.moveTo(15,-2);ctx.lineTo(25,-1);ctx.stroke();
 ctx.strokeStyle='#514a47';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-4,5);ctx.lineTo(-7,11);ctx.moveTo(6,5);ctx.lineTo(8,11);ctx.stroke();ctx.restore();
 }
 // Porta de serviço: folha com profundidade, abre periodicamente antes da passagem.
 const doorCycle=t%840, opening=doorCycle<80?doorCycle/80:doorCycle<250?1:doorCycle<330?1-(doorCycle-250)/80:0;
 const angle=-opening*1.02, dx=1005,dy=105,w=154,h=337;
 ctx.save();
 // aro fixo e sombra no vão
 ctx.fillStyle='rgba(7,12,15,.55)';ctx.fillRect(dx-7,dy-5,w+14,h+10);
 ctx.fillStyle='#171d20';ctx.fillRect(dx,dy,w,h);
 ctx.fillStyle='#343b3e';ctx.fillRect(dx+7,dy+7,w-14,h-14);
 ctx.translate(dx,dy);ctx.rotate(angle);
 const doorGrad=ctx.createLinearGradient(0,0,w,0);doorGrad.addColorStop(0,'#242b2f');doorGrad.addColorStop(.18,'#3b4143');doorGrad.addColorStop(.72,'#252b2e');doorGrad.addColorStop(1,'#111619');
 ctx.fillStyle=doorGrad;ctx.fillRect(0,0,w,h);
 ctx.strokeStyle='rgba(210,218,218,.22)';ctx.lineWidth=2;ctx.strokeRect(8,8,w-16,h-16);
 ctx.fillStyle='rgba(255,255,255,.07)';ctx.fillRect(18,18,4,h-36);
 ctx.fillStyle='#a5a9a7';ctx.fillRect(w-20,h*.52,5,28);ctx.fillStyle='#d1c5a5';ctx.beginPath();ctx.arc(w-30,h*.52+14,4,0,Math.PI*2);ctx.fill();
 ctx.restore();
 // Pessoa atravessa o vão apenas quando a porta está aberta; o movimento repete-se em ciclos.
 if(doorCycle>95&&doorCycle<245){const p=(doorCycle-95)/150,x=doorCycle<170?dx+35+p*50:dx+85+(p-.5)*95,y=dy+h-14;
 ctx.save();ctx.translate(x,y);ctx.scale(.76,.76);
 const stride=Math.sin(t*.22)*5;
 ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(0,0,20,5,0,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle='#202a32';ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-6,-28);ctx.lineTo(-8+stride,-3);ctx.moveTo(7,-28);ctx.lineTo(9-stride,-3);ctx.stroke();
 ctx.fillStyle='#263c54';ctx.beginPath();ctx.roundRect(-15,-75,30,49,6);ctx.fill();
 ctx.strokeStyle='#263c54';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(-13,-66);ctx.lineTo(-22,-39);ctx.moveTo(13,-66);ctx.lineTo(22,-39);ctx.stroke();
 const skin=ctx.createLinearGradient(-9,-103,10,-78);skin.addColorStop(0,'#c98f6c');skin.addColorStop(1,'#87563f');ctx.fillStyle=skin;ctx.beginPath();ctx.ellipse(0,-89,13,17,0,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#30251f';ctx.beginPath();ctx.arc(0,-94,13,Math.PI,Math.PI*2);ctx.fill();ctx.restore();}
 // Estendal e peça suja: um funcionário pega na camisa, sacode-a e prende-a com molas.
 const rackX=660,rackY=402,phase=t%1080;
 ctx.save();ctx.strokeStyle='#6b7478';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(rackX-72,rackY+95);ctx.lineTo(rackX-72,rackY);ctx.moveTo(rackX+105,rackY+95);ctx.lineTo(rackX+105,rackY);ctx.moveTo(rackX-85,rackY);ctx.lineTo(rackX+118,rackY);ctx.stroke();
 ctx.fillStyle='#858d90';ctx.fillRect(rackX-79,rackY+92,18,5);ctx.fillRect(rackX+98,rackY+92,18,5);
 // Cabide e camisa pendurada com peso e pregas.
 ctx.strokeStyle='#b9bfc0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(rackX+12,rackY+1);ctx.lineTo(rackX+12,rackY+11);ctx.lineTo(rackX-8,rackY+20);ctx.lineTo(rackX+32,rackY+20);ctx.stroke();
 const shirt=ctx.createLinearGradient(rackX-23,0,rackX+42,0);shirt.addColorStop(0,'#8e9ba0');shirt.addColorStop(.45,'#c0c6c5');shirt.addColorStop(1,'#6e7c82');
 ctx.fillStyle=shirt;ctx.beginPath();ctx.moveTo(rackX-8,rackY+20);ctx.lineTo(rackX-31,rackY+32);ctx.lineTo(rackX-22,rackY+52);ctx.lineTo(rackX-15,rackY+46);ctx.lineTo(rackX-13,rackY+100);ctx.quadraticCurveTo(rackX+8,rackY+106,rackX+30,rackY+100);ctx.lineTo(rackX+28,rackY+46);ctx.lineTo(rackX+36,rackY+52);ctx.lineTo(rackX+48,rackY+31);ctx.lineTo(rackX+26,rackY+20);ctx.closePath();ctx.fill();
 ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(rackX+6,rackY+31);ctx.lineTo(rackX+4,rackY+96);ctx.moveTo(rackX-16,rackY+48);ctx.lineTo(rackX-11,rackY+83);ctx.stroke();
 ctx.fillStyle='#b34b36';ctx.fillRect(rackX-10,rackY+5,7,10);ctx.fillRect(rackX+26,rackY+5,7,10);
 // Trabalhador aproxima-se, estende os braços, retira uma peça amarrotada e coloca-a no cabide.
 let wx=phase<260?520+Math.min(1,phase/170)*90:phase<520?610:phase<760?610+(phase-520)*.25:670;
 let reach=phase>170&&phase<520?Math.sin((phase-170)/350*Math.PI):0;
 ctx.save();ctx.translate(wx,518);ctx.fillStyle='rgba(0,0,0,.24)';ctx.beginPath();ctx.ellipse(0,0,21,5,0,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle='#26374a';ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-6,-28);ctx.lineTo(-8+Math.sin(t*.12)*3,-3);ctx.moveTo(7,-28);ctx.lineTo(9-Math.sin(t*.12)*3,-3);ctx.stroke();
 ctx.fillStyle='#1b3c63';ctx.beginPath();ctx.roundRect(-16,-76,32,49,5);ctx.fill();
 ctx.strokeStyle='#1b3c63';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-13,-66);ctx.lineTo(-22-reach*18,-39-reach*48);ctx.moveTo(13,-66);ctx.lineTo(22+reach*18,-39-reach*48);ctx.stroke();
 const face=ctx.createLinearGradient(-10,-103,10,-78);face.addColorStop(0,'#c98f70');face.addColorStop(1,'#8c5c45');ctx.fillStyle=face;ctx.beginPath();ctx.ellipse(0,-89,14,17,0,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#352a25';ctx.beginPath();ctx.arc(0,-94,14,Math.PI,Math.PI*2);ctx.fill();
 ctx.restore();
 if(phase>170&&phase<520){const lift=Math.sin((phase-170)/350*Math.PI);ctx.save();ctx.translate(wx+30+lift*22,465-lift*42);ctx.rotate(-.25+Math.sin(t*.1)*.06);ctx.fillStyle='#a3a6a2';ctx.beginPath();ctx.moveTo(-12,-15);ctx.lineTo(-23,-8);ctx.lineTo(-17,5);ctx.lineTo(-13,1);ctx.lineTo(-12,23);ctx.quadraticCurveTo(0,27,13,22);ctx.lineTo(13,1);ctx.lineTo(19,5);ctx.lineTo(24,-8);ctx.lineTo(12,-15);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,-9);ctx.lineTo(0,22);ctx.stroke();ctx.restore();}
 ctx.restore();
}
window.KiboasSceneLife={draw};
})();