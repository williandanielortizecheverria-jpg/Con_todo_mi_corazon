const NS='http://www.w3.org/2000/svg',h=document.getElementById('hangers');
[[30,272],[60,243],[90,215],[120,187],[150,158],[530,158],[560,187],[590,215],[620,243],[650,272]].forEach(([x,y])=>{
  const l=document.createElementNS(NS,'line');
  l.setAttribute('x1',x);l.setAttribute('x2',x);l.setAttribute('y1',y);l.setAttribute('y2',395);h.appendChild(l);
});
const hg=document.getElementById('hearts'),cols=['#FF6B8B','#FF9EB5','#E8436A','#FFC2D1'];
for(let i=0;i<10;i++){
  const p=document.createElementNS(NS,'path');
  p.setAttribute('d','M0 6 C-12 -3 -7 -12 0 -5 C7 -12 12 -3 0 6Z');
  p.setAttribute('fill',cols[i%4]);p.setAttribute('class','heart');
  p.style.setProperty('--dx',((i%5)-2)*35+'px');
  p.style.animationDelay=(6+i*0.35)+'s';
  hg.appendChild(p);
}
const scene=document.getElementById('scene'),st=document.getElementById('starText'),dots=[];let timer;
function buildStars(){
  const c=document.createElement('canvas');c.width=680;c.height=150;const x=c.getContext('2d');
  x.textAlign='center';x.font='52px "Caveat Brush", cursive';
  x.fillText('TU ERES TODO MI MUNDO',340,58);x.fillText('MI BEBE PANDA.',340,122);
  const d=x.getImageData(0,0,680,150).data;
  for(let y=0;y<150;y+=3)for(let X=0;X<680;X+=3){
    if(d[(y*680+X)*4+3]>110){const s=document.createElementNS(NS,'circle');
      s.setAttribute('cx',X);s.setAttribute('cy',y+10);s.setAttribute('r',Math.random()<.12?2.2:1.5);
      s.setAttribute('class','sd');st.appendChild(s);dots.push(s);}
  }
}
function play(){
  clearTimeout(timer);
  dots.forEach(s=>{s.classList.remove('on');s.style.transition='none';s.style.transform=`translate(${Math.random()*680-340}px,${Math.random()*300-40}px)`;});
  scene.classList.remove('go');void scene.getBoundingClientRect();scene.classList.add('go');
  timer=setTimeout(()=>dots.forEach(s=>{s.style.transition='';s.style.transitionDelay=(Math.random()*2.5)+'s';s.classList.add('on');}),13000);
}
document.getElementById('play').addEventListener('click',play);
document.fonts.ready.then(()=>{buildStars();play();});
