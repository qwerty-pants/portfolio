(()=>{
 const dialog=document.querySelector('#palette'), input=document.querySelector('#term'),results=document.querySelector('#matches');
 const entries=[...document.querySelectorAll('section[id],details,article')].map((el,i)=>{
   if(!el.id)el.id='role-'+i;
   const head=el.querySelector('h2,summary,h3');
   return [head.textContent.replace(head.querySelector('small')?.textContent||'',''),el.id,el.textContent];
 });
 entries.push(['Download résumé PDF','pdf','resume cv']);
 function filter(){
   results.replaceChildren();
   for(const [label,id,body] of entries){
     if(!(label+' '+body).toLowerCase().includes(input.value.trim().toLowerCase()))continue;
     const a=document.createElement('a');a.textContent=label;
     if(id==='pdf'){a.href=document.querySelector('[download]').href;a.download=''}
     else a.href='#'+id;
     a.onclick=()=>{dialog.close();if(id!=='pdf'){const el=document.getElementById(id);if(el.tagName==='DETAILS')el.open=true;el.scrollIntoView()}};
     results.append(a)
   }
   if(!results.childElementCount)results.textContent='No matches. Try another keyword.'
 }
 function show(){input.value='';filter();dialog.showModal();input.focus()}
 document.querySelector('#jump').onclick=show;
 document.querySelector('#dismiss').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
 input.oninput=filter;
 document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();dialog.open?dialog.close():show();return}
 if(!dialog.open)return;
 const links=[input,...results.children],idx=links.indexOf(document.activeElement);
 if(e.key==='Enter'&&idx===0)results.firstElementChild?.click();
 if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();links[(idx+(e.key==='ArrowDown'?1:-1)+links.length)%links.length].focus()}
 })
})();
