/* ===== 구성원 관점 화면 정리 (2026-12-08) =====
   게임 규칙·점수·저장(ftm_game_v3)·결과 코드는 건드리지 않는다. 업무 PC 화면에서 그려진 화면 위에 안내만 덧붙인다.
   1) 꺼진 주 버튼 옆 한 줄 안내  2) 선택지가 화면 아래에 있으면 알려 주는 칩
   3) 받은편지함 첫 화면 처리 순서  4) 상단 수치 이름과 설명 열기  5) 처음 한 번 화면 둘러보기 */
(function(){
 const root=document.documentElement;
 {const l=document.createElement("link");l.rel="stylesheet";l.href="ux.css";document.head.appendChild(l);}
 const on=()=>root.dataset.ui==="desk";
 const TOUR_KEY="ftm_ux_tour";

 /* ---------- 1. 꺼진 주 버튼 안내 ---------- */
 function hints(){
  document.querySelectorAll("#view .foot").forEach(f=>{
   if(f.querySelector(".ux-hint"))return;
   const b=f.querySelector(".btn.main[disabled]");if(!b)return;
   const h=document.createElement("span");h.className="ux-hint";h.textContent="선택을 마치면 버튼이 켜집니다";
   b.parentNode===f?f.insertBefore(h,b):f.insertBefore(h,b.closest(".btns")||f.lastChild);
  });
 }

 /* ---------- 2. 선택지 위치 알림 ---------- */
 let io=null;
 function jump(){
  if(io){io.disconnect();io=null;}
  const opts=document.querySelector("#view .opts");if(!opts||opts.closest("#modal"))return;
  const n=opts.querySelectorAll(".opt").length;if(n<2)return;
  let w=opts.previousElementSibling;
  if(!w||!w.classList.contains("ux-jumpw")){
   w=document.createElement("div");w.className="ux-jumpw";w.hidden=true;
   w.innerHTML=`<button type="button" class="ux-jump">선택지 ${n}개 보기 <span aria-hidden="true">↓</span></button>`;
   opts.parentNode.insertBefore(w,opts);
   w.querySelector("button").addEventListener("click",()=>{const first=opts.querySelector(".opt")||opts;first.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"center"});first.focus&&first.focus({preventScroll:true});});
  }
  const first=opts.querySelector(".opt");
  io=new IntersectionObserver(es=>{es.forEach(e=>{w.hidden=e.isIntersecting;});},{rootMargin:"0px 0px -90px 0px",threshold:0.25});
  io.observe(first);
 }

 /* ---------- 3. 받은편지함 첫 화면 ---------- */
 function inboxEmpty(){
  const rd=document.querySelector("#view .mail .reader");if(!rd)return;
  const s=(typeof CONTENT!=="undefined"&&CONTENT[G.idx])||{};if(s.type!=="inbox")return;
  if(rd.querySelector(".ux-empty,.ask,.body,.ring,.happen,.btn")||document.querySelector("#view .listfoot"))return;
  if(!rd.querySelector(".rhead"))return;
  const el=document.createElement("div");el.className="ux-empty";
  el.innerHTML=`<b>이렇게 처리합니다</b><ol><li>왼쪽 목록에서 메일을 하나 엽니다. 처음 연 순간부터 시간이 흐릅니다.</li><li>읽고 나서 직접 답장, 위임, 보류 중 하나를 고릅니다.</li><li>처리한 메일은 목록에서 흐려집니다. 시간이 끝날 때까지 처리하지 못한 메일은 보류로 남습니다.</li></ol><span class="note">정답은 없습니다. 왜 그렇게 처리했는지 나중에 설명할 수 있으면 충분합니다.</span>`;
  rd.appendChild(el);
 }

 /* ---------- 4. 상단 수치 ---------- */
 const TIPS={"시간":["팀장 시간","당신 한 사람의 시간입니다. 설명, 면담, 직접 처리에 듭니다. 누르면 세 가지 자원 설명이 열립니다."],
  "토큰":["AI 토큰","AI 도구를 쓸 때 드는 비용입니다. 팀 재무에 잡힙니다. 누르면 세 가지 자원 설명이 열립니다."]};
 function status(){
  document.querySelectorAll("#res>.r[data-s]").forEach(r=>{
   if(r.dataset.ux)return;const t=TIPS[r.dataset.s];if(!t)return;r.dataset.ux="1";
   if(r.dataset.s==="토큰"&&r.firstChild&&r.firstChild.nodeType===3)r.firstChild.textContent="AI 토큰 ";
   r.title=t[0]+": "+t[1];r.setAttribute("role","button");r.tabIndex=0;r.setAttribute("aria-label",t[0]+" "+((r.querySelector("b")||{}).textContent||"")+". "+t[1]);
   const go=()=>{try{openResHelp();}catch(e){}};
   r.addEventListener("click",go);r.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go();}});
  });
  const pop=document.querySelector("#res .dk-menu .dk-pop");
  if(pop&&!pop.querySelector(".ux-tourbtn")){const b=document.createElement("button");b.type="button";b.className="tool ux-tourbtn";b.textContent="화면 안내 다시 보기";b.addEventListener("click",()=>tour(true));pop.appendChild(b);}
 }

 /* ---------- 5. 화면 둘러보기 ---------- */
 let touring=false,tourEnd=null;
 function steps(){
  const wide=innerWidth>=900;
  return [
   {sel:"#res",label:"1 · 상단 막대",h:"지금 쓸 수 있는 자원",p:"팀장 시간은 당신 한 사람의 시간이고, AI 토큰은 AI 도구 비용입니다. 받은편지함에서는 남은 시간이 함께 나옵니다. 숫자를 누르면 설명이 열리고, 저장 후 나가기와 장부는 '메뉴' 안에 있습니다."},
   wide?{sel:"#dkdock",label:"2 · 아래 독",h:"앱은 장면에 맞게 열립니다",p:"메일, 메신저, 화상 회의, 인사시스템은 필요한 때 저절로 열리니 직접 열 필요가 없습니다. 오른쪽 두 버튼으로 리더 신뢰·업무량과 리더십 사전을 언제든 볼 수 있습니다."}:null,
   {sel:"#view .list",label:(wide?"3":"2")+" · 받은편지함",h:"하나씩 열고, 처리 방식을 고릅니다",p:"메일을 열면 시간이 흐르기 시작합니다. 직접 답장, 위임, 보류 중 하나를 고르세요. 정답은 없습니다. 고른 이유를 나중에 설명할 수 있으면 충분합니다."}
  ].filter(Boolean).filter(x=>document.querySelector(x.sel));
 }
 function tour(force){
  if(touring||!on())return;
  if(!force){let seen=null;try{seen=localStorage.getItem(TOUR_KEY);}catch(e){}if(seen)return;}
  const S=steps();if(!S.length)return;
  touring=true;let i=0;const opener=document.activeElement;
  const ov=document.createElement("div");ov.className="ux-tour";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","화면 둘러보기");
  ov.innerHTML=`<div class="ux-hole"></div><div class="ux-card"><span class="label"></span><h3></h3><p></p><div class="ux-row"><span class="sp"></span><button type="button" class="btn ux-skip">건너뛰기</button><button type="button" class="btn main ux-next">다음</button></div></div>`;
  document.body.appendChild(ov);
  const hole=ov.querySelector(".ux-hole"),card=ov.querySelector(".ux-card");
  const end=()=>{tourEnd=null;try{localStorage.setItem(TOUR_KEY,"1");}catch(e){}ov.remove();touring=false;removeEventListener("resize",place);if(opener&&opener.focus)opener.focus();};
  function place(){
   const st=S[i];const t=document.querySelector(st.sel);if(!t){end();return;}
   const r=t.getBoundingClientRect();const pad=6;
   const top=Math.max(4,r.top-pad),left=Math.max(4,r.left-pad),h=Math.min(r.height+pad*2,innerHeight-top-4),w=Math.min(r.width+pad*2,innerWidth-left-4);
   Object.assign(hole.style,{top:top+"px",left:left+"px",width:w+"px",height:h+"px"});
   const cw=card.offsetWidth,ch=card.offsetHeight;
   let y=top+h+12;if(y+ch>innerHeight-8)y=Math.max(8,top-ch-12);
   if(y+ch>innerHeight-8)y=Math.max(8,innerHeight-ch-8);
   let x=Math.min(Math.max(8,left+w/2-cw/2),innerWidth-cw-8);
   Object.assign(card.style,{top:y+"px",left:x+"px"});
  }
  function show(){
   const st=S[i];card.querySelector(".label").textContent=st.label;card.querySelector("h3").textContent=st.h;card.querySelector("p").textContent=st.p;
   card.querySelector(".sp").textContent=(i+1)+" / "+S.length;
   const nx=card.querySelector(".ux-next");nx.textContent=i===S.length-1?"시작하기":"다음";
   place();nx.focus();
  }
  card.querySelector(".ux-next").addEventListener("click",()=>{if(i<S.length-1){i++;show();}else end();});
  card.querySelector(".ux-skip").addEventListener("click",end);
  ov.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();end();}
   if(e.key==="Tab"){const f=[...card.querySelectorAll("button")];const a=f.indexOf(document.activeElement);e.preventDefault();f[(a+(e.shiftKey?-1:1)+f.length)%f.length].focus();}});
  addEventListener("resize",place);tourEnd=end;
  show();
 }

 /* ---------- 그릴 때마다 ---------- */
 function enhance(){
  if(!on())return;
  try{hints();}catch(e){}
  try{jump();}catch(e){}
  try{inboxEmpty();}catch(e){}
  try{status();}catch(e){}
  try{const s=(typeof CONTENT!=="undefined"&&CONTENT[G.idx])||{};if(touring&&tourEnd&&!document.querySelector("#view .list"))tourEnd();if(s.type==="inbox"&&document.querySelector("#view .list"))tour(false);}catch(e){}
 }
 let q=0;
 const sched=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;enhance();});};
 const _sh=shell;
 shell=function(){const r=_sh.apply(this,arguments);sched();return r;};
 const _db=drawBar;
 drawBar=function(){const r=_db.apply(this,arguments);sched();return r;};
 /* 버튼이 켜지고 꺼질 때(글자 수, 고르기)도 안내를 맞춘다: :has()로 숨기므로 따로 할 일 없음 */
 window.uxTour=()=>tour(true);
})();
