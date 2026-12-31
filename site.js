const $=id=>document.getElementById(id);
const setMenu=open=>{
 $('nav').classList.toggle('open',open);
 $('hamb').setAttribute('aria-expanded',open);
 $('hamb').setAttribute('aria-label',open?'Menüyü kapat':'Menüyü aç');
 $('hamb').textContent=open?'×':'☰';
};
$('hamb').onclick=()=>setMenu(!$('nav').classList.contains('open'));
document.addEventListener('click',e=>{if(e.target!==$('hamb'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const styleButtons=[...document.querySelectorAll('.strip button')];
function press(list,chosen){list.forEach(b=>b.setAttribute('aria-pressed',b===chosen))}
styleButtons.forEach(b=>{
 b.style.setProperty('--effect',b.dataset.style);
 b.onclick=()=>{press(styleButtons,b);document.querySelector('.after').style.filter=b.dataset.style;if(+$('wipe').value>90){$('wipe').value=42;wipe()}}
});
function wipe(){
 $('stage').style.setProperty('--at',$('wipe').value+'%');
 $('wipe').setAttribute('aria-valuetext','Önce yüzde '+$('wipe').value+', sonra yüzde '+(100-$('wipe').value));
}
$('wipe').oninput=wipe;wipe();
let alternative=false;
$('switch').onclick=()=>{
 alternative=!alternative;
 const src=alternative?'portrait.webp':'perseus.png';
 document.querySelectorAll('#stage img').forEach(i=>i.src=src);
 document.querySelector('.before').alt=alternative?'Kulaklıklı roleplay karakteri':'Kulüpte DJ kabininde iki roleplay karakteri';
 document.querySelector('.strip').style.setProperty('--thumb','url('+src+')');
};
let count=10,flip=false;
function draw(){
 const groups=count<=3?[count]:[...(count%2?[3]:[]),...Array(Math.floor(count/2)-count%2).fill(2)];
 if(count===5&&flip)groups.reverse();
 $('count').textContent=count+' SS';$('total').textContent=groups.length+' ileti';
 $('plan').textContent=groups.join(' + ')+' kare';$('reverse').hidden=count!==5;
 $('minus').disabled=count===1;$('plus').disabled=count===15;
}
$('minus').onclick=()=>{if(count>1)count--;draw()};
$('plus').onclick=()=>{if(count<15)count++;draw()};
$('reverse').onclick=()=>{flip=!flip;draw()};draw();
const plans=[['24 saat deneme',0],['7 gün',8000],['30 gün',20000],['90 gün',48000],['180 gün',80000],['Süresiz',200000]];
let team=false,chosen=2;
const quote=n=>n?(n*(team?.25:1)).toLocaleString('tr-TR')+' IC$':'Ücretsiz';
const priceButtons=plans.map(([name],index)=>{
 const b=document.createElement('button');b.className='option';b.append(name,document.createElement('strong'));$('plans').append(b);
 b.onclick=()=>{chosen=index;refresh()};return b;
});
const switches=[...document.querySelectorAll('.toggle button')];
switches.forEach((b,i)=>b.onclick=()=>{team=!!i;refresh()});
function refresh(){
 press(switches,switches[+team]);press(priceButtons,priceButtons[chosen]);
 priceButtons.forEach((b,i)=>b.lastChild.textContent=quote(plans[i][1]));
}
refresh();
document.querySelector('.demo').onclick=()=>{chosen=0;refresh()};
$('request').onclick=()=>{
 const [label,amount]=plans[chosen];
 $('message').value=['Merhaba, Castro Studio 2.0 için lisans almak istiyorum.',label+' • '+quote(amount)+' • '+(team?'Castro ekibi':'Standart'),'Karakter adım  —  ','Discord ID  —  '].join('\n');
 $('status').textContent='';$('form').showModal();
};
$('close').onclick=()=>$('form').close();
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('message').value);$('status').textContent='Metin kopyalandı.'}
 catch{$('message').focus();$('message').select();$('status').textContent='Metin seçildi. Cihazındaki Kopyala komutunu kullan.'}
};
