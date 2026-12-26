(()=>{
 const mode=document.querySelector('#mode'),field=document.querySelector('#command'),out=document.querySelector('#history');
 const retro=()=>document.documentElement.classList.contains('retro');
 const tabs=[...document.querySelectorAll('#dock a[href^="#"]')];
 function active(){
  if(!retro())return;
  const line=innerHeight*.33;
  const here=innerHeight+scrollY>=document.body.scrollHeight-2?tabs.at(-1):tabs.filter(t=>{
   const el=document.querySelector(t.hash),rect=el.getBoundingClientRect();
   return rect.top<=line&&(t.hash!=='#rfctf-delaware'||(el.open&&rect.bottom>line));
  }).pop()||tabs[0];
  for(const t of tabs){
   if(t===here)t.setAttribute('aria-current','location');
   else t.removeAttribute('aria-current')
  }
 }
 function update(){
   mode.title=retro()?'Switch to Engineering Mode':'Switch to Terminal Mode';
   mode.setAttribute('aria-label',mode.title);active();
 }
 mode.onclick=()=>{
   document.documentElement.classList.toggle('retro');
   try{localStorage.setItem('interface',retro()?'terminal':'engineering')}catch{}
   update()
 };
 const paths={volunteer:"volunteer",thingsnyc:"things-nyc",lorawan:'things-nyc',gateway:'things-nyc','things-nyc':'things-nyc',home:'top',projects:'work',journal:'journal',ctf:'rfctf-delaware',delaware:'rfctf-delaware',charm:'rfctf',work:'experience',experience:'experience',bio:'about',about:'about',rf:'rf-research',print:'secure-print',ad:'active-directory',security:'access',gardening:'gardening',woodworking:'woodworking',radio:'rf-research',music:'music',cybersecurity:'access',electronics:'electronics'};
 function go(id){
   const el=document.getElementById(id);
   if(el.tagName==='DETAILS')el.open=true;
   if(location.hash!=='#'+id)location.hash=id;
   el.scrollIntoView()
 }
 for(const a of tabs)a.onclick=e=>{e.preventDefault();go(a.hash.slice(1))};
 const history=[];let n=0;
 field.onkeydown=e=>{
   if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();n=Math.min(history.length,Math.max(0,n+(e.key==='ArrowUp'?-1:1)));field.value=history[n]||''}
 };
 document.querySelector('#shell').onsubmit=e=>{
   e.preventDefault();
   let cmd=field.value.trim().toLowerCase().replace(/^cd\s+/,'').replace(/[\\/]$/,'');
   if(!cmd)return;
   cmd=cmd.replace(/^~?\/?interests\//,'');
   history.push(field.value);n=history.length;field.value='';
   if(Object.hasOwn(paths,cmd)){field.blur();go(paths[cmd]);return}
   switch(cmd){
    case 'ls ~/interests':case 'ls interests':case 'interests':case '~/interests':showFolders();out.textContent='Open a folder above or type its name.';break;
    case 'intro':case 'replay':field.blur();out.textContent='';startStory(true);return;
    case 'help':out.textContent='intro   Replay my story\nls ~/interests   Browse interests\ndir / ls   List destinations\ncd projects   Open a section\nwhoami   Profile · cv   Download résumé\nsearch   Find anything · clear   Reset\nexit   Engineering Mode';break;
    case 'dir':case 'ls':out.textContent='Type a name to open it.\n'+Object.keys(paths).join('  ');break;
    case 'whoami':out.textContent='Maria Grypaios · Systems Engineer · New York, NY';break;
    case 'clear':case 'cls':out.textContent='';break;
    case 'exit':mode.click();mode.focus();return;
    case 'search':document.querySelector('#jump').click();return;
    case 'resume':case 'cv':document.querySelector('a[download]').click();return;
    default:out.textContent='Unknown command. Type help or dir.';
   }
   field.focus()
 };
  const chapters=[
 ['whoami','I’m Maria, a systems engineer in New York City. Give me something that works and I’ll probably ask if we can take it apart.'],
 ['ls ~/interests','These are the places that curiosity takes me. Open any folder to look around.'],
 ['cat ~/work/print.txt','At Warner Music Group, the interesting question was how to make a printer wait. Across 90+ devices, the goal was to keep a document private until its owner arrived.'],
 ['cat ~/interests/radio/ctf.txt','At BSides Charm, our team had a different puzzle. We could see a radio signal on a waterfall display. How could we turn it into readable text?'],
 ['cat ~/interests/ctf/delaware.txt','At BSides Delaware, CyberSheeple placed fourth with 1,544 points. One RFID puzzle finally made sense when we moved the other cards away. We’d been reading the wrong chip.'],
 ['cat ~/interests/lorawan/roof.txt','With Things NYC, I help install and test rooftop gateways. I wrote a field guide for the next crew, right down to the half millimeter that made a cable too big for its fitting.'],
 ['cat ~/interests/electronics/bench.txt','At Hack Manhattan, I get to work with my hands. One circuit build started with a tiny puzzle of its own. Which resistor was I holding? A few bands of color told me.'],
 ['cat ~/interests/woodworking/fit.txt','Woodworking gives me a different kind of debugging. My next experiment is to cut a series of test joints and find the sweet spot between a tight fit and a visible gap.'],
 ['cat ~/interests/gardening/lavender.txt','Growing lavender sent me down a rabbit hole. Where does that scent go after harvest? I ended up making a guide to steam distillation.'],
 ['cat ~/interests/music/bass.txt','Put on a metal track and I’ll listen for the moment the bass locks in with the kick drum. I play bass, and now I’m learning the rhythm from the other side.'],
 ['pwd','Welcome to my workspace. Pick a folder below, explore a project, or type help at the prompt.']
 ];
 const byId=id=>document.getElementById(id);
 const pause=byId('pause'),skip=byId('skip'),replay=byId('replay'),folders=byId('folders'),reply=byId('reply'),typing=byId('typing');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let timer,chapter=0,pos=0,playing=false,finished=false;
 function showFolders(){folders.style.visibility='visible'}
 function controls(){
   pause.hidden=skip.hidden=finished;
   pause.textContent=playing?'Pause':'Resume';
   byId('part').textContent=finished?'My story':(chapter+1)+' / '+chapters.length;
   typing.classList.toggle('writing',playing&&pos<chapters[chapter][0].length)
 }
 function stop(){clearTimeout(timer);playing=false;controls()}
 function readAll(){
   finished=true;stop();showFolders();typing.textContent='cat ~/story.txt';
   reply.replaceChildren();
   for(const [,line] of chapters.slice(0,-1)){
     const para=document.createElement('div');para.textContent=line;para.style.marginBottom='12px';reply.append(para)
   }
 }
 byId('readAll').onclick=readAll;
 function finish(){
   finished=true;stop();showFolders();typing.textContent='ls ~/interests';
   reply.textContent='I’m Maria, a systems engineer, maker and bass player in NYC. Explore my interests below or type help at the prompt.';
 }
 function step(){
   clearTimeout(timer);
   if(!playing)return;
   const [command,line]=chapters[chapter];
   if(pos===0)reply.textContent='';
   if(pos<command.length){
     typing.textContent=command.slice(0,++pos);controls();
     timer=setTimeout(step,chapter<2?84:37);return
   }
   if(chapter>=1)showFolders();
   reply.textContent=line;controls();
   if(chapter===chapters.length-1){finished=true;stop();return}
   timer=setTimeout(()=>{chapter++;pos=0;step()},Math.max(4000,line.length*48))
 }
 function startStory(explicit=false){
   clearTimeout(timer);
   if(!retro())return;
   if(!explicit&&reduced.matches){readAll();return}
   if(!explicit&&!['','#top','#terminal'].includes(location.hash)){finish();return}
   chapter=pos=0;finished=false;playing=true;folders.style.visibility='hidden';step()
 }
 pause.onclick=()=>{if(playing)stop();else{playing=true;step()}};
 skip.onclick=finish;replay.onclick=()=>startStory(true);
 field.addEventListener('focus',()=>{if(playing)stop();showFolders()});
 folders.querySelectorAll('a').forEach(a=>a.onclick=e=>{e.preventDefault();stop();go(a.hash.slice(1))});
 mode.addEventListener('click',()=>{
   if(retro())startStory();
   else{stop();if(location.hash==='#terminal')window.history.replaceState(null,'',location.pathname+location.search)}
 });
 window.addEventListener('hashchange',()=>{
   if(location.hash==='#terminal'){if(!retro())mode.click();window.scrollTo(0,0)}
   else if(playing&&location.hash!=='#top')stop()
 });
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)stop()});
 reduced.addEventListener('change',()=>{if(reduced.matches&&playing)readAll()});
 startStory();

 addEventListener('scroll',active,{passive:true});update()
})();
