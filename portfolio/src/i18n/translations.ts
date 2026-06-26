export type Lang = "ar" | "fr";

export const LANGS: { code: Lang; label: string; short: string; flag: string }[] = [
  { code: "ar", label: "العربية", short: "ع", flag: "🇲🇦" },
  { code: "fr", label: "Français", short: "FR", flag: "🇫🇷" },
];

/**
 * قاموس نصوص الواجهة (UI) — مفاتيح ثابتة لكل نص ثابت.
 */
export const UI: Record<string, Record<Lang, string>> = {
  // Navbar
  "nav.home": { ar: "الرئيسية", fr: "Accueil" },
  "nav.products": { ar: "العطور", fr: "Parfums" },
  "nav.categories": { ar: "الفئات", fr: "Catégories" },
  "nav.about": { ar: "من نحن", fr: "À propos" },
  "nav.testimonials": { ar: "آراء العملاء", fr: "Avis clients" },
  "nav.contact": { ar: "تواصل", fr: "Contact" },
  "action.search": { ar: "بحث", fr: "Rechercher" },
  "action.cart": { ar: "السلة", fr: "Panier" },
  "action.track": { ar: "تتبع الطلب", fr: "Suivi de commande" },
  "action.menu": { ar: "القائمة", fr: "Menu" },
  "action.language": { ar: "اللغة", fr: "Langue" },

  // Hero scroll
  "hero.scroll": { ar: "اكتشف المزيد", fr: "Découvrir plus" },

  // Features
  "features.badge": { ar: "لماذا نحن", fr: "Pourquoi nous" },

  // Categories
  "cat.badge": { ar: "مجموعاتنا", fr: "Nos collections" },
  "cat.title": { ar: "تسوّق حسب الفئة", fr: "Acheter par catégorie" },
  "cat.intro": {
    ar: "اختر من بين مجموعاتنا المتنوعة من العطور المصمّمة لتناسب كل الأذواق والمناسبات",
    fr: "Choisissez parmi nos collections de parfums conçus pour tous les goûts et toutes les occasions",
  },

  // Products
  "prod.badge": { ar: "مجموعتنا الكاملة", fr: "Notre collection complète" },
  "prod.title": { ar: "عطورنا الفاخرة", fr: "Nos parfums de luxe" },
  "prod.intro": {
    ar: "اكتشف تشكيلتنا الواسعة من العطور المصنوعة بعناية فائقة لتمنحك تميّزًا لا يُضاهى",
    fr: "Découvrez notre large sélection de parfums crafted avec soin pour vous offrir un prestige inégalé",
  },
  "prod.search": {
    ar: "ابحث عن عطر بالاسم أو النفحات...",
    fr: "Rechercher un parfum par nom ou notes...",
  },
  "prod.sort.featured": { ar: "المميّزة أولًا", fr: "En vedette" },
  "prod.sort.priceAsc": { ar: "السعر: من الأقل", fr: "Prix croissant" },
  "prod.sort.priceDesc": { ar: "السعر: من الأعلى", fr: "Prix décroissant" },
  "prod.sort.rating": { ar: "الأعلى تقييمًا", fr: "Mieux notés" },
  "prod.all": { ar: "الكل", fr: "Tous" },
  "prod.noResults": {
    ar: "لم نعثر على عطور مطابقة لبحثك. جرّب كلمات أخرى.",
    fr: "Aucun parfum ne correspond à votre recherche. Essayez d'autres mots.",
  },
  "prod.reset": { ar: "إعادة ضبط البحث", fr: "Réinitialiser" },
  "prod.featured": { ar: "مميّز", fr: "Vedette" },
  "prod.discount": { ar: "خصم", fr: "-" },
  "prod.soldout": { ar: "نفد المخزون", fr: "Rupture" },
  "prod.quickView": { ar: "عرض سريع", fr: "Aperçu" },
  "prod.addToCart": { ar: "أضف إلى السلة", fr: "Ajouter au panier" },
  "prod.unavailable": { ar: "غير متوفر", fr: "Indisponible" },

  // Product modal
  "modal.rating": { ar: "تقييم", fr: "note" },
  "modal.notes": { ar: "النفحات العطرية:", fr: "Notes olfactives :" },

  // Gender
  "gender.men": { ar: "للرجال", fr: "Homme" },
  "gender.women": { ar: "للنساء", fr: "Femme" },
  "gender.unisex": { ar: "للجنسين", fr: "Mixte" },

  // About
  "about.badge": { ar: "من نحن", fr: "À propos" },
  "about.experience": { ar: "عامًا من الإبداع", fr: "ans de création" },

  // Testimonials
  "testi.badge": { ar: "آراء عملائنا", fr: "Avis de nos clients" },
  "testi.title": { ar: "ماذا يقول محبّو العطور", fr: "Ce que disent les amateurs" },

  // Contact
  "contact.badge": { ar: "تواصل معنا", fr: "Contactez-nous" },
  "contact.callUs": { ar: "اتصل بنا", fr: "Appelez-nous" },
  "contact.email": { ar: "البريد الإلكتروني", fr: "E-mail" },
  "contact.address": { ar: "العنوان", fr: "Adresse" },
  "contact.hours": { ar: "ساعات العمل", fr: "Horaires" },
  "contact.whatsapp": { ar: "واتساب", fr: "WhatsApp" },
  "contact.instagram": { ar: "إنستغرام", fr: "Instagram" },
  "contact.formTitle": { ar: "أرسل لنا رسالة", fr: "Envoyez-nous un message" },
  "contact.name": { ar: "الاسم الكامل", fr: "Nom complet" },
  "contact.namePh": { ar: "اكتب اسمك", fr: "Votre nom" },
  "contact.emailPh": { ar: "البريد الإلكتروني", fr: "Adresse e-mail" },
  "contact.message": { ar: "رسالتك", fr: "Votre message" },
  "contact.messagePh": { ar: "كيف يمكننا مساعدتك؟", fr: "Comment pouvons-nous vous aider ?" },
  "contact.send": { ar: "إرسال الرسالة", fr: "Envoyer" },

  // Footer
  "footer.newsTitle": { ar: "انضم إلى عالم العطور الفاخرة", fr: "Rejoignez l'univers du parfum" },
  "footer.newsDesc": {
    ar: "اشترك ليصلك كل جديد عن إصداراتنا الحصرية والعروض الخاصة",
    fr: "Abonnez-vous pour recevoir nos nouveautés et offres exclusives",
  },
  "footer.emailPh": { ar: "بريدك الإلكتروني", fr: "Votre e-mail" },
  "footer.subscribe": { ar: "اشترك", fr: "S'abonner" },
  "footer.quickLinks": { ar: "روابط سريعة", fr: "Liens rapides" },
  "footer.help": { ar: "المساعدة", fr: "Aide" },
  "footer.shipping": { ar: "سياسة الشحن", fr: "Livraison" },
  "footer.returns": { ar: "الاستبدال والإرجاع", fr: "Retours" },
  "footer.faq": { ar: "الأسئلة الشائعة", fr: "FAQ" },
  "footer.track": { ar: "تتبع الطلب", fr: "Suivi de commande" },
  "footer.contact": { ar: "تواصل معنا", fr: "Contact" },
  "footer.rights": { ar: "جميع الحقوق محفوظة.", fr: "Tous droits réservés." },
  "footer.madeWith": { ar: "صُنع بشغف لعشّاق العطور الأصيلة ✦", fr: "Conçu avec passion pour les amoureux du parfum ✦" },

  // Cart
  "cart.title": { ar: "سلة التسوق", fr: "Panier" },
  "cart.checkoutTitle": { ar: "بيانات التوصيل", fr: "Livraison" },
  "cart.doneTitle": { ar: "تم الطلب", fr: "Commande validée" },
  "cart.freeShip": { ar: "يشمل الشحن المجاني والتغليف الفاخر", fr: "Livraison gratuite et emballage luxe inclus" },
  "cart.checkout": { ar: "إتمام الطلب", fr: "Commander" },
  "cart.empty": { ar: "سلتك فارغة", fr: "Votre panier est vide" },
  "cart.emptyDesc": {
    ar: "اكتشف مجموعتنا من العطور الفاخرة وأضف ما يعجبك",
    fr: "Découvrez notre collection et ajoutez vos coups de cœur",
  },
  "cart.browse": { ar: "تصفّح العطور", fr: "Voir les parfums" },
  "cart.clear": { ar: "إفراغ السلة", fr: "Vider le panier" },
  "cart.total": { ar: "الإجمالي", fr: "Total" },
  "cart.name": { ar: "الاسم الكامل", fr: "Nom complet" },
  "cart.namePh": { ar: "الاسم الكامل *", fr: "Nom complet *" },
  "cart.phone": { ar: "رقم الهاتف", fr: "Téléphone" },
  "cart.phonePh": { ar: "رقم الهاتف *", fr: "Téléphone *" },
  "cart.city": { ar: "المدينة", fr: "Ville" },
  "cart.cityPh": { ar: "المدينة *", fr: "Ville *" },
  "cart.address": { ar: "عنوان التوصيل بالتفصيل *", fr: "Adresse de livraison détaillée *" },
  "cart.notes": { ar: "ملاحظات إضافية (اختياري)", fr: "Remarques (optionnel)" },
  "cart.payment": { ar: "طريقة الدفع", fr: "Mode de paiement" },
  "cart.summary": { ar: "ملخص الطلب", fr: "Récapitulatif" },
  "cart.confirm": { ar: "تأكيد الطلب", fr: "Confirmer la commande" },
  "cart.processing": { ar: "جارٍ تأكيد طلبك...", fr: "Validation en cours..." },
  "cart.trackNow": { ar: "تتبع طلبك الآن", fr: "Suivre ma commande" },
  "cart.continue": { ar: "متابعة التسوق", fr: "Continuer mes achats" },
  "cart.success": { ar: "تم تأكيد طلبك!", fr: "Commande confirmée !" },
  "cart.successDesc": {
    ar: "شكرًا لثقتك بنا. احتفظ برقم التتبع لتتبع حالة طلبك في أي وقت.",
    fr: "Merci pour votre confiance. Conservez votre numéro de suivi.",
  },
  "cart.trackingLabel": { ar: "رقم التتبع الخاص بك", fr: "Votre numéro de suivi" },
  "cart.paymentMethod": { ar: "طريقة الدفع", fr: "Mode de paiement" },

  // Payments
  "pay.cod": { ar: "الدفع عند الاستلام", fr: "Paiement à la livraison" },
  "pay.transfer": { ar: "تحويل بنكي", fr: "Virement bancaire" },

  // Tracking modal
  "track.title": { ar: "تتبع طلبك", fr: "Suivre ma commande" },
  "track.ph": { ar: "أدخل رقم التتبع (مثال: AZ-K7M3P9)", fr: "Entrez le numéro (ex : AZ-K7M3P9)" },
  "track.notFound": { ar: "لم نعثر على طلبك", fr: "Commande introuvable" },
  "track.notFoundDesc": {
    ar: "تأكد من رقم التتبع وحاول مرة أخرى، أو تواصل معنا للمساعدة.",
    fr: "Vérifiez le numéro et réessayez, ou contactez-nous.",
  },
  "track.steps": { ar: "مراحل الطلب", fr: "Étapes de la commande" },
  "track.trackingNo": { ar: "رقم التتبع", fr: "N° de suivi" },
  "track.date": { ar: "تاريخ الطلب", fr: "Date" },
  "track.customer": { ar: "العميل", fr: "Client" },
  "track.city": { ar: "المدينة", fr: "Ville" },
  "track.hint": {
    ar: "💡 رقم التتبع تجده في رسالة تأكيد الطلب بعد إتمام الشراء",
    fr: "💡 Vous trouverez le numéro dans la confirmation après achat",
  },

  // Order statuses
  "status.pending": { ar: "قيد المراجعة", fr: "En attente" },
  "status.confirmed": { ar: "تم التأكيد", fr: "Confirmée" },
  "status.processing": { ar: "قيد التجهيز", fr: "En préparation" },
  "status.shipped": { ar: "تم الشحن", fr: "Expédiée" },
  "status.delivered": { ar: "تم التوصيل", fr: "Livrée" },
  "status.cancelled": { ar: "ملغى", fr: "Annulée" },
  "status.pending.d": { ar: "استلمنا طلبك وجارٍ مراجعته من فريقنا", fr: "Nous avons reçu votre commande, en cours de vérification" },
  "status.confirmed.d": { ar: "تم تأكيد طلبك بنجاح وتجهيزه للمعالجة", fr: "Votre commande est confirmée et en préparation" },
  "status.processing.d": { ar: "نقوم بتجهيز وتغليف طلبك بعناية فائقة", fr: "Nous préparons et emballons votre commande avec soin" },
  "status.shipped.d": { ar: "سلّمنا طلبك إلى شركة الشحن وهو في الطريق", fr: "Votre colis a été remis au transporteur, en route" },
  "status.delivered.d": { ar: "وصل طلبك إليك. نتمنى لك تجربة عطرية رائعة!", fr: "Votre commande est livrée. Belle expérience olfactive !" },
  "status.cancelled.d": { ar: "تم إلغاء هذا الطلب", fr: "Cette commande a été annulée" },

  // Search modal
  "search.ph": { ar: "ابحث عن عطر، نفحة، أو فئة...", fr: "Rechercher un parfum, une note..." },
  "search.noResults": { ar: "لا توجد نتائج مطابقة لبحثك", fr: "Aucun résultat" },

  // Floating social
  "social.whatsapp": { ar: "تواصل عبر واتساب", fr: "Contacter sur WhatsApp" },
  "social.instagram": { ar: "تابعنا على إنستغرام", fr: "Suivez-nous sur Instagram" },

  // Back to top
  "common.backTop": { ar: "العودة للأعلى", fr: "Haut de page" },

  // Toasts (with placeholders)
  "toast.added": { ar: "تمت إضافة «{name}» إلى السلة", fr: "«{name}» ajouté au panier" },
  "toast.addedQty": { ar: "تمت إضافة {qty} × «{name}» إلى السلة", fr: "{qty} × «{name}» ajouté au panier" },
  "toast.soldout": { ar: "هذا العطر غير متوفر حاليًا", fr: "Ce parfum est actuellement indisponible" },
  "toast.favAdd": { ar: "أُضيف إلى المفضلة", fr: "Ajouté aux favoris" },
  "toast.favRemove": { ar: "تمت الإزالة من المفضلة", fr: "Retiré des favoris" },
  "toast.cartEmpty": { ar: "سلتك فارغة", fr: "Votre panier est vide" },
  "toast.orderCreated": { ar: "تم إنشاء طلبك بنجاح!", fr: "Commande créée avec succès !" },
  "toast.fillFields": { ar: "يرجى تعبئة جميع الحقول المطلوبة", fr: "Veuillez remplir tous les champs requis" },
  "toast.fillAll": { ar: "يرجى تعبئة جميع الحقول", fr: "Veuillez remplir tous les champs" },
  "toast.emailInvalid": { ar: "يرجى إدخال بريد إلكتروني صحيح", fr: "Veuillez saisir un e-mail valide" },
  "toast.subscribed": { ar: "تم اشتراكك في النشرة البريدية بنجاح!", fr: "Inscription à la newsletter réussie !" },
  "toast.msgSent": { ar: "تم إرسال رسالتك بنجاح! سنرد عليك قريبًا", fr: "Message envoyé ! Nous vous répondrons bientôt" },
  "toast.copied": { ar: "تم النسخ", fr: "Copié" },
  "toast.trackingNotFound": { ar: "لم نعثر على طلب بهذا الرقم", fr: "Aucune commande avec ce numéro" },
  "toast.notFound": { ar: "لم نعثر على عطور مطابقة لبحثك", fr: "Aucun parfum trouvé" },
  "toast.soon": { ar: "سيتم توفير هذه الصفحة قريبًا", fr: "Page bientôt disponible" },
  "toast.removed": { ar: "تمت الإزالة من المفضلة", fr: "Retiré des favoris" },
  "toast.adminOpen": { ar: "🔓 تم فتح لوحة التحكم", fr: "🔓 Panneau ouvert" },
};

