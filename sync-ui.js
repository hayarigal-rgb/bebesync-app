/* BébéSync family sync UI layer */
(function(){
"use strict";
var S={fam:null,name:'',role:'',state:'local',events:[],names:{},inited:false,bootAt:Date.now()};
try{S.fam=localStorage.getItem('bbFamily')||null;S.name=localStorage.getItem('bbName')||'';S.role=localStorage.getItem('bbRole')||''}catch(e){}
var ROLES=['mom','dad','grandma','grandpa','nanny','other'];
var I18N={
he:{chipLocal:'🔗 סנכרון משפחתי',chipConnecting:'מתחברת…',chipLive:'מסונכרן בלייב: ',chipOff:'לא מקוון — יסונכרן אחר כך',addTitle:'קישור אדם נוסף (אבא, סבתא, מטפלת…)',famTitle:'👨‍👩‍👧 סנכרון משפחתי',famSub:'תיעוד משותף בלייב של ההאכלה, השינה, הגן ואבני הדרך.',yourName:'השם שלך (כפי שהמשפחה תראה)',namePh:'למשל: אמא, אבא, סבתא',createBtn:'יצירת סנכרון חדש למשפחה',orJoin:'או הצטרפות עם קוד שקיבלת',joinPh:'ABCD-EFGH',joinBtn:'הצטרפות',shareLead:'שתפי את הקישור עם מי שצריך לראות את היומן:',shareBtn:'📤 שיתוף קישור',waBtn:'💬 שליחה בוואטסאפ',copyBtn:'📋 העתקת קישור',copied:'✓ הקישור הועתק',membersNow:'מחוברים עכשיו:',leaveBtn:'הפסקת סנכרון במכשיר זה',leaveQ:'להפסיק את הסנכרון במכשיר זה? הנתונים נשארים אצל שאר המשפחה.',badCode:'הקוד לא נמצא. כדאי לבדוק שוב.',joinErr:'משהו השתבש בהצטרפות. נסי שוב.',needName:'קודם כתבי את השם שלך',created:'✓ נוצר סנכרון משפחתי',joined:'✓ הצטרפת ליומן המשפחתי',saved:'✓ נשמר וסונכרן',savedLocal:'✓ נשמר',evCar:'יציאה מהרכב',evDay:'הגעה בטוחה לגן',byX:'ע"י ',nowT:'עכשיו',updatedBy:'✓ עודכן עכשיו',invite:'הצטרפו ליומן התינוק המשותף שלנו ב-BébéSync:',msDone:'אבן דרך הושגה 🌟',roleLbl:'התפקיד שלך',roles:{mom:'אמא',dad:'אבא',grandma:'סבתא',grandpa:'סבא',nanny:'מטפלת',other:'אחר'},banNone:'✔️ ללא אלרגיות מוכרות',banHas:'⚠️ אלרגיות: ',rejoin:'החיבור נותק. הצטרפי שוב עם קוד המשפחה',pendingLocal:'ממתין לסנכרון'},
en:{chipLocal:'🔗 Family sync',chipConnecting:'Connecting…',chipLive:'Live synced: ',chipOff:'Offline — will sync later',addTitle:'Link another person (dad, grandma, nanny…)',famTitle:'👨‍👩‍👧 Family sync',famSub:'One shared live log of feeds, sleep, daycare and milestones.',yourName:'Your name (as the family will see it)',namePh:'e.g. Mom, Dad, Grandma',createBtn:'Create a new family sync',orJoin:'Or join with a code you received',joinPh:'ABCD-EFGH',joinBtn:'Join',shareLead:'Share the link with anyone who should see the log:',shareBtn:'📤 Share link',waBtn:'💬 Send on WhatsApp',copyBtn:'📋 Copy link',copied:'✓ Link copied',membersNow:'Linked now:',leaveBtn:'Stop syncing on this device',leaveQ:'Stop syncing on this device? The data stays with the family.',badCode:'Code not found. Please check it.',joinErr:'Could not join. Please try again.',needName:'Please write your name first',created:'✓ Family sync created',joined:'✓ Joined the family log',saved:'✓ Saved and synced',savedLocal:'✓ Saved',evCar:'Left the car',evDay:'Arrived safely at daycare',byX:'by ',nowT:'now',updatedBy:'✓ Updated just now',invite:'Join our shared baby log on BébéSync:',msDone:'Milestone achieved 🌟',roleLbl:'Your role',roles:{mom:'Mom',dad:'Dad',grandma:'Grandma',grandpa:'Grandpa',nanny:'Babysitter',other:'Other'},banNone:'✔️ No known allergies',banHas:'⚠️ Allergies: ',rejoin:'Connection lost. Rejoin with your family code',pendingLocal:'waiting to sync'},
es:{chipLocal:'🔗 Sincronización familiar',chipConnecting:'Conectando…',chipLive:'Sincronizado en vivo: ',chipOff:'Sin conexión — se sincronizará luego',addTitle:'Vincular a otra persona (papá, abuela, niñera…)',famTitle:'👨‍👩‍👧 Sincronización familiar',famSub:'Un registro compartido en vivo de tomas, sueño, guardería e hitos.',yourName:'Tu nombre (como lo verá la familia)',namePh:'ej. Mamá, Papá, Abuela',createBtn:'Crear una nueva sincronización',orJoin:'O únete con un código recibido',joinPh:'ABCD-EFGH',joinBtn:'Unirse',shareLead:'Comparte el enlace con quien deba ver el registro:',shareBtn:'📤 Compartir enlace',waBtn:'💬 Enviar por WhatsApp',copyBtn:'📋 Copiar enlace',copied:'✓ Enlace copiado',membersNow:'Vinculados ahora:',leaveBtn:'Dejar de sincronizar en este dispositivo',leaveQ:'¿Dejar de sincronizar en este dispositivo? Los datos quedan con la familia.',badCode:'Código no encontrado. Revísalo.',joinErr:'No se pudo unir. Inténtalo de nuevo.',needName:'Escribe primero tu nombre',created:'✓ Sincronización creada',joined:'✓ Te uniste al registro familiar',saved:'✓ Guardado y sincronizado',savedLocal:'✓ Guardado',evCar:'Salió del coche',evDay:'Llegó bien a la guardería',byX:'por ',nowT:'ahora',updatedBy:'✓ Actualizado ahora',invite:'Únete a nuestro registro del bebé en BébéSync:',msDone:'Hito conseguido 🌟',roleLbl:'Tu rol',roles:{mom:'Mamá',dad:'Papá',grandma:'Abuela',grandpa:'Abuelo',nanny:'Niñera',other:'Otro'},banNone:'✔️ Sin alergias conocidas',banHas:'⚠️ Alergias: ',rejoin:'Conexión perdida. Únete de nuevo con el código familiar',pendingLocal:'esperando sincronizar'},
ar:{chipLocal:'🔗 مزامنة العائلة',chipConnecting:'جارٍ الاتصال…',chipLive:'متزامن مباشر: ',chipOff:'غير متصل — ستتم المزامنة لاحقاً',addTitle:'ربط شخص آخر (الأب، الجدة، المربية…)',famTitle:'👨‍👩‍👧 مزامنة العائلة',famSub:'سجل مشترك مباشر للرضاعة والنوم والحضانة ومراحل النمو.',yourName:'اسمك (كما ستراه العائلة)',namePh:'مثال: ماما، بابا، الجدة',createBtn:'إنشاء مزامنة عائلية جديدة',orJoin:'أو انضمي برمز استلمتِه',joinPh:'ABCD-EFGH',joinBtn:'انضمام',shareLead:'شاركي الرابط مع من يجب أن يرى السجل:',shareBtn:'📤 مشاركة الرابط',waBtn:'💬 إرسال عبر واتساب',copyBtn:'📋 نسخ الرابط',copied:'✓ تم نسخ الرابط',membersNow:'المربوطون الآن:',leaveBtn:'إيقاف المزامنة على هذا الجهاز',leaveQ:'إيقاف المزامنة على هذا الجهاز؟ تبقى البيانات لدى العائلة.',badCode:'الرمز غير موجود. تحققي منه.',joinErr:'تعذر الانضمام. حاولي مجدداً.',needName:'اكتبي اسمك أولاً',created:'✓ تم إنشاء المزامنة العائلية',joined:'✓ انضممتِ إلى سجل العائلة',saved:'✓ حُفظ وتمت المزامنة',savedLocal:'✓ حُفظ',evCar:'غادر السيارة',evDay:'وصل بأمان إلى الحضانة',byX:'بواسطة ',nowT:'الآن',updatedBy:'✓ تم التحديث الآن',invite:'انضموا إلى سجل طفلنا المشترك على BébéSync:',msDone:'تم تحقيق مرحلة 🌟',roleLbl:'دورك',roles:{mom:'أم',dad:'أب',grandma:'جدة',grandpa:'جد',nanny:'مربية',other:'آخر'},banNone:'✔️ لا توجد حساسية معروفة',banHas:'⚠️ حساسية: ',rejoin:'انقطع الاتصال. انضمي مجدداً برمز العائلة',pendingLocal:'بانتظار المزامنة'},
ru:{chipLocal:'🔗 Семейная синхронизация',chipConnecting:'Подключение…',chipLive:'Синхронизировано: ',chipOff:'Офлайн — синхронизируется позже',addTitle:'Привязать человека (папа, бабушка, няня…)',famTitle:'👨‍👩‍👧 Семейная синхронизация',famSub:'Общий живой журнал кормлений, сна, сада и этапов развития.',yourName:'Ваше имя (как его увидит семья)',namePh:'напр. Мама, Папа, бабушка',createBtn:'Создать новую синхронизацию',orJoin:'Или присоединиться по коду',joinPh:'ABCD-EFGH',joinBtn:'Присоединиться',shareLead:'Поделитесь ссылкой с теми, кто должен видеть журнал:',shareBtn:'📤 Поделиться ссылкой',waBtn:'💬 Отправить в WhatsApp',copyBtn:'📋 Копировать ссылку',copied:'✓ Ссылка скопирована',membersNow:'Сейчас привязаны:',leaveBtn:'Отключить синхронизацию на этом устройстве',leaveQ:'Отключить синхронизацию на этом устройстве? Данные останутся у семьи.',badCode:'Код не найден. Проверьте его.',joinErr:'Не удалось присоединиться. Попробуйте ещё раз.',needName:'Сначала укажите имя',created:'✓ Семейная синхронизация создана',joined:'✓ Вы присоединились к журналу семьи',saved:'✓ Сохранено и синхронизировано',savedLocal:'✓ Сохранено',evCar:'Вышли из машины',evDay:'Благополучно приехали в сад',byX:'— ',nowT:'сейчас',updatedBy:'✓ Обновлено только что',invite:'Присоединяйтесь к нашему общему журналу малыша в BébéSync:',msDone:'Этап достигнут 🌟',roleLbl:'Ваша роль',roles:{mom:'Мама',dad:'Папа',grandma:'Бабушка',grandpa:'Дедушка',nanny:'Няня',other:'Другое'},banNone:'✔️ Аллергий нет',banHas:'⚠️ Аллергии: ',rejoin:'Соединение потеряно. Присоединитесь снова по коду семьи',pendingLocal:'ожидает синхронизации'},
fr:{chipLocal:'🔗 Synchro familiale',chipConnecting:'Connexion…',chipLive:'Synchronisé en direct : ',chipOff:'Hors ligne — synchro plus tard',addTitle:'Lier une personne (papa, mamie, nounou…)',famTitle:'👨‍👩‍👧 Synchro familiale',famSub:'Un journal commun en direct : repas, sommeil, crèche et étapes.',yourName:'Votre nom (tel que la famille le verra)',namePh:'ex. Maman, Papa, Mamie',createBtn:'Créer une nouvelle synchro',orJoin:'Ou rejoindre avec un code reçu',joinPh:'ABCD-EFGH',joinBtn:'Rejoindre',shareLead:'Partagez le lien avec ceux qui doivent voir le journal :',shareBtn:'📤 Partager le lien',waBtn:'💬 Envoyer sur WhatsApp',copyBtn:'📋 Copier le lien',copied:'✓ Lien copié',membersNow:'Liés actuellement :',leaveBtn:'Arrêter la synchro sur cet appareil',leaveQ:'Arrêter la synchro sur cet appareil ? Les données restent avec la famille.',badCode:'Code introuvable. Vérifiez-le.',joinErr:'Impossible de rejoindre. Réessayez.',needName:'Écrivez d’abord votre nom',created:'✓ Synchro familiale créée',joined:'✓ Vous avez rejoint le journal familial',saved:'✓ Enregistré et synchronisé',savedLocal:'✓ Enregistré',evCar:'Sortie de la voiture',evDay:'Bien arrivé à la crèche',byX:'par ',nowT:'à l’instant',updatedBy:'✓ Mis à jour à l’instant',invite:'Rejoignez notre journal de bébé partagé sur BébéSync :',msDone:'Étape franchie 🌟',roleLbl:'Votre rôle',roles:{mom:'Maman',dad:'Papa',grandma:'Mamie',grandpa:'Papi',nanny:'Nounou',other:'Autre'},banNone:'✔️ Aucune allergie connue',banHas:'⚠️ Allergies : ',rejoin:'Connexion perdue. Rejoignez avec le code famille',pendingLocal:'en attente de synchro'}};
function T(){var l=(document.getElementById('langSelect')||{}).value||'he';return I18N[l]||I18N.he}
function el(id){return document.getElementById(id)}
function esc(s){var d=document.createElement('span');d.textContent=s;return d.innerHTML}
function hsh(s){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36)}
function lang(){return (el('langSelect')||{}).value||'he'}
function actLabel(type){var tr=(typeof translations!=='undefined'&&translations[lang()])||{};var map={nursing:'actNursing',bottle:'actBottle',tasting:'actTasting',diaper:'actDiaper',sleep:'actSleep',pump:'actPump'};return tr[map[type]]||type||''}
function actIcon(type){return {nursing:'🤱',bottle:'🍼',tasting:'🥑',diaper:'🧷',sleep:'😴',pump:'🥛',car:'🚗',day:'🏫',ms:'🌟',med:'🌡️',vit:'💊'}[type]||'✨'}
function msKey(m){return m.id!=null?'d'+m.id:'c_'+hsh(m.t)}
function decName(s){s=String(s||'');var i=s.indexOf(':');if(i>0){var p=s.slice(0,i);if(ROLES.indexOf(p)>=0)return {role:p,name:s.slice(i+1)}}return {role:null,name:s}}
function encName(n){return (S.role?S.role+':':'')+n}
function memberList(){var out=[];for(var u in S.names){var d=decName(S.names[u]);if(d.name)out.push(d)}return out}
function fmtMember(m){var t=T();return m.name+(m.role?' ('+(t.roles[m.role]||m.role)+')':'')}
/* toast */
var toastT=null;
function toast(msg){var d=el('bbToast');if(!d){d=document.createElement('div');d.id='bbToast';document.body.appendChild(d)}d.textContent=msg;d.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){d.classList.remove('show')},2600)}
/* chip */
function setChip(flash){var badge=document.querySelector('.sync-badge');if(!badge)return;var t=T();var txt;
if(flash)txt=t.updatedBy;
else if(S.state==='connecting')txt=t.chipConnecting;
else if(S.state==='offline')txt=t.chipOff;
else if(S.fam){var ns=memberList();txt=t.chipLive+(ns.length?ns.map(fmtMember).join(', '):'…')}
else txt=t.chipLocal;
var st=el('syncStatus');if(st)st.textContent=txt;
var ab=el('bbAddPerson');if(ab){ab.title=t.addTitle;ab.setAttribute('aria-label',t.addTitle)}
if(flash){clearTimeout(setChip._t);setChip._t=setTimeout(function(){setChip(false)},2800)}}
/* family modal */
function inviteUrl(){return location.href.split('#')[0].split('?')[0]+'#join='+S.fam}
function buildModal(){if(el('bbFamModal'))return;var d=document.createElement('div');d.id='bbFamModal';d.className='modal';d.innerHTML='<div class="modal-content bb-fam"><div class="modal-header"><h3 id="bbFamTitle"></h3><button class="close-btn" id="bbFamClose">✕</button></div><div id="bbFamBody"></div></div>';
document.body.appendChild(d);
el('bbFamClose').onclick=function(){d.style.display='none'};
d.addEventListener('click',function(e){if(e.target===d)d.style.display='none'})}
function roleSelectHtml(){var t=T();return '<label class="bb-lbl">'+esc(t.roleLbl)+'</label><select id="bbRole" class="bb-inp">'+ROLES.map(function(r){return '<option value="'+r+'"'+(S.role===r?' selected':'')+'>'+esc(t.roles[r])+'</option>'}).join('')+'</select>'}
function renderFamBody(){var t=T();var b=el('bbFamBody');if(!b)return;var h='';
if(!S.fam){
h+='<p class="bb-fam-sub">'+esc(t.famSub)+'</p>';
h+='<label class="bb-lbl">'+esc(t.yourName)+'</label><input id="bbName" class="bb-inp" maxlength="34" placeholder="'+esc(t.namePh)+'" value="'+esc(S.name)+'">';
h+=roleSelectHtml();
h+='<button class="btn-submit" id="bbCreate">'+esc(t.createBtn)+'</button>';
h+='<div class="bb-or">'+esc(t.orJoin)+'</div>';
h+='<input id="bbCode" class="bb-inp bb-code" dir="ltr" placeholder="'+esc(t.joinPh)+'"><button class="btn-submit bb-sec" id="bbJoin">'+esc(t.joinBtn)+'</button>';
}else{
h+='<p class="bb-fam-sub">'+esc(t.shareLead)+'</p>';
h+='<div class="bb-codebox" dir="ltr">'+esc(BBSync.prettyCode(S.fam))+'</div>';
h+='<button class="btn-submit" id="bbShare">'+esc(t.shareBtn)+'</button>';
h+='<div class="bb-row2"><button class="btn-submit bb-sec" id="bbWa">'+esc(t.waBtn)+'</button><button class="btn-submit bb-sec" id="bbCopy">'+esc(t.copyBtn)+'</button></div>';
h+='<label class="bb-lbl">'+esc(t.yourName)+'</label><input id="bbName" class="bb-inp" maxlength="34" value="'+esc(S.name)+'">';
h+=roleSelectHtml();
h+='<div class="bb-lbl">'+esc(t.membersNow)+'</div><div class="bb-members">'+memberList().map(function(m){return '<span class="bb-chip">'+esc(fmtMember(m))+'</span>'}).join('')+'</div>';
h+='<button class="bb-leave" id="bbLeave">'+esc(t.leaveBtn)+'</button>';
}
b.innerHTML=h;
if(S.fam&&window.BBPush)try{BBPush.mount(b)}catch(e){}
var nameInp=el('bbName');
function pushIdentity(){var nm=(el('bbName')||{}).value.trim();var rl=(el('bbRole')||{}).value||'';S.name=nm;S.role=rl;try{localStorage.setItem('bbName',nm);localStorage.setItem('bbRole',rl)}catch(e){};if(S.fam&&nm)BBSync.setMyName(encName(nm)).catch(function(){});setChip()}
if(nameInp)nameInp.addEventListener('change',pushIdentity);
var roleSel=el('bbRole');if(roleSel)roleSel.addEventListener('change',pushIdentity);
if(el('bbCreate'))el('bbCreate').onclick=doCreate;
if(el('bbJoin'))el('bbJoin').onclick=function(){doJoin()};
if(el('bbShare'))el('bbShare').onclick=function(){var msg=t.invite+' '+inviteUrl();if(navigator.share){navigator.share({title:'BébéSync',text:msg,url:inviteUrl()}).catch(function(){})}else{window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank')}};
if(el('bbWa'))el('bbWa').onclick=function(){window.open('https://wa.me/?text='+encodeURIComponent(t.invite+' '+inviteUrl()),'_blank')};
if(el('bbCopy'))el('bbCopy').onclick=function(){copyText(inviteUrl())};
if(el('bbLeave'))el('bbLeave').onclick=function(){if(confirm(t.leaveQ)){leaveFamily()}};}
function copyText(s){function ok(){toast(T().copied)}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(ok,ok)}else{var ta=document.createElement('textarea');ta.value=s;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}ta.remove();ok()}}
function openFamModal(){buildModal();el('bbFamTitle').textContent=T().famTitle;renderFamBody();el('bbFamModal').style.display='flex'}
window.bbOpenFam=openFamModal;
/* family ops */
function ensureInit(){if(S.inited)return Promise.resolve();if(!window.BB_FIREBASE_CONFIG||!window.BBSync)return Promise.reject(new Error('no-config'));S.state='connecting';setChip();return BBSync.init(window.BB_FIREBASE_CONFIG).then(function(){S.inited=true;wireSync()})}
var BUSY=false;function busyOn(){BUSY=true;['bbCreate','bbJoin'].forEach(function(i){var e=el(i);if(e){e.disabled=true;e.style.opacity='.6'}})}function busyOff(){BUSY=false;['bbCreate','bbJoin'].forEach(function(i){var e=el(i);if(e){e.disabled=false;e.style.opacity=''}})}
function doCreate(){if(BUSY)return;var t=T();var nm=(el('bbName')||{}).value||'';nm=nm.trim();if(!nm){toast(t.needName);return}
S.role=(el('bbRole')||{}).value||S.role;S.name=nm;try{localStorage.setItem('bbName',nm);localStorage.setItem('bbRole',S.role)}catch(e){}
busyOn();ensureInit().then(function(){return BBSync.createFamily(encName(nm))}).then(function(id){S.fam=id;try{localStorage.setItem('bbFamily',id)}catch(e){};BBSync.start(id);S.state='live';migrateLocal();setChip();renderFamBody();toast(t.created);busyOff();try{window.BBTrial&&BBTrial.afterCreate(id)}catch(e){}}).catch(function(e){busyOff();S.state=S.fam?'offline':'local';setChip();toast(t.joinErr)})}
function doJoin(code){if(BUSY)return;var t=T();var nm=(el('bbName')||{}).value||'';nm=nm.trim();if(!nm){toast(t.needName);return}
var raw=code||((el('bbCode')||{}).value||'');if(!raw.trim()){toast(t.badCode);return}
S.role=(el('bbRole')||{}).value||S.role;S.name=nm;try{localStorage.setItem('bbName',nm);localStorage.setItem('bbRole',S.role)}catch(e){}
busyOn();ensureInit().then(function(){return BBSync.joinFamily(raw,encName(nm))}).then(function(id){S.fam=id;try{localStorage.setItem('bbFamily',id)}catch(e){};BBSync.start(id);S.state='live';setChip();migrateLocalSafe();renderFamBody();renderFeed();toast(t.joined);if(location.hash.indexOf('#join=')===0)history.replaceState(null,'',location.pathname);busyOff()}).catch(function(e){busyOff();S.state='local';setChip();toast(e&&e.code==='not-found'?t.badCode:t.joinErr)})}
function leaveFamily(){if(window.BBPush)try{BBPush.off()}catch(e){}BBSync.stop();S.fam=null;S.names={};S.events=[];try{localStorage.removeItem('bbFamily');localStorage.removeItem('bbProfile')}catch(e){};S.state='local';setChip();location.reload()}
/* sync wiring */
function wireSync(){BBSync.on('events',function(items){S.events=items;renderFeed()});
BBSync.on('milestones',function(items){applyRemoteMs(items)});
BBSync.on('family',function(data){S.names=(data&&data.names)||{};setChip();if(el('bbFamModal')&&el('bbFamModal').style.display==='flex')renderFamBody();var bb=data&&data.baby;if(bb&&bb.name){PROF=bb;try{localStorage.setItem('bbProfile',JSON.stringify(bb))}catch(e){};applyProfile()}});
BBSync.on('error',function(err){if(S.fam){S.state='offline';setChip();var c=String((err&&(err.code||err.message))||'');if(/permission|insufficient/i.test(c))toast(T().rejoin)}})}
function migrateLocal(){try{ms.forEach(function(m){BBSync.setMilestone(msKey(m),msDoc(m))});var ev=[];try{ev=JSON.parse(localStorage.getItem('bbEvents'))||[]}catch(e){}ev.slice(-40).forEach(function(e){BBSync.addEvent(e.id,stripEv(e))});if(PROF&&PROF.name)BBSync.setBaby(PROF).catch(function(){})}catch(e){}}
/* Upload events saved locally while the family link was down (stuck on "connecting").
   An event leaves the local queue only after Firestore accepts it, so a failed upload
   never loses a log. Events stamped for a different family stay in the queue. */
