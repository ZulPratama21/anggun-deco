const weddingConfig = {
  couple: {
    bride: { fullName:"DESWITA ANGGUN MAHARANI", nickname:"ANGGUN", father:"AGUS HERMAWAN", mother:"NINA HERLINA", birthOrder:1 },
    groom: { fullName:"DEDE KOMARA", nickname:"DECO", father:"ADE KUSBAYAN", mother:"YANI MARYANI", birthOrder:6 }
  },
  event: { dateTime:"2026-12-26T07:30:00+07:00", mapUrl:"https://maps.app.goo.gl/xpsguVt1j2Xkp4fy8?g_st=ic", address:"Kp. Bojong Kanyere, RT 05/RW 04, Rancapanggung, Cililin" },
  contact: { rsvpWhatsApp:"60176410838" },
  media: {
    gallery:["image/IMG_4201.JPEG","image/IMG_4216.JPEG","image/IMG_4220.JPEG","image/IMG_4221.JPEG","image/IMG_4229.JPEG","image/IMG_4258.JPEG","image/IMG_4263.JPEG","image/IMG_4269.JPEG","image/IMG_4350.JPEG","image/IMG_4377.JPEG","image/IMG_4439.JPEG","image/IMG_4452.JPEG"],
    video:"",
    audio:""
  },
  qr: { invitationUrl:"" },
  hashtag:"#DECOtogetherwithANGGUNforever"
};

const $=(selector,scope=document)=>scope.querySelector(selector);
const $$=(selector,scope=document)=>[...scope.querySelectorAll(selector)];

function setGuestName(){
  const guest=new URLSearchParams(window.location.search).get("to")?.trim();
  if(guest) $("#guestName").textContent=guest;
}

function openInvitation(){
  const cover=$("#cover"), invitation=$("#invitation");
  cover.classList.add("is-open");
  invitation.classList.add("is-visible");
  invitation.setAttribute("aria-hidden","false");
  document.body.style.overflow="";
  setTimeout(()=>$("#hero").scrollIntoView({behavior:"smooth"}),500);
  if(weddingConfig.media.audio) setupMusic();
}

function setupMusic(){
  const control=$("#musicControl");
  let audio=$("#backgroundMusic");
  if(!audio){
    audio=document.createElement("audio");
    audio.id="backgroundMusic";
    audio.src=weddingConfig.media.audio;
    audio.loop=true;
    audio.preload="metadata";
    document.body.appendChild(audio);
  }
  control.hidden=false;
  audio.play().then(()=>control.classList.add("is-playing")).catch(()=>control.classList.remove("is-playing"));
  control.addEventListener("click",()=>{
    if(audio.paused){
      audio.play().then(()=>{control.classList.add("is-playing");control.textContent="Ⅱ";control.setAttribute("aria-label","Jeda musik")}).catch(()=>showToast("Musik belum dapat diputar"));
    }else{
      audio.pause();control.classList.remove("is-playing");control.textContent="♫";control.setAttribute("aria-label","Putar musik");
    }
  });
}

function startCountdown(){
  const target=new Date(weddingConfig.event.dateTime).getTime();
  function update(){
    const distance=target-Date.now();
    if(distance<=0){
      $("#countdown").innerHTML='<div style="grid-column:1/-1;aspect-ratio:auto;padding:18px"><strong>Acara sedang berlangsung atau telah terlaksana</strong></div>';
      return;
    }
    const values={
      days:Math.floor(distance/86400000),
      hours:Math.floor(distance%86400000/3600000),
      minutes:Math.floor(distance%3600000/60000),
      seconds:Math.floor(distance%60000/1000)
    };
    Object.entries(values).forEach(([key,value])=>$("#"+key).textContent=String(value).padStart(2,"0"));
  }
  update();
  setInterval(update,1000);
}

function showToast(message){
  const toast=$("#toast");
  toast.textContent=message;toast.classList.add("is-visible");
  clearTimeout(showToast.timeout);
  showToast.timeout=setTimeout(()=>toast.classList.remove("is-visible"),2400);
}

async function copyText(text){
  try{
    if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);return true}
  }catch(_){}
  const textarea=document.createElement("textarea");
  textarea.value=text;textarea.style.position="fixed";textarea.style.opacity="0";
  document.body.appendChild(textarea);textarea.select();
  const copied=document.execCommand("copy");textarea.remove();return copied;
}

function setupCopyButtons(){
  $$(".copy-button").forEach(button=>button.addEventListener("click",async()=>{
    const copied=await copyText(button.dataset.copy);
    showToast(copied?`${button.dataset.label} berhasil disalin`:"Gagal menyalin. Silakan coba lagi.");
  }));
}

