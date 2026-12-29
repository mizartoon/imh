// Same navigation targets on both public covers and in the course viewer.
const siteRoot = new URL('../',document.currentScript.src);
const localView = !!document.body.dataset.start;
function toPage(id) {
  if(localView) return '#'+id;
  const dir = ['login','desk','learn','soda','quiz'].includes(id)?'student':'inside';
  return new URL(dir+'/#'+id,siteRoot).href;
}
function categoryRoute(id,level){
  if(id===0)return 'course0';
  if(level&&id>=2)return 'course'+(id*2+level-1);
  return 'courses-'+(id+1);
}
function discover(){
  const pages=[
   ['courses','دوره‌های آنلاین','آموزش','c0.avif','کلاس مجازی'],
   ['workshops','کارگاه‌های حضوری','آموزش','p0.avif',places.flat().join(' ')],
   ['learn','شناخت ابزارهای بار','درس نمونه','tools.webp','جیگر شیکر ابزار سنجش'],
   ['team','مدرسان خانه','آکادمی','academy.avif','استاد'],
   ['journal','مجله خانه','خواندنی‌ها','window.webp','مقاله'],
   ['faq','پرسش‌های متداول','راهنما','','سوالات'],
   ['contact','تماس با ما','راهنما','','آدرس تلفن پشتیبانی'],
   ['academy','درباره خانه','آکادمی','academy.avif',''],
   ['login','ورود هنرجو','حساب کاربری','','پنل هنرجو پیشخوان'],
   ['soda','آب‌های گازدار','درس نمونه','soda.webp','سیفون'],
  ];
  let count=0;
  programs.forEach(([category,level,,,units],g)=>units.forEach(([name])=>pages.push(['course'+count++,name,'دوره آنلاین','c'+g+'.avif',category])));
  people.forEach(([id,n,r],i)=>pages.push(['person'+i,n,'مدرس','t'+id+'.webp',r]));
  stories.forEach(([name,desc],i)=>pages.push(['post'+i,name,'مجله','',''+desc]));
  const norm=s=>s.toLowerCase().replace(/[\s‌\-ً-ٟ]/g,'').replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[أإآ]/g,'ا').replace(/[۰-۹٠-٩]/g,d=>d.charCodeAt(0)%16);
  modal('جست‌وجو در خانه',`<label class="findField">${icon('find')}<input type="search" dir="rtl" aria-label="جست‌وجو در خانه" autocomplete="off" placeholder="نام دوره، مدرس یا شهر را بنویسید" enterkeyhint="search"></label><div class="findInfo"><span role="status"></span><button type="button" hidden>پاک کردن</button></div><div id="results"></div>`);
  const input=inside.querySelector('input'),results=$('#results'),clear=inside.querySelector('.findInfo button'),status=inside.querySelector('[role=status]');
  function paint(){
    const q=norm(input.value);
    const hits=q?pages.filter(row=>norm(row[1]+row[2]+row[4]).includes(q)).sort((a,b)=>Number(norm(b[1]).includes(q))-Number(norm(a[1]).includes(q))):pages.slice(0,4);
    clear.hidden=!input.value;
    status.textContent=q?fa(hits.length)+' نتیجه':'دسترسی سریع';
    results.innerHTML=hits.map(([id,n,group,thumb])=>`<a href="${toPage(id)}"><span class="findThumb">${thumb?`<img src="${new URL('inside/assets/'+thumb,siteRoot)}" alt="">`:icon('find')}</span><span class="findText"><strong>${n}</strong><small>${group}</small></span>${icon()}</a>`).join('')||`<p>چیزی پیدا نشد. نام کوتاه‌تر یا شهر دیگری را امتحان کنید.</p><a href="${toPage('courses')}">دیدن همه دوره‌ها ${icon()}</a>`;
    results.scrollTop=0;
  }
  input.oninput=paint;
  clear.onclick=()=>{input.value='';paint();input.focus()};
  inside.onkeydown=e=>{
    if(!box.classList.contains('topSearch')||e.isComposing)return;
    const rows=[...results.querySelectorAll('a')],i=rows.indexOf(e.target);
    if(e.key==='Enter'&&e.target===input){e.preventDefault();if(!results.querySelector('p'))rows[0]?.click()}
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();
      (e.key==='ArrowDown'?rows[Math.min(rows.length-1,i+1)]:rows[i-1]||input).focus();
    }
  };
  paint();input.focus();
}
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!document.querySelector('dialog[open]')&&!e.target.closest('input,textarea,select,[contenteditable]')){
    e.preventDefault();document.getElementById('search').click()
  }
});
