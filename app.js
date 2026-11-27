let BANK=[], quiz=[], answers={}, current=0, deferredPrompt=null;
const $=id=>document.getElementById(id);
const letters=["A","B","C","D"];
async function init(){try{const r=await fetch("questions.json");BANK=await r.json();}catch(e){alert("Không tải được ngân hàng câu hỏi. Vui lòng tải lại trang.");return;}
$("startBtn").addEventListener("click",startQuiz);$("prevBtn").addEventListener("click",()=>go(current-1));$("nextBtn").addEventListener("click",()=>go(current+1));$("submitBtn").addEventListener("click",submitQuiz);$("retryBtn").addEventListener("click",startQuiz);$("homeBtn").addEventListener("click",home);$("exitBtn").addEventListener("click",home);
if("serviceWorker" in navigator){navigator.serviceWorker.register("./sw.js").catch(()=>{});}
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("installBtn").hidden=false;});
$("installBtn").addEventListener("click",async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;}else alert("Trên iPhone: mở trang bằng Safari → nút Chia sẻ → chọn Thêm vào MH chính.");});
}
function shuffle(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
function startQuiz(){quiz=shuffle(BANK).slice(0,15);answers={};current=0;$("home").hidden=true;$("result").hidden=true;$("exam").hidden=false;render();}
function go(n){current=Math.max(0,Math.min(14,n));render();window.scrollTo({top:0,behavior:"smooth"});}
function render(){let q=quiz[current];$("counter").textContent=`CÂU ${current+1} / 15`;$("answered").textContent=`${Object.keys(answers).length}/15 đã chọn`;$("progressFill").style.width=`${(current+1)/15*100}%`;$("sectionTag").textContent=q.section;$("questionText").textContent=q.q;
$("options").innerHTML="";letters.forEach(l=>{let b=document.createElement("button");b.className="option"+(answers[q.n]===l?" selected":"");let tag=document.createElement("span");tag.className="letter";tag.textContent=l;let t=document.createElement("span");t.textContent=q.o[l];b.append(tag,t);b.addEventListener("click",()=>{answers[q.n]=l;render();});$("options").append(b);});
$("prevBtn").disabled=current===0;$("prevBtn").style.opacity=current===0?".45":"1";$("nextBtn").hidden=current===14;$("submitBtn").hidden=current!==14;
$("jump").innerHTML="";quiz.forEach((x,i)=>{let b=document.createElement("button");b.textContent=i+1;if(i===current)b.classList.add("current");else if(answers[x.n])b.classList.add("done");b.addEventListener("click",()=>go(i));$("jump").append(b);});}
function submitQuiz(){let score=quiz.filter(q=>answers[q.n]===q.a).length;let pct=Math.round(score/15*100);$("exam").hidden=true;$("result").hidden=false;$("score").textContent=score;$("correctCount").textContent=score;$("wrongCount").textContent=15-score;$("percent").textContent=pct+"%";$("resultMessage").textContent=score>=13?"Rất tốt! Bạn nắm vững phần lớn nội dung.":score>=10?"Khá tốt! Hãy xem lại các câu chưa chính xác.":"Bạn nên ôn tập thêm và thực hiện lượt thi mới.";$("score").parentElement.parentElement.style.setProperty("--score",pct+"%");
$("reviewList").innerHTML="";quiz.forEach((q,i)=>{let ok=answers[q.n]===q.a;let card=document.createElement("article");card.className="review-item";let h=document.createElement("h3");h.textContent=`Câu ${i+1}. ${q.q}`;let p1=document.createElement("p");p1.className=ok?"right":"wrong";p1.textContent=`Bạn chọn: ${answers[q.n]||"Chưa chọn"} · ${ok?"Chính xác":"Chưa chính xác"}`;let p2=document.createElement("p");p2.className="right";p2.textContent=`Đáp án đúng: ${q.a}. ${q.o[q.a]}`;card.append(h,p1,p2);$("reviewList").append(card);});window.scrollTo({top:0,behavior:"smooth"});}
function home(){$("exam").hidden=true;$("result").hidden=true;$("home").hidden=false;}
document.addEventListener("DOMContentLoaded",init);
