(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var lang="ar";
try{var sv=localStorage.getItem("marfalk-lang");if(sv==="en"||sv==="ar")lang=sv;else if(/^en/i.test(navigator.language||""))lang="en"}catch(e){}
try{var q=new URLSearchParams(location.search).get("lang");if(q==="en"||q==="ar")lang=q}catch(e){}
var L=function(a,e){return lang==="en"?e:a};
var I=function(p){return p[lang==="en"?1:0]};

function norm(s){s=String(s).toLowerCase();
 s=s.replace(/[\u064B-\u065F\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي");
 s=s.replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d)});
 return s.replace(/['\u2019]/g,"").replace(/[؟?!.,،؛:"()«»]/g," ").replace(/\s+/g," ").trim()}
function has(t,arr){return arr.some(function(k){k=norm(k);if(!k)return false;if(/^[a-z0-9\- ]+$/.test(k))return new RegExp("(^|\\s)"+k+"(s|es)?(\\s|$)").test(t);return t.indexOf(k)>-1})}
function money(n){return lang==="en"?"EGP "+n.toLocaleString("en-US"):n.toLocaleString("en-US")+" جنيه"}
function rid(p,b){return p+"-"+(b+Math.floor(Math.random()*900))}
function esc(s){return String(s).replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
function handoff(reason){return '<div class="mc warn"><h5>'+L("🤝 تم التحويل لفريق الشركة","🤝 Handed off to the company team")+'</h5><p>'+L("رقم التذكرة","Ticket")+': <b>'+rid("H",5000)+'</b><br>'+L("السبب","Reason")+': '+reason+'<br>'+L("في العرض ده التحويل شكلي ولا يتم إرسال أي رسالة حقيقية.","In this demo the hand-off is simulated and no real message is sent.")+'</p></div>'}
function thanks(t){return has(t,["شكرا","تسلم","متشكر","thanks","thank you","thx"])}
function greet(t){return has(t,["اهلا","مرحبا","السلام","هاي","hi","hello","hey"])}

/* ===== chat shell ===== */
function Demo(key,cfg){
 var root=$("#d-"+key),view=$("#v-"+key),msgs=$(".msgs",root),chips=$(".chips",root),form=$("form",root),input=$("input",root),busy=false,st;
 function time(){return new Date().toLocaleTimeString(lang==="en"?"en-US":"ar-EG",{hour:"2-digit",minute:"2-digit"})}
 function add(cls,html){var d=document.createElement("div");d.className="m "+cls;d.innerHTML=html+'<span class="t">'+time()+'</span>';msgs.appendChild(d);msgs.scrollTop=1e9;return d}
 function setChips(l){chips.innerHTML=(l||[]).map(function(c){return '<span class="chip">'+c+'</span>'}).join("")}
 function paint(log){view.innerHTML=cfg.view(st)+'<div class="dec">'+(log?L("النية","Intent")+': <b>'+log[0]+'</b><br>'+L("المصدر","Source")+': '+log[1]+'<br>'+L("الإجراء","Action")+': <b>'+log[2]+'</b>':L("ابدأ المحادثة وهتشوف هنا ليه الموظف رد بالشكل ده.","Start the chat and you will see here why the employee answered the way it did."))+'</div>'}
 function reset(){st=cfg.fresh();msgs.innerHTML="";add("sys",L("محادثة تجريبية. البيانات خيالية.","Demo chat. The data is fictional."));add("bot",cfg.hello(st));setChips(cfg.chips(st));paint(null);input.placeholder=L("اكتب رسالتك...","Type your message...")}
 function send(v){v=(v||input.value).trim();if(!v||busy)return;input.value="";add("me",esc(v));busy=true;
  var ty=document.createElement("div");ty.className="typing";ty.textContent=L("يكتب...","Typing...");msgs.appendChild(ty);msgs.scrollTop=1e9;
  setTimeout(function(){ty.remove();var r;try{r=cfg.reply(norm(v),v,st)}catch(e){r={html:L("حصلت مشكلة عندي، هحولك لموظف.","Something went wrong, I'll pass you to a person."),chips:null,log:["error","-","handoff"]}}
   add("bot",r.html);setChips(r.chips||cfg.chips(st));paint(r.log);busy=false},380)}
 form.addEventListener("submit",function(e){e.preventDefault();send()});
 chips.addEventListener("click",function(e){var c=e.target.closest(".chip");if(c)send(c.getAttribute("data-q")||c.textContent)});
 msgs.addEventListener("click",function(e){var c=e.target.closest("[data-q]");if(c)send(c.getAttribute("data-q"))});
 $("[data-r]",root).addEventListener("click",reset);
 return {reset:reset};
}
function btn(q,label){return '<span class="chip" style="margin:6px 6px 0 0" data-q="'+esc(q)+'">'+label+'</span>'}

/* ===== 1. Mawid: booking ===== */
var SERV={consult:{k:["كشف","استشاره","consult","consultation","checkup","check-up"],n:["كشف","Consultation"],m:30},
 follow:{k:["متابعه","follow","follow-up"],n:["متابعة","Follow-up"],m:15},
 skin:{k:["بشره","جلسه","skin","session","facial"],n:["جلسة بشرة","Skin session"],m:45}};
var BASE=["10:00","10:30","11:30","13:00","15:00","16:30","18:00"],PRE=[["10:30","15:00"],["11:30","18:00"]];
var DAYS=(function(){var d=new Date(),o=[];d.setHours(12,0,0,0);while(o.length<2){d=new Date(d.getTime()+864e5);if(d.getDay()!==5)o.push(new Date(d))}return o})();
function dlab(i){return DAYS[i].toLocaleDateString(lang==="en"?"en-GB":"ar-EG",{weekday:"short",day:"numeric",month:"short"})}
function fmt(t){var p=t.split(":"),h=+p[0];return (h%12||12)+":"+p[1]+(lang==="en"?(h<12?" AM":" PM"):(h<12?" ص":" م"))}
function freeSlots(st,di){return BASE.filter(function(x){return PRE[di].indexOf(x)<0&&!st.bk.some(function(b){return b.day===di&&b.time===x})})}
function pTime(t){var m=t.match(/(?:^|\s)(\d{1,2})(?::(\d{2}))?\s*(am|pm|ص|م)?(?=\s|$)/);if(!m)return null;var h=+m[1],mi=m[2]||"00";if(h>23)return null;var ap=m[3];
 if(ap==="pm"||ap==="م"){if(h<12)h+=12}else if(ap==="am"||ap==="ص"){if(h===12)h=0}else if(h<9)h+=12;return (h<10?"0":"")+h+":"+mi}
var MED=["وجع","بيوجعني","دواء","روشته","تشخيص","اعراض","مسكن","pain","medicine","medication","diagnosis","symptom","symptoms","prescription","dose","treatment"];
var bookingCfg={
 fresh:function(){return {cur:{},bk:[],await:null}},
 hello:function(){return L("أهلاً بيك في عيادة لوتس (تجريبي) 👋\nأنا موعد، موظف الحجز. أقدر أحجزلك ميعاد، أعدّله أو ألغيه. تحب تحجز إيه؟","Welcome to Lotus Clinic (Demo) 👋\nI'm Mawid, the booking employee. I can book an appointment, change it or cancel it. What would you like to book?")},
 chips:function(){return [I(SERV.consult.n),I(SERV.follow.n),I(SERV.skin.n)]},
 view:function(st){var h='<h4>📅 '+L("جدول العيادة (مباشر)","Clinic schedule (live)")+'</h4><div class="slots">';
  for(var d=0;d<2;d++){h+='<div class="dh">'+dlab(d)+'</div>';BASE.forEach(function(x){var mine=st.bk.some(function(b){return b.day===d&&b.time===x})||(st.cur.day===d&&st.cur.time===x);var taken=PRE[d].indexOf(x)>-1;h+='<div class="sl '+(mine?"me":taken?"x":"")+'">'+fmt(x)+'</div>'})}
  h+='</div>';
  if(st.bk.length){h+=st.bk.map(function(b){return '<div class="qr"><span>'+b.ref+' · '+I(SERV[b.svc].n)+'</span><b>'+dlab(b.day)+' '+fmt(b.time)+'</b></div>'}).join("")}
  else h+='<div class="qr"><span>'+L("مفيش حجوزات لسه","No bookings yet")+'</span></div>';
  return h},
 reply:function(t,raw,st){
  var C=this,cur=st.cur,svc=null,day=null,time=null;
  if(has(t,MED))return {html:L("أنا موظف حجز ومقدرش أنصح طبياً. هحوّل سؤالك لفريق العيادة، وتقدر تكمل الحجز لو حابب.","I'm a booking employee and I can't give medical advice. I'm passing your question to the clinic team, and you can still book if you like.")+handoff(L("سؤال طبي","Medical question")),chips:C.chips(),log:[L("سؤال طبي","Medical question"),L("سياسة: لا نصيحة طبية","Policy: no medical advice"),L("تحويل لفريق العيادة","Hand-off to the clinic")]};
  if(has(t,["الغي","الغاء","cancel"])){if(!st.bk.length)return {html:L("مفيش حجز عندك أقدر ألغيه في المحادثة دي.","There is no booking in this chat for me to cancel."),chips:C.chips(),log:[L("إلغاء بدون حجز","Cancel with no booking"),L("حجوزات المحادثة","Chat bookings"),L("توضيح","Clarified")]};
   var b=st.bk.pop();st.cur={};st.await=null;return {html:L("تم إلغاء الحجز ","Booking ")+b.ref+L(". الميعاد بقى متاح تاني. تحب تحجز ميعاد جديد؟"," is cancelled and the slot is open again. Would you like to book a new one?"),chips:C.chips(),log:[L("إلغاء حجز","Cancel booking"),L("حجوزات المحادثة","Chat bookings"),L("تحرير الميعاد","Slot released")]}}
  if(has(t,["غير الميعاد","غيّر","تغيير","اجل","reschedule","change","move"])&&st.bk.length){var o=st.bk.pop();st.cur={svc:o.svc,name:o.name};cur=st.cur;
   return {html:L("تمام، حررت ميعادك القديم. تحب يوم إيه؟","Sure, I released your old slot. Which day would you like?"),chips:[dlab(0),dlab(1)],log:[L("تعديل ميعاد","Reschedule"),L("حجوزات المحادثة","Chat bookings"),L("تحرير وسؤال عن اليوم","Released, asked for the day")]}}
  Object.keys(SERV).forEach(function(k){if(has(t,SERV[k].k))svc=k});
  if(svc)cur.svc=svc;
  if(has(t,["بعد بكره","day after","after tomorrow"])||t.indexOf(norm(dlab(1)))>-1)day=1;else if(has(t,["بكره","tomorrow","غدا"])||t.indexOf(norm(dlab(0)))>-1)day=0;
  if(has(t,["النهارده","اليوم","today"])&&day===null)return {html:L("الحجز لنفس اليوم محتاج موظف من العيادة يتأكد من الجدول. تحب أحجزلك في أقرب يوم متاح؟","Same-day booking needs a clinic person to check the schedule. Shall I book the nearest open day?")+handoff(L("طلب حجز لنفس اليوم","Same-day request")),chips:[dlab(0),dlab(1)],log:[L("حجز نفس اليوم","Same-day booking"),L("سياسة العيادة","Clinic policy"),L("تحويل","Hand-off")]};
  if(day!==null)cur.day=day;
  var pt=pTime(t);if(pt&&(cur.svc||cur.day!=null||st.await==="time"))time=pt;
  if(time){if(cur.day==null){cur.day=0}
   if(freeSlots(st,cur.day).indexOf(time)>-1)cur.time=time;
   else{var fr=freeSlots(st,cur.day);cur.time=null;return {html:L("الساعة ","The time ")+fmt(time)+L(" مش متاحة يوم "," is not available on ")+dlab(cur.day)+L(". المتاح: "," . Open slots: ")+fr.map(fmt).join("، "),chips:fr.map(fmt),log:[L("ميعاد غير متاح","Slot not available"),L("جدول العيادة","Clinic schedule"),L("عرض البدائل","Offered alternatives")]}}}
  if(st.await==="name"&&!svc&&day===null&&!time&&raw.trim().length>1&&raw.trim().length<40&&!has(t,["مواعيد","hours","سعر","price"])){cur.name=raw.trim()}
  if(cur.svc&&cur.day!=null&&cur.time&&cur.name){
   var ref=rid("B",4100),bk={ref:ref,svc:cur.svc,day:cur.day,time:cur.time,name:cur.name};st.bk.push(bk);st.cur={};st.await=null;
   return {html:L("تم الحجز ✅","Booked ✅")+'<div class="mc"><h5>📅 '+ref+'</h5><table><tr><th>'+L("الاسم","Name")+'</th><td>'+esc(bk.name)+'</td></tr><tr><th>'+L("الخدمة","Service")+'</th><td>'+I(SERV[bk.svc].n)+' ('+SERV[bk.svc].m+' '+L("دقيقة","min")+')</td></tr><tr><th>'+L("الميعاد","When")+'</th><td>'+dlab(bk.day)+' · '+fmt(bk.time)+'</td></tr></table><p>'+L("هتوصلك رسالة تأكيد وتذكير قبلها بـ 24 ساعة. (محاكاة، مفيش رسالة هتتبعت). للتعديل أو الإلغاء اكتب: عدّل أو الغي.","You would get a confirmation and a reminder 24 hours before. (Simulated, no message is sent.) To change or cancel, type: reschedule or cancel.")+'</p></div>',chips:[L("عدّل الميعاد","Reschedule"),L("الغي الحجز","Cancel the booking")],log:[L("حجز موعد","Book appointment"),L("جدول العيادة","Clinic schedule")+" · "+bk.ref,L("تسجيل الحجز","Booking logged")]}}
  if((cur.svc||cur.day!=null||cur.time)&&!has(t,["سعر","كام","تكلفه","price","cost","how much","fees","مواعيد","ساعات العمل","hours","opening"])){
   if(!cur.svc)return {html:L("تحب تحجز إيه؟","What would you like to book?"),chips:C.chips(),log:[L("حجز ناقص","Incomplete booking"),L("حالة المحادثة","Chat state"),L("سؤال عن الخدمة","Asked for the service")]};
   if(cur.day==null)return {html:L("تمام، ","Okay, ")+I(SERV[cur.svc].n)+L(". تحب يوم إيه؟",". Which day would you like?"),chips:[dlab(0),dlab(1)],log:[L("حجز ناقص","Incomplete booking"),L("حالة المحادثة","Chat state"),L("سؤال عن اليوم","Asked for the day")]};
   if(!cur.time){st.await="time";var f=freeSlots(st,cur.day);return {html:L("المتاح يوم ","Open slots on ")+dlab(cur.day)+": "+f.map(fmt).join("، "),chips:f.map(fmt),log:[L("حجز ناقص","Incomplete booking"),L("جدول العيادة","Clinic schedule"),L("عرض المواعيد الفاضية","Showed open slots")]}}
   st.await="name";return {html:L("ميعاد ","Slot ")+dlab(cur.day)+" "+fmt(cur.time)+L(" محجوز مؤقتاً. اكتب اسمك لتأكيد الحجز."," is held for you. Type your name to confirm. (Demo: use a made-up name.)"),chips:[],log:[L("حجز ناقص","Incomplete booking"),L("حالة المحادثة","Chat state"),L("سؤال عن الاسم","Asked for the name")]}}
  if(has(t,["مواعيد","ساعات العمل","بتفتحوا","hours","open","opening"]))return {html:L("العيادة بتفتح من 10 الصبح لـ 7 مساءً، من السبت للخميس، والجمعة إجازة.","The clinic is open 10 AM to 7 PM, Saturday to Thursday. Friday is closed."),chips:C.chips(),log:[L("مواعيد العمل","Opening hours"),L("بيانات العيادة","Clinic data"),L("رد من البيانات","Answer from data")]};
  if(has(t,["سعر","كام","تكلفه","price","cost","how much","fees"]))return {html:L("معنديش الأسعار في بياناتي ومش هخمّن. هحوّل سؤالك لفريق العيادة.","I don't have prices in my data and I won't guess. I'm passing your question to the clinic team.")+handoff(L("سؤال عن الأسعار","Price question")),chips:C.chips(),log:[L("سؤال سعر","Price question"),L("خارج بياناتي","Outside my data"),L("تحويل","Hand-off")]};
  if(thanks(t))return {html:L("العفو! 🌟","You're welcome! 🌟"),chips:C.chips(),log:[L("شكر","Thanks"),"-",L("رد ودي","Friendly reply")]};
  if(greet(t))return {html:C.hello(),chips:C.chips(),log:[L("ترحيب","Greeting"),"-",L("رد ودي","Friendly reply")]};
  return {html:L("مش متأكد إني فاهم طلبك، ومش هخمّن. هحوّله لفريق العيادة.","I'm not sure I understood, and I won't guess. I'm passing it to the clinic team.")+handoff(L("طلب غير واضح","Unclear request")),chips:C.chips(),log:[L("غير واضح","Unclear"),L("لا يوجد مصدر","No source"),L("تحويل","Hand-off")]}
 }};

/* ===== 2. Hekaya: content ===== */
var TOP={
 new:{k:["جديد","new","launch"],hook:[["جديد على المنيو ☕ جرّبته؟","New on the menu ☕ have you tried it?"],["نقدّم لكم إضافة جديدة إلى قائمتنا.","We are pleased to introduce a new addition to our menu."],["المنيو زاد حاجة حلوة، ومش هنقول إيه... تعالى شوف 😏","The menu just got a new member, and we're not telling... come see 😏"]],body:["[اسم المنتج] متاح الآن في ركن القهوة. [وصف قصير من عندك]","[item name] is now available at Qahwa Corner. [a short description from you]"],cta:["تعالى جرّبه وقولنا رأيك.","Come try it and tell us what you think."],tags:["#ركن_القهوة #منتج_جديد #قهوة","#QahwaCorner #NewOnTheMenu #Coffee"],img:["لقطة قريبة للمنتج على خلفية بسيطة بإضاءة طبيعية.","A close-up of the item on a simple background in natural light."],need:["اسم المنتج ووصفه","Item name and description"]},
 behind:{k:["كواليس","behind","team","فريق"],hook:[["ورا الكواليس: بنبدأ يومنا إزاي؟","Behind the scenes: how does our day start?"],["لمحة من يوم العمل في ركن القهوة.","A look at a working day at Qahwa Corner."],["الكواليس بتاعتنا أحلى من الإعلان 🎬","Our behind-the-scenes beats the ad 🎬"]],body:["[وصف لحظة حقيقية من يومكم: التحضير، الفريق، المكان]","[describe a real moment from your day: prep, team, place]"],cta:["قولنا عايز تشوف إيه كمان.","Tell us what else you'd like to see."],tags:["#ورا_الكواليس #ركن_القهوة","#BehindTheScenes #QahwaCorner"],img:["فيديو قصير أو صورة حقيقية للفريق أثناء التحضير.","A short video or a real photo of the team preparing."],need:["لحظة حقيقية من يومكم","A real moment from your day"]},
 tip:{k:["نصيحه","معلومه","tip","did you know"],hook:[["معلومة سريعة قبل قهوتك ☕","A quick tip before your coffee ☕"],["نصيحة اليوم من فريقنا.","Today's tip from our team."],["سر الكوباية الحلوة؟ هقولك 🤫","The secret to a good cup? I'll tell you 🤫"]],body:["[نصيحة حقيقية من خبرتكم، مثلاً عن التحضير أو التخزين]","[a real tip from your experience, e.g. about brewing or storing]"],cta:["احفظ البوست وجرّبها.","Save this post and try it."],tags:["#نصيحة_قهوة #ركن_القهوة","#CoffeeTips #QahwaCorner"],img:["بطاقة نصية بسيطة بألوان العلامة.","A simple text card in the brand colors."],need:["النصيحة نفسها","The tip itself"]},
 weekend:{k:["ويك اند","weekend","الجمعه","friday"],hook:[["الويك إند جاي ☀️ جهّز مكانك","The weekend is coming ☀️ save your spot"],["مواعيد نهاية الأسبوع في ركن القهوة.","Weekend hours at Qahwa Corner."],["الويك إند من غير قهوة؟ مش عندنا 😄","A weekend without coffee? Not here 😄"]],body:["بنستقبلكم [الأيام والمواعيد من عندك].","We're open [days and hours from you]."],cta:["شاركها مع اللي هتقعد معاه.","Share it with who you're meeting."],tags:["#ويك_اند #ركن_القهوة","#Weekend #QahwaCorner"],img:["صورة للمكان وقت الهدوء أو كوباية على الطاولة.","A photo of the place at a quiet time, or a cup on the table."],need:["أيام ومواعيد العمل","Opening days and hours"]},
 offer:{k:["عرض","خصم","offer","discount","sale","promo"],hook:[["عرض خاص 🎁","A special offer 🎁"],["نعلن عن عرض لفترة محدودة.","We announce a limited-time offer."],["الحلو مبيكملش من غير عرض 😍","Good things come with an offer 😍"]],body:["[تفاصيل العرض والسعر والمدة من عندك: مش هخترع عرض]","[offer details, price and dates from you: I won't invent an offer]"],cta:["الحق قبل ما ينتهي.","Catch it before it ends."],tags:["#عرض #ركن_القهوة","#Offer #QahwaCorner"],img:["تصميم بسيط بنص العرض بعد ما تحدده.","A simple design with the offer text once you set it."],need:["تفاصيل العرض والسعر والمدة","Offer details, price and dates"]},
 story:{k:["رايي","اراء","تقييم","review","testimonial","story","حكايه"],hook:[["من حكايات ضيوفنا ❤️","From our guests' stories ❤️"],["نشكر ضيوفنا على ثقتهم.","We thank our guests for their trust."],["ضيوفنا قالوا كلام يفرّح 😄","Our guests said something nice 😄"]],body:["[رأي حقيقي من عميل بإذنه: مش هخترع آراء]","[a real customer review, with permission: I won't invent reviews]"],cta:["شاركنا تجربتك.","Share your experience."],tags:["#آراء_العملاء #ركن_القهوة","#Reviews #QahwaCorner"],img:["لقطة شاشة للرأي بعد موافقة صاحبه.","A screenshot of the review, with the author's permission."],need:["رأي حقيقي وموافقة صاحبه","A real review and the author's permission"]}};
var TONES={friendly:0,pro:1,fun:2};
function gen(st){var T=TOP[st.topic],ol=st.olang||lang,i=ol==="en"?1:0,h=T.hook[TONES[st.tone]][i],txt;
 if(st.platform==="x"){txt=(h+" "+T.cta[i]);if(txt.length>200)txt=h;txt+=" "+T.tags[i].split(" ")[0]}
 else if(st.platform==="tiktok"){txt=(i?"🎬 Video idea (15 seconds)\n1) On screen text: ":"🎬 فكرة فيديو (15 ثانية)\n1) نص على الشاشة: ")+h+"\n2) "+(i?"Show: ":"المشهد: ")+T.img[i]+"\n3) "+(i?"Ending: ":"الختام: ")+T.cta[i]+"\n"+T.tags[i]}
 else txt=h+"\n\n"+T.body[i]+"\n\n"+T.cta[i]+"\n\n"+T.tags[i];
 return {text:txt,img:T.img[i],need:T.need[i],platform:st.platform,tone:st.tone,topic:st.topic,i:i}}
var PN={instagram:["إنستجرام","Instagram"],tiktok:["تيك توك","TikTok"],x:["X","X"]},TN={friendly:["ودود","Friendly"],pro:["رسمي","Professional"],fun:["مرح","Playful"]};
var contentCfg={
 fresh:function(){return {topic:null,platform:"instagram",tone:"friendly",olang:null,last:null}},
 hello:function(){return L("أهلاً 👋 أنا حكاية، موظف المحتوى لركن القهوة (تجريبي). قولي موضوع البوست (منتج جديد، كواليس، نصيحة، ويك إند، عرض) والمنصة والأسلوب، وأجهزلك مسودة. أنا بكتب مسودات بس، والنشر بإيدك.","Hi 👋 I'm Hekaya, the content employee for Qahwa Corner (Demo). Tell me the post topic (new item, behind the scenes, tip, weekend, offer), the platform and the tone, and I'll draft it. I only write drafts, publishing is yours.")},
 chips:function(){return [L("بوست عن منتج جديد","A post about a new item"),L("نصيحة قهوة على تيك توك","A coffee tip for TikTok"),L("كواليس بأسلوب مرح","Behind the scenes, playful"),L("خطة أسبوع","Plan my week")]},
 view:function(st){var h='<h4>📱 '+L("معاينة المسودة","Draft preview")+'</h4>';
  if(!st.last)return h+'<div class="phone"><div class="ph"><i></i><span>qahwacorner_demo</span></div><div class="img">'+L("هتظهر هنا فكرة الصورة","The image idea will show here")+'</div><div class="cap2">'+L("المسودة هتظهر هنا.","Your draft will appear here.")+'</div></div>';
  var g=st.last,tx=g.text;
  return h+'<div class="phone"><div class="ph"><i></i><span>qahwacorner_demo</span><span style="margin-inline-start:auto;font-weight:400;color:var(--mut)">'+PN[g.platform][g.i]+'</span></div><div class="img">🖼️ '+esc(g.img)+'</div><div class="cap2">'+esc(tx)+'</div><div class="ribbon">'+(g.i?"Draft: needs your approval":"مسودة: محتاجة موافقتك")+'</div></div><div class="qr" style="margin-top:10px"><span>'+(g.i?"Needs your input":"محتاج منك")+'</span><b>'+esc(g.need)+'</b></div>'},
 reply:function(t,raw,st){
  var C=this,plan=has(t,["خطه","جدول","اسبوع","plan","calendar","week","schedule"]);
  if(has(t,["انجليزي","english"]))st.olang="en";else if(has(t,["بالعربي","عربي","arabic"]))st.olang="ar";
  if(plan){var i=(st.olang||lang)==="en"?1:0,rows=[["السبت","Sat","new","tip"],["الأحد","Sun","tip","behind"],["الثلاثاء","Tue","behind","new"],["الأربعاء","Wed","weekend","tip"],["الخميس","Thu","story","weekend"]];
   var tb=rows.map(function(r,n){var tp=r[2];return '<tr><td>'+r[i]+'</td><td>'+TOP[tp].hook[0][i].replace(/ [☕🎁❤️☀️🎬🤫😄😍😏]+$/,"")+'</td><td>'+(n%2?"Instagram":"TikTok")+'</td></tr>'}).join("");
   return {html:L("دي خطة أسبوع مقترحة. العروض والآراء بتظهر بس لما تدّيني تفاصيلها الحقيقية:","Here is a suggested week. Offers and reviews appear only when you give me their real details:")+'<div class="mc"><h5>🗓️ '+L("خطة الأسبوع (مسودة)","Weekly plan (draft)")+'</h5><table>'+tb+'</table></div>',chips:[L("بوست عن منتج جديد","A post about a new item"),L("كواليس بأسلوب مرح","Behind the scenes, playful")],log:[L("خطة أسبوع","Weekly plan"),L("قوالب المحتوى","Content templates"),L("مسودة خطة","Plan draft")]}}
  if(has(t,["اقصر","قصر","short","shorter","brief"])&&st.last){var g=st.last,T=TOP[g.topic],s=T.hook[TONES[g.tone]][g.i]+" "+T.cta[g.i]+" "+T.tags[g.i].split(" ")[0];st.last={text:s,img:g.img,need:g.need,platform:g.platform,tone:g.tone,topic:g.topic,i:g.i};
   return {html:L("نسخة أقصر:","A shorter version:")+'<div class="mc"><div class="draft">'+esc(s)+'</div></div>',chips:C.chips(),log:[L("تقصير","Shorten"),L("المسودة الأخيرة","Last draft"),L("نسخة أقصر","Shorter version")]}}
  var tp=null;Object.keys(TOP).forEach(function(k){if(has(t,TOP[k].k))tp=k});
  var pf=has(t,["تيك","tiktok"])?"tiktok":has(t,["تويتر","twitter","x"])?"x":has(t,["انستا","انستجرام","instagram","ig"])?"instagram":null;
  var tn=has(t,["رسمي","مهني","professional","formal"])?"pro":has(t,["مرح","فكاهي","funny","playful","fun"])?"fun":has(t,["ودود","عفوي","friendly","casual"])?"friendly":null;
  if(pf)st.platform=pf;if(tn)st.tone=tn;if(tp)st.topic=tp;
  if(st.topic&&(tp||pf||tn)){var g2=gen(st);st.last=g2;
   var intro=g2.i?"Here is a draft for "+PN[st.platform][1]+" ("+TN[st.tone][1]+" tone):":"دي مسودة لـ "+PN[st.platform][0]+" (أسلوب "+TN[st.tone][0]+"):";
   var warn=g2.i?"Fill in the brackets with real details before publishing: "+g2.need+".":"املا الأقواس بتفاصيل حقيقية قبل النشر: "+g2.need+".";
   return {html:intro+'<div class="mc"><div class="draft">'+esc(g2.text)+'</div><p>'+warn+' '+(g2.i?"I did not invent any price, offer or review.":"مخترعتش أي سعر أو عرض أو رأي.")+'</p></div>',chips:[L("اقصر","Make it shorter"),L("بأسلوب رسمي","More formal"),L("نفس البوست على تيك توك","Same post for TikTok"),L("خطة أسبوع","Plan my week")],log:[L("كتابة مسودة: ","Draft: ")+(g2.i?g2.topic:g2.topic),L("قوالب المحتوى","Content templates"),L("مسودة بانتظار الموافقة","Draft awaiting approval")]}}
  if(thanks(t))return {html:L("العفو! 🌟","You're welcome! 🌟"),chips:C.chips(),log:[L("شكر","Thanks"),"-",L("رد ودي","Friendly reply")]};
  if(greet(t))return {html:C.hello(),chips:C.chips(),log:[L("ترحيب","Greeting"),"-",L("رد ودي","Friendly reply")]};
  return {html:L("مش فاهم الموضوع بالظبط. اختار موضوع: منتج جديد، كواليس، نصيحة، ويك إند، عرض، أو رأي عميل، وأنا أجهز المسودة.","I didn't catch the topic. Pick one: new item, behind the scenes, tip, weekend, offer or customer review, and I'll prepare the draft."),chips:C.chips(),log:[L("موضوع غير واضح","Unclear topic"),"-",L("سؤال توضيحي","Clarifying question")]}
 }};

/* ===== 3. Farz: screening ===== */
function numFrom(t){var m=t.match(/(\d[\d]*)(?:[.,](\d+))?\s*(k|الف|thousand)?/);if(!m)return null;var n=+m[1];if(m[3])n*=1000;return n}
function opt(l,k,p){return {l:l,k:k,p:p}}
var FLOWS={
 lead:{name:["استفسار عميل (شركة تشطيب خيالية: بيت ستوديو)","Customer inquiry (fictional renovation company: Bayt Studio)"],max:11,hot:8,warm:5,
  qs:[
   {id:["نوع الشغل","Type of work"],ask:["أهلاً! أنا فرز. عشان أجهز استفسارك لفريق المبيعات: إيه نوع الشغل المطلوب؟","Hi! I'm Farz. To prepare your inquiry for the sales team: what type of work do you need?"],
    opts:[opt(["مطبخ","Kitchen"],["مطبخ","kitchen"],2),opt(["حمام","Bathroom"],["حمام","bathroom"],2),opt(["تشطيب كامل","Full renovation"],["تشطيب","full","whole","كامل"],3),opt(["مش متأكد","Not sure"],["مش متاكد","not sure","other","تانيه"],0)]},
   {id:["الميزانية","Budget"],ask:["الميزانية التقريبية اللي في دماغك؟ (ده بس عشان نوجّهك للشخص المناسب)","Roughly what budget do you have in mind? (Only to route you to the right person.)"],num:"budget",
    opts:[opt(["أقل من 50 ألف جنيه","Under 50k EGP"],["اقل من 50","under 50","less than 50"],0),opt(["من 50 إلى 150 ألف جنيه","50k to 150k EGP"],["50 الي 150","50k to 150k","50 to 150"],2),opt(["أكتر من 150 ألف جنيه","Above 150k EGP"],["اكتر من 150","above 150","over 150","more than 150"],3)]},
   {id:["التوقيت","Timeline"],ask:["إمتى عايز تبدأ؟","When would you like to start?"],
    opts:[opt(["الشهر ده","This month"],["الشهر ده","الشهر دا","this month","asap","urgent","soon","فورا","دلوقتي","قريب"],3),opt(["من 1 إلى 3 شهور","1 to 3 months"],["شهور","شهرين","months","1 to 3","من شهر"],2),opt(["لسه بشوف","Just exploring"],["بشوف","exploring","looking","later","مش مستعجل","سنه"],0)]},
   {id:["المنطقة","Area"],ask:["في أنهي منطقة؟ (بنخدم القاهرة والجيزة في العرض ده)","Which area? (In this demo the company serves Cairo and Giza.)"],area:true,
    opts:[opt(["القاهرة","Cairo"],["القاهره","cairo","التجمع","مدينه نصر","المعادي","maadi"],2),opt(["الجيزة","Giza"],["الجيزه","giza","اكتوبر","october","زايد","zayed","الدقي","هرم"],2)]},
   {id:["بيانات التواصل","Contact"],ask:["اكتب اسم ورقم للتواصل. (في العرض ده استخدم بيانات وهمية.)","Leave a name and a phone number. (In this demo, use made-up details.)"],free:true}]},
 hire:{name:["متقدم لوظيفة (مصمم مبتدئ، شركة خيالية)","Job applicant (junior designer, fictional company)"],max:13,hot:9,warm:6,
  qs:[
   {id:["سنين الخبرة","Years of experience"],ask:["أهلاً! أنا فرز. هسألك كام سؤال عن وظيفة مصمم مبتدئ. كام سنة خبرتك في التصميم؟","Hi! I'm Farz. A few questions about the junior designer role. How many years of design experience do you have?"],num:"years"},
   {id:["الأدوات","Tools"],ask:["إيه الأدوات اللي بتشتغل عليها؟ (مثلاً فيجما، فوتوشوب، إليستريتور)","Which tools do you work with? (for example Figma, Photoshop, Illustrator)"],tools:true},
   {id:["التفرغ","Availability"],ask:["متاح تشتغل إزاي؟","How are you available to work?"],
    opts:[opt(["فل تايم فوراً","Full-time, immediately"],["فل تايم","full time","full-time","كامل","فورا","immediately"],3),opt(["بارت تايم","Part-time"],["بارت","part","جزئي"],2),opt(["بعد فترة إشعار","After a notice period"],["اشعار","notice","بعد","later","شهر","month"],1)]},
   {id:["اللغات","Languages"],ask:["بتتكلم وتكتب إيه من اللغات؟","Which languages do you speak and write?"],
    opts:[opt(["عربي وإنجليزي","Arabic and English"],["عربي وانجليزي","عربي و انجليزي","arabic and english","both","الاتنين"],2),opt(["عربي بس","Arabic only"],["عربي","arabic"],1),opt(["إنجليزي بس","English only"],["انجليزي","english"],1)]},
   {id:["معرض الأعمال","Portfolio"],ask:["عندك رابط معرض أعمال؟ (في العرض ده اكتب رابط وهمي أو اكتب: مفيش)","Do you have a portfolio link? (In this demo type a made-up link or: none)"],link:true}]}};
function ansQ(q,t,raw){
 if(q.free){return raw.trim().length>2?{p:0,l:[L("تم الاستلام","Received"),"Received"]}:null}
 if(q.opts){for(var j=0;j<q.opts.length;j++){if(has(t,q.opts[j].k))return {p:q.opts[j].p,l:q.opts[j].l}}}
 if(q.num==="budget"){var n=numFrom(t);if(n!==null){if(n<1000&&!/(k|الف|thousand)/.test(t))n*=1000;var p=n<50000?0:n<150000?2:3;return {p:p,l:[money(n),money(n)]}}return null}
 if(q.num==="years"){if(has(t,["خريج","fresh","no experience","مفيش خبره","graduate"]))return {p:0,l:["بدون خبرة","No experience"]};var y=numFrom(t);if(y!==null){return {p:y>=3?3:y>=1?2:0,l:[y+" سنة",y+" years"]}}return null}
 if(q.tools){var tools=[["figma","فيجما"],["photoshop","فوتوشوب"],["illustrator","اليستريتور"],["canva","كانفا"],["xd","xd"]],c=tools.filter(function(x){return has(t,[x[0],x[1]])}).length;return raw.trim().length>1?{p:Math.min(3,c),l:[c+" "+"أداة",c+" tool"+(c===1?"":"s")]}:null}
 if(q.area){return raw.trim().length>1?{p:0,l:[raw.trim(),raw.trim()],flag:true}:null}
 if(q.link){if(has(t,["http","www","behance","portfolio","drive","رابط","link"])||raw.indexOf(".")>-1)return {p:2,l:["رابط مقدّم","Link provided"]};if(has(t,["مفيش","لا","no","none"]))return {p:0,l:["لا يوجد","None"]};return null}
 return null}
var screenCfg={
 fresh:function(){return {mode:null,i:0,a:[],pts:0,done:false}},
 hello:function(){return L("أهلاً! أنا فرز، موظف الفرز. أقدر أفرز استفسارات العملاء أو المتقدمين لوظيفة بنقاط واضحة، والقرار النهائي دايماً لفريقك. إنت مين النهارده؟","Hi! I'm Farz, the screening employee. I can screen customer inquiries or job applicants with clear points, and the final call always stays with your team. Who are you today?")},
 chips:function(st){if(!st.mode)return [L("عميل مهتم","A customer inquiry"),L("متقدم لوظيفة","A job applicant")];if(st.done)return [L("ابدأ من الأول","Start over"),L("إزاي اتحسبت النقاط؟","How are points scored?")];var q=FLOWS[st.mode].qs[st.i];return q&&q.opts?q.opts.map(function(o){return I(o.l)}):[]},
 view:function(st){var h='<h4>🎯 '+L("لوحة التقييم (مباشر)","Scoring board (live)")+'</h4>';
  if(!st.mode)return h+'<div class="qr"><span>'+L("اختار نوع الحالة عشان نبدأ.","Choose a case type to begin.")+'</span></div>';
  var F=FLOWS[st.mode],pct=Math.round(st.pts/F.max*100);
  h+='<div class="qr"><span>'+I(F.name)+'</span></div><div class="qr"><span>'+L("النقاط","Points")+'</span><b>'+st.pts+' / '+F.max+'</b></div><div class="meter"><i style="width:'+pct+'%"></i></div><div class="qr"><span>'+L("ساخن/مرشّح من","Hot / shortlist from")+' '+F.hot+'</span><span>'+L("دافئ/مراجعة من","Warm / review from")+' '+F.warm+'</span></div>';
  F.qs.forEach(function(q,n){var a=st.a[n];h+='<div class="qr"><span>'+(a?"✔ ":"○ ")+I(q.id)+'</span><b>'+(a?I(a.l)+(a.p?" (+"+a.p+")":""):"")+'</b></div>'});
  return h},
 reply:function(t,raw,st){
  var C=this;
  if(has(t,["ابدا من الاول","start over","restart","reset"])){var f=C.fresh();for(var k in f)st[k]=f[k];return {html:C.hello(),chips:C.chips(st),log:[L("بداية جديدة","Restart"),"-",L("إعادة ضبط","Reset")]}}
  if(!st.mode){
   if(has(t,["متقدم","وظيفه","توظيف","applicant","job","hiring","candidate","cv"]))st.mode="hire";
   else if(has(t,["عميل","استفسار","customer","inquiry","lead","تشطيب","renovation"]))st.mode="lead";
   else return {html:L("قولي إنت عميل مهتم ولا متقدم لوظيفة، وأبدأ الأسئلة.","Tell me whether you're a customer or a job applicant and I'll start the questions."),chips:C.chips(st),log:[L("نوع الحالة غير محدد","Case type not set"),"-",L("سؤال توضيحي","Clarifying question")]};
   return {html:I(FLOWS[st.mode].qs[0].ask),chips:C.chips(st),log:[L("بدء الفرز","Start screening"),L("قواعد: ","Rules: ")+I(FLOWS[st.mode].name),L("سؤال 1","Question 1")]};
  }
  if(st.done){
   if(has(t,["ازاي","النقاط","how","score","points"])){var F0=FLOWS[st.mode];return {html:L("النقاط بتتحسب من قواعد إنت اللي بتحددها. في المثال ده: ","Points come from rules you set. In this example: ")+F0.qs.map(function(q){return I(q.id)}).join("، ")+L(". كل سؤال له وزن، والمجموع بيحدد: ","; each question has a weight, and the total decides: ")+L("ساخن","Hot / shortlist")+" ≥ "+F0.hot+" , "+L("دافئ","Warm / review")+" ≥ "+F0.warm+L(". القرار النهائي لفريقك.",". The final call is your team's."),chips:C.chips(st),log:[L("شرح التقييم","Scoring explained"),L("قواعد الفرز","Screening rules"),L("شرح","Explained")]}}
   return {html:L("خلصنا ✅ تقدر تبدأ حالة جديدة.","We're done ✅ You can start a new case."),chips:C.chips(st),log:[L("انتهى","Finished"),"-","-"]}}
  var F=FLOWS[st.mode],q=F.qs[st.i],a=ansQ(q,t,raw);
  if(!a)return {html:L("مش قادر أفهم الإجابة دي. جرّب تختار من الأزرار أو اكتبها بشكل أوضح.","I couldn't read that answer. Try one of the buttons or write it more clearly.")+"\n"+I(q.ask),chips:C.chips(st),log:[L("إجابة غير واضحة","Unclear answer"),I(q.id),L("إعادة السؤال","Asked again")]};
  st.a[st.i]=a;st.pts+=a.p;st.i++;
  if(st.i<F.qs.length)return {html:I(F.qs[st.i].ask),chips:C.chips(st),log:[I(q.id)+": "+I(a.l),L("قواعد: ","Rules: ")+I(F.name),L("+"+a.p+" نقطة","+"+a.p+" points")]};
  st.done=true;var cls=st.pts>=F.hot?"hot":st.pts>=F.warm?"warm":"low",isH=st.mode==="hire";
  var lab=isH?(cls==="hot"?["قائمة مختصرة","Shortlist","grn"]:cls==="warm"?["محتاج مراجعة","Needs review","yel"]:["غير مطابق للمتطلبات: مراجعة بشرية","Below the listed requirements: human review","red"]):(cls==="hot"?["ساخن","Hot","grn"]:cls==="warm"?["دافئ","Warm","yel"]:["بارد","Cold","red"]);
  var rows=F.qs.map(function(qq,n){var x=st.a[n];return '<tr><td>'+I(qq.id)+'</td><td>'+I(x.l)+'</td><td>+'+x.p+'</td></tr>'}).join("");
  var flag=!isH&&st.a[3]&&st.a[3].p===0?L("المنطقة خارج نطاق الخدمة في العرض ده.","The area is outside the service area in this demo."):"";
  var nxt=isH?L("اقتراح لفريقك: "+(cls==="hot"?"حدد مقابلة.":cls==="warm"?"راجع الملف يدوياً.":"راجع الملف يدوياً قبل أي قرار."),"Suggestion for your team: "+(cls==="hot"?"schedule an interview.":cls==="warm"?"review the profile manually.":"review the profile manually before any decision.")):L("اقتراح لفريق المبيعات: "+(cls==="hot"?"تواصل بأسرع وقت.":cls==="warm"?"تواصل خلال أيام.":"رسالة ودية ومتابعة لاحقاً."),"Suggestion for the sales team: "+(cls==="hot"?"contact as soon as possible.":cls==="warm"?"contact within a few days.":"a friendly note and a later follow-up."));
  return {html:L("خلصت الأسئلة. دي النتيجة:","Questions done. Here is the result:")+'<div class="mc"><h5>🎯 '+st.pts+' / '+F.max+' <span class="tag '+lab[2]+'">'+I(lab)+'</span></h5><table>'+rows+'</table><p>'+nxt+' '+flag+'</p><p>'+L("ده تقييم مبدئي بقواعد واضحة. مفيش رفض تلقائي: الإنسان بيقرر. (محاكاة)","This is a first-pass score with clear rules. Nothing is rejected automatically: a person decides. (Simulated.)")+'</p></div>',chips:C.chips(st),log:[L("تقييم نهائي","Final score"),L("قواعد: ","Rules: ")+I(F.name),I(lab)]}
 }};

/* ===== 4. Makhzan: inventory ===== */
var ITM={earbuds:{n:["سماعة بلوتوث","Bluetooth earbuds"],q:14,min:10,s:"A",k:["سماعه","سماعات","بلوتوث","earbuds","buds","airpods"]},
 charger:{n:["شاحن 33 وات","33W charger"],q:30,min:15,s:"A",k:["شاحن","شواحن","charger"]},
 cable:{n:["كابل USB-C","USB-C cable"],q:60,min:25,s:"B",k:["كابل","كابلات","cable"]},
 bank:{n:["باور بانك","Power bank"],q:9,min:10,s:"B",k:["باور بانك","باوربانك","power bank","powerbank"]},
 case:{n:["جراب","Phone case"],q:22,min:20,s:"C",k:["جراب","جرابات","case"]},
 holder:{n:["حامل سيارة","Car holder"],q:3,min:8,s:"C",k:["حامل","holder","mount"]}};
var ORD0={"1201":{it:{charger:2,cable:1},st:"pending"},"1202":{it:{earbuds:1},st:"packed"},"1203":{it:{holder:4,case:1},st:"pending"}};
function sup(c){return L("المورد ","Supplier ")+c}
function findItems(t){var parts=t.split(/\s+(?:و|and)\s+|,|،|\+/),out=[];parts.forEach(function(p){p=p.trim();var hit=null;
 if(has(p,ITM.bank.k))hit="bank";else Object.keys(ITM).forEach(function(k){if(k!=="bank"&&has(p,ITM[k].k))hit=hit||k});
 if(hit){var m=p.match(/(\d{1,3})/);out.push({id:hit,n:m?+m[1]:1})}});return out}
function lowList(st){return Object.keys(ITM).filter(function(k){return st.q[k]<=ITM[k].min})}
var stockCfg={
 fresh:function(){var q={};Object.keys(ITM).forEach(function(k){q[k]=ITM[k].q});var o={};Object.keys(ORD0).forEach(function(k){o[k]={it:ORD0[k].it,st:ORD0[k].st}});return {q:q,o:o,flash:null}},
 hello:function(){return L("أهلاً 👋 أنا مخزن، موظف المخزون لركن التقنية (تجريبي). اسألني عن الكميات، سجّل بيع أو استلام، جهّز طلب، أو خليني أجهز مسودة أمر شراء للموردين. أمر الشراء بيستنى موافقتك.","Hi 👋 I'm Makhzan, the inventory employee for Tech Corner (Demo). Ask me about quantities, log a sale or a delivery, pack an order, or have me draft a purchase order for suppliers. Purchase orders wait for your approval.")},
 chips:function(){return [L("إيه الأصناف الناقصة؟","What is running low?"),L("بيع 2 شاحن","Sell 2 chargers"),L("جهّز طلب 1203","Pack order 1203"),L("جهّز أمر شراء","Draft a purchase order")]},
 view:function(st){var h='<h4>📦 '+L("لوحة المخزون (مباشر)","Stock board (live)")+'</h4><div class="stk">';
  Object.keys(ITM).forEach(function(k){var it=ITM[k],q=st.q[k],mx=it.min*3,w=Math.min(100,Math.round(q/mx*100)),col=q<=it.min?"#fb7185":q<=it.min*1.4?"#fbbf24":"#34d399";
   h+='<div class="sk"><div><span>'+I(it.n)+'</span><b style="color:'+col+'">'+q+'</b></div><div class="bar"><i style="width:'+w+'%;background:'+col+'"></i><u style="left:'+Math.round(it.min/mx*100)+'%"></u></div></div>'});
  h+='</div><div class="qr" style="margin-top:10px"><span>'+L("الخط الأبيض = حد إعادة الطلب","White line = reorder level")+'</span></div><h4 style="margin-top:12px">'+L("طلبات اليوم","Today's orders")+'</h4>';
  Object.keys(st.o).forEach(function(k){var o=st.o[k];h+='<div class="qr"><span>#'+k+' · '+Object.keys(o.it).map(function(i){return o.it[i]+"× "+I(ITM[i].n)}).join(", ")+'</span><b>'+(o.st==="packed"?"✔ "+L("جاهز","packed"):L("منتظر","pending"))+'</b></div>'});
  return h},
 reply:function(t,raw,st){
  var C=this;
  if(has(t,["امر شراء","purchase order","draft a purchase","draft order","po","مورد","supplier"])){var lw=lowList(st);
   if(!lw.length)return {html:L("كل الأصناف فوق حد إعادة الطلب، مفيش داعي لأمر شراء دلوقتي.","Every item is above its reorder level, so no purchase order is needed right now."),chips:C.chips(),log:[L("أمر شراء","Purchase order"),L("المخزون","Stock"),L("لا حاجة","Nothing needed")]};
   var by={};lw.forEach(function(k){(by[ITM[k].s]=by[ITM[k].s]||[]).push(k)});
   var body=Object.keys(by).map(function(s){return '<b>'+sup(s)+'</b><br>'+by[s].map(function(k){return "• "+I(ITM[k].n)+": "+(ITM[k].min*2-st.q[k])+" "+L("قطعة","pcs")}).join("<br>")}).join("<br><br>");
   return {html:L("جهزت مسودة أمر شراء (الكمية = توصل الصنف لضعف حد الطلب):","I drafted a purchase order (quantity = bring each item to twice its reorder level):")+'<div class="mc"><h5>🧾 '+L("مسودة أمر شراء، لم يُرسل","Purchase order draft, not sent")+'</h5><div class="draft" style="white-space:normal">'+body+'</div><p>'+L("بانتظار موافقتك قبل ما يتبعت لأي مورد. (محاكاة)","Waiting for your approval before anything goes to a supplier. (Simulated.)")+'</p></div>',chips:C.chips(),log:[L("مسودة أمر شراء","Purchase order draft"),L("المخزون وحدود الطلب","Stock and reorder levels"),L("مسودة بانتظار الموافقة","Draft awaiting approval")]}}
  var mo=raw.match(/(12\d\d)/);
  if(mo&&has(t,["جهز","جهّز","pack","ship","جاهز"])){var o=st.o[mo[1]];
   if(!o)return {html:L("مش لاقي الطلب ده.","I can't find that order."),chips:C.chips(),log:[L("طلب غير موجود","Order not found"),L("الطلبات","Orders"),L("توضيح","Clarified")]};
   if(o.st==="packed")return {html:L("الطلب ده جاهز بالفعل.","That order is already packed."),chips:C.chips(),log:[L("طلب جاهز","Already packed"),L("الطلبات","Orders"),L("لا إجراء","No action")]};
   var sh=Object.keys(o.it).filter(function(k){return st.q[k]<o.it[k]});
   if(sh.length)return {html:L("مقدرش أجهز الطلب #","I can't pack order #")+mo[1]+L(": ناقص ",": short of ")+sh.map(function(k){return I(ITM[k].n)+" ("+L("المتاح ","have ")+st.q[k]+L("، المطلوب ",", need ")+o.it[k]+")"}).join("، ")+L(". مش هوعد العميل بميعاد، وحوّلته لفريقك.",". I won't promise the customer a date, and I passed it to your team.")+handoff(L("نقص مخزون لطلب #","Stock shortage for order #")+mo[1]),chips:C.chips(),log:[L("نقص في الطلب","Order shortage"),L("المخزون","Stock"),L("تحويل","Hand-off")]};
   Object.keys(o.it).forEach(function(k){st.q[k]-=o.it[k]});o.st="packed";var low=lowList(st).filter(function(k){return o.it[k]});
   return {html:L("تم تجهيز الطلب #","Order #")+mo[1]+L(" وخصمت الكميات."," is packed and the quantities are deducted.")+(low.length?"\n⚠️ "+L("نزلوا عن حد الطلب: ","Now below reorder level: ")+low.map(function(k){return I(ITM[k].n)}).join("، "):""),chips:C.chips(),log:[L("تجهيز طلب","Pack order"),L("الطلبات والمخزون","Orders and stock"),L("خصم الكميات","Deducted quantities")]}}
  var its=findItems(t);
  if(has(t,["بيع","بعت","sell","sold","اسجل","register","log"])&&its.length){var bad=its.filter(function(x){return st.q[x.id]<x.n});
   if(bad.length)return {html:L("مقدرش أسجل البيع: المتاح من ","I can't log that sale: only ")+bad.map(function(x){return I(ITM[x.id].n)+" "+st.q[x.id]}).join("، ")+L(" بس. مش هسجل كمية أكبر من المتاح، وفريقك يقرر لو في حجز مسبق."," available. I won't log more than the stock, and your team decides about a pre-order."),chips:C.chips(),log:[L("كمية أكبر من المتاح","Quantity above stock"),L("المخزون","Stock"),L("رفض التسجيل","Refused to log")]};
   its.forEach(function(x){st.q[x.id]-=x.n});var lw2=lowList(st).filter(function(k){return its.some(function(x){return x.id===k})});
   return {html:L("تم تسجيل البيع: ","Sale logged: ")+its.map(function(x){return x.n+"× "+I(ITM[x.id].n)}).join("، ")+"."+(lw2.length?"\n⚠️ "+L("نزل عن حد الطلب: ","Now below reorder level: ")+lw2.map(function(k){return I(ITM[k].n)+" ("+st.q[k]+")"}).join("، "):""),chips:lw2.length?[L("جهّز أمر شراء","Draft a purchase order")]:C.chips(),log:[L("تسجيل بيع","Log a sale"),L("المخزون","Stock"),L("خصم الكميات","Deducted quantities")]}}
  if(has(t,["استلمت","وصل","receive","received","restock","add stock","اضف","اضافه"])&&its.length){its.forEach(function(x){st.q[x.id]+=x.n});
   return {html:L("تم تسجيل الاستلام: ","Delivery logged: ")+its.map(function(x){return x.n+"× "+I(ITM[x.id].n)}).join("، ")+L(". المخزون اتحدّث."," Stock is updated."),chips:C.chips(),log:[L("تسجيل استلام","Log a delivery"),L("المخزون","Stock"),L("زيادة الكميات","Added quantities")]}}
  if(has(t,["ناقص","ينقص","قليل","low","running out","below","reorder"])){var l=lowList(st);
   return {html:l.length?L("الأصناف اللي وصلت لحد إعادة الطلب أو أقل:","Items at or below their reorder level:")+'<div class="mc"><table>'+l.map(function(k){return '<tr><td>'+I(ITM[k].n)+'</td><td>'+st.q[k]+' / '+ITM[k].min+'</td><td><span class="tag red">'+sup(ITM[k].s)+'</span></td></tr>'}).join("")+'</table></div>':L("مفيش أصناف تحت حد إعادة الطلب.","Nothing is below its reorder level."),chips:l.length?[L("جهّز أمر شراء","Draft a purchase order")]:C.chips(),log:[L("الأصناف الناقصة","Low stock"),L("المخزون وحدود الطلب","Stock and reorder levels"),L("عرض القائمة","Showed the list")]}}
  if(has(t,["طلبات","orders","today"])){return {html:L("طلبات اليوم:","Today's orders:")+'<div class="mc"><table>'+Object.keys(st.o).map(function(k){var o=st.o[k];return '<tr><td>#'+k+'</td><td>'+Object.keys(o.it).map(function(i){return o.it[i]+"× "+I(ITM[i].n)}).join(", ")+'</td><td><span class="tag '+(o.st==="packed"?"grn":"yel")+'">'+(o.st==="packed"?L("جاهز","packed"):L("منتظر","pending"))+'</span></td></tr>'}).join("")+'</table></div>',chips:[L("جهّز طلب 1201","Pack order 1201"),L("جهّز طلب 1203","Pack order 1203")],log:[L("طلبات اليوم","Today's orders"),L("الطلبات","Orders"),L("عرض القائمة","Showed the list")]}}
  if(its.length){return {html:its.map(function(x){return I(ITM[x.id].n)+": <b>"+st.q[x.id]+"</b> "+L("قطعة (حد إعادة الطلب ","in stock (reorder level ")+ITM[x.id].min+")"}).join("<br>"),chips:C.chips(),log:[L("استعلام مخزون","Stock query"),L("المخزون","Stock"),L("رد من البيانات","Answer from data")]}}
  if(has(t,["ملخص","summary","overview","status","الوضع"])){var l3=lowList(st).length,pk=Object.keys(st.o).filter(function(k){return st.o[k].st==="pending"}).length;return {html:L("ملخص سريع: ","Quick summary: ")+l3+L(" أصناف تحت حد الطلب، و"," items below reorder level, and ")+pk+L(" طلبات منتظرة."," orders pending."),chips:C.chips(),log:[L("ملخص","Summary"),L("المخزون والطلبات","Stock and orders"),L("حساب","Computed")]}}
  if(thanks(t))return {html:L("العفو! 🌟","You're welcome! 🌟"),chips:C.chips(),log:[L("شكر","Thanks"),"-",L("رد ودي","Friendly reply")]};
  if(greet(t))return {html:C.hello(),chips:C.chips(),log:[L("ترحيب","Greeting"),"-",L("رد ودي","Friendly reply")]};
  return {html:L("مش متأكد إني فاهم الطلب ده، ومش هغيّر في المخزون بالتخمين. حوّلته لفريقك.","I'm not sure I understood, and I won't change stock by guessing. I passed it to your team.")+handoff(L("طلب غير واضح","Unclear request")),chips:C.chips(),log:[L("غير واضح","Unclear"),L("لا يوجد مصدر","No source"),L("تحويل","Hand-off")]}
 }};

/* ===== boot ===== */
var demos={booking:Demo("booking",bookingCfg),content:Demo("content",contentCfg),screen:Demo("screen",screenCfg),stock:Demo("stock",stockCfg)};
var FEED=[["#22d3ee",["موعد حجز كشف الساعة 11:30 (عيادة لوتس، تجريبي)","Mawid booked a consultation at 11:30 (Lotus Clinic, demo)"]],["#a78bfa",["حكاية جهزت مسودة بوست جديد بانتظار الموافقة","Hekaya drafted a new post, waiting for approval"]],["#fbbf24",["فرز لخّص استفسار جديد: 9 من 11 نقطة","Farz summarised a new inquiry: 9 of 11 points"]],["#fb7185",["مخزن نبّه: باور بانك تحت حد إعادة الطلب","Makhzan alerted: power bank below reorder level"]],["#22d3ee",["موعد بعت تذكير قبل ميعاد بكرة","Mawid queued a reminder for tomorrow's visit"]],["#fb7185",["مخزن جهز مسودة أمر شراء بانتظار الموافقة","Makhzan drafted a purchase order, waiting for approval"]],["#fbbf24",["فرز حوّل حالة لفريق المبيعات مع ملخص","Farz handed a case to the sales team with a summary"]],["#a78bfa",["حكاية اقترحت خطة أسبوع للسوشيال","Hekaya suggested a weekly social plan"]]];
var feedN=0;
function renderFeed(){var box=$("#feed"),items=[];for(var i=0;i<4;i++)items.push(FEED[(feedN+i)%FEED.length]);
 var mins=[2,9,14,21];box.innerHTML=items.map(function(e,i){return '<div class="ev"><i style="background:'+e[0]+'"></i><div>'+I(e[1])+'</div><span>'+L("منذ ","")+mins[i]+L(" د"," min ago")+'</span></div>'}).join("")}
setInterval(function(){feedN=(feedN+1)%FEED.length;renderFeed()},3200);
function renderMarq(){var s=[["موعد","Mawid","يحجز ويذكّر","books and reminds"],["حكاية","Hekaya","تكتب مسودات","drafts posts"],["فرز","Farz","يفرز ويلخّص","screens and summarises"],["مخزن","Makhzan","يراقب المخزون","watches stock"]],h="";
 for(var r=0;r<4;r++)s.forEach(function(x){h+='<span><b>'+I([x[0],x[1]])+'</b>'+I([x[2],x[3]])+'</span>'});$("#marq").innerHTML=h}
function applyLang(){var h=document.documentElement;h.lang=lang;h.dir=lang==="en"?"ltr":"rtl";
 $$("[data-ar]").forEach(function(el){el.textContent=el.getAttribute("data-"+lang)});
 $("#lang").textContent=lang==="en"?"عربي":"EN";
 document.title=lang==="en"?"Marfalk AI Crew | Four AI employees for small businesses":"طاقم موظفين AI | Marfalk AI Crew";
 try{localStorage.setItem("marfalk-lang",lang)}catch(e){}
 renderFeed();renderMarq();Object.keys(demos).forEach(function(k){demos[k].reset()})}
$("#lang").addEventListener("click",function(){lang=lang==="en"?"ar":"en";applyLang()});
function showTab(t){$$(".tab").forEach(function(b){b.setAttribute("aria-selected",b.getAttribute("data-t")===t)});$$(".panel").forEach(function(p){p.classList.toggle("on",p.id==="p-"+t)})}
$$(".tab").forEach(function(b){b.addEventListener("click",function(){showTab(b.getAttribute("data-t"))})});
$$("[data-tab]").forEach(function(a){a.addEventListener("click",function(){showTab(a.getAttribute("data-tab"))})});
applyLang();
var io=("IntersectionObserver" in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12}):null;
$$(".reveal").forEach(function(el){io?io.observe(el):el.classList.add("in")});
window.__norm=norm;window.__demos={booking:bookingCfg,content:contentCfg,screen:screenCfg,stock:stockCfg};
})();
