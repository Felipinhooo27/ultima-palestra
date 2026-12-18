let timer;
const statusLine=document.getElementById('feedback');
function note(text){
 clearTimeout(timer);statusLine.textContent=text;
 timer=setTimeout(()=>{statusLine.textContent=''},2700)
}
for(const group of document.querySelectorAll('.actions')){
 const {url,name}=group.dataset;
 const share=group.querySelector('.share');
 const manual=()=>{
  let field=group.nextElementSibling;
  if(!field||!field.matches('.manual')){
   field=document.createElement('input');field.readOnly=true;field.className='manual';
   field.setAttribute('aria-label','Link de '+name);field.value=url;
   group.after(field)
  }
  field.focus();field.select();note('Selecione e copie o link abaixo do card.')
 };
 group.querySelector('.copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(url);note('Link copiado!')}
  catch{manual()}
 };
 if(navigator.share){
  share.hidden=false;
  share.onclick=async()=>{
   try{await navigator.share({title:'Última Palestra • '+name,url})}
   catch(e){if(e.name!=='AbortError')manual()}
  }
 }
}
