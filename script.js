'use strict';
var KEY='tousi-005-social-sim-v1',LIMITS={MicroBlog:280,PhotoFeed:2200,ProNetwork:3000};
var TEMPLATES={announce:'Announcement: ',tip:'Quick tip: ',question:'Question for you: '};
var state={now:540,posts:[],log:[],running:false},timer=null;
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function fmt(t){var day=Math.floor(t/1440)+1,m=t%1440;return 'Day '+day+' · '+String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
function save(){try{localStorage.setItem(KEY,JSON.stringify({now:state.now,posts:state.posts,log:state.log.slice(-200)}))}catch(e){}}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&Array.isArray(s.posts)){state.now=s.now||540;state.posts=s.posts;state.log=s.log||[]}}catch(e){}}
function addLog(t){state.log.push('['+fmt(state.now)+'] '+t)}
function show(t,c){var m=$('msg');m.textContent=t;m.className=c||''}
function fakeEngagement(text){var h=0;for(var i=0;i<text.length;i++)h=(h*31+text.charCodeAt(i))%9973;return{likes:h%180,comments:h%23,shares:h%41}}
function processDue(){
 state.posts.forEach(function(p){
  if(p.status==='queued'&&p.at<=state.now){p.status='posted';p.postedAt=state.now;p.engagement=fakeEngagement(p.text+p.platform);
   addLog('SIMULATED POST on '+p.platform+': "'+p.text.slice(0,60)+(p.text.length>60?'…':'')+'" (simulated likes '+p.engagement.likes+')');}
 });
}
function render(){
 $('clock').textContent=fmt(state.now);
 $('runState').textContent=state.running?'Running':'Paused';
 $('runBtn').textContent=state.running?'Pause simulation':'Run simulation';
 var counts={queued:0,posted:0,cancelled:0};state.posts.forEach(function(p){counts[p.status]++});
 $('stats').innerHTML=[[state.posts.length,'Total queued items'],[counts.queued,'Waiting'],[counts.posted,'Posted (simulated)'],[counts.cancelled,'Cancelled']]
  .map(function(s){return '<div class="stat"><b>'+s[0]+'</b><span>'+s[1]+'</span></div>'}).join('');
 var q=$('q').value.trim().toLowerCase(),sf=$('statusFilter').value,pf=$('platformFilter').value;
 var list=state.posts.filter(function(p){return(!q||p.text.toLowerCase().includes(q))&&(!sf||p.status===sf)&&(!pf||p.platform===pf)})
  .sort(function(a,b){return a.at-b.at});
 if(!state.posts.length)$('queue').innerHTML='<div class="empty"><h3>Queue is empty</h3><p>Compose a simulated post to see the queue and scheduler work.</p></div>';
 else if(!list.length)$('queue').innerHTML='<div class="empty"><h3>No matches</h3><p>Change the search or filters.</p></div>';
 else $('queue').innerHTML=list.map(function(p){
   return '<article class="post"><div class="meta"><span class="tag">'+esc(p.platform)+'</span><span class="tag '+p.status+'">'+(p.status==='posted'?'Posted (simulated)':p.status)+'</span><span>Scheduled '+fmt(p.at)+'</span>'+
   (p.engagement?'<span>Simulated engagement: '+p.engagement.likes+' likes · '+p.engagement.comments+' comments · '+p.engagement.shares+' shares</span>':'')+'</div>'+
   '<p>'+esc(p.text)+'</p>'+(p.status==='queued'?'<button class="small ghost" data-act="now" data-id="'+p.id+'">Post now (simulated)</button><button class="small ghost" data-act="cancel" data-id="'+p.id+'">Cancel</button>':'')+
   '<button class="small ghost" data-act="del" data-id="'+p.id+'">Delete</button></article>'}).join('');
 $('log').textContent=state.log.length?state.log.join('\n'):'No simulation events yet.';
 $('log').scrollTop=$('log').scrollHeight;
}
function tick(minutes){state.now+=minutes;processDue();save();render()}
function updateCount(){var lim=LIMITS[$('platform').value],n=$('text').value.length;$('charCount').textContent=n+' / '+lim;$('charCount').className='count'+(n>lim?' over':'')}
$('platform').addEventListener('change',updateCount);$('text').addEventListener('input',updateCount);
$('template').addEventListener('change',function(){if(this.value&&!$('text').value.startsWith(TEMPLATES[this.value])){$('text').value=TEMPLATES[this.value]+$('text').value;updateCount()}});
$('postForm').addEventListener('submit',function(e){
 e.preventDefault();
 var platform=$('platform').value,text=$('text').value.trim(),delay=Number($('delay').value);
 if(!text)return show('Error: post text is required.','err');
 if(text.length>LIMITS[platform])return show('Error: text is '+text.length+' characters; '+platform+' simulated limit is '+LIMITS[platform]+'.','err');
 if(!Number.isInteger(delay)||delay<0||delay>10080)return show('Error: schedule delay must be a whole number from 0 to 10080 minutes (7 days).','err');
 state.posts.push({id:Date.now()+'-'+Math.random().toString(36).slice(2,7),platform:platform,text:text,at:state.now+delay,status:'queued'});
 addLog('Queued simulated '+platform+' post for '+fmt(state.now+delay)+'.');
 $('text').value='';$('template').value='';updateCount();processDue();save();render();show('Added to simulated queue. Nothing was posted anywhere real.','ok');
});
$('queue').addEventListener('click',function(e){
 var b=e.target.closest('button[data-act]');if(!b)return;
 var p=state.posts.find(function(x){return x.id===b.dataset.id});if(!p)return;
 if(b.dataset.act==='cancel'){p.status='cancelled';addLog('Cancelled simulated '+p.platform+' post.')}
 if(b.dataset.act==='now'){p.at=state.now;processDue()}
 if(b.dataset.act==='del'){state.posts=state.posts.filter(function(x){return x.id!==p.id});addLog('Deleted queue item.')}
 save();render();
});
$('runBtn').addEventListener('click',function(){
 state.running=!state.running;
 if(state.running){addLog('Simulation started.');timer=setInterval(function(){tick(Number($('speed').value))},1000)}
 else{addLog('Simulation paused.');clearInterval(timer)}
 save();render();
});
$('advanceBtn').addEventListener('click',function(){tick(30)});
$('resetBtn').addEventListener('click',function(){
 if(!confirm('Reset the whole simulation?'))return;
 clearInterval(timer);state={now:540,posts:[],log:['['+fmt(540)+'] Simulation reset.'],running:false};save();render();show('Simulation reset.','ok');
});
['q','statusFilter','platformFilter'].forEach(function(id){$(id).addEventListener('input',render);$(id).addEventListener('change',render)});
load();if(!state.log.length)addLog('Simulator ready. This is a local simulation only.');updateCount();render();
