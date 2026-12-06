(function(){
 const cfg=window.AKKORD_CONFIG||{};
 const nav=document.querySelector('.nav'), burger=document.querySelector('.burger');
 if(burger&&nav){burger.addEventListener('click',()=>{const open=nav.classList.toggle('nav-open');burger.setAttribute('aria-expanded',String(open));burger.textContent=open?'×':'☰';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('nav-open');burger.textContent='☰';burger.setAttribute('aria-expanded','false');}));}
 document.getElementById('year').textContent=new Date().getFullYear();
 document.querySelectorAll('[data-product]').forEach(a=>a.addEventListener('click',()=>{const s=document.querySelector('[name="product"]');if(s)s.value=a.dataset.product;}));
 document.getElementById('requestForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const form=e.currentTarget;
  const button=form.querySelector('button[type="submit"]');
  const status=document.getElementById('formStatus');
  if(form.querySelector('[name="_honey"]').value) return;
  button.disabled=true;
  button.dataset.originalText=button.innerHTML;
  button.textContent='Отправляем…';
  status.textContent='Отправляем заявку…';
  try{
   const response=await fetch(form.action,{
    method:'POST',
    headers:{'Content-Type':'application/json','Accept':'application/json'},
    body:JSON.stringify(Object.fromEntries(new FormData(form).entries()))
   });
   const result=await response.json();
   if(result.success === 'true' || result.success === true){
    form.reset();
    status.textContent='Спасибо! Заявка отправлена. Мы свяжемся с вами по указанному контакту.';
   }else{
    status.textContent=(result.message||'Не удалось отправить заявку. Попробуйте ещё раз или напишите на почту компании.');
   }
  }catch(error){
   status.textContent='Не удалось связаться с сервисом отправки. Проверьте подключение к интернету или напишите на почту компании.';
  }finally{
   button.disabled=false;
   button.innerHTML=button.dataset.originalText||'Отправить заявку';
  }
 });
})();