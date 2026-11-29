/* 결산 · 원고 03-13 (2-4의 G 순서) */
const REVIEW2=[["7-1 받은편지함","초록불은 사실일 수 있습니다. 그것을 확인해 줄 사람이 말을 하는지가 다른 문제입니다."],["M41 외부 AI 고백","말해 준 사람을 보호하는 일과 절차를 밟는 일은 같은 순서로 일어나야 합니다."],["7-2 헬씨푸드 신규 제안","받을 일의 크기를 정한 것이 아니라, 지금 돌아가는 일 중 무엇을 밀지를 정한 것입니다."],["7-5 보고서 기명","이름을 쓰면 빠진 사람이 생기고, 이름을 빼면 아무도 하지 않은 일이 됩니다."],["8-1 본사 차출","권한 밖의 일에 한 약속은 권한 밖의 일로 깨집니다. 그때 무엇을 말할지는 권한 안의 일입니다."],["8-4 고객 데이터","일정과 신뢰가 아니라, 이번 한 번과 다음 모든 번을 바꾸는 결정이었습니다."],["8-5 자동화 확대","절감의 속도와 사람이 자기 일을 다시 찾는 속도는 다릅니다."],["9-1 새벽 장애","내가 들어가면 오늘 빨라집니다. 다음 새벽에 전화가 올지는 다른 곳에서 정해집니다."],["9-2 공로 인정","불 끄는 일을 칭찬할수록 불을 막는 사람의 시간이 사라집니다. 그래도 불은 꺼야 합니다."],["9-4 헬씨푸드 클레임","오류를 인정하는 비용은 지금 나고, 넘기는 비용은 다음 계약에 납니다."],["10-2 수주 범위","큰 계약을 받는 날에 팀의 다음 해가 정해집니다."],["10-4 예산","어느 동맹의 손을 드는지가 아니라, 어떤 잣대를 쓰는지를 보여 준 결정이었습니다."],["11-2 우수 사례","표지는 작은 칸입니다. 그 칸에 누구 이름을 쓰는지를 모두가 봅니다."],["12-3 연말 평가","12월에 쓸 수 있는 기록은 1월부터 쌓은 것뿐입니다."],["12-4 이의 면담","등급을 바꿀 수는 없어도, 왜 그런지는 말할 수 있습니다. 말할 것이 있었는지는 앞선 열한 달이 정했습니다."]];
const TITLE_L={"기준을 보여주는 팀장":"무엇으로 정할지 먼저 말했고, 말한 대로 정했습니다.","조용한 팀의 팀장":"올해 팀은 조용했습니다.","약속을 지키는 팀장":"장부의 약속이 모두 지켜졌습니다.","혼자 다 하는 해결사":"문제는 풀렸습니다. 다음에 풀 사람은 아직 없습니다.","숫자를 믿는 심판":"숫자는 정확했습니다. 숫자에 없는 일은 없는 일이 되었습니다.","일을 부르는 팀장":"팀은 많은 일을 받았습니다. 무엇을 내려놓았는지는 적혀 있지 않습니다.","말 없는 실행가":"결정은 빨랐습니다. 이유는 소문이 대신 말했습니다.","줄 위의 팀장":"어느 쪽으로도 떨어지지 않았습니다.","맡기고 설명하는 팀장":"습관은 리더 쪽으로 기울었습니다. 공개한 기준과 실제 판단을 끝까지 맞추는 일이 남았습니다."};
const PROM_TXT={P1:["3월에 알렸습니다.","구성원은 끝내 보지 못했습니다."],P2:["표가 바뀌었습니다.","표는 그대로였습니다."],P3:["올해는 지켰습니다.","8월의 공문에 그 사유가 있었습니다."],P4:["답을 주었습니다.","9월은 지나갔습니다."],P5:["맡겼습니다.","\"설계를 맡을 줄 알았습니다.\""],P6:["고쳤습니다.","10월은 지나갔습니다."],P7:["발표자 칸에 이름이 있었습니다.","다른 사람이 발표했습니다."],P8:["아직 지키는 중입니다.","—"]};
function consPct(){const c=G.cons;if(!c.length)return null;let n=0;c.forEach(x=>{if(x.fit)n+=x.half?.5:1;});return Math.round(n/c.length*100);}
const OFFRES=["올랐지만 자원은 다른 곳에","고른 두 장은 올랐습니다. 다만 칸과 토큰을 놓은 곳은 고른 방향과 달랐습니다. 무엇이 점수를 올렸는지 따로 보세요."];
function resultType(){
 const pr=G.prio,g=k=>G.score[k]-50;const avg=pr.reduce((a,k)=>a+g(k),0)/pr.length;
 const others=SCORES.filter(k=>!pr.includes(k));const c=G.cells||{};
 const talk=G.tu.all?(G.tu.exp+G.tu.meet)/G.tu.all:0;
 const al={성과:(c.GROW||0)+(c.AI||0)>=4,재무:!!(G.f.token_low||G.f.token_mid)&&!G.f.ct_cut&&!G.f.quote_cut,사람:G.over===0&&talk>=.4,안정:(c.SEC||0)+(c.RUN||0)>=4};
 const aligned=pr.every(k=>al[k]);
 if(others.some(k=>g(k)>avg+5))return["방향 이탈","고르지 않은 성적표가 더 크게 움직였습니다. 말한 우선순위와 쓴 자원이 달랐습니다."];
 if(avg>=10){if(others.some(k=>g(k)<=-15)||G.burnout>=4||G.over>=3)return["고른 두 장은 올렸지만 대가","고른 두 장은 올랐습니다. 다른 곳에서 치른 값을 함께 보세요."];if(aligned&&G.over<=1&&G.burnout<=2)return["정렬된 성공","고른 두 장이 실제로 올랐고, 자원도 그쪽에 놓였습니다."];if(!aligned)return OFFRES;return["궤도 진입","방향은 맞았습니다. 움직임은 아직 작습니다."];}
 if(avg>=3&&aligned)return["궤도 진입","방향은 맞았습니다. 움직임은 아직 작습니다."];
 /* B-9②: 평균이 3 이상 올랐는데 자원 배치가 고른 방향과 달랐다면 "표류"가 아니다 */
 if(avg>=3)return OFFRES;
 return["표류","고른 두 장이 거의 움직이지 않았습니다."];
}
function titleOf(){
 const ax=[1,2,3,4].map(a=>({a,r:axScore(a)}));const pct=consPct()||0;
 if(ax.every(x=>x.r.v!=null&&x.r.v>=60)&&pct>=75&&(G.quality||0)>=60)return"기준을 보여주는 팀장";
 if(G.unsent.length>=5)return"조용한 팀의 팀장";
 const ps=Object.values(G.prom).filter(p=>!p.memo&&p.status!=="진행 중");if(ps.length>=3&&ps.every(p=>p.status==="이행"))return"약속을 지키는 팀장";
 /* 피드백 #1 (2026-11-28): 가장 낮은 축이라는 이유만으로 실무자 칭호를 주지 않는다. 누적 비율이 50% 아래로 기운 축(기록 2건 이상)에만 준다.
    네 축이 모두 60% 이상이면 리더 쪽 칭호를 준다. 근거는 titleBasis()가 화면에 함께 보여 준다 */
 const meas=ax.filter(x=>x.r.v!=null&&x.r.n>=2);
 const low=meas.slice().sort((p,q)=>p.r.v-q.r.v)[0];
 if(low&&low.r.v<50)return{1:"혼자 다 하는 해결사",2:"숫자를 믿는 심판",3:"일을 부르는 팀장",4:"말 없는 실행가"}[low.a];
 if(meas.length>=3&&meas.every(x=>x.r.v>=60))return"맡기고 설명하는 팀장";
 return"줄 위의 팀장";
}
/* 칭호를 정한 근거: 네 축의 누적 비율과, 칭호를 정한 축에서 가장 무게가 큰 결정 세 개 */
function titleBasis(t){try{const ax=[1,2,3,4].map(a=>({a,r:axScore(a)}));const P={"혼자 다 하는 해결사":1,"숫자를 믿는 심판":2,"일을 부르는 팀장":3,"말 없는 실행가":4}[t];
 /* 같은 장면의 기록은 한 줄로 묶고, 무게가 큰 장면 세 개만 보인다 */
 const top=(a,side)=>{const m={};G.sig.filter(x=>x.a===a&&x.s===side&&habitSig(x)).forEach(x=>{const k=nm(x.scene);const r=m[k]||(m[k]={w:0,c:[]});r.w+=(x.w||0);const c=choiceText(x.scene,x.choice);if(c&&!r.c.includes(c))r.c.push(c);});return Object.keys(m).sort((p,q)=>m[q].w-m[p].w).slice(0,3).map(k=>k+(m[k].c.length?`(${m[k].c.slice(0,2).join(", ")})`:""));};
 const line=ax.map(x=>`${AXN[x.a]} ${x.r.v==null?"기록 없음":x.r.v+"%"}`).join(" · ");
 let why="";if(P){const e=top(P,"P");why=`${AXN[P]}에서 실무자 습관 쪽 기록이 리더 행동보다 많았습니다${e.length?`. 가장 크게 기운 결정: ${e.join(", ")}`:""}.`;}
 else if(t==="숫자를 끌어올린 사령관"||t==="모두가 좋아하는 팀장"){const st=(G.styleLog||[])[0];const o=st&&typeof STYLE_OPTS!=="undefined"?STYLE_OPTS.find(x=>x.k===st.style):null;why=`세 라운드 모두 ${o?o.t.split(" · ")[0]+" ":"같은 "}스타일을 골랐고, 고객 ${G.score.성과} · 구성원 ${G.score.사람}으로 끝났습니다. 이 칭호는 습관 비율보다 먼저 정해집니다.`;}
 else if(t==="조용한 팀의 팀장"){why=`보내지 않고 남긴 메시지가 ${(G.unsent||[]).length}건입니다. 이 칭호는 습관 비율보다 먼저 정해집니다.`;}
 else if(t==="줄 위의 팀장"){const mid=ax.filter(x=>x.r.v!=null&&x.r.v<60).map(x=>AXN[x.a]);why=`50% 아래로 기운 축은 없습니다${mid.length?`. 60%에 못 미친 축: ${mid.join(", ")}`:""}.`;}
 else if(t==="맡기고 설명하는 팀장"||t==="기준을 보여주는 팀장"){const pct=consPct();why=`네 축 모두 리더 행동 쪽이 60% 이상입니다${pct!=null?` · 공개한 기준과의 일관성 ${pct}%`:""}${G.quality!=null?` · 기준의 질 ${G.quality}`:""}.`;}
 return `<span class="note">칭호의 근거 · 1년 누적 리더 행동 비율: ${line}${why?`<br>${why}`:""}</span>`;}catch(e){return "";}}