/**
 * قاموس المحتوى: المفتاح هو النص العربي والقيمة هي الترجمة الفرنسية.
 * أي نص عربي غير موجود هنا يظهر كما هو في كلا اللغتين.
 */
export const CONTENT: Record<string, string> = {
  // Hero
  "صناعة فرنسية - عطور شرقية أصيلة": "Fabrication française · Parfums orientaux authentiques",
  "عطور تروي حكايتك": "Des parfums qui racontent votre histoire",
  "رحلة من الخيال إلى الواقع": "Un voyage de l'imaginaire au réel",
  "اكتشف مجموعتنا الحصرية من العطور الفاخرة المصنوعة يدويًا بأجود أنواع الزيوت العطرية والمكونات النادرة. كل قطرة تحمل بصمة أنيقة تدوم طوال اليوم.":
    "Découvrez notre collection exclusive de parfums de luxe faits main à partir des meilleures huiles essentielles et ingrédients rares. Chaque goutte laisse une empreinte élégante qui dure toute la journée.",
  "تسوّق المجموعة": "Découvrir la collection",
  "اكتشف القصة": "Notre histoire",

  // About
  "حكاية شغف بالعطر": "Une histoire de passion olfactive",
  "منذ أكثر من عقدين من الزمن، نكرّس Azure Parfums House شغفها لصناعة عطور استثنائية تجمع بين أصالة الشرق ورقيّ الغرب. نختار أندر المواد العطرية من الورد الطائفي والعود الكمبودي والمسك، ونمزجها بعناية فائقة لتمنحك تجربة حسية لا تُنسى. كل عطر لدينا هو تحفة فنية تُصنع على يد خبراء عطور عالميين.":
    "Depuis plus de deux décennies, Azure Parfums House consacre sa passion à la création de parfums d'exception, alliant l'authenticité orientale au raffinement occidental. Nous sélectionnons les matières les plus rares — rose de Taif, oud du Cambodge, musc — et les assemblons avec un soin extrême pour vous offrir une expérience sensorielle inoubliable. Chaque fragrance est une œuvre d'art signée par nos experts.",
  "عامًا من الإبداع": "ans de création",
  "عطر فاخر": "Parfums de luxe",
  "عميل سعيد": "Clients satisfaits",
  "سنوات خبرة": "Ans d'expérience",
  "جائزة عالمية": "Prix internationaux",

  // Features
  "مكونات طبيعية 100%": "100 % d'ingrédients naturels",
  "زيوت عطرية نقية ومكونات نادرة مستخرجة من أفضل المصادر حول العالم.":
    "Huiles essentielles pures et ingrédients rares issus des meilleures sources du monde.",
  "ثبات يدوم 24 ساعة": "Tenue jusqu'à 24 heures",
  "تركيبات مركّزة تضمن لكِ رائحة فاخرة تدوم طوال اليوم دون تلاشٍ.":
    "Des formules concentrées qui garantissent un sillage luxueux toute la journée.",
  "شحن مجاني وسريع": "Livraison gratuite et rapide",
  "توصيل مجاني لجميع الطلبات داخل المغرب خلال 48 ساعة عمل.":
    "Livraison gratuite partout au Maroc sous 48h ouvrées.",
  "تغليف هدايا فاخر": "Emballage cadeau luxueux",
  "كل طلب يصل في علبة هدايا أنيقة جاهزة لتكون هدية مثالية.":
    "Chaque commande arrive dans un écrin élégant, prêt à offrir.",

  // Categories
  "عطور شرقية": "Parfums orientaux",
  "دفء العود والمسك": "Chaleur de l'oud et du musc",
  "عطور زهرية": "Parfums floraux",
  "نعومة الورد والياسمين": "Douceur de la rose et du jasmin",
  "عطور منعشة": "Parfums frais",
  "حمضيات منعشة وحيوية": "Agrumes frais et vivifiants",
  "عطور حصرية": "Éditions exclusives",
  "إصدارات محدودة نادرة": "Éditions limitées rares",
  "الكل": "Tous",

  // Products
  "ميساء الذهبية": "Maysa Dorée",
  "عطر شرقي فاخر بلمسات من العود الكمبودي والورد الطائفي، يحمل دفئًا آسرًا.":
    "Parfum oriental luxueux aux touches d'oud du Cambodge et de rose de Taif, d'une chaleur envoûtante.",
  "ليالي دبي": "Nuits de Dubai",
  "عطر مسائي أنيق يمزج بين العنبر والفانيليا لرائحة فخمة تدوم طويلًا.":
    "Parfum de soirée élégant mêlant ambre et vanille pour un sillage sophistiqué et longue tenue.",
  "وردة الصباح": "Rose du Matin",
  "عطر زهري ناعم من الورد البلغاري والياسمين، أنثوي ورقيق.":
    "Parfum floral délicat de rose bulgare et de jasmin, féminin et tendre.",
  "قطرة الند": "Goutte de Rosée",
  "تركيبة فاخرة بحجم صغير مثالية للسفر والمناسبات الخاصة.":
    "Une formule luxueuse en petit format, idéale pour le voyage et les occasions spéciales.",
  "إمبراطورية": "Impériale",
  "عطر فخم بنفحات خشبية وذهبية يليق بالمناسبات الراقية والأمسيات المميزة.":
    "Parfum somptueux aux notes boisées et dorées, digne des grandes occasions.",
  "صندوق الأناقة": "Coffret Élégance",
  "مجموعة فاخرة من العطور المختارة في علبة هدايا أنيقة، هدية مثالية.":
    "Une sélection de parfums luxueux dans un écrin élégant — le cadeau parfait.",
  "نسيم الصحراء": "Brise du Désert",
  "عطر منعش بنفحات حمضية وخفيفة يبعث النشاط والحيوية طوال اليوم.":
    "Parfum frais aux notes d'agrumes légères qui insuffle énergie et vitalité toute la journée.",
  "كنوز الشرق": "Trésors d'Orient",
  "مجموعة عطور شرقية أصيلة تجمع أرقى الروائح في إصدار محدود.":
    "Un ensemble de parfums orientaux authentiques réunissant les plus nobles essences en édition limitée.",

  // Volumes
  "100 مل": "100 ml",
  "90 مل": "90 ml",
  "30 مل": "30 ml",
  "مجموعة": "Coffret",

  // Testimonials
  "عميلة دائمة": "Cliente fidèle",
  "عطور استثنائية بثبات مذهل! أصبحت ليالي دبي عطري المفضل لكل المناسبات.":
    "Des parfums exceptionnels à la tenue incroyable ! Nuits de Dubai est devenu mon préféré pour toutes les occasions.",
  "جامع عطور": "Collectionneur",
  "جودة لا تُضاهى وتغليف فاخر. التوصيل كان سريعًا والخدمة راقية جدًا.":
    "Qualité inégalée et emballage luxueux. Livraison rapide et service très raffiné.",
  "مدوّنة جمال": "Blogueuse beauté",
  "أجمل عطر زهري جربته! وردة الصباح يجلب لي الإطراء في كل مرة أرتديه.":
    "Le plus beau parfum floral que j'aie essayé ! Rose du Matin me vaut des compliments à chaque fois.",

  // Contact
  "تواصل معنا": "Contactez-nous",
  "نحن هنا لمساعدتك في اختيار عطرك المثالي. تواصل معنا في أي وقت.":
    "Nous sommes là pour vous aider à choisir votre parfum idéal. Contactez-nous à tout moment.",
  "الإثنين - السبت: 9 صباحًا - 9 مساءً": "Lundi - Samedi : 9h - 21h",
};

/**
 * قائمة الفئات الذكور/الإناث (الرموز ثابتة، التسميات عبر UI).
 */
export const GENDER_KEYS: Record<string, string> = {
  men: "gender.men",
  women: "gender.women",
  unisex: "gender.unisex",
};

export const STATUS_KEYS: Record<string, string> = {
  pending: "status.pending",
  confirmed: "status.confirmed",
  processing: "status.processing",
  shipped: "status.shipped",
  delivered: "status.delivered",
  cancelled: "status.cancelled",
};

export const STATUS_DESC_KEYS: Record<string, string> = {
  pending: "status.pending.d",
  confirmed: "status.confirmed.d",
  processing: "status.processing.d",
  shipped: "status.shipped.d",
  delivered: "status.delivered.d",
  cancelled: "status.cancelled.d",
};
