document.getElementById('themeBtn').onclick=()=>document.body.classList.toggle('dark');

document.getElementById('colorPicker').onchange=function(){
document.body.style.background=this.value;
};

document.getElementById('moreBtn').onclick=()=>{
document.getElementById('detail').classList.toggle('hide');
};

document.getElementById('addSkill').onclick=()=>{
let i=document.getElementById('skillInput');
if(i.value){
let s=document.createElement('span');
s.innerHTML=i.value;
s.onclick=()=>s.remove();
document.getElementById('skills').appendChild(s);
i.value='';
}
};

document.querySelectorAll('#skills span').forEach(s=>s.onclick=()=>s.remove());

let c=Number(localStorage.getItem('visitor')||0)+1;
localStorage.setItem('visitor',c);
document.getElementById('visitorCount').innerHTML=c;

document.getElementById('sendBtn').onclick=()=>{
let ok=contactName.value&&contactEmail.value&&message.value;
result.innerHTML=ok?'✅ ส่งข้อความสำเร็จ':'❌ กรุณากรอกข้อมูลให้ครบ';
};