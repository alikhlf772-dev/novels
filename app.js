(function(){
var N=window.NOVELS, app=document.getElementById('app');
var size=parseInt(localStorage.getItem('an-size')||'18',10);
var last=null;try{last=JSON.parse(localStorage.getItem('an-last')||'null')}catch(e){}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function runs(rs){return rs.map(function(r){var h=esc(r.t);if(r.m)h='<code class="an-code">'+h+'</code>';if(r.s)h='<s>'+h+'</s>';if(r.i)h='<em>'+h+'</em>';if(r.b)h='<strong>'+h+'</strong>';return h}).join('')}
function body(ps){return '<div class="an-body">'+ps.map(function(p){return p.kind==='hr'?'<hr class="an-hr">':'<p class="'+(p.kind==='author'?'an-author':'an-p')+'">'+runs(p.runs)+'</p>'}).join('')+'</div>'}
var FOOT='<footer class="an-foot"><div>جميع الحقوق محفوظة لـ علي خلف</div><div>✍🏻 𝒜𝓁𝒾𝓀𝒽𝓁𝒻</div></footer>';
function go(h){location.hash=h}
function render(){
  var p=(location.hash||'#/').slice(1).split('/').filter(Boolean), out;
  if(!p.length){
    out='<img class="an-cover" src="cover.jpg" alt="كتاب مفتوح بنور أزرق تحت سماء الليل"><h1 class="an-h1">روايات علي خلف</h1><p class="an-sub">اقرأ الروايات فصل ورا فصل</p>';
    if(last&&N[last.n])out+='<button class="an-btn an-primary" data-go="#/'+last.n+'/'+last.c+'">كمّل من حيث وقفت</button>';
    N.forEach(function(nv,i){out+='<button class="an-card" data-go="#/'+i+'"><span class="an-card-t">'+esc(nv.title)+' '+esc(nv.tag)+'</span><span class="an-card-s">'+esc(nv.blurb)+'</span><span class="an-card-s">'+nv.chapters.length+' فصل</span></button>'});
  } else {
    var n=+p[0],nv=N[n]; if(!nv){go('#/');return}
    if(p.length===1){
      out='<button class="an-back" data-go="#/">← الرئيسية</button><h1 class="an-h1">'+esc(nv.title)+' '+esc(nv.tag)+'</h1>';
      if(nv.teaser)out+='<button class="an-row" data-go="#/'+n+'/teaser"><span class="an-num">★</span><span>'+esc(nv.teaser.title)+'</span></button>';
      nv.chapters.forEach(function(c){out+='<button class="an-row" data-go="#/'+n+'/'+c.num+'"><span class="an-num">'+(c.final?'الأخير':c.num)+'</span><span>'+esc(c.title||('الفصل '+c.num))+'</span></button>'});
    } else {
      var isT=p[1]==='teaser',idx=isT?-1:nv.chapters.findIndex(function(c){return String(c.num)===p[1]});
      if(!isT&&idx<0){go('#/'+n);return}
      var ch=isT?null:nv.chapters[idx];
      var prev=isT?null:idx>0?nv.chapters[idx-1].num:(nv.teaser?'teaser':null);
      var next=isT?(nv.chapters[0]?nv.chapters[0].num:null):idx<nv.chapters.length-1?nv.chapters[idx+1].num:null;
      last={n:n,c:p[1]};try{localStorage.setItem('an-last',JSON.stringify(last))}catch(e){}
      out='<div class="an-bar"><button class="an-back" data-go="#/'+n+'">← الفصول</button><span class="an-size"><button data-sz="-2" aria-label="تصغير الخط">أ-</button><button data-sz="2" aria-label="تكبير الخط">أ+</button></span></div><div id="txt" style="font-size:'+size+'px;line-height:1.9">'+body(isT?nv.teaser.paras:ch.paras)+'</div><div class="an-nav">'+(prev!==null?'<button class="an-btn" data-go="#/'+n+'/'+prev+'">→ السابق</button>':'<span></span>')+(next!==null?'<button class="an-btn an-primary" data-go="#/'+n+'/'+next+'">التالي ←</button>':'<span></span>')+'</div>';
    }
  }
  app.innerHTML=out+FOOT; window.scrollTo(0,0);
}
app.addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b)return;
  if(b.dataset.go)go(b.dataset.go);
  else if(b.dataset.sz){size=Math.max(14,Math.min(30,size+ +b.dataset.sz));localStorage.setItem('an-size',size);document.getElementById('txt').style.fontSize=size+'px'}
});
window.addEventListener('hashchange',render);
render();
if('serviceWorker' in navigator)window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js')});
})();
