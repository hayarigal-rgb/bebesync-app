/* BébéSync notifications: opt-in Web Push so family members see what was logged and by whom. */
(function(){
"use strict";
var CFG=window.BB_PUSH||{};
var TX={
he:{title:'🔔 התראות',lead:'קבלי התראה כשמישהו מהמשפחה מתעד משהו (הגעה לגן, אוכל, שינה ועוד).',on:'התראות פעילות במכשיר זה',enable:'הפעלת התראות',disable:'כיבוי התראות',blocked:'ההתראות חסומות בהגדרות המכשיר או הדפדפן.',unsup:'המכשיר או הדפדפן לא תומכים בהתראות.',ios:'באייפון: קודם "הוסף למסך הבית", ואז פתחי את האפליקציה משם והפעילי התראות.',err:'לא הצלחנו להפעיל. נסי שוב.',noCfg:'ההתראות עדיין לא זמינות.'},
en:{title:'🔔 Notifications',lead:'Get a notification when a family member logs something (arrived at daycare, feeding, sleep and more).',on:'Notifications are on for this device',enable:'Turn on notifications',disable:'Turn off notifications',blocked:'Notifications are blocked in your device or browser settings.',unsup:'This device or browser does not support notifications.',ios:'On iPhone: first "Add to Home Screen", then open the app from there and turn on notifications.',err:'Could not turn on. Please try again.',noCfg:'Notifications are not available yet.'},
es:{title:'🔔 Notificaciones',lead:'Recibe un aviso cuando alguien de la familia registre algo (llegada a la guardería, comida, sueño y más).',on:'Notificaciones activas en este dispositivo',enable:'Activar notificaciones',disable:'Desactivar notificaciones',blocked:'Las notificaciones están bloqueadas en los ajustes del dispositivo o navegador.',unsup:'Este dispositivo o navegador no admite notificaciones.',ios:'En iPhone: primero «Añadir a pantalla de inicio», luego abre la app desde ahí y activa las notificaciones.',err:'No se pudo activar. Inténtalo de nuevo.',noCfg:'Las notificaciones aún no están disponibles.'},
ar:{title:'🔔 الإشعارات',lead:'احصلي على إشعار عندما يسجّل أحد أفراد العائلة شيئاً (الوصول إلى الحضانة، الأكل، النوم وغيرها).',on:'الإشعارات مفعّلة على هذا الجهاز',enable:'تفعيل الإشعارات',disable:'إيقاف الإشعارات',blocked:'الإشعارات محظورة في إعدادات الجهاز أو المتصفح.',unsup:'هذا الجهاز أو المتصفح لا يدعم الإشعارات.',ios:'على الآيفون: أضيفي التطبيق أولاً إلى الشاشة الرئيسية، ثم افتحيه من هناك وفعّلي الإشعارات.',err:'تعذر التفعيل. حاولي مرة أخرى.',noCfg:'الإشعارات غير متاحة بعد.'},
ru:{title:'🔔 Уведомления',lead:'Получайте уведомление, когда кто-то из семьи что-то записывает (приехали в сад, кормление, сон и др.).',on:'Уведомления включены на этом устройстве',enable:'Включить уведомления',disable:'Выключить уведомления',blocked:'Уведомления заблокированы в настройках устройства или браузера.',unsup:'Это устройство или браузер не поддерживает уведомления.',ios:'На iPhone: сначала «На экран Домой», затем откройте приложение оттуда и включите уведомления.',err:'Не удалось включить. Попробуйте ещё раз.',noCfg:'Уведомления пока недоступны.'},
fr:{title:'🔔 Notifications',lead:'Recevez une notification quand un membre de la famille note quelque chose (arrivée à la crèche, repas, sommeil, etc.).',on:'Notifications activées sur cet appareil',enable:'Activer les notifications',disable:'Désactiver les notifications',blocked:'Les notifications sont bloquées dans les réglages de l’appareil ou du navigateur.',unsup:'Cet appareil ou navigateur ne prend pas en charge les notifications.',ios:'Sur iPhone : d’abord « Sur l’écran d’accueil », puis ouvrez l’app depuis là et activez les notifications.',err:'Impossible d’activer. Réessayez.',noCfg:'Les notifications ne sont pas encore disponibles.'}};
function L(){var l=(document.getElementById('langSelect')||{}).value||'he';return TX[l]?l:'he'}
function T(){return TX[L()]}
function ctx(){return (window.__bbPushCtx&&window.__bbPushCtx())||{}}
function supported(){return !!(window.isSecureContext&&'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window)}
function isIos(){return /iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)}
function standalone(){return window.navigator.standalone===true||(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)}
function u8(b64){b64=b64.replace(/-/g,'+').replace(/_/g,'/');while(b64.length%4)b64+='=';var s=atob(b64),o=new Uint8Array(s.length);for(var i=0;i<s.length;i++)o[i]=s.charCodeAt(i);return o}
function wanted(){try{return localStorage.getItem('bbPush')==='1'}catch(e){return false}}
function setWanted(v){try{if(v)localStorage.setItem('bbPush','1');else localStorage.removeItem('bbPush')}catch(e){}}
function getSub(){return navigator.serviceWorker.ready.then(function(r){return r.pushManager.getSubscription()})}
function saveSub(sub){return BBSync.setPush(JSON.stringify(sub.toJSON()),L())}
function enable(){
  if(!CFG.url||!CFG.key)return Promise.reject(new Error('nocfg'));
  return Notification.requestPermission().then(function(p){
    if(p!=='granted')throw new Error('denied');
    return navigator.serviceWorker.ready}).then(function(reg){
    return reg.pushManager.getSubscription().then(function(s){return s||reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(CFG.key)})})
  }).then(function(sub){return saveSub(sub)}).then(function(){setWanted(true)});
}
function disable(){setWanted(false);var p=Promise.resolve();try{p=BBSync.removePush()}catch(e){}return p.catch(function(){}).then(function(){return getSub()}).then(function(s){return s&&s.unsubscribe()}).catch(function(){})}
var api={
  mount:function(body){
    if(!body)return;var old=document.getElementById('bbPushBox');if(old)old.remove();
    var t=T(),box=document.createElement('div');box.id='bbPushBox';box.className='bb-pushbox';
    var leave=document.getElementById('bbLeave');
    function put(){if(leave&&leave.parentNode)leave.parentNode.insertBefore(box,leave);else body.appendChild(box)}
    function draw(msg,state){
      var h='<div class="bb-lbl">'+t.title+'</div><p class="bb-fam-sub" style="margin:4px 0 8px">'+(msg||t.lead)+'</p>';
      if(state==='on')h+='<button class="btn-submit bb-sec" id="bbPushOff" type="button">'+t.disable+'</button>';
      else if(state==='can')h+='<button class="btn-submit" id="bbPushOn" type="button">'+t.enable+'</button>';
      box.innerHTML=h;
      var on=document.getElementById('bbPushOn'),off=document.getElementById('bbPushOff');
      if(on)on.onclick=function(){on.disabled=true;enable().then(function(){draw(t.on,'on')}).catch(function(e){var m=String(e&&e.message);draw(m==='denied'?t.blocked:(m==='nocfg'?t.noCfg:t.err),m==='denied'||m==='nocfg'?'':'can')})};
      if(off)off.onclick=function(){off.disabled=true;disable().then(function(){draw(null,'can')})};
    }
    put();
    if(!supported()){draw(isIos()&&!standalone()?t.ios:t.unsup,'');return}
    if(isIos()&&!standalone()){draw(t.ios,'');return}
    if(Notification.permission==='denied'){draw(t.blocked,'');return}
    if(!CFG.url||!CFG.key){draw(t.noCfg,'');return}
    getSub().then(function(s){if(s&&wanted()&&Notification.permission==='granted')draw(t.on,'on');else draw(null,'can')}).catch(function(){draw(null,'can')})
  },
  off:function(){return disable()},
  /* keep the stored language and subscription fresh */
  refresh:function(){if(!supported()||!CFG.url||!wanted()||Notification.permission!=='granted')return;var c=ctx();if(!c.fam||!c.inited)return;getSub().then(function(s){if(s)return saveSub(s)}).catch(function(){})},
  notify:function(e){
    if(!CFG.url||!e)return;var c=ctx();if(!c.fam)return;if(Date.now()-(e.at||0)>2*3600*1000)return;
    var type=e.type;var note='';if(['nursing','bottle','tasting','diaper','sleep','pump'].indexOf(type)>=0)note=e.extra||'';else if(type!=='car'&&type!=='day'&&type!=='ms'){type='activity';note=e.text||e.extra||''}
    BBSync.getToken().then(function(tok){if(!tok)return;
      return fetch(CFG.url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({fam:c.fam,token:tok,type:type,by:c.name||'',note:note}),keepalive:true})}).catch(function(){})
  }
};
window.BBPush=api;
var tries=0;var iv=setInterval(function(){tries++;if(ctx().inited){clearInterval(iv);api.refresh()}else if(tries>40)clearInterval(iv)},500);
})();