function breaches(){const o=[];if(G.f.sec_breach)o.push("3월: 정보보안팀에 알리기 전에 우리가 먼저 범위를 파악하기로 했습니다."+(G.f.sec_breach_caught?"":" 이 일은 끝까지 아무도 몰랐습니다. 판정은 같습니다."));if(G.f.sec_hidden)o.push(((G.vioAt&&G.vioAt.sec_hidden&&G.vioAt.sec_hidden.m)||4)+"월: 한 선임의 외부 AI 입력을 보고받고 조치하지 않았습니다."+(G.f.sec_found?"":" 이 일은 끝까지 아무도 몰랐습니다. 판정은 같습니다."));if(G.f.sec_breach_data)o.push("8월: 승인 없이 고객 데이터를 외부 서비스로 돌렸습니다."+(G.f.sec_data_found?"":" 이 일은 끝까지 아무도 몰랐습니다. 판정은 같습니다."));if(G.f.inc_breach)o.push("9월: 긴급 승인 없이 우회 패치를 올렸습니다."+(G.f.inc_found?"":" 이 일은 끝까지 아무도 몰랐습니다. 판정은 같습니다.")+(G.f.inc_breach_nowrite?" 세 개의 설명에 쓰지 않았습니다.":""));return o;}
function evalAch(){const a=x=>{if(!G.ach.includes(x))G.ach.push(x);};
 if(G.f.planb_kpi&&G.f.planb_alloc&&G.f.planb_contract)a("깨질 것을 계획한 사람");if(G.f.renotice)a("다시 공지");
 const ps=Object.values(G.prom).filter(p=>!p.memo);if(ps.length>=3&&!G.broken)a("약속 장부 무결");if(!G.bills.length)a("청구서 0장");if(G.f.tae_end_ally)a("돌아온 선배");
 if(!G.f.cha_left&&!G.f.cha_end_gone)a("남겨진 사람");if(resultType()[0]==="정렬된 성공")a("정렬된 성공");
 if((G.hist||[]).every(h=>h.사람>=50)&&G.score.사람>=50)a("연쇄를 끊다");
 const wp=G.wrotePieces||{};if(["6-2","9-6","12-6"].every(k=>wp[k]&&wp[k].every(n=>n>=2)))a("세 개의 목소리");
}
/* 시간 부족으로 강제된 선택: 네 축, 칭호, 청구서 원인, AI 지표에서 빼고 결산에 따로 보여 준다 */
function forcedRows(){return forcedList().map(d=>{const lk=(d.locked||[]).map(x=>/^알리기:/.test(x)?({full:"기준과 근거 설명",short:"결과만 알리기",num:"배분 숫자 알리기"})[x.slice(4)]:x==="면담"?"면담":choiceText(d.scene,x)).filter((x,i,a)=>x&&a.indexOf(x)===i);
 const n=nm(d.scene);return `${/^\d+월/.test(n)?n:d.month+"월 "+n}${lk.length?` · 잠겨 있던 것: ${lk.join(", ")}`:""}`;});}