function migrateLocalSafe(){var ev=localEvents();if(!ev.length)return;var fam=S.fam||'';ev.forEach(function(x){if(!x)return;if(x._lfam&&x._lfam!==fam)return;BBSync.addEvent(x.id,stripEv(x)).then(function(){dropLocal(x.id)}).catch(function(){})});renderFeed()}
function dropLocal(id){var ev=localEvents().filter(function(x){return x.id!==id});try{if(ev.length)localStorage.setItem('bbEvents',JSON.stringify(ev));else localStorage.removeItem('bbEvents')}catch(e){}renderFeed()}
function msDoc(m){var d={d:!!m.d,date:m.date||'',by:S.name||'',at:Date.now()};if(m.id==null)d.t=m.t;return d}
function stripEv(e){var o={type:e.type,by:e.by,at:e.at};if(e.text)o.text=e.text;if(e.extra)o.extra=e.extra;if(e.mkey)o.mkey=e.mkey;if(e.mid!=null)o.mid=e.mid;if(e.mt)o.mt=e.mt;if(e.date)o.date=e.date;return o}
function applyRemoteMs(items){var defs=(typeof msDefault!=='undefined')?msDefault:[];var next=[];var byId={};items.forEach(function(it){byId[it.id]=it});
for(var i=0;i<defs.length;i++){var key='d'+i;var it=byId[key];if(it)next.push({id:i,t:defs[i]?defs[i].t:'',d:!!it.d,date:it.date||''});else next.push({id:i,t:defs[i]?defs[i].t:'',d:false,date:''})}
items.forEach(function(it){if(it.id.indexOf('c_')===0)next.push({id:null,t:it.t||'',d:!!it.d,date:it.date||''})});
try{ms.length=0;next.forEach(function(m){ms.push(m)});saveMs();renderMs()}catch(e){}}
/* feed */
function rowHtml(icon,title,desc,time){return '<div class="feed-icon">'+icon+'</div><div class="feed-details"><h4>'+esc(title)+'</h4><p>'+desc+'</p></div><div class="feed-time">'+esc(time)+'</div>'}
function evTitle(e){var t=T();if(e.type==='car')return t.evCar;if(e.type==='day')return t.evDay;if(e.type==='ms')return (typeof msText!=='undefined'?msText().activity:t.msDone);return e.text||''}
function evDesc(e){var t=T();var parts=[];if(e.type==='ms'){var nm=e.mt||(e.mid!=null&&typeof msText!=='undefined'?(msText().defaults[e.mid]||''):'');if(nm)parts.push(nm);if(e.date)parts.push((typeof msText!=='undefined'?msText().activityDate+' ':'')+(typeof formatMsDate!=='undefined'?formatMsDate(e.date):e.date))}
if(e.extra)parts.push(e.extra);parts.push(t.byX+(decName(e.by).name||e.by||''));return esc(parts.join(' • '))}
function evTime(e){var d=new Date(e.at);var today=new Date();var same=d.toDateString()===today.toDateString();var hh=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');return same?hh:d.toLocaleDateString(lang(),{day:'numeric',month:'short'})+' '+hh}
function renderFeed(){var feed=el('feedList');if(!feed)return;if(!S.fam)return;feed.innerHTML='';var seen={};S.events.forEach(function(e){seen[e.id]=1});
localEvents().slice().reverse().forEach(function(e){if(seen[e.id])return;var d=document.createElement('div');d.className='feed-item bb-pending';d.setAttribute('data-bblocal','1');d.innerHTML=rowHtml(actIcon(e.type),evTitle(e),evDesc(e)+' · '+esc(T().pendingLocal),evTime(e));feed.appendChild(d)});
S.events.forEach(function(e){var d=document.createElement('div');d.className='feed-item bb-sync-item'+(e._pending?' bb-pending':'');d.innerHTML=rowHtml(actIcon(e.type),evTitle(e),evDesc(e),evTime(e));feed.appendChild(d)});}
function localEvents(){try{return JSON.parse(localStorage.getItem('bbEvents'))||[]}catch(e){return[]}}
function pushLocalEvent(e){e._lfam=S.fam||'';var ev=localEvents();ev.push(e);if(ev.length>60)ev=ev.slice(-60);try{localStorage.setItem('bbEvents',JSON.stringify(ev))}catch(e2){}}
function renderLocalEvents(){var feed=el('feedList');if(!feed||S.fam)return;feed.querySelectorAll('[data-bblocal]').forEach(function(n){n.remove()});localEvents().slice().reverse().forEach(function(e){var d=document.createElement('div');d.className='feed-item';d.setAttribute('data-bblocal','1');d.innerHTML=rowHtml(actIcon(e.type),evTitle(e),evDesc(e),evTime(e));feed.insertBefore(d,feed.firstChild)})}
function pushEvent(e){e.at=Date.now();e.by=encName(S.name)||'';e.id='e_'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);if(S.fam&&S.inited){BBSync.addEvent(e.id,stripEv(e)).then(function(){if(window.BBPush)BBPush.notify(e)}).catch(function(){})}else{pushLocalEvent(e);renderLocalEvents();renderFeed()}
toast(S.fam?T().saved:T().savedLocal);setChip(true)}
window.BBEv={push:pushEvent,list:function(){return S.fam?S.events.slice():localEvents().slice().reverse()},remove:function(id){if(S.fam&&S.inited)return BBSync.removeEvent(id);var ev=localEvents().filter(function(x){return x.id!==id});try{localStorage.setItem('bbEvents',JSON.stringify(ev))}catch(e){}renderLocalEvents();return Promise.resolve()},name:function(){return encName(S.name)||''}};
/* wrappers over original functions */
var _triggerEvent=window.triggerEvent;
window.triggerEvent=function(type){var isCar=type==='car_exit';pushEvent({type:isCar?'car':'day',text:isCar?T().evCar:T().evDay});var btn=el(isCar?'btn-car':'btn-day');if(btn){btn.classList.add('bb-flash');setTimeout(function(){btn.classList.remove('bb-flash')},1400)}};
var _openModal=window.openModal;
window.openModal=function(type){window.__bbActType=type;_openModal(type)};
var _saveActivity=window.saveActivity;
window.saveActivity=function(){var detail=(el('actionDetail')||{}).value||'';var type=window.__bbActType||'';var side='';if(type==='nursing'&&el('sideGroup')&&el('sideGroup').style.display!=='none'){side=(el('nursingSide')||{}).value||''}
var extra=[side,detail].filter(Boolean).join(' • ');pushEvent({type:type||'activity',text:actLabel(type)||detail||'✨',extra:extra});if(el('actionDetail'))el('actionDetail').value='';closeModal()};
var _saveMsDate=window.saveMsDate;
window.saveMsDate=function(){var idx=msEditingIndex,mode=msDateMode;var before=idx!=null?{d:ms[idx].d,date:ms[idx].date}:null;_saveMsDate();if(!S.fam||!S.inited||idx==null)return;var m=ms[idx];BBSync.setMilestone(msKey(m),msDoc(m)).catch(function(){});
if(m.d&&(!before.d||before.date!==m.date)){var e={type:'ms',mkey:msKey(m),date:m.date,at:Date.now(),by:encName(S.name)||''};if(m.id!=null)e.mid=m.id;else e.mt=m.t;BBSync.addEvent('ms_'+e.mkey,e).then(function(){if(window.BBPush)BBPush.notify(e)}).catch(function(){});toast(T().saved);setChip(true)}};
var _unmarkMs=window.unmarkMs;
window.unmarkMs=function(index){var key=msKey(ms[index]);_unmarkMs(index);if(S.fam&&S.inited){BBSync.removeMilestone(key).catch(function(){});BBSync.removeEvent('ms_'+key).catch(function(){})}};
var _addMs=window.addMs;
window.addMs=function(){_addMs();if(S.fam&&S.inited){var m=ms[ms.length-1];if(m)BBSync.setMilestone(msKey(m),msDoc(m)).catch(function(){})}};
/* baby profile */
var PROF=null;try{PROF=JSON.parse(localStorage.getItem('bbProfile'))}catch(e){}
var PI={
he:{onbT:'👶 ברוכה הבאה ל-BébéSync!',onbS:'לפני שמתחילים — ספרי לנו מי התינוק. הפרטים יסונכרנו עם כל המשפחה.',pName:'שם התינוק/ת',pBoy:'בן 👦',pGirl:'בת 👧',pBirth:'תאריך לידה',pPlace:'מקום / גן (לא חובה)',pAll:'אלרגיות (חובה)',pAllNone:'אין אלרגיות ✔️',pAllHas:'יש אלרגיות ⚠️',pAllPh:'למשל: בוטנים, חלבון חלב…',pNotes:'הערות (לא חובה)',pSave:'שמירה והתחלה',pLater:'אולי אחר כך',pNeed:'חסרים שם, מין, תאריך לידה או אלרגיות',pSaved:'✓ הפרופיל נשמר',editT:'✏️ פרטי התינוק',msHead:'🌟 אבני הדרך של ',sonOf:'בן',dauOf:'בת',monthsW:'חודשים',yearsW:'שנים',andW:'ו-'},
en:{onbT:'👶 Welcome to BébéSync!',onbS:'Before we start — tell us about the baby. Details sync with the whole family.',pName:"Baby's name",pBoy:'Boy 👦',pGirl:'Girl 👧',pBirth:'Birth date',pPlace:'Place / daycare (optional)',pAll:'Allergies (required)',pAllNone:'No allergies ✔️',pAllHas:'Has allergies ⚠️',pAllPh:'e.g. peanuts, milk protein…',pNotes:'Notes (optional)',pSave:'Save and start',pLater:'Maybe later',pNeed:'Name, gender, birth date or allergies missing',pSaved:'✓ Profile saved',editT:'✏️ Baby details',msHead:'🌟 Milestones of ',sonOf:'',dauOf:'',monthsW:'months',yearsW:'years',andW:' '},
es:{onbT:'👶 ¡Bienvenida a BébéSync!',onbS:'Antes de empezar, cuéntanos sobre el bebé. Los datos se sincronizan con la familia.',pName:'Nombre del bebé',pBoy:'Niño 👦',pGirl:'Niña 👧',pBirth:'Fecha de nacimiento',pPlace:'Lugar / guardería (opcional)',pAll:'Alergias (obligatorio)',pAllNone:'Sin alergias ✔️',pAllHas:'Tiene alergias ⚠️',pAllPh:'ej. cacahuates, leche…',pNotes:'Notas (opcional)',pSave:'Guardar y empezar',pLater:'Quizás luego',pNeed:'Faltan nombre, sexo, fecha o alergias',pSaved:'✓ Perfil guardado',editT:'✏️ Datos del bebé',msHead:'🌟 Hitos de ',sonOf:'',dauOf:'',monthsW:'meses',yearsW:'años',andW:' '},
ar:{onbT:'👶 أهلاً بك في BébéSync!',onbS:'قبل أن نبدأ — أخبرينا عن الطفل. تتم مزامنة البيانات مع العائلة.',pName:'اسم الطفل/ة',pBoy:'ولد 👦',pGirl:'بنت 👧',pBirth:'تاريخ الولادة',pPlace:'المكان / الحضانة (اختياري)',pAll:'الحساسية (إلزامي)',pAllNone:'لا توجد حساسية ✔️',pAllHas:'لديه حساسية ⚠️',pAllPh:'مثال: فول سوداني، حليب…',pNotes:'ملاحظات (اختياري)',pSave:'حفظ والبدء',pLater:'لاحقاً',pNeed:'ينقص الاسم أو الجنس أو تاريخ الولادة أو الحساسية',pSaved:'✓ حُفظ الملف',editT:'✏️ بيانات الطفل',msHead:'🌟 مراحل ',sonOf:'ابن',dauOf:'ابنة',monthsW:'أشهر',yearsW:'سنوات',andW:'و-'},
ru:{onbT:'👶 Добро пожаловать в BébéSync!',onbS:'Сначала расскажите о малыше. Данные синхронизируются с семьёй.',pName:'Имя малыша',pBoy:'Мальчик 👦',pGirl:'Девочка 👧',pBirth:'Дата рождения',pPlace:'Место / сад (необязательно)',pAll:'Аллергии (обязательно)',pAllNone:'Нет аллергий ✔️',pAllHas:'Есть аллергии ⚠️',pAllPh:'напр. арахис, молоко…',pNotes:'Заметки (необязательно)',pSave:'Сохранить и начать',pLater:'Позже',pNeed:'Не хватает имени, пола, даты или аллергий',pSaved:'✓ Профиль сохранён',editT:'✏️ Данные малыша',msHead:'🌟 Этапы: ',sonOf:'',dauOf:'',monthsW:'мес.',yearsW:'г.',andW:' '},
fr:{onbT:'👶 Bienvenue sur BébéSync !',onbS:'Avant de commencer, parlez-nous du bébé. Les infos se synchronisent avec la famille.',pName:'Prénom du bébé',pBoy:'Garçon 👦',pGirl:'Fille 👧',pBirth:'Date de naissance',pPlace:'Lieu / crèche (facultatif)',pAll:'Allergies (obligatoire)',pAllNone:'Pas d’allergies ✔️',pAllHas:'A des allergies ⚠️',pAllPh:'ex. cacahuètes, lait…',pNotes:'Remarques (facultatif)',pSave:'Enregistrer et commencer',pLater:'Plus tard',pNeed:'Il manque le prénom, le sexe, la date ou les allergies',pSaved:'✓ Profil enregistré',editT:'✏️ Infos du bébé',msHead:'🌟 Étapes de ',sonOf:'',dauOf:'',monthsW:'mois',yearsW:'ans',andW:' '}};
function P(){var l=lang();return PI[l]||PI.he}
function monthsOld(b){var d=new Date(b+'T12:00:00');if(isNaN(d))return null;var n=new Date();var m=(n.getFullYear()-d.getFullYear())*12+(n.getMonth()-d.getMonth());if(n.getDate()<d.getDate())m--;return m<0?0:m}
function ageStr(){if(!PROF||!PROF.birth)return '';var m=monthsOld(PROF.birth);if(m==null)return '';var p=P();var a;if(m<24)a=m+' '+p.monthsW;else{var y=Math.floor(m/12),rm=m%12;a=y+' '+p.yearsW+(rm?' '+p.andW+rm+' '+p.monthsW:'')}
if(lang()==='he')return (PROF.gender==='girl'?p.dauOf:p.sonOf)+' '+a;return a}
var AL={
he:{unk:'עדיין לא נבדקו כל המאכלים · נבדקו {n} מתוך {m}',all:'נבדקו כל המאכלים ברשימה ({m} מתוך {m})',has:'⚠️ אלרגיות: ',title:'אלרגיות וטעימות',kn:'אלרגיות מוכרות',knPh:'למשל: בוטנים, חלבון חלב…',knSave:'שמירה',knClear:'אין אלרגיה רשומה',tl:'מאכלים שנבדקו ({n} מתוך {m})',tlSub:'לחצי על מאכל כדי לסמן שנבדק. לחיצה נוספת מבטלת.',tested:'נבדק ✓',tag:'טעימה נרשמה ביומן',note:'רישום בלבד, לא ייעוץ רפואי. בכל שאלה יש לפנות לרופא/ה.',saved:'✓ נשמר',close:'סגירה'},
en:{unk:'Not all foods tested yet · {n} of {m} tested',all:'All listed foods tested ({m} of {m})',has:'⚠️ Allergies: ',title:'Allergies and tastings',kn:'Known allergies',knPh:'e.g. peanuts, milk protein…',knSave:'Save',knClear:'No allergy recorded',tl:'Foods tested ({n} of {m})',tlSub:'Tap a food to mark it as tested. Tap again to undo.',tested:'Tested ✓',tag:'Tasting logged',note:'A record only, not medical advice. Ask your doctor with any question.',saved:'✓ Saved',close:'Close'},
es:{unk:'Aún no se han probado todos los alimentos · {n} de {m} probados',all:'Todos los alimentos de la lista probados ({m} de {m})',has:'⚠️ Alergias: ',title:'Alergias y pruebas',kn:'Alergias conocidas',knPh:'ej. cacahuetes, leche…',knSave:'Guardar',knClear:'Sin alergia registrada',tl:'Alimentos probados ({n} de {m})',tlSub:'Toca un alimento para marcarlo como probado. Toca otra vez para deshacer.',tested:'Probado ✓',tag:'Prueba registrada',note:'Solo un registro, no es consejo médico. Consulta a tu médico ante cualquier duda.',saved:'✓ Guardado',close:'Cerrar'},
ar:{unk:'لم تُجرَّب كل الأطعمة بعد · جُرّب {n} من {m}',all:'جُرّبت كل الأطعمة في القائمة ({m} من {m})',has:'⚠️ حساسية: ',title:'الحساسية والتذوق',kn:'الحساسية المعروفة',knPh:'مثال: فول سوداني، حليب…',knSave:'حفظ',knClear:'لا توجد حساسية مسجلة',tl:'الأطعمة المجرّبة ({n} من {m})',tlSub:'اضغطي على طعام لتحديده كمجرَّب. اضغطي مرة أخرى للتراجع.',tested:'جُرّب ✓',tag:'سُجّل التذوق',note:'تسجيل فقط وليس نصيحة طبية. استشيري الطبيب عند أي سؤال.',saved:'✓ حُفظ',close:'إغلاق'},
ru:{unk:'Не все продукты ещё пробовали · {n} из {m}',all:'Все продукты из списка пробовали ({m} из {m})',has:'⚠️ Аллергии: ',title:'Аллергии и прикорм',kn:'Известные аллергии',knPh:'напр. арахис, молоко…',knSave:'Сохранить',knClear:'Аллергия не записана',tl:'Опробованные продукты ({n} из {m})',tlSub:'Нажмите на продукт, чтобы отметить его как опробованный. Повторное нажатие отменяет.',tested:'Пробовали ✓',tag:'Проба записана',note:'Только запись, не медицинский совет. С вопросами обращайтесь к врачу.',saved:'✓ Сохранено',close:'Закрыть'},
fr:{unk:'Tous les aliments ne sont pas encore testés · {n} sur {m} testés',all:'Tous les aliments de la liste testés ({m} sur {m})',has:'⚠️ Allergies : ',title:'Allergies et dégustations',kn:'Allergies connues',knPh:'ex. cacahuètes, lait…',knSave:'Enregistrer',knClear:'Aucune allergie notée',tl:'Aliments testés ({n} sur {m})',tlSub:'Touchez un aliment pour le marquer comme testé. Touchez encore pour annuler.',tested:'Testé ✓',tag:'Dégustation notée',note:'Simple suivi, pas un avis médical. Demandez à votre médecin en cas de question.',saved:'✓ Enregistré',close:'Fermer'}};
function AT(){return AL[lang()]||AL.he}
function afill(s,n,m){return s.replace(/\{n\}/g,n).replace(/\{m\}/g,m)}
function foodsList(){var Q=window.BBQ||{};var cur=(Q[lang()]||Q.he||{}).foods||[];return cur}
/* tasting events that match a food (any language) */
function tastedMap(){var Q=window.BBQ||{},cur=foodsList(),out={};var evs=(window.BBEv&&BBEv.list())||[];
var names=cur.map(function(_,i){var a=[];Object.keys(Q).forEach(function(l){var f=Q[l]&&Q[l].foods&&Q[l].foods[i];if(f)a.push(String(f).toLowerCase())});return a});
evs.forEach(function(e){if(!e||e.type!=='tasting'||!e.extra)return;var parts=String(e.extra).split(' • ').map(function(x){return x.trim().toLowerCase()});
names.forEach(function(a,i){if(a.some(function(nm){return parts.indexOf(nm)>=0})){(out[i]=out[i]||[]).push(e)}})});return out}
function tastedCount(){var m=tastedMap();return Object.keys(m).length}
function renderBanner(){var host=document.querySelector('#appTab .card');if(!host)return;var b=el('bbAllergy');
if(!PROF||!PROF.allergies){if(b)b.remove();return}
var a=AT(),none=PROF.allergies==='NONE',m=foodsList().length,n=tastedCount();
if(!b){b=document.createElement('div');b.id='bbAllergy';b.setAttribute('role','button');b.tabIndex=0;b.onclick=openAllergyModal;b.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openAllergyModal()}};host.parentNode.insertBefore(b,host.nextSibling)}
var chev=(lang()==='he'||lang()==='ar')?'‹':'›';
b.className='bb-allergy '+(none?'none':'has');
b.innerHTML='<span class="bb-al-t">'+esc(none?(m&&n>=m?afill(a.all,n,m):afill(a.unk,n,m)):a.has+PROF.allergies)+'</span><span class="bb-al-c" aria-hidden="true">'+chev+'</span>'}
function saveAllergies(val){var v=(val||'').trim();if(!PROF){return false}
PROF.allergies=v||'NONE';PROF.at=Date.now();try{localStorage.setItem('bbProfile',JSON.stringify(PROF))}catch(e){}
if(S.fam&&S.inited&&PROF.name&&PROF.gender&&PROF.birth)BBSync.setBaby(PROF).catch(function(){});renderBanner();return true}
function openAllergyModal(){var d=el('bbAlModal');if(!d){d=document.createElement('div');d.id='bbAlModal';d.className='modal';document.body.appendChild(d);
d.addEventListener('click',function(e){if(e.target===d)d.style.display='none'})}
d.style.display='flex';renderAllergyModal(true)}
function renderAllergyModal(full){var d=el('bbAlModal');if(!d||d.style.display!=='flex')return;var a=AT(),fl=foodsList(),tm=tastedMap(),n=Object.keys(tm).length,m=fl.length;
var has=PROF&&PROF.allergies&&PROF.allergies!=='NONE';
var rtl=(lang()==='he'||lang()==='ar');
if(full||!el('alKn')){
d.innerHTML='<div class="modal-content bb-fam" dir="'+(rtl?'rtl':'ltr')+'"><div class="modal-header"><h3>'+esc(a.title)+'</h3><button class="close-btn" id="alX">✕</button></div>'
+'<label class="bb-lbl">'+esc(a.kn)+'</label><input id="alKn" class="bb-inp" maxlength="200" placeholder="'+esc(a.knPh)+'" value="'+esc(has?PROF.allergies:'')+'">'
+'<div class="bb-gender"><button class="btn-submit" id="alSave" type="button">'+esc(a.knSave)+'</button><button class="btn-submit bb-sec" id="alNone" type="button">'+esc(a.knClear)+'</button></div>'
+'<label class="bb-lbl" id="alTl"></label><div class="bb-al-sub">'+esc(a.tlSub)+'</div><div id="alFoods" class="bb-al-foods"></div>'
+'<div class="bb-al-note">'+esc(a.note)+'</div></div>';
el('alX').onclick=function(){d.style.display='none'};
el('alSave').onclick=function(){if(saveAllergies(el('alKn').value)){toast(a.saved)}};
el('alNone').onclick=function(){el('alKn').value='';if(saveAllergies('')){toast(a.saved)}}}
el('alTl').textContent=afill(a.tl,n,m);
var h='';fl.forEach(function(f,i){var on=!!tm[i];h+='<button type="button" class="bb-al-f'+(on?' on':'')+'" data-i="'+i+'" aria-pressed="'+(on?'true':'false')+'"><span>'+esc(f)+'</span>'+(on?'<small>'+esc(a.tested)+'</small>':'')+'</button>'});
var box=el('alFoods');box.innerHTML=h;
Array.prototype.forEach.call(box.querySelectorAll('.bb-al-f'),function(btn){btn.onclick=function(){var i=+btn.getAttribute('data-i'),cur=tastedMap()[i];
if(cur&&cur.length){cur.forEach(function(e){BBEv.remove(e.id)})}else{var tr=(typeof translations!=='undefined'&&translations[lang()])||{};pushEvent({type:'tasting',text:tr.actTasting||'Tasting',extra:fl[i]})}
setTimeout(function(){renderAllergyModal(false);renderBanner()},200);setTimeout(function(){renderAllergyModal(false);renderBanner()},1300)}})}
setInterval(function(){try{renderBanner();renderAllergyModal(false)}catch(e){}},4000);
function applyProfile(){renderBanner();if(!PROF||!PROF.name)return;var h=el('babyName');if(h){h.textContent=PROF.name;try{injectEdit()}catch(e){}}var ag=el('babyAge');if(ag)ag.textContent=[ageStr(),PROF.place].filter(Boolean).join(' • ');var mh=el('msHeading');if(mh)mh.textContent=P().msHead+PROF.name}
function openProfModal(first){var p=P();var d=el('bbProfModal');if(!d){d=document.createElement('div');d.id='bbProfModal';d.className='modal';document.body.appendChild(d)}
var allIsNone=PROF&&PROF.allergies==='NONE',allHas=PROF&&PROF.allergies&&PROF.allergies!=='NONE';
d.innerHTML='<div class="modal-content bb-fam"><div class="modal-header"><h3>'+esc(first?p.onbT:p.editT)+'</h3><button class="close-btn" id="bbProfX">✕</button></div>'
+(first?'<p class="bb-fam-sub">'+esc(p.onbS)+'</p>':'')
+'<label class="bb-lbl">'+esc(p.pName)+' *</label><input id="bpName" class="bb-inp" maxlength="60" value="'+esc(PROF&&PROF.name||'')+'">'
+'<label class="bb-lbl"></label><div class="bb-gender"><button class="btn-submit bb-sec" id="bpBoy" type="button">'+esc(p.pBoy)+'</button><button class="btn-submit bb-sec" id="bpGirl" type="button">'+esc(p.pGirl)+'</button></div>'
+'<label class="bb-lbl">'+esc(p.pBirth)+' *</label><input id="bpBirth" type="date" class="bb-inp" dir="ltr" value="'+esc(PROF&&PROF.birth||'')+'">'
+'<label class="bb-lbl">'+esc(p.pAll)+'</label><div class="bb-gender"><button class="btn-submit bb-sec" id="bpAllNone" type="button">'+esc(p.pAllNone)+'</button><button class="btn-submit bb-sec" id="bpAllHas" type="button">'+esc(p.pAllHas)+'</button></div>'
+'<input id="bpAllText" class="bb-inp" style="display:none;margin-top:8px" maxlength="200" placeholder="'+esc(p.pAllPh)+'" value="'+esc(allHas?PROF.allergies:'')+'">'
+'<label class="bb-lbl">'+esc(p.pPlace)+'</label><input id="bpPlace" class="bb-inp" maxlength="80" value="'+esc(PROF&&PROF.place||'')+'">'
+'<label class="bb-lbl">'+esc(p.pNotes)+'</label><textarea id="bpNotes" class="bb-inp" maxlength="300">'+esc(PROF&&PROF.notes||'')+'</textarea>'
+'<button class="btn-submit" id="bpSave">'+esc(p.pSave)+'</button>'
+(first?'<button class="bb-leave" id="bpLater">'+esc(p.pLater)+'</button>':'')+'</div>';
d.style.display='flex';
var g=(PROF&&PROF.gender)||'';var allM=allIsNone?'none':(allHas?'has':'');
function markBtn(id,on){var e=el(id);e.classList.toggle('on',!!on);e.setAttribute('aria-pressed',on?'true':'false')}
function markAll(){markBtn('bpAllNone',allM==='none');markBtn('bpAllHas',allM==='has');el('bpAllText').style.display=allM==='has'?'block':'none'}
el('bpBoy').onclick=function(){g='boy';markBtn('bpBoy',true);markBtn('bpGirl',false)};
el('bpGirl').onclick=function(){g='girl';markBtn('bpGirl',true);markBtn('bpBoy',false)};
el('bpAllNone').onclick=function(){allM='none';markAll()};
el('bpAllHas').onclick=function(){allM='has';markAll();el('bpAllText').focus()};
markBtn('bpBoy',g==='boy');markBtn('bpGirl',g==='girl');markAll();
el('bbProfX').onclick=function(){d.style.display='none'};
if(el('bpLater'))el('bpLater').onclick=function(){try{localStorage.setItem('bbProfileSkip','1')}catch(e){};d.style.display='none'};
el('bpSave').onclick=function(){var name=el('bpName').value.trim(),birth=el('bpBirth').value;
var allergies=allM==='none'?'NONE':(allM==='has'?el('bpAllText').value.trim():'');
if(!name||!g||!birth||!allergies){toast(p.pNeed);return}
PROF={name:name,gender:g,birth:birth,place:el('bpPlace').value.trim(),allergies:allergies,notes:el('bpNotes').value.trim(),at:Date.now()};
try{localStorage.setItem('bbProfile',JSON.stringify(PROF));localStorage.setItem('bbProfileSkip','1')}catch(e){}
applyProfile();d.style.display='none';toast(p.pSaved);
if(S.fam&&S.inited)BBSync.setBaby(PROF).catch(function(){})}}
/* boot */
function injectChip(){var badge=document.querySelector('.sync-badge');if(!badge)return;
if(!el('bbAddPerson')){var b=document.createElement('button');b.id='bbAddPerson';b.className='bb-add';b.type='button';b.textContent='➕';b.onclick=function(e){e.stopPropagation();openFamModal()};badge.appendChild(b)}
badge.addEventListener('click',openFamModal)}
function injectEdit(){var bi=document.querySelector('.baby-info h2');if(!bi||el('bbEditProf'))return;var b=document.createElement('button');b.id='bbEditProf';b.className='bb-edit';b.type='button';b.textContent='✏️';b.onclick=function(){openProfModal(false)};bi.appendChild(b)}
var _applyMsLanguage=window.applyMsLanguage;
if(_applyMsLanguage)window.applyMsLanguage=function(){_applyMsLanguage();localizeWidgets();injectEdit();applyProfile();setChip();if(S.fam)renderFeed();else renderLocalEvents()};
var WTXT={he:['עוד 20 דקות!','בטטה, גזר, אבוקדו'],en:['In 20 min!','Sweet potato, carrot, avocado'],es:['¡En 20 min!','Batata, zanahoria, aguacate'],ar:['بعد 20 دقيقة!','بطاطا حلوة، جزر، أفوكادو'],ru:['Через 20 мин!','Батат, морковь, авокадо'],fr:['Dans 20 min !','Patate douce, carotte, avocat']};
function localizeWidgets(){var w=WTXT[lang()]||WTXT.he;var a=el('nextFeedTime'),b=el('w-tast-val');if(a)a.textContent=w[0];if(b)b.textContent=w[1]}
function boot(){localizeWidgets();injectEdit();applyProfile();setChip();renderLocalEvents();
var ls=el('langSelect');if(ls)ls.addEventListener('change',function(){setTimeout(function(){if(window.BBPush)BBPush.refresh();localizeWidgets();injectEdit();setChip();applyProfile();if(S.fam)renderFeed();else renderLocalEvents()},50)});
var m=location.hash.match(/#join=([A-Za-z0-9-]+)/);
if(m){if(S.name){doJoin(m[1])}else{openFamModal();var c=el('bbCode');if(c)c.value=m[1]}}
/* Reconnect at boot when a family is set. If Firebase init never settles (a hung auth on
   the device), stop showing "connecting" after 15s and show the honest offline state;
   a fresh app start retries from scratch, and returning to the app while offline reloads
   once (10-minute cooldown) so a transient hang heals itself. */
function bootConnect(){S.state='connecting';setChip();renderFeed();var to=setTimeout(function(){if(S.state==='connecting'){S.state='offline';setChip()}},15000);ensureInit().then(function(){clearTimeout(to);BBSync.start(S.fam);S.state='live';setChip();migrateLocalSafe()}).catch(function(){clearTimeout(to);S.state='offline';setChip()})}
if(S.fam)bootConnect();
document.addEventListener('visibilitychange',function(){if(document.hidden||!S.fam||S.state!=='offline')return;var last=0;try{last=Number(sessionStorage.getItem('bbVisReload')||0)}catch(e){}if(Date.now()-last<600000)return;try{sessionStorage.setItem('bbVisReload',String(Date.now()))}catch(e){}location.reload()});
if(!PROF&&!m&&!localStorage.getItem('bbProfileSkip'))setTimeout(function(){openProfModal(true)},600)}
window.__bbPushCtx=function(){return {fam:S.fam,name:decName(encName(S.name)).name||S.name,inited:S.inited}};
window.__bbExportData=function(){return {prof:PROF,fam:!!S.fam,events:(S.fam?S.events:localEvents()).filter(function(e){return !e._pending||true}).map(function(e){return {type:e.type,text:e.text||'',extra:e.extra||'',at:e.at,by:decName(e.by).name||'',mt:e.mt||'',mid:e.mid,date:e.date||''}})}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