function setupGallery(){
  const grid=$("#galleryGrid"), lightbox=$("#lightbox"), lightboxImage=$("#lightboxImage");
  const items=weddingConfig.media.gallery;
  let activeIndex=0;
  lightboxImage.src=items[0];
  items.forEach((src,index)=>{
    const button=document.createElement("button");
    button.className="gallery__item reveal";button.type="button";button.setAttribute("aria-label",`Buka foto ${index+1}`);
    const image=document.createElement("img");
    image.src=src;image.alt=`Momen Anggun dan Deco ${index+1}`;image.loading="lazy";image.width=3504;image.height=2336;
    button.appendChild(image);button.addEventListener("click",()=>openLightbox(index));grid.appendChild(button);
  });
  function openLightbox(index){activeIndex=index;lightboxImage.src=items[activeIndex];lightboxImage.alt=`Momen Anggun dan Deco ${activeIndex+1}`;lightbox.hidden=false;document.body.style.overflow="hidden";$(".lightbox__close").focus()}
  function closeLightbox(){lightbox.hidden=true;document.body.style.overflow=""}
  function navigate(direction){activeIndex=(activeIndex+direction+items.length)%items.length;lightboxImage.src=items[activeIndex];lightboxImage.alt=`Momen Anggun dan Deco ${activeIndex+1}`}
  $(".lightbox__close").addEventListener("click",closeLightbox);
  $(".lightbox__nav--prev").addEventListener("click",()=>navigate(-1));
  $(".lightbox__nav--next").addEventListener("click",()=>navigate(1));
  lightbox.addEventListener("click",event=>{if(event.target===lightbox)closeLightbox()});
  document.addEventListener("keydown",event=>{
    if(lightbox.hidden)return;
    if(event.key==="Escape")closeLightbox();
    if(event.key==="ArrowLeft")navigate(-1);
    if(event.key==="ArrowRight")navigate(1);
  });
}

function setupRsvp(){
  $("#rsvpForm").addEventListener("submit",event=>{
    event.preventDefault();
    const data=new FormData(event.currentTarget);
    const name=String(data.get("name")).trim();
    const guests=String(data.get("guests"));
    const status=String(data.get("status"));
    const message=String(data.get("message")).trim()||"-";
    if(!name){showToast("Nama tamu wajib diisi");return}
    const text=`Assalamu'alaikum, saya ingin mengonfirmasi kehadiran pada acara pernikahan Anggun & Deco.\n\nNama: ${name}\nJumlah Tamu: ${guests}\nKonfirmasi: ${status==="Hadir"?"Hadir":"Tidak Hadir"}\nPesan: ${message}\n\nTerima kasih.`;
    window.open(`https://wa.me/${weddingConfig.contact.rsvpWhatsApp}?text=${encodeURIComponent(text)}`,"_blank","noopener,noreferrer");
  });
}

function setupGuestbook(){
  const key="anggunDecoGuestbook";
  const form=$("#guestbookForm"), list=$("#guestbookList");
  function load(){
    let entries=[];
    try{entries=JSON.parse(localStorage.getItem(key)||"[]")}catch(_){entries=[]}
    list.innerHTML="";
    if(!entries.length){list.innerHTML='<p class="guestbook-empty">Belum ada ucapan yang tersimpan di perangkat ini.</p>';return}
    entries.slice().reverse().forEach(entry=>{
      const item=document.createElement("article");item.className="guestbook-item";
      const name=document.createElement("strong");name.textContent=entry.name;
      const message=document.createElement("p");message.textContent=entry.message;
      item.append(name,message);list.appendChild(item);
    });
  }
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const data=new FormData(form);
    const name=String(data.get("name")).trim(),message=String(data.get("message")).trim();
    if(!name||!message){showToast("Nama dan ucapan wajib diisi");return}
    let entries=[];
    try{entries=JSON.parse(localStorage.getItem(key)||"[]")}catch(_){entries=[]}
    entries.push({name,message,createdAt:new Date().toISOString()});
    try{localStorage.setItem(key,JSON.stringify(entries));form.reset();load();showToast("Ucapan tersimpan di perangkat ini")}catch(_){showToast("Ucapan tidak dapat disimpan")}
  });
  load();
}

function setupReveal(){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}});
  },{threshold:.12});
  $$(".reveal").forEach(el=>observer.observe(el));
  const toTop=$("#toTop");
  window.addEventListener("scroll",()=>toTop.classList.toggle("is-visible",window.scrollY>700),{passive:true});
  toTop.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
}

document.addEventListener("DOMContentLoaded",()=>{
  document.body.style.overflow="hidden";
  setGuestName();
  setupCopyButtons();
  setupGallery();
  setupRsvp();
  setupGuestbook();
  setupReveal();
  startCountdown();
  $("#openInvitation").addEventListener("click",openInvitation);
});