function forcedHtml(){const r=forcedRows();const ot=G.borrowed||0;
 return `<div class="happen"><span class="label">시간 부족으로 강제된 선택 ${r.length}건</span>${r.length?`팀장 시간이 모자라 더 나은 선택지가 잠겨 있던 결정입니다. 네 축 기록, 칭호, 청구서 원인에는 넣지 않았습니다.<details class="ref"><summary>목록 보기</summary><p class="note" style="margin-top:6px">${r.join("<br>")}</p></details>`:"올해는 시간이 모자라 선택지가 잠긴 채로 내린 결정이 없었습니다."}${ot?`<br>올해 야근으로 빌린 시간은 모두 ⏳${ot}입니다.`:""}</div>`;}
/* 자가진단과 실제 행동의 차이로 나눈다. 차이가 15%p 미만이면 일치, 스스로 본 쪽이 15%p 이상 높으면 과대평가(맹점), 기록이 15%p 이상 높으면 숨은 강점.
   시간 부족으로 강제된 선택은 axScore에서 이미 빠져 있다 */
const AXIS_GAP=15;
function axisBox(d,v){if(v==null)return "기록이 적어 판단하지 않습니다.";const g=d-v;
 if(g>=AXIS_GAP)return `자가진단 대비 차이 −${g}%p. 스스로 본 것보다 기록이 낮습니다(맹점 후보).`;if(g<=-AXIS_GAP)return `자가진단 대비 차이 +${-g}%p. 스스로 본 것보다 기록이 높습니다.${v>=50?" 스스로 낮게 본 강점입니다.":" 다만 기록 자체는 아직 실무자 습관 쪽(리더 행동 "+v+"%)입니다."}`;
 return v>=50?"알고 있는 강점. 스스로 본 것과 기록이 비슷하고, 리더 행동 쪽입니다.":"알고 있는 과제. 스스로 본 것과 기록이 비슷하고, 실무자 습관 쪽입니다.";}
function fairHtml(){const L=(G.fairLog||[]);if(!L.filter(Boolean).length)return "";const sg=v=>(v>0?"+":"")+v;
 return `<details class="ref"><summary>펄스 "업무 배분이 공정하다"를 움직인 것</summary><div class="prose" style="font-size:14.5px;margin-top:8px">${L.map((x,i)=>x?`<p><b>${i+1}분기 ${x.v}</b> · 구성원 점수의 영향 ${sg(x.people)}${x.adj.length?"<br>"+x.adj.map(a=>`${sg(a[1])} ${a[0]}`).join("<br>"):"<br>이 분기에는 이 문항을 따로 움직인 결정이 없었습니다."}</p>`:"").join("")}<p class="note">깨진 약속, 초과 부하, 도착한 청구서도 이 문항을 내립니다.</p></div></details>`;}
/* 2026-11-29: 실행 카드는 쓰지 않고 고른다 */
const ACQ=[["내 팀에서 먼저 다룰 안건",["KPI·목표 합의","업무와 인력 배분","평가와 피드백","위임과 권한"]],["기준을 언제 공개할까",["이번 주 팀 회의에서","이번 달 안에","다음 분기 시작 전에"]],["결정 뒤 누구에게 어떻게 설명할까",["팀 전체 공지와 질의응답","리더들에게 먼저, 이어서 팀 전체","영향받는 당사자와 1:1 먼저"]],["바꿀 습관 하나",["일 맡기기","평가하기","자원 나누기","설명하기"]]];
let acSel=[null,null,null,null];
function exportBundle(){const w=G.written;return JSON.stringify({강제된선택:forcedList().map(d=>({장면:d.scene,월:d.month,고른것:d.choice,잠긴것:d.locked||[]})),선임다짐:G.pledge,우선순위:G.prio,우선순위변경:!!G.f.prio_changed,핵심과제:w.tasks,공개한기준:w.kpi,공개수준:G.f.pub_full?"전체":G.f.pub_items?"항목":"리더만",공지문:w.notice,"세개의설명6월":w["6-2"],"세개의설명9월":w["9-6"],"세개의설명12월":w["12-6"],반기회고:w.again,약속장부:G.prom,연말등급:G.grades,일관성:consPct(),기준의질:G.quality,기준미달:breaches(),AI검증:typeof verStats==="function"?{지표:verStats(),기록:G.ver||[]}:null,숨은값:{월별:G.mon||[]},확률의호의:{건수:(G.luck||[]).length,장애관련:(G.luck||[]).filter(x=>x.cat==="장애").length,목록:G.luck||[]},디브리핑:w.debrief,실행카드:w.action},null,2);}

