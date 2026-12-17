const menu=document.querySelector('.mobile_menu_bar');
if(menu){
 menu.tabIndex=0;menu.setAttribute('role','button');menu.setAttribute('aria-label','Menu');
 menu.onclick=()=>menu.setAttribute('aria-expanded',document.querySelector('#main-header').classList.toggle('open'));
 menu.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();menu.click()}}
}
for(const slider of document.querySelectorAll('.et_pb_slider')){
 const slides=slider.querySelectorAll('.et_pb_slide');let i=0;
 for(const d of [-1,1]){
  const b=document.createElement('button');b.textContent=d<0?'‹':'›';b.style[d<0?'left':'right']='0';b.setAttribute('aria-label',d<0?'Previous':'Next');
  b.onclick=()=>{slides[i].classList.remove('et-pb-active-slide');i=(i+d+slides.length)%slides.length;slides[i].classList.add('et-pb-active-slide')};slider.append(b)
 }
}
const viewer=document.createElement('dialog');viewer.innerHTML='<img alt=""><button aria-label="Close">×</button>';document.body.append(viewer);viewer.onclick=()=>viewer.close();
const photos=[...document.querySelectorAll('.et_pb_gallery_item a[href^="assets/"]')];let current;
function show(i){current=(i+photos.length)%photos.length;viewer.firstChild.src=photos[current].href;viewer.firstChild.alt=photos[current].querySelector('img')?.alt||''}
photos.forEach((a,i)=>a.onclick=e=>{e.preventDefault();show(i);viewer.showModal()});
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)}
