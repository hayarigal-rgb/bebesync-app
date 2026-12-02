/* BébéSync v8: founder section and step-by-step guide in 6 languages. */
(function () {
  var F = {
    he: {
      name: 'בתיה היערי',
      sub: 'מייסדת BébéSync • מנהלת חינוך לגיל הרך',
      alt: 'בתיה היערי, מייסדת BébéSync',
      body: '<p>שלום, אני בתיה, אמא למשפחה גדולה ועמוסה ומנהלת חינוך לגיל הרך.</p><p>BébéSync נולד מתוך היום־יום בבית עם תינוק חדש. רצינו שכולם, אמא, אבא, סבתא והמטפלת, יידעו מה קורה איתו בלי להתקשר ולשאול "מתי הוא אכל?" או "האם הוא הגיע לגן?".</p><p>בניתי את האפליקציה כדי שכל מי שמטפל בתינוק יהיה מסונכרן בלייב, וכדי שלהורים יהיה קצת יותר שקט. אשמח לשמוע מה עוזר לכם ומה חסר.</p>'
    },
    en: {
      name: 'Batia Hayari',
      sub: 'Founder of BébéSync • Early Childhood Education Manager',
      alt: 'Batia Hayari, founder of BébéSync',
      body: '<p>Hi, I am Batia, a mom in a big, busy family and an early childhood education manager.</p><p>BébéSync was born from everyday life at home with a new baby. We wanted everyone, mom, dad, grandma and the caregiver, to know what is going on without calling to ask "when did he eat?" or "did he get to daycare?".</p><p>I built the app so that everyone who cares for the baby stays in sync, live, and so parents can have a little more peace of mind. I would love to hear what helps you and what is missing.</p>'
    },
    es: {
      name: 'Batia Hayari',
      sub: 'Fundadora de BébéSync • Directora de educación infantil',
      alt: 'Batia Hayari, fundadora de BébéSync',
      body: '<p>Hola, soy Batia, mamá de una familia grande y muy activa y directora de educación infantil.</p><p>BébéSync nació de la vida diaria en casa con un bebé recién nacido. Queríamos que todos, mamá, papá, la abuela y la cuidadora, supieran cómo está el bebé sin llamar para preguntar «¿cuándo comió?» o «¿llegó a la guardería?».</p><p>Creé la app para que todos los que cuidan al bebé estén sincronizados en vivo y para que los padres tengan un poco más de tranquilidad. Me encantará saber qué te ayuda y qué falta.</p>'
    },
    ar: {
      name: 'Batia Hayari',
      sub: 'مؤسِّسة BébéSync • مديرة تعليم الطفولة المبكرة',
      alt: 'Batia Hayari، مؤسِّسة BébéSync',
      body: '<p>مرحباً، أنا باتيا، أمّ لعائلة كبيرة ومزدحمة ومديرة تعليم الطفولة المبكرة.</p><p>وُلد BébéSync من الحياة اليومية في البيت مع مولود جديد. أردنا أن يعرف الجميع، الأم والأب والجدة والمربية، ما يحدث مع الطفل دون أن يتصلوا ليسألوا «متى أكل؟» أو «هل وصل إلى الحضانة؟».</p><p>بنيت التطبيق ليبقى كل من يعتني بالطفل على اتصال مباشر، ولكي ينعم الأهل بقدر أكبر من الطمأنينة. يسعدني أن أسمع ما الذي يساعدكم وما الذي ينقص.</p>'
    },
    ru: {
      name: 'Batia Hayari',
      sub: 'Основатель BébéSync • Руководитель по дошкольному образованию',
      alt: 'Batia Hayari, основатель BébéSync',
      body: '<p>Здравствуйте, я Батия, мама большой и очень занятой семьи и руководитель по дошкольному образованию.</p><p>BébéSync родился из повседневной жизни дома с новорождённым. Мы хотели, чтобы все, мама, папа, бабушка и няня, знали, как дела у малыша, и не звонили с вопросом «когда он ел?» или «он дошёл до садика?».</p><p>Я создала приложение, чтобы все, кто заботится о малыше, были на связи в реальном времени, а у родителей было чуть больше спокойствия. Буду рада услышать, что вам помогает и чего не хватает.</p>'
    },
    fr: {
      name: 'Batia Hayari',
      sub: 'Fondatrice de BébéSync • Responsable de l’éducation de la petite enfance',
      alt: 'Batia Hayari, fondatrice de BébéSync',
      body: '<p>Bonjour, je suis Batia, maman d’une grande famille bien remplie et responsable de l’éducation de la petite enfance.</p><p>BébéSync est né du quotidien à la maison avec un nouveau-né. Nous voulions que tout le monde, maman, papa, mamie et nounou, sache comment va bébé sans appeler pour demander « quand a-t-il mangé ? » ou « est-il arrivé à la crèche ? ».</p><p>J’ai créé l’application pour que tous ceux qui s’occupent du bébé soient synchronisés en direct, et pour que les parents aient un peu plus de tranquillité. Je serai ravie de savoir ce qui vous aide et ce qui manque.</p>'
    }
  };

  /* Guide: [heading, [steps...]] per section. Labels match the buttons in the app. */
  var G = {
    he: {
      title: 'מדריך שימוש מלא',
      intro: 'כל מה שצריך כדי להתחיל, צעד אחרי צעד.',
      s: [
        ['1. יצירת משפחה (פעם ראשונה)', ['לחצו על ➕ ליד שורת הסנכרון בראש המסך ("סנכרון משפחתי").', 'כתבו את השם שלכם, כפי שהמשפחה תראה אותו, ובחרו תפקיד (אמא, אבא, סבתא, סבא, מטפלת, אחר).', 'לחצו "יצירת סנכרון חדש למשפחה". נוצר קוד משפחה וקישור הזמנה.', 'בלי סנכרון האפליקציה עובדת רק במכשיר שלכם. עם סנכרון כל המשפחה רואה אותו יומן.']],
        ['2. הזמנת הורה נוסף, סבתא או מטפלת', ['פתחו את מסך "סנכרון משפחתי" (➕ ליד שורת הסנכרון).', 'לחצו "שיתוף קישור", "שליחה בוואטסאפ" או "העתקת קישור".', 'מי שפותח את הקישור כותב את שמו, בוחר תפקיד ולוחץ "הצטרפות".', 'שימו לב: הקישור והקוד נותנים גישה ליומן ולפרטי התינוק. שלחו אותם רק למי שבוטחים בו.']],
        ['3. הצטרפות עם קוד', ['פתחו את האפליקציה ולחצו ➕ ליד שורת הסנכרון.', 'כתבו את השם שלכם, הקלידו את הקוד בשדה "או הצטרפות עם קוד שקיבלת" ולחצו "הצטרפות".', 'אם מופיעה הודעה שהקוד לא נמצא, בדקו שהקלדתם אותו נכון (אותיות ומספרים, בלי רווחים).']],
        ['4. פרטי התינוק ואלרגיות', ['לחצו על ✏️ ליד שם התינוק.', 'כתבו שם, בחרו "בן" או "בת" ותאריך לידה.', 'באלרגיות בחרו "אין אלרגיות" או "יש אלרגיות" וכתבו אילו. זה שדה חובה.', 'לחצו "שמירה". בכל מכשיר של המשפחה יופיע באנר אלרגיות ברור, והפרטים נראים רק לבני המשפחה שהצטרפו.']],
        ['5. תיעוד מהיר', ['בחרו בתיעוד מהיר: הנקה, בקבוק, טעימות, החתלה, שינה או שאיבה.', 'בהנקה בחרו צד. בשאר הפעולות כתבו משך, כמות או פרטים (למשל "120 מ״ל" או "בטטה").', 'לחצו "שמור פעילות". הרשומה מופיעה ב"פעילויות אחרונות" אצל כולם, עם שם מי שתיעד.']],
        ['6. אבני דרך', ['עברו ללשונית "אבני דרך".', 'לחצו על העיגול ליד אבן דרך שהושגה ובחרו את התאריך (ברירת המחדל היא היום).', 'לשינוי תאריך לחצו על אבן הדרך שוב.', 'אפשר להוסיף אבן דרך משלכם בשדה "הוסיפי אבן דרך משלך".']],
        ['7. עדכוני רכב וגן', ['בכרטיס הסנכרון החכם לחצו "יצא מהרכב" או "הגיע לגן".', 'עדכון נשלח לכל המשפחה ומופיע בפעילויות האחרונות.', 'כרגע העדכון נשלח בלחיצה ידנית. זיהוי אוטומטי דרך Bluetooth עדיין לא פעיל.']],
        ['8. התקנה על מסך הבית', ['אייפון (Safari): לחצו על כפתור השיתוף (ריבוע עם חץ למעלה), גללו ובחרו "הוסף למסך הבית", ואז "הוסף".', 'אנדרואיד (Chrome): לחצו על תפריט ⋮ ובחרו "התקנת אפליקציה" או "הוספה למסך הבית".', 'אחרי ההתקנה אותו קישור נפתח כאפליקציה במסך מלא. ההתקנה בטלפון חדש דורשת להצטרף שוב עם קוד המשפחה.']],
        ['9. שפה ושימוש בלי אינטרנט', ['בחרו שפה בתפריט בראש המסך: עברית, אנגלית, ספרדית, ערבית, רוסית או צרפתית.', 'בלי אינטרנט התיעוד נשמר במכשיר ומסתנכרן לבד כשהחיבור חוזר.', 'התראות: במסך "סנכרון משפחתי" לחצו "הפעלת התראות". כשמישהו מהמשפחה מתעד משהו (הגעה לגן, אוכל, שינה, חיתול, אבן דרך או עדכון) תקבלו התראה עם שמו, בשפה שבחרתם. באייפון צריך קודם "הוסף למסך הבית" (iOS 16.4 ומעלה).']],
        ['10. Premium', ['BébéSync Premium עדיין לא פעיל. כרגע אין שום חיוב והאפליקציה לא אוספת פרטי תשלום.', 'התנאים המתוכננים (ניסיון חינם, תזכורת לפני חיוב וביטול בלחיצה) מופיעים תחת "מנוי ותנאים".', 'לחיצה על "הפק דוח מעקב יומי (PDF)" מתחת לרשימת הפעילויות פותחת דוח להדפסה עם פרטי התינוק/ת, כל מה שתועד (הנקות, בקבוקים, טעימות, חיתולים, שינה) ואבני דרך, ואז בוחרים "שמירה כ-PDF".']]
      ]
    },
    en: {
      title: 'Full user guide',
      intro: 'Everything you need to get started, step by step.',
      s: [
        ['1. Create a family (first time)', ['Tap ➕ next to the sync line at the top ("Family sync").', 'Type your name as the family will see it and pick your role (mom, dad, grandma, grandpa, babysitter, other).', 'Tap "Create a new family sync". You get a family code and an invite link.', 'Without sync the app works on your device only. With sync the whole family shares one log.']],
        ['2. Invite another parent, grandparent or caregiver', ['Open the "Family sync" screen (➕ next to the sync line).', 'Tap "Share link", "Send on WhatsApp" or "Copy link".', 'The person opens the link, types their name, picks a role and taps "Join".', 'Note: the link and code give access to the log and the baby details. Send them only to people you trust.']],
        ['3. Join with a code', ['Open the app and tap ➕ next to the sync line.', 'Type your name, enter the code under "Or join with a code you received" and tap "Join".', 'If you see "Code not found", check that you typed it exactly (letters and numbers, no spaces).']],
        ['4. Baby details and allergies', ['Tap ✏️ next to the baby name.', 'Enter a name, choose "Boy" or "Girl" and a birth date.', 'Under allergies choose "No allergies" or "Has allergies" and write which ones. This field is required.', 'Tap "Save". A clear allergy banner shows on every family device, and the details are visible only to family members who joined.']],
        ['5. Quick log', ['Under Quick Log tap Nursing, Bottle, Tastings, Diaper, Sleep or Pump.', 'For nursing pick a side. For the others enter duration, amount or details (for example "120 ml" or "sweet potato").', 'Tap "Save activity". The entry shows in recent activity for everyone, with the name of who logged it.']],
        ['6. Milestones', ['Open the "Milestones" tab.', 'Tap the circle next to a milestone you reached and pick the date (today is the default).', 'To change the date, tap the milestone again.', 'You can add your own milestone in the "Add your own milestone" box.']],
        ['7. Car and daycare updates', ['On the smart sync card tap "Left Car" or "Arrived Daycare".', 'An update goes to the whole family and shows in recent activity.', 'For now the update is sent by tapping the button. Automatic Bluetooth detection is not active yet.']],
        ['8. Install to the home screen', ['iPhone (Safari): tap the Share button (square with an arrow), scroll and choose "Add to Home Screen", then "Add".', 'Android (Chrome): tap the ⋮ menu and choose "Install app" or "Add to Home screen".', 'After installing, the same link opens as a full-screen app. On a new phone you need to join again with the family code.']],
        ['9. Language and offline use', ['Pick a language from the menu at the top: Hebrew, English, Spanish, Arabic, Russian or French.', 'Offline, your entries are saved on the device and sync by themselves when the connection returns.', 'Notifications: on the "Family sync" screen tap "Turn on notifications". When a family member logs something (arrived at daycare, feeding, sleep, diaper, milestone or an update) you get a notification with their name, in your chosen language. On iPhone you first need "Add to Home Screen" (iOS 16.4 or later).']],
        ['10. Premium', ['BébéSync Premium is not active yet. Nothing is charged and the app collects no payment details.', 'The planned terms (free trial, reminder before charge, cancel in one tap) are under "Subscription & terms".', 'Tap "Export Daily Report (PDF)" under the activity list to open a printable report with the baby details, everything logged (feeds, bottles, tastings, diapers, sleep) and milestones, then choose "Save as PDF".']]
      ]
    },
    es: {
      title: 'Guía de uso completa',
      intro: 'Todo lo que necesitas para empezar, paso a paso.',
      s: [
        ['1. Crear una familia (primera vez)', ['Toca ➕ junto a la línea de sincronización, arriba ("Sincronización familiar").', 'Escribe tu nombre como lo verá la familia y elige tu rol (mamá, papá, abuela, abuelo, niñera, otro).', 'Toca "Crear una nueva sincronización". Recibes un código de familia y un enlace de invitación.', 'Sin sincronización la app funciona solo en tu dispositivo. Con sincronización toda la familia comparte un mismo registro.']],
        ['2. Invitar a otro progenitor, abuela o cuidadora', ['Abre la pantalla "Sincronización familiar" (➕ junto a la línea de sincronización).', 'Toca "Compartir enlace", "Enviar por WhatsApp" o "Copiar enlace".', 'La persona abre el enlace, escribe su nombre, elige un rol y toca "Unirse".', 'Ojo: el enlace y el código dan acceso al registro y a los datos del bebé. Envíalos solo a personas de confianza.']],
        ['3. Unirse con un código', ['Abre la app y toca ➕ junto a la línea de sincronización.', 'Escribe tu nombre, introduce el código en "O únete con un código recibido" y toca "Unirse".', 'Si aparece "Código no encontrado", comprueba que lo escribiste bien (letras y números, sin espacios).']],
        ['4. Datos del bebé y alergias', ['Toca ✏️ junto al nombre del bebé.', 'Escribe el nombre, elige "Niño" o "Niña" y la fecha de nacimiento.', 'En alergias elige "Sin alergias" o "Tiene alergias" y escribe cuáles. Es obligatorio.', 'Toca "Guardar". En todos los dispositivos de la familia aparece un aviso claro de alergias, y los datos solo los ven los miembros que se unieron.']],
        ['5. Registro rápido', ['En Registro Rápido toca Lactancia, Biberón, Pruebas, Pañal, Sueño o Extracción.', 'En lactancia elige el lado. En las demás indica duración, cantidad o detalles (por ejemplo "120 ml" o "batata").', 'Toca "Guardar actividad". El registro aparece en actividad reciente para todos, con el nombre de quien lo anotó.']],
        ['6. Hitos', ['Abre la pestaña "Hitos".', 'Toca el círculo junto a un hito alcanzado y elige la fecha (por defecto, hoy).', 'Para cambiar la fecha, vuelve a tocar el hito.', 'Puedes añadir tu propio hito en el cuadro "Añade tu propio hito".']],
        ['7. Avisos de coche y guardería', ['En la tarjeta de sincronización inteligente toca "Salió del auto" o "Llegó a la guardería".', 'Se envía un aviso a toda la familia y aparece en actividad reciente.', 'Por ahora el aviso se envía al tocar el botón. La detección automática por Bluetooth aún no está activa.']],
        ['8. Instalar en la pantalla de inicio', ['iPhone (Safari): toca el botón Compartir (cuadrado con flecha), desplázate y elige "Añadir a pantalla de inicio" y luego "Añadir".', 'Android (Chrome): toca el menú ⋮ y elige "Instalar aplicación" o "Añadir a pantalla de inicio".', 'Tras instalar, el mismo enlace se abre como app a pantalla completa. En un teléfono nuevo debes unirte de nuevo con el código de familia.']],
        ['9. Idioma y uso sin internet', ['Elige idioma en el menú de arriba: hebreo, inglés, español, árabe, ruso o francés.', 'Sin internet, tus registros se guardan en el dispositivo y se sincronizan solos al volver la conexión.', 'Notificaciones: en la pantalla «Sincronización familiar» toca «Activar notificaciones». Cuando alguien de la familia registre algo (llegada a la guardería, comida, sueño, pañal, hito o novedad) recibirás un aviso con su nombre, en tu idioma. En iPhone primero hay que «Añadir a pantalla de inicio» (iOS 16.4 o superior).']],
        ['10. Premium', ['BébéSync Premium aún no está activo. No se cobra nada y la app no recoge datos de pago.', 'Las condiciones previstas (prueba gratis, aviso antes del cobro, cancelación con un toque) están en "Suscripción y términos".', 'Toca «Exportar Informe (PDF)» bajo la lista de actividad para abrir un informe con los datos del bebé, todo lo registrado (tomas, biberones, pruebas, pañales, sueño) y los hitos, y elige «Guardar como PDF».']]
      ]
    },
    ar: {
      title: 'دليل الاستخدام الكامل',
      intro: 'كل ما تحتاجينه للبدء، خطوة بخطوة.',
      s: [
        ['1. إنشاء عائلة (أول مرة)', ['اضغطي على ➕ بجانب سطر المزامنة في أعلى الشاشة ("مزامنة العائلة").', 'اكتبي اسمك كما ستراه العائلة واختاري دورك (أم، أب، جدة، جد، مربية، آخر).', 'اضغطي "إنشاء مزامنة عائلية جديدة". ستحصلين على رمز العائلة ورابط دعوة.', 'بدون مزامنة يعمل التطبيق على جهازك فقط. مع المزامنة ترى العائلة كلها السجل نفسه.']],
        ['2. دعوة أحد الوالدين أو الجدة أو المربية', ['افتحي شاشة "مزامنة العائلة" (➕ بجانب سطر المزامنة).', 'اضغطي "مشاركة الرابط" أو "إرسال عبر واتساب" أو "نسخ الرابط".', 'يفتح الشخص الرابط ويكتب اسمه ويختار دوره ويضغط "انضمام".', 'انتبهي: الرابط والرمز يمنحان الوصول إلى السجل وبيانات الطفل. أرسليهما فقط لمن تثقين به.']],
        ['3. الانضمام برمز', ['افتحي التطبيق واضغطي ➕ بجانب سطر المزامنة.', 'اكتبي اسمك وأدخلي الرمز تحت "أو انضمي برمز استلمتِه" ثم اضغطي "انضمام".', 'إذا ظهرت رسالة أن الرمز غير موجود، تأكدي من كتابته بدقة (أحرف وأرقام بدون مسافات).']],
        ['4. بيانات الطفل والحساسية', ['اضغطي ✏️ بجانب اسم الطفل.', 'اكتبي الاسم واختاري "ولد" أو "بنت" وتاريخ الميلاد.', 'في الحساسية اختاري "لا توجد حساسية" أو "لديه حساسية" واكتبي أنواعها. هذا الحقل إلزامي.', 'اضغطي "حفظ". يظهر شريط تنبيه واضح للحساسية على كل أجهزة العائلة، والبيانات يراها فقط أفراد العائلة الذين انضموا.']],
        ['5. التسجيل السريع', ['تحت "تسجيل سريع" اضغطي رضاعة أو رضّاعة أو تذوق أو حفاض أو نوم أو شفط.', 'في الرضاعة اختاري الجانب. في البقية اكتبي المدة أو الكمية أو التفاصيل (مثلاً "120 مل" أو "بطاطا حلوة").', 'اضغطي "حفظ النشاط". يظهر التسجيل في آخر الأنشطة عند الجميع مع اسم من سجّله.']],
        ['6. مراحل النمو', ['افتحي تبويب "مراحل النمو".', 'اضغطي الدائرة بجانب مرحلة تحققت واختاري التاريخ (الافتراضي هو اليوم).', 'لتغيير التاريخ اضغطي على المرحلة مرة أخرى.', 'يمكنك إضافة مرحلة خاصة بك في خانة "أضيفي مرحلة جديدة".']],
        ['7. تحديثات السيارة والحضانة', ['في بطاقة المزامنة الذكية اضغطي "غادر السيارة" أو "وصل الحضانة".', 'يُرسل تحديث إلى العائلة كلها ويظهر في آخر الأنشطة.', 'حالياً يُرسل التحديث بالضغط على الزر. الكشف التلقائي عبر Bluetooth غير مفعّل بعد.']],
        ['8. التثبيت على الشاشة الرئيسية', ['آيفون (Safari): اضغطي زر المشاركة (مربع بسهم)، مرري واختاري "إضافة إلى الشاشة الرئيسية" ثم "إضافة".', 'أندرويد (Chrome): اضغطي القائمة ⋮ واختاري "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".', 'بعد التثبيت يُفتح الرابط نفسه كتطبيق بملء الشاشة. على هاتف جديد عليك الانضمام من جديد برمز العائلة.']],
        ['9. اللغة والاستخدام دون إنترنت', ['اختاري اللغة من القائمة في الأعلى: العبرية أو الإنجليزية أو الإسبانية أو العربية أو الروسية أو الفرنسية.', 'دون إنترنت تُحفظ التسجيلات على الجهاز وتتزامن تلقائياً عند عودة الاتصال.', 'الإشعارات: في شاشة «المزامنة العائلية» اضغطي «تفعيل الإشعارات». عندما يسجّل أحد أفراد العائلة شيئاً (الوصول إلى الحضانة، أكل، نوم، حفاض، مرحلة أو تحديث) يصلك إشعار باسمه وبلغتك. على الآيفون يجب أولاً «إضافة إلى الشاشة الرئيسية» (iOS 16.4 فما فوق).']],
        ['10. Premium', ['BébéSync Premium غير مفعّل بعد. لا يتم خصم أي مبلغ والتطبيق لا يجمع بيانات دفع.', 'الشروط المخطط لها (تجربة مجانية وتذكير قبل الخصم وإلغاء بضغطة واحدة) موجودة تحت "الاشتراك والشروط".', 'اضغطي على «تصدير تقرير يومي (PDF)» أسفل قائمة النشاط لفتح تقرير يتضمن بيانات الطفل وكل ما تم تسجيله (رضاعة، رضّاعة، تذوق، حفاض، نوم) والمراحل المهمة، ثم اختاري «حفظ كـ PDF».']]
      ]
    },
    ru: {
      title: 'Полное руководство',
      intro: 'Всё, что нужно для начала, шаг за шагом.',
      s: [
        ['1. Создание семьи (первый раз)', ['Нажмите ➕ рядом со строкой синхронизации вверху («Семейная синхронизация»).', 'Введите своё имя, как его увидит семья, и выберите роль (мама, папа, бабушка, дедушка, няня, другое).', 'Нажмите «Создать новую синхронизацию». Появятся код семьи и ссылка-приглашение.', 'Без синхронизации приложение работает только на вашем устройстве. С синхронизацией вся семья видит один общий журнал.']],
        ['2. Приглашение второго родителя, бабушки или няни', ['Откройте экран «Семейная синхронизация» (➕ рядом со строкой синхронизации).', 'Нажмите «Поделиться ссылкой», «Отправить в WhatsApp» или «Копировать ссылку».', 'Человек открывает ссылку, вводит имя, выбирает роль и нажимает «Присоединиться».', 'Важно: ссылка и код дают доступ к журналу и данным малыша. Отправляйте их только тем, кому доверяете.']],
        ['3. Присоединение по коду', ['Откройте приложение и нажмите ➕ рядом со строкой синхронизации.', 'Введите имя, впишите код в поле «Или присоединиться по коду» и нажмите «Присоединиться».', 'Если код не найден, проверьте, что ввели его точно (буквы и цифры, без пробелов).']],
        ['4. Данные малыша и аллергии', ['Нажмите ✏️ рядом с именем малыша.', 'Введите имя, выберите «Мальчик» или «Девочка» и дату рождения.', 'В разделе аллергий выберите «Нет аллергий» или «Есть аллергии» и укажите какие. Поле обязательное.', 'Нажмите «Сохранить». На всех устройствах семьи появится заметная плашка об аллергиях, а данные видят только вошедшие члены семьи.']],
        ['5. Быстрый ввод', ['В разделе «Быстрый ввод» нажмите Кормление, Бутылочка, Прикорм, Подгузник, Сон или Сцеживание.', 'При кормлении выберите сторону. В остальных случаях укажите длительность, количество или детали (например «120 мл» или «батат»).', 'Нажмите «Сохранить». Запись появится в последних событиях у всех, с именем того, кто её сделал.']],
        ['6. Этапы развития', ['Откройте вкладку «Этапы развития».', 'Нажмите на кружок рядом с достигнутым этапом и выберите дату (по умолчанию сегодня).', 'Чтобы изменить дату, нажмите на этап ещё раз.', 'Свой этап можно добавить в поле «Добавить свой этап».']],
        ['7. Сообщения о машине и садике', ['На карточке умной синхронизации нажмите «Вышел из машины» или «Прибыл в садик».', 'Обновление уходит всей семье и появляется в последних событиях.', 'Сейчас обновление отправляется нажатием кнопки. Автоматическое определение по Bluetooth пока не включено.']],
        ['8. Установка на главный экран', ['iPhone (Safari): нажмите «Поделиться» (квадрат со стрелкой), прокрутите и выберите «На экран Домой», затем «Добавить».', 'Android (Chrome): нажмите меню ⋮ и выберите «Установить приложение» или «Добавить на главный экран».', 'После установки та же ссылка открывается как приложение на весь экран. На новом телефоне нужно снова присоединиться по коду семьи.']],
        ['9. Язык и работа без интернета', ['Выберите язык в меню вверху: иврит, английский, испанский, арабский, русский или французский.', 'Без интернета записи сохраняются на устройстве и сами синхронизируются, когда связь вернётся.', 'Уведомления: на экране «Семейная синхронизация» нажмите «Включить уведомления». Когда кто-то из семьи делает запись (приехали в сад, кормление, сон, подгузник, достижение или обновление), вы получите уведомление с его именем на вашем языке. На iPhone сначала нужно «На экран Домой» (iOS 16.4 и новее).']],
        ['10. Premium', ['BébéSync Premium пока не включён. Ничего не списывается, платёжные данные приложение не собирает.', 'Планируемые условия (бесплатный пробный период, напоминание перед списанием, отмена в одно нажатие) указаны в разделе «Подписка и условия».', 'Нажмите «Экспорт отчета (PDF)» под списком активности, чтобы открыть отчёт с данными малыша, всеми записями (кормление, бутылочка, прикорм, подгузник, сон) и достижениями, затем выберите «Сохранить как PDF».']]
      ]
    },
    fr: {
      title: 'Guide d’utilisation complet',
      intro: 'Tout ce qu’il faut pour démarrer, étape par étape.',
      s: [
        ['1. Créer une famille (première fois)', ['Touchez ➕ à côté de la ligne de synchro en haut (« Synchro familiale »).', 'Saisissez votre nom tel que la famille le verra et choisissez votre rôle (maman, papa, mamie, papi, nounou, autre).', 'Touchez « Créer une nouvelle synchro ». Vous obtenez un code famille et un lien d’invitation.', 'Sans synchro, l’application fonctionne uniquement sur votre appareil. Avec la synchro, toute la famille partage le même journal.']],
        ['2. Inviter l’autre parent, mamie ou la nounou', ['Ouvrez l’écran « Synchro familiale » (➕ à côté de la ligne de synchro).', 'Touchez « Partager le lien », « Envoyer sur WhatsApp » ou « Copier le lien ».', 'La personne ouvre le lien, saisit son nom, choisit un rôle et touche « Rejoindre ».', 'Attention : le lien et le code donnent accès au journal et aux infos du bébé. Ne les envoyez qu’à des personnes de confiance.']],
        ['3. Rejoindre avec un code', ['Ouvrez l’application et touchez ➕ à côté de la ligne de synchro.', 'Saisissez votre nom, entrez le code sous « Ou rejoindre avec un code reçu » et touchez « Rejoindre ».', 'Si le code n’est pas trouvé, vérifiez qu’il est exact (lettres et chiffres, sans espaces).']],
        ['4. Infos du bébé et allergies', ['Touchez ✏️ à côté du nom du bébé.', 'Saisissez le prénom, choisissez « Garçon » ou « Fille » et la date de naissance.', 'Pour les allergies, choisissez « Pas d’allergies » ou « A des allergies » et précisez lesquelles. Ce champ est obligatoire.', 'Touchez « Enregistrer ». Une bannière d’allergies bien visible apparaît sur tous les appareils de la famille, et les infos ne sont visibles que par les membres qui ont rejoint.']],
        ['5. Enregistrement rapide', ['Dans « Enregistrement », touchez Allaitement, Biberon, Dégustation, Couche, Sommeil ou Tire-lait.', 'Pour l’allaitement, choisissez le côté. Pour les autres, indiquez durée, quantité ou détails (par exemple « 120 ml » ou « patate douce »).', 'Touchez « Enregistrer ». L’entrée apparaît dans l’activité récente de tous, avec le nom de la personne.']],
        ['6. Étapes', ['Ouvrez l’onglet « Étapes ».', 'Touchez le cercle à côté d’une étape réussie et choisissez la date (aujourd’hui par défaut).', 'Pour changer la date, touchez de nouveau l’étape.', 'Vous pouvez ajouter votre propre étape dans le champ « Ajouter votre étape ».']],
        ['7. Alertes voiture et crèche', ['Sur la carte de synchro intelligente, touchez « Sortie voiture » ou « Arrivé à la crèche ».', 'Une alerte est envoyée à toute la famille et apparaît dans l’activité récente.', 'Pour l’instant l’alerte s’envoie en touchant le bouton. La détection automatique par Bluetooth n’est pas encore active.']],
        ['8. Installer sur l’écran d’accueil', ['iPhone (Safari) : touchez Partager (carré avec une flèche), faites défiler et choisissez « Sur l’écran d’accueil », puis « Ajouter ».', 'Android (Chrome) : touchez le menu ⋮ et choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil ».', 'Ensuite, le même lien s’ouvre comme une application plein écran. Sur un nouveau téléphone, il faut rejoindre de nouveau avec le code famille.']],
        ['9. Langue et mode hors ligne', ['Choisissez la langue dans le menu en haut : hébreu, anglais, espagnol, arabe, russe ou français.', 'Hors ligne, vos entrées sont gardées sur l’appareil et se synchronisent toutes seules au retour de la connexion.', 'Notifications : sur l’écran « Synchronisation familiale », touchez « Activer les notifications ». Quand un membre de la famille note quelque chose (arrivée à la crèche, repas, sommeil, couche, étape ou nouveauté), vous recevez une notification avec son nom, dans votre langue. Sur iPhone, il faut d’abord « Sur l’écran d’accueil » (iOS 16.4 ou plus).']],
        ['10. Premium', ['BébéSync Premium n’est pas encore actif. Rien n’est facturé et l’application ne collecte aucune donnée de paiement.', 'Les conditions prévues (essai gratuit, rappel avant facturation, résiliation en un geste) figurent sous « Abonnement et conditions ».', 'Touchez « Exporter le rapport (PDF) » sous la liste des activités pour ouvrir un rapport avec les infos du bébé, tout ce qui a été noté (allaitement, biberons, dégustations, couches, sommeil) et les étapes, puis choisissez « Enregistrer au format PDF ».']]
      ]
    }
  };

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function lang() { var e = document.getElementById('langSelect'); var l = (e && e.value) || 'he'; return F[l] ? l : 'he'; }
  function ensureImg() {
    var card = document.querySelector('#aboutTab .bio-card'); if (!card) return null;
    var im = document.getElementById('bio-img');
    if (!im) { im = document.createElement('img'); im.id = 'bio-img'; im.className = 'profile-img'; im.src = 'assets/batia.jpg'; card.insertBefore(im, card.firstChild); }
    return im;
  }
  function apply() {
    var l = lang(), f = F[l], g = G[l];
    var im = ensureImg(); if (im) im.alt = f.alt;
    var t = document.getElementById('bio-title'); if (t) t.textContent = f.name;
    var s = document.getElementById('bio-sub'); if (s) s.textContent = f.sub;
    var b = document.getElementById('bio-body'); if (b) b.innerHTML = f.body;
    var gt = document.getElementById('g-t1'); if (gt) gt.textContent = g.title;
    var gb = document.getElementById('g-b1');
    if (gb) {
      var h = '<p class="bb-guide-intro">' + esc(g.intro) + '</p>';
      g.s.forEach(function (sec) {
        h += '<h4 class="bb-guide-h">' + esc(sec[0]) + '</h4><ol class="bb-guide-ol">';
        sec[1].forEach(function (x) { h += '<li>' + esc(x) + '</li>'; });
        h += '</ol>';
      });
      gb.innerHTML = h;
    }
  }
  var prev = window.changeLanguage;
  window.changeLanguage = function (l) { if (prev) prev(l); apply(); };
  apply();
  window.__bbContentApply = apply;
})();
