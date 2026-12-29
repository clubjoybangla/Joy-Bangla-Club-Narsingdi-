import{db,collection,getDocs,doc,setDoc,serverTimestamp}from"./fb-config.js";
window.reg=async e=>{e.preventDefault();const form=e.target,f=new FormData(form),out=document.querySelector('#info'),btn=form.querySelector('button');
const age=+f.get('বয়স'),g=f.get('অভিভাবক').trim();if(age<18&&!g){out.textContent='অভিভাবকের নাম লিখুন।';return}
const id='JBC-'+crypto.randomUUID().slice(0,8).toUpperCase();btn.disabled=true;out.textContent='পাঠানো হচ্ছে…';
try{await setDoc(doc(db,'registrations',id),{name:f.get('নাম').trim(),phone:f.get('মোবাইল'),age,guardian:g,address:f.get('ঠিকানা').trim(),category:f.get('বিভাগ'),consent:true,status:'pending',created:serverTimestamp()});
form.reset();out.textContent='নিবন্ধন জমা হয়েছে। আপনার আইডি: '+id+' (লিখে বা স্ক্রিনশট নিয়ে রাখুন)'}
catch(x){out.textContent='নিবন্ধন জমা হয়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।'}btn.disabled=false};
try{const[f,ev,no]=await Promise.all(['festivals','events','notices'].map(c=>getDocs(collection(db,c))));
f.forEach(d=>CFG.festivals[d.id]=d.data().name);ev.forEach(d=>CFG.events.push(d.data()));no.forEach(d=>CFG.notices.push(d.data()));
CFG.notices.sort((a,b)=>b.date.localeCompare(a.date));
if(!document.querySelector('form input:focus'))show(tab)}catch(x){console.warn(x)}
