const letter=`Happy Birthday ❤️

Every version of you would have been my favorite.

Thank you for making life brighter.

I hope today reminds you how deeply you are loved.

I would choose you in every lifetime.`;
const langs=["I Love You","Je t'aime","Te Amo","Ich liebe dich","Ti amo","愛してる","사랑해","நான் உன்னை காதலிக்கிறேன்"];
function show(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));document.getElementById(id).classList.add('active');}
function next(id){show(id);if(id==='letter')type();if(id==='finale')finale();}
function openGift(){document.getElementById('bg').play().catch(()=>{});show('cake');let s=5;let t=setInterval(()=>{document.getElementById('count').textContent='Blowing candle in '+s+'...';s--;if(s<0){clearInterval(t);flame.textContent='💨';setTimeout(()=>show('child'),1200)}},1000)}
function type(){let i=0;let e=document.getElementById('typing');let t=setInterval(()=>{e.textContent+=letter[i++]||'';if(i>letter.length){clearInterval(t);finishBtn.style.display='inline-block';}},30)}
function finale(){let i=0;setInterval(()=>{langsEl=document.getElementById('langs');langsEl.textContent=langs[i%langs.length];i++;},1000);fireworks();}
function fireworks(){let c=document.getElementById('fw'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;let pts=[];setInterval(()=>pts.push({x:Math.random()*c.width,y:c.height,v:-6-Math.random()*4}),300);function a(){x.clearRect(0,0,c.width,c.height);pts.forEach(p=>{p.y+=p.v;p.v+=.12;x.beginPath();x.arc(p.x,p.y,3,0,6.28);x.fillStyle='hsl('+((p.y*2)%360)+',100%,60%)';x.fill()});requestAnimationFrame(a)}a();}