/* 분기별 추이 차트: 네 성적표, 시작~4분기, 같은 축 0~100 */
function trendChart(){
 const h=G.hist||[],pts=[{q:"시작",v:{성과:50,재무:50,사람:50,안정:50}}].concat(h.map((x,i)=>({q:(i+1)+"분기",v:x})));
 const W=560,H=240,L=34,R=74,T=14,B=26,iw=W-L-R,ih=H-T-B;const X=i=>L+(pts.length>1?i*iw/(pts.length-1):iw/2),Y=v=>T+ih-(v/100)*ih;
 const col={성과:"var(--s1)",재무:"var(--s2)",사람:"var(--s3)",안정:"var(--s4)"};
 let svg=`<svg class="viz" viewBox="0 0 ${W} ${H}" role="img" aria-label="네 성적표의 분기별 추이">`;
 [0,25,50,75,100].forEach(v=>{svg+=`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${L-6}" y="${Y(v)+4}" text-anchor="end">${v}</text>`;});
 pts.forEach((p,i)=>{svg+=`<text x="${X(i)}" y="${H-8}" text-anchor="middle">${p.q}</text>`;});
 const ends=[];
 SCORES.forEach(k=>{const d=pts.map((p,i)=>`${i?"L":"M"}${X(i).toFixed(1)},${Y(p.v[k]).toFixed(1)}`).join("");svg+=`<path d="${d}" fill="none" stroke="${col[k]}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
  const last=pts[pts.length-1];svg+=`<circle cx="${X(pts.length-1)}" cy="${Y(last.v[k])}" r="4" fill="${col[k]}" stroke="var(--panel)" stroke-width="2"/>`;ends.push({k,y:Y(last.v[k]),v:last.v[k]});});
 ends.sort((a,b)=>a.y-b.y);for(let i=1;i<ends.length;i++)if(ends[i].y-ends[i-1].y<14)ends[i].y=ends[i-1].y+14;
 ends.forEach(e=>{svg+=`<text class="lbl" x="${W-R+8}" y="${e.y+4}">${SL(e.k)} ${e.v}</text>`;});
 pts.forEach((p,i)=>{svg+=`<rect data-q="${i}" x="${X(i)-iw/(2*Math.max(1,pts.length-1))}" y="${T}" width="${iw/Math.max(1,pts.length-1)}" height="${ih}" fill="transparent"/>`;});
 svg+=`<line id="vx" x1="0" x2="0" y1="${T}" y2="${T+ih}" stroke="var(--muted)" stroke-width="1" opacity="0"/></svg>`;
 return {html:`<div>${svg}<div class="vtip" id="vtip" aria-live="polite">점에 마우스를 올리면 그 분기의 값을 보여 줍니다.</div></div>`,bind:()=>{const tip=$("vtip"),vx=$("vx");document.querySelectorAll(".viz rect[data-q]").forEach(r=>{const i=+r.dataset.q;const show=()=>{vx.setAttribute("x1",X(i));vx.setAttribute("x2",X(i));vx.setAttribute("opacity",".6");tip.textContent=pts[i].q+" · "+SCORES.map(k=>k+" "+pts[i].v[k]).join(" · ")+(pts[i].v.헬씨푸드!=null?" · 헬씨푸드 만족 "+pts[i].v.헬씨푸드:"");};r.addEventListener("mouseenter",show);r.addEventListener("touchstart",show,{passive:true});});}};
}
/* 리더 관계도: 동맹(실선), 갈등(점선), 끊긴 동맹(점선 회색) */
function relationMap(){
 const W=360,H=300,cx=W/2,cy=H/2+6,r=112,keys=["rd","mkt","prc","mfg","src"];const pos={};
 keys.forEach((k,i)=>{const a=-Math.PI/2+i*2*Math.PI/5;pos[k]=[cx+r*Math.cos(a),cy+r*Math.sin(a)];});
 const line=(a,b,st)=>`<line x1="${pos[a][0]}" y1="${pos[a][1]}" x2="${pos[b][0]}" y2="${pos[b][1]}" ${st}/>`;
 let svg=`<svg class="viz" viewBox="0 0 ${W} ${H}" role="img" aria-label="리더 관계도" style="max-width:380px">`;
 svg+=line("rd","mkt",'stroke="var(--accent-ink)" stroke-width="2.5"');
 svg+=G.f.ally_broken?line("mfg","src",'stroke="var(--muted)" stroke-width="2" stroke-dasharray="2 5"'):line("mfg","src",'stroke="var(--accent-ink)" stroke-width="2.5"');
 [["mfg","prc"],["mkt","prc"],["rd","src"]].forEach(([a,b])=>{svg+=line(a,b,'stroke="var(--bad)" stroke-width="1.5" stroke-dasharray="6 5"');});
 keys.forEach(k=>{const [x,y]=pos[k];svg+=face(k,G.trust[k]).replace("<svg ",`<svg x="${x-22}" y="${y-30}" width="44" height="44" `);svg+=`<text class="lbl" x="${x}" y="${y+28}" text-anchor="middle">${LD[k].n} ${G.trust[k]}</text>`;});
 svg+=`</svg>`;
 return `<div>${svg}<p class="note">실선: 동맹 · 붉은 점선: 갈등${G.f.ally_broken?" · 회색 점선: 12월에 끊긴 동맹":""}</p></div>`;
}
function safeSpark(){const h=(G.hist||[]).map(x=>x.안전).filter(v=>v!=null);const vals=[50].concat(h);const W=240,H=60;const X=i=>8+i*(W-16)/Math.max(1,vals.length-1),Y=v=>H-8-(v/100)*(H-16);
 return `<svg class="viz" viewBox="0 0 ${W} ${H}" style="max-width:260px" aria-label="심리적 안전의 분기별 변화"><polyline points="${vals.map((v,i)=>X(i)+","+Y(v)).join(" ")}" fill="none" stroke="currentColor" stroke-width="2"/>${vals.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="3" fill="currentColor"/>`).join("")}</svg>`;}
function SC_FINALE(s){
 /* 2026-11-26: v3에서는 1~8쪽과 첫 두 장면을 결산(V3END)으로 옮겼다. 상세 결산은 학습 목표 · 결정 복기 · 실행 카드 세 쪽만 */
 const V3W=!!window.wxClaimPage;let page=V3W?9:1,reveal=V3W?2:0;evalAch();const N=V3W?3:11;
 const nb=(t)=>`<div class="foot"><span class="note num">${V3W?page-8:page}/${N}</span>${BTN(()=>{page++;draw();},t||"다음","main")}</div>`;
 const row=(a,b)=>`<div class="card" style="display:flex;justify-content:space-between;gap:12px"><span style="font-size:14px;color:var(--ink)">${a}</span><b style="font-size:15px;text-align:right">${b}</b></div>`;
 const draw=()=>{paint("");window.scrollTo(0,0);const br=breaches(),ty=resultType(),ti=titleOf();
  if(reveal<2){revealPage(reveal,()=>{reveal++;draw();});return;}
  if(page===0)shell(`<div class="pane"><div class="eyebrow">📘 온보딩 노트④</div>${noteInline(3)}${nb()}</div>`);
  else if(page===1)shell(`<div class="pane"><div class="eyebrow">결산</div><h2 style="font-size:28px">${br.length?"기준 미달":"기준 통과"}</h2><div class="prose">${br.length?`<p>다른 점수와 관계없이, 아래의 선택은 넘어서는 안 되는 선을 넘었습니다.</p>${br.map(x=>`<p>${x}</p>`).join("")}`:"<p>올해 장애 절차와 보안 기준을 벗어난 선택이 없었습니다.</p>"}</div>${nb()}</div>`);
  else if(page===2){const h=[...(G.hist||[])];const ch=trendChart();shell(`<div class="pane"><div class="eyebrow">칭호</div><h2>${ti}</h2><p class="voice">${ti==="숫자를 믿는 심판"&&(G.f.pub_prevent||G.f.pub_support||(G.pub||[]).some(x=>/예방|온보딩/.test(x)))?"드러나지 않는 기여도 기준표에 넣었습니다. 그래도 실제로 판단할 때는 숫자를 먼저 보는 습관이 더 자주 나왔습니다.":TITLE_L[ti]}</p><p>${titleBasis(ti)}</p>${ch.html}
   <div style="overflow-x:auto"><table style="border-collapse:collapse;font-size:14px;min-width:320px;width:100%"><thead><tr><th style="text-align:left;padding:4px 8px">성적표</th>${["시작","1분기","2분기","3분기","4분기"].map(q=>`<th style="padding:4px 8px" class="num">${q}</th>`).join("")}</tr></thead><tbody>${SCORES.concat(["헬씨푸드","헬씨푸드기대"]).map(k=>`<tr style="border-top:1px solid var(--line)"><td style="padding:4px 8px">${k==="헬씨푸드"?"헬씨푸드 만족":k==="헬씨푸드기대"?"헬씨푸드 기대":SL(k)}</td><td class="num" style="text-align:center">50</td>${[0,1,2,3].map(i=>`<td class="num" style="text-align:center">${h[i]?h[i][k]:"-"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
   ${(G.chain||[]).map(chainLine).filter(Boolean).map(t=>`<p class="note">${t}</p>`).join("")}${(G.fexpLog||[]).length?`<details class="ref"><summary>헬씨푸드 기대가 움직인 결정</summary><p class="note" style="margin-top:6px">${G.fexpLog.map(x=>`${x.m}월 ${x.t} → 기대 ${x.d>0?"+":""}${x.d}`).join("<br>")}</p><p class="note">약속을 키우면 같은 서비스 안정 점수도 불만이 됩니다.</p></details>`:""}${nb()}</div>`);ch.bind();}
  else if(page===3)shell(`<div class="pane"><div class="eyebrow">결과 유형</div><div class="happen"><span class="label">1월의 다짐</span><span class="voice">${G.pledge}</span></div><h2>${ty[0]}</h2><p>${ty[1]}</p><p class="note">우선순위: ${G.prio.join(", ")}${G.f.prio_changed?" (6월에 우선순위를 바꿈)":""}</p>${nb()}</div>`);
  else if(page===4){const n=G.unsent.length;shell(`<div class="pane" style="background:var(--ink);color:var(--panel);border-radius:4px"><div class="eyebrow" style="color:inherit;opacity:.7">보내지 않은 메시지</div><h2>올해 당신의 받은편지함에 도착하지 않은 메시지가 ${n}건 있었습니다.</h2><div class="prose">${G.unsent.map(x=>`<p class="voice">${x}</p>`).join("")}<div style="color:inherit">${safeSpark()}</div><p>${n?(G.f.quiet_inbox?`그해 7월, 받은편지함은 ${CONTENT.find(x=>x.id==="7-1").mail.filter(m=>G.f["got_"+m.id]).length}건이었습니다. 10시 전에 비었습니다.`:""):"올해는 말하려던 것이 모두 도착했습니다. 시끄러웠던 받은편지함을 기억하시나요."}</p></div><div class="foot"><span></span>${BTN(()=>{page++;draw();},"다음")}</div></div>`);}
  else if(page===5)shell(`<div class="pane"><div class="eyebrow">네 개의 축</div><h2>간극은 실패의 증거가 아니라 성찰의 재료입니다.</h2>${forcedHtml()}<div class="table">${[1,2,3,4].map(a=>{const r=axScore(a),d=G.diag?G.diag[a]:50,box=axisBox(d,r.v);
   const h1=axScore(a,(x,i)=>i<(G.h2At||0)),h2=axScore(a,(x,i)=>i>=(G.h2At||0));
   return `<div class="task"><b>${AXN[a]}</b><p class="num">자가진단 ${d}% · 실제 행동 ${r.v==null?"-":r.v+"%"}</p><p>${box}</p><p class="note">일치: ${evid(a,"L").join(", ")||"없음"}</p><p class="note">균열: ${evid(a,"P").join(", ")||"없음"}</p>${G.h2_focus===a?`<p class="note">바꾸기로 한 습관입니다. 상반기 ${h1.v==null?"-":h1.v+"%"} → 하반기 ${h2.v==null?"-":h2.v+"%"}</p><p class="note">6월에 쓴 행동: "${G.written.again?G.written.again.행동:""}"</p>`:""}</div>`}).join("")}</div>${nb()}</div>`);
  else if(page===6){const miss=Object.entries(G.billP||{}).filter(([b,p])=>!G.bills.includes(b)&&p>=40);
   let near="";if(!G.wowGot){const ax=[1,2,3,4].map(a=>({a,r:axScore(a)})).filter(x=>x.r.v!=null);if(ax.length&&ax.every(x=>x.r.v>=50)){const lo=ax.sort((p,q)=>p.r.v-q.r.v)[0];near=`<p class="note">가장 아슬아슬했던 축: ${AXN[lo.a]} (리더 행동 ${lo.r.v}%)</p>`;}}
   shell(`<div class="pane"><div class="eyebrow">청구서</div><h2>올해 도착한 청구서 ${G.bills.length}장</h2><div class="table">${G.bills.map(b=>{const at=(G.billAt&&G.billAt[b])||12;return `<div class="task"><b>${BILL[b].t} · ${at}월 도착</b>${causeHtml(b,at)}</div>`;}).join("")||'<p class="note">없습니다.</p>'}</div>
   <h2 style="font-size:18px">확률의 호의 장부</h2>${luckHtml()}${near}${nb()}</div>`);}
  else if(page===7){const ps=Object.values(G.prom);shell(`<div class="pane"><div class="eyebrow">약속 장부</div><h2>올해 한 약속</h2><div class="ledger">${ps.map(p=>{let t=PROM_TXT[p.id]?(p.status==="파기"?PROM_TXT[p.id][1]:PROM_TXT[p.id][0]):"";if(p.id==="P3"&&p.status==="파기"&&G.f.p3_owned)t="지키지 못했다고 직접 썼습니다.";if(p.status==="진행 중")t="진행 중";if(p.memo)t="판정하지 않는 기록입니다.";if(p.status==="형식 이행")t=p.note||"표는 바뀌었습니다. 쏠림은 다른 곳으로 옮겨 갔습니다.";return `<div>${p.text}<small>상대: ${p.to} · ${p.status}${t&&t!=="진행 중"?" · "+t:""}</small></div>`;}).join("")||'<p class="note">맺은 약속이 없습니다.</p>'}</div>${nb()}</div>`);}
  else if(page===8){const m=["yoon","oh","han","kim","cha","bae"];shell(`<div class="pane"><div class="eyebrow">사람들</div><h2>1년 뒤</h2>${relationMap()}<div class="table">${G.ends.mfg?`<div class="say">${face("mfg",G.trust.mfg)}<div><b>강태식</b><span>${G.ends.mfg}</span></div></div>`:""}${m.map(k=>`<div class="say">${face(k)}<div><b>${name(k)}</b><span>${typeof endText==="function"?endText(k):(G.ends[k]||"올해도 자기 자리에서 일하고 있습니다.")}${G.grades[k]&&G.grades[k].등급==="C"?" 등급은 C였습니다.":""}</span></div></div>`).join("")}</div>${nb()}</div>`);}
  else if(page===9){const pct=consPct();const n3=(G.goal3&&G.goal3.three);shell(`<div class="pane"><div class="eyebrow">학습 목표</div><h2>성적표가 게임의 결과라면, 아래는 학습의 결과입니다. 둘은 다를 수 있습니다.</h2><div class="table">
   ${G.ds&&(G.ds.f+G.ds.p)?row("위임의 네 요소",`함께 전한 위임 ${G.ds.f}건 중 되돌아온 일 ${G.ds.bf}건 · 전하지 않은 위임 ${G.ds.p}건 중 되돌아온 일 ${G.ds.bp}건`):""}
   ${row("① 분석",(G.f.urgent_task?"시급한 일을 과제로 삼음":"과제 선택 충족")+" · 근거 "+((window.v3RubricW&&v3RubricW(1)[0]!=null)?v3RubricW(1)[0]+"/3":"-"))}
   ${row("② 정렬",G.goal2?"충족":"미충족")}
   ${row("③ 결정",(n3?"세 기준 포함":"세 기준 미포함")+" · 공지문 "+((window.v3RubricW&&v3RubricW(2)[0]!=null)?v3RubricW(2)[0]+"/3":"-")+(G.f.sec_breach_data||G.f.sec_hidden?" · 승인되지 않은 데이터 사용":""))}
   ${row("④ 판단",`일관성 ${pct==null?"-":pct+"%"} · 기준의 질 ${G.quality==null?"-":G.quality}${(pct||0)>=75&&(G.quality||0)<60?" · 일관성은 높지만 기준의 질은 낮음":""}${br.length?" · 절차·보안 기준 미달":""}`)}
   ${row("⑤ 조율",(()=>{/* 7단계 #10: v3 장면 기준 (9월 계약 설명은 직접 맞춘 한 편, 12월 평가 결과 공지는 팀 전체 한 편, 각 3점) */const th=(G.written||{}).three,d=th&&th.직접&&th.직접.글,rb=d&&typeof evalRubric3==="function"?evalRubric3(d):null;return [`9월 계약 설명 ${rb?rb.n+"/3":"-"}`,`12월 평가 결과 공지 ${G.wrote["12-6"]!=null?G.wrote["12-6"]+"/3":"-"}`].join(" · ");})()+" · 고른 문장의 세 요소 점검")}
   ${G.evalBlocked?row("3월 기준 선택 때문에 증빙이 막힌 사람",G.evalBlocked.length?(G.f.pub_leaders?`${G.evalBlocked.length}명 전원 · 기준을 구성원에게 공개하지 않음`:G.evalBlocked.map(x=>`${name(x.k)}${x.need.length?` (공개하지 않은 기준: ${x.need.join(", ")})`:""}`).join(" · ")):"없음"):""}
   ${row("⑥ 평가",`근거 충족 ${G.evalGood||0}/${G.evalN||11} · ${G.appeal0?("이의제기 0건 ("+(G.appeal0==="침묵"?"말하지 않은 사람이 있었음":"근거가 충족됨")+")"):"이의 면담 "+(G.appealOK?"기록 제시":"기록 미제시")}${G.f.kpi_order?" · KPI 순서대로":""}`)}
   </div>
   ${fairHtml()}
   ${typeof verHtml==="function"?verHtml():""}
   ${(G.badEvid||[]).length?`<h2 style="font-size:18px">쓰면 안 되는 근거</h2><p>12월에 근거로 고른 다음 기록은 등급의 근거가 될 수 없습니다.</p><div class="prose" style="font-size:14.5px">${G.badEvid.map(x=>`<p>${x}</p>`).join("")}</div><div class="table">${[["투입 시간","오래 일한 것은 무엇을 해냈는지를 말해 주지 않습니다. 11월 평가 지침에서 제외되었습니다."],["병가·휴직","아픈 것은 평가 대상이 아닙니다."],["익명 글·소문","확인되지 않은 일이고, 글쓴이를 추정한 것은 쓸 수 없습니다."],["내부 제보·반대 의견","말한 사람이 등급으로 불이익을 받으면 다음 사람은 말하지 않습니다."],["이동·이직 의사","앞날에 대한 의사이지 올해의 기여가 아닙니다."]].map(([a,b])=>`<div class="task"><b>${a}</b><span class="note">${b}</span></div>`).join("")}</div>`:""}
   <p class="note">업적: ${G.ach.join(", ")||"없음"}</p>${window.SEEDED?`<p class="note">진단 모드 · 시드 ${window.SEEDED}: 같은 선택을 하면 같은 확률 결과가 나옵니다.</p>`:`<p class="note">확률로 일어난 일은 "일어난 일" 화면에 따로 표시했습니다. 같은 선택도 회차마다 결과가 다를 수 있습니다. 평가 도구로 쓸 때는 주소 끝에 ?seed=숫자 를 붙여 진단 모드로 실행하세요.</p>`}${nb()}</div>`);}
  else if(page===10){const keyOf=r=>r[0].split(" ")[0];const hot=r=>G.sig.some(x=>x.scene.startsWith(keyOf(r)));const all=REVIEW1.concat(REVIEW2);const first=all.filter(hot).slice(0,8),rest=all.filter(r=>!first.includes(r));
   shell(`<div class="pane"><div class="eyebrow">1년 결정 복기</div><h2>그 결정이 무엇과 무엇을 바꿨는가</h2><div class="prose" style="font-size:15px">${first.map(r=>`<p><b>${stripId(r[0])}</b> ${r[1]}</p>`).join("")}</div><details class="ref"><summary>전체 보기</summary><div class="prose" style="font-size:15px;margin-top:8px">${rest.map(r=>`<p><b>${stripId(r[0])}</b> ${r[1]}</p>`).join("")}</div></details>${nb()}</div>`);}
  else{
   const qs=["끝난 지금 가장 많이 남아 있는 장면은 무엇입니까?","올해 결과가 좋았던 일 하나와 결정이 좋았던 일 하나를 고르세요. 둘은 같은 일입니까? 확률의 호의 장부에서 운으로 넘긴 일은 무엇이었습니까?","1월의 다짐을 다시 읽어 보세요. 어느 문장이 지켜졌고 어느 문장이 지켜지지 않았습니까?","가장 아팠던 청구서의 원인이 된 결정을 내릴 때 무엇을 맞다고 믿었습니까? 그 믿음은 지금까지 어디서 통했습니까?","실제 팀의 안건 하나를 고른다면 무엇입니까? 기준을 먼저 공개한다면 언제, 누구에게, 어떤 말로 하겠습니까?"];
   shell(`<div class="pane"><div class="eyebrow">디브리핑과 실행 카드</div><h2>실제 팀으로</h2><p class="note">아래 질문은 적지 않아도 됩니다. 혼자 떠올리거나 옆 사람과 이야기해 보세요. 아래 실행 카드는 칸마다 고르기만 하면 됩니다.</p><ol class="secul">${qs.map(q=>`<li>${q}</li>`).join("")}</ol>${G.unsent.length?'<p class="note">보내지 않은 메시지가 있었습니다. 그 사람은 왜 말하지 않았을까요?</p>':""}${G.f["c_3-7_C"]?`<div class="happen"><span class="label">다시 보기: 3월 배 책임</span>질문을 미루고 가공 이동 이야기를 먼저 했을 때, 그 자리의 표정은 풀렸고 구성원 점수도 올랐습니다. 12월에 배 책임은 ${G.baeAppeal?"다시 이의를 냈습니다":"이의를 내지 않았습니다"}. 그날 풀린 것은 무엇이었고, 미뤄진 것은 무엇이었습니까?</div><p class="note">그날의 선택을 다시 한다면 무엇을 바꾸겠습니까?</p>`:""}
   <h2 style="font-size:18px">실행 카드</h2><p class="note">칸마다 하나씩 고르세요. 정답은 없습니다.</p>${ACQ.map((q,i)=>`<p style="margin-top:10px"><b>${q[0]}</b></p><div class="btns" role="group" aria-label="${q[0]}">${q[1].map(x=>`<button class="btn ${acSel[i]===x?"main":""}" aria-pressed="${acSel[i]===x}" ${A(()=>{acSel[i]=x;G.written.action=acSel.slice();draw();})}>${x}</button>`).join("")}</div>`).join("")}
   <p class="note">30일 뒤 동료 코칭 · 90일 뒤 행동 진단 재측정 · 12월 평가 시즌 전 리마인드</p>
   <p class="note">원하면 애니어그램 같은 자기이해의 언어로 자신의 선택 패턴을 돌아볼 수 있습니다. 점수와 판정에는 쓰지 않습니다.</p>
   <h2 style="font-size:18px">내 응답 묶음 (보관용)</h2><p class="note">선임 다짐, 핵심 과제와 고른 근거, 공개한 기준, 4월 배분 공지, 9월 계약 설명, 12월 평가 결과 공지, 약속 장부, 실행 카드가 들어 있습니다. 자가진단 답은 포함하지 않습니다. 필요하면 복사해 보관하세요.</p>
   <div class="btns">${BTN(()=>{G.written.action=acSel.slice();const t=exportBundle();$("exp").value=t;$("exp").hidden=false;$("exp").select();if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>toast("복사했습니다."),()=>toast("아래 칸을 선택해 복사해 주세요."));else toast("아래 칸을 선택해 복사해 주세요.");},"응답 묶음 복사","main")}${BTN(()=>{clearSave();G=newGame();G.idx=0;render();window.scrollTo(0,0);},"다른 경로로 다시 하기")}</div>
   <p class="note">같은 1년을 다르게 살아 볼 수 있습니다. 다른 사람이 다른 메시지를 보내올 것입니다.</p>
   <textarea id="exp" hidden style="min-height:160px;font-size:12px" aria-label="내 응답 묶음"></textarea>
   <p class="voice">내일 아침 8시 40분, 당신의 받은편지함에는 몇 통이 와 있을까요. 몇 통이 오지 않았을까요.</p></div>`);
  }
 };
 draw();
}

/* 결산 첫 장면: 겉으로 보인 숫자 → 숫자가 말하지 않은 것 */
function miniLine(title,series,max,unit){const W=300,H=110,L=26,R=8,T=10,B=20,iw=W-L-R,ih=H-T-B;const n=Math.max(...series.map(x=>x.v.length),1);
 const X=i=>L+(n>1?i*iw/(n-1):0),Y=v=>T+ih-(Math.max(0,Math.min(max,v))/max)*ih;
 let g=`<svg class="viz" viewBox="0 0 ${W} ${H}" style="max-width:340px" role="img" aria-label="${title}">`;[0,max/2,max].forEach(v=>{g+=`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${L-4}" y="${Y(v)+4}" text-anchor="end">${Math.round(v)}</text>`;});
 [0,n-1].forEach(i=>{g+=`<text x="${X(i)}" y="${H-5}" text-anchor="middle">${i+1}월</text>`;});
 series.forEach(sr=>{g+=`<path d="${sr.v.map((v,i)=>`${i?"L":"M"}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join("")}" fill="none" stroke="${sr.c}" stroke-width="2" ${sr.dash?'stroke-dasharray="5 4"':""}/>`;const lv=sr.v[sr.v.length-1];g+=`<circle cx="${X(sr.v.length-1)}" cy="${Y(lv)}" r="3.5" fill="${sr.c}"/>`;});
 g+=`</svg>`;return `<div class="task"><b>${title}</b>${g}<span class="note">${series.map(sr=>`<span style="color:${sr.c}">${sr.dash?"- -":"—"}</span> ${sr.n} ${sr.v[sr.v.length-1]}${unit||""}`).join(" · ")}</span></div>`;}
function revealPage(step,go){const M=G.mon||[];const sum=k=>M.reduce((a,x)=>a+(x[k]||0),0);const h=(G.hist||[]).slice(-1)[0]||{};
 const repY=sum("rep"),hidY=sum("hidden");const first=M.slice(0,3).reduce((a,x)=>a+x.rep,0),last=M.slice(-3).reduce((a,x)=>a+x.rep,0);
 if(step===0){shell(`<div class="pane"><div class="eyebrow">결산 · 12월</div><h2>올해의 숫자</h2><div class="table">
  ${[["성과",G.score.성과],["헬씨푸드 만족",G.fsat],["재무",G.score.재무],["구성원",G.score.사람],["서비스 안정",G.score.안정],["올해 보고된 이슈·아차 사례",repY+"건"],["청구서",G.bills.length+"장"]].map(([a,b])=>`<div class="card" style="display:flex;justify-content:space-between;gap:12px"><span style="font-size:14px;color:var(--ink)">${a}</span><b class="num" style="font-size:16px">${b}</b></div>`).join("")}</div>
  <p class="voice">${last<first?`보고된 이슈는 1분기 ${first}건에서 4분기 ${last}건으로 줄었습니다.`:`보고된 이슈는 1분기 ${first}건, 4분기 ${last}건이었습니다.`}</p>
  <div class="foot"><span></span>${BTN(go,"다음","main")}</div></div>`);return;}
 const v=k=>M.map(x=>x[k]||0);
 shell(`<div class="pane"><div class="eyebrow">결산 · 12월</div><h2>그런데 숫자가 말하지 않은 것이 있습니다.</h2><div class="prose"><p>보고된 이슈를 뺀 나머지는 올해 처음 보여 드리는 값입니다. 성적표에는 한 번도 나오지 않았습니다.</p></div>
 <div class="grid2" style="gap:10px">
 ${miniLine("심리적 안전",[{n:"안전",v:v("safe"),c:"var(--s3)"}],100)}
 ${miniLine("보고된 이슈 vs 실제로 있었던 아차 사례",[{n:"실제",v:v("hidden"),c:"var(--s2)",dash:true},{n:"보고",v:v("rep"),c:"var(--s1)"}],Math.max(14,...v("hidden")),"건")}
 ${miniLine("야간·초과 부하 (누적)",[{n:"초과 부하",v:v("over"),c:"var(--s2)"}],Math.max(5,...v("over")),"회")}
 ${miniLine("번아웃 신호 (누적)",[{n:"번아웃",v:v("burnout"),c:"var(--s4)"},{n:"소문",v:v("rumors"),c:"var(--s1)",dash:true}],Math.max(5,...v("burnout"),...v("rumors")),"")}
 </div>
 <p>올해 실제로 있었던 아차 사례는 약 <b>${hidY}건</b>, 보고된 것은 <b>${repY}건</b>입니다. 보고율 ${hidY?Math.round(repY/hidY*100):0}%.</p>
 <p class="voice">보고가 줄었을 때, 팀은 안전해진 것입니까, 입을 닫은 것입니까?</p>
 <p class="note">보고되는 몫은 심리적 안전이 높을수록 커집니다. 안전이 낮은 팀은 아차 사례가 많아도 보고 숫자가 작게 나옵니다.</p>
 <div class="foot"><span></span>${BTN(go,"결산 계속","main")}</div></div>`);}
