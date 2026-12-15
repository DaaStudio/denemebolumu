const CONFIG = { playStoreUrl:"https://play.google.com/store/apps/details?id=com.DaaStudio.AffiliateProductShowcase", contactEmail:"daastudio42@gmail.com" };
const LANGS = [
{code:'en',label:'English'},{code:'tr',label:'Türkçe'},{code:'es',label:'Español'},{code:'de',label:'Deutsch'},{code:'fr',label:'Français'},{code:'ar',label:'العربية'},{code:'ru',label:'Русский'},{code:'pt',label:'Português'},{code:'it',label:'Italiano'},{code:'zh',label:'中文'}
];
const LINK_I18N = {
L_echo_alexa:{en:{t:"Smart Speaker & Voice Assistant",d:"Smart assistant devices - Top pick for home automation"},tr:{t:"Akıllı Hoparlör & Sesli Asistan",d:"Akıllı asistan cihazları - Ev otomasyonu için birinci tercih"},es:{t:"Altavoz inteligente y asistente de voz",d:"Dispositivos de asistente inteligente"},de:{t:"Smart-Lautsprecher & Sprachassistent",d:"Smart-Assistenten - Unsere Top-Wahl"},fr:{t:"Enceinte intelligente et assistant vocal",d:"Appareils assistants intelligents"},ar:{t:"مكبر صوت ذكي ومساعد صوتي",d:"أجهزة المساعد الذكي"},ru:{t:"Умная колонка и голосовой помощник",d:"Умные ассистенты"},pt:{t:"Alto-falante inteligente e assistente de voz",d:"Assistentes inteligentes"},it:{t:"Altoparlante smart e assistente vocale",d:"Assistenti intelligenti"},zh:{t:"智能音箱和语音助手",d:"智能助手设备"}},
L_fire_tablets:{en:{t:"Affordable Tablets",d:"Affordable tablet series - Perfect for entertainment"},tr:{t:"Uygun Fiyatlı Tabletler",d:"Uygun fiyatlı tablet serisi - Eğlence için ideal"},es:{t:"Tablets asequibles",d:"Serie de tablets asequibles"},de:{t:"Günstige Tablets",d:"Günstige Tablet-Serie"},fr:{t:"Tablettes abordables",d:"Série de tablettes abordables"},ar:{t:"أجهزة لوحية بأسعار معقولة",d:"سلسلة أجهزة لوحية اقتصادية"},ru:{t:"Доступные планшеты",d:"Доступные планшеты"},pt:{t:"Tablets acessíveis",d:"Série de tablets acessíveis"},it:{t:"Tablet economici",d:"Serie di tablet economici"},zh:{t:"实惠的平板电脑",d:"实惠的平板电脑系列"}},
L_luna:{en:{t:"Cloud Gaming",d:"Cloud-based game streaming - No console needed"},tr:{t:"Bulut Oyun",d:"Bulut tabanlı oyun yayını - Konsol gerekmez"},es:{t:"Juegos en la nube",d:"Juegos en la nube - Sin consola"},de:{t:"Cloud-Gaming",d:"Cloud-Gaming - Keine Konsole"},fr:{t:"Cloud Gaming",d:"Jeux en cloud - Sans console"},ar:{t:"الألعاب السحابية",d:"بث الألعاب السحابي"},ru:{t:"Облачный гейминг",d:"Облачный стриминг"},pt:{t:"Jogos em nuvem",d:"Jogos em nuvem"},it:{t:"Cloud Gaming",d:"Gioco in cloud"},zh:{t:"云游戏",d:"云游戏流媒体"}},
L_fresh:{en:{t:"Fresh Grocery",d:"Fresh groceries and market - Saves hours weekly"},tr:{t:"Taze Market",d:"Taze market ve gıda - Haftada saatler kazandırır"},es:{t:"Comestibles frescos",d:"Comestibles frescos - Ahorra horas"},de:{t:"Frische Lebensmittel",d:"Frische Lebensmittel - Spart Stunden"},fr:{t:"Courses fraîches",d:"Courses fraîches - Économise des heures"},ar:{t:"بقالة طازجة",d:"بقالة طازجة - يوفر ساعات"},ru:{t:"Свежие продукты",d:"Свежие продукты - экономия часов"},pt:{t:"Mercearia fresca",d:"Mercearia fresca - economiza horas"},it:{t:"Spesa fresca",d:"Spesa fresca - risparmia ore"},zh:{t:"新鲜杂货",d:"新鲜杂货 - 节省数小时"}},
L_wholefoods:{en:{t:"Organic Market",d:"Organic food products - Premium quality"},tr:{t:"Organik Market",d:"Organik gıda ürünleri - Premium kalite"},es:{t:"Mercado orgánico",d:"Productos orgánicos - Calidad premium"},de:{t:"Bio-Markt",d:"Bio-Produkte - Premium-Qualität"},fr:{t:"Marché bio",d:"Produits biologiques - Qualité premium"},ar:{t:"سوق عضوي",d:"منتجات عضوية - جودة عالية"},ru:{t:"Органический рынок",d:"Органические продукты - премиум"},pt:{t:"Mercado orgânico",d:"Produtos orgânicos - qualidade premium"},it:{t:"Mercato biologico",d:"Prodotti biologici - qualità premium"},zh:{t:"有机市场",d:"有机食品 - 优质品质"}},
L_go:{en:{t:"Checkout-Free Store",d:"Checkout-free shopping - Just grab and go"},tr:{t:"Kasasız Mağaza",d:"Kasasız alışveriş - Al ve çık"},es:{t:"Tienda sin caja",d:"Compra sin caja"},de:{t:"Kassenloser Laden",d:"Kassenlos einkaufen"},fr:{t:"Magasin sans caisse",d:"Achats sans caisse"},ar:{t:"متجر بدون صندوق",d:"تسوق بدون صندوق"},ru:{t:"Магазин без касс",d:"Покупки без касс"},pt:{t:"Loja sem caixa",d:"Compras sem caixa"},it:{t:"Negozio senza cassa",d:"Acquisti senza cassa"},zh:{t:"无收银商店",d:"无收银购物"}},
L_haul:{en:{t:"Budget Finds: Discover new faves for less",d:"Affordable discoveries - Budget-friendly finds"},tr:{t:"Bütçe Dostu: Daha ucuza yeni favoriler",d:"Uygun keşifler - Bütçe dostu buluntular"},es:{t:"Hallazgos económicos: nuevos favoritos por menos",d:"Descubrimientos asequibles"},de:{t:"Schnäppchen: Neue Favoriten günstiger",d:"Günstige Entdeckungen"},fr:{t:"Bonnes affaires : Nouveaux favoris à petit prix",d:"Découvertes abordables"},ar:{t:"اكتشافات اقتصادية: مفضلات جديدة بأسعار أقل",d:"اكتشافات بأسعار معقولة"},ru:{t:"Бюджетные находки: новые фавориты дешевле",d:"Доступные находки"},pt:{t:"Achados econômicos: novos favoritos por menos",d:"Descobertas acessíveis"},it:{t:"Occasioni economiche: nuovi preferiti a meno",d:"Scoperte convenienti"},zh:{t:"经济之选：以更低价格发现新宠",d:"实惠发现"}},
L_luxury:{en:{t:"Luxury Stores",d:"Luxury brands - Authentic premium products"},tr:{t:"Lüks Mağazalar",d:"Lüks markalar - Orijinal premium ürünler"},es:{t:"Tiendas de lujo",d:"Marcas de lujo"},de:{t:"Luxusgeschäfte",d:"Luxusmarken"},fr:{t:"Boutiques de luxe",d:"Marques de luxe"},ar:{t:"متاجر فاخرة",d:"ماركات فاخرة"},ru:{t:"Люксовые магазины",d:"Люксовые бренды"},pt:{t:"Lojas de luxo",d:"Marcas de luxo"},it:{t:"Negozi di lusso",d:"Marchi di lusso"},zh:{t:"奢侈品店",d:"奢侈品牌"}},
L_fashion:{en:{t:"Fashion Store",d:"Clothing, shoes - Latest trends"},tr:{t:"Moda Mağazası",d:"Giyim, ayakkabı - Son trendler"},es:{t:"Tienda de moda",d:"Ropa, zapatos - Últimas tendencias"},de:{t:"Mode-Shop",d:"Kleidung, Schuhe"},fr:{t:"Boutique mode",d:"Vêtements, chaussures"},ar:{t:"متجر الأزياء",d:"ملابس وأحذية"},ru:{t:"Магазин моды",d:"Одежда, обувь"},pt:{t:"Loja de moda",d:"Roupas, sapatos"},it:{t:"Negozio moda",d:"Abbigliamento, scarpe"},zh:{t:"时尚商店",d:"服装、鞋子"}},
L_gift_shop:{en:{t:"Gift Shop",d:"Gift ideas - For every occasion"},tr:{t:"Hediye Mağazası",d:"Hediye fikirleri - Her durum için"},es:{t:"Tienda de regalos",d:"Ideas de regalo"},de:{t:"Geschenkeshop",d:"Geschenkideen"},fr:{t:"Boutique cadeaux",d:"Idées cadeaux"},ar:{t:"متجر الهدايا",d:"أفكار هدايا"},ru:{t:"Магазин подарков",d:"Идеи подарков"},pt:{t:"Loja de presentes",d:"Ideias de presentes"},it:{t:"Negozio regali",d:"Idee regalo"},zh:{t:"礼品店",d:"礼物创意"}},
L_interest:{en:{t:"Shop By Interest",d:"Shopping by hobbies - Find your passion"},tr:{t:"İlgi Alanına Göre Alışveriş",d:"Hobilere göre alışveriş"},es:{t:"Comprar por interés",d:"Compras por aficiones"},de:{t:"Nach Interesse einkaufen",d:"Einkaufen nach Hobbys"},fr:{t:"Acheter par intérêt",d:"Achats par passions"},ar:{t:"التسوق حسب الاهتمام",d:"التسوق حسب الهوايات"},ru:{t:"Покупки по интересам",d:"Покупки по увлечениям"},pt:{t:"Comprar por interesse",d:"Compras por hobbies"},it:{t:"Acquista per interesse",d:"Acquisti per hobby"},zh:{t:"按兴趣购物",d:"按爱好购物"}},
L_custom:{en:{t:"Custom Products",d:"Personalized products - Make it unique"},tr:{t:"Özel Yapım Ürünler",d:"Kişiselleştirilmiş ürünler"},es:{t:"Productos personalizados",d:"Productos personalizados"},de:{t:"Individuelle Produkte",d:"Personalisierte Produkte"},fr:{t:"Produits personnalisés",d:"Produits personnalisés"},ar:{t:"منتجات مخصصة",d:"منتجات مخصصة"},ru:{t:"Индивидуальные товары",d:"Персонализированные товары"},pt:{t:"Produtos personalizados",d:"Produtos personalizados"},it:{t:"Prodotti personalizzati",d:"Prodotti personalizzati"},zh:{t:"个性化产品",d:"个性化产品"}},
L_outlet:{en:{t:"Discount Outlet",d:"Discounted products - Up to 70% off"},tr:{t:"İndirim Outlet",d:"İndirimli ürünler - %70'e kadar"},es:{t:"Outlet de descuentos",d:"Productos con descuento"},de:{t:"Rabatt-Outlet",d:"Reduzierte Produkte"},fr:{t:"Outlet de promotions",d:"Produits en promo"},ar:{t:"متجر الخصومات",d:"منتجات مخفضة"},ru:{t:"Дисконт-аутлет",d:"Товары со скидкой"},pt:{t:"Outlet de descontos",d:"Produtos com desconto"},it:{t:"Outlet sconti",d:"Prodotti scontati"},zh:{t:"折扣店",d:"折扣产品"}},
L_handpicked:{en:{t:"Handpicked",d:"Curated collections - Editor's choice"},tr:{t:"Özenle Seçilmiş",d:"Küratörlü koleksiyonlar"},es:{t:"Seleccionados",d:"Colecciones curadas"},de:{t:"Handverlesen",d:"Kuratierte Sammlungen"},fr:{t:"Sélection",d:"Collections sélectionnées"},ar:{t:"مختارة يدويًا",d:"مجموعات مختارة"},ru:{t:"Отобрано вручную",d:"Отобранные коллекции"},pt:{t:"Escolhidos a dedo",d:"Coleções selecionadas"},it:{t:"Selezionati",d:"Collezioni curate"},zh:{t:"精选",d:"精选系列"}},
L_live:{en:{t:"Live Shopping",d:"Live shopping broadcasts - Interactive deals"},tr:{t:"Canlı Alışveriş",d:"Canlı alışveriş yayınları"},es:{t:"Compras en vivo",d:"Compras en vivo"},de:{t:"Live-Shopping",d:"Live-Shopping"},fr:{t:"Achats en direct",d:"Achats en direct"},ar:{t:"التسوق المباشر",d:"البث المباشر للتسوق"},ru:{t:"Прямые покупки",d:"Прямые трансляции"},pt:{t:"Compras ao vivo",d:"Compras ao vivo"},it:{t:"Shopping dal vivo",d:"Shopping dal vivo"},zh:{t:"直播购物",d:"直播购物"}},
L_wf_catering:{en:{t:"Organic Market Catering",d:"Event catering - Impress your guests"},tr:{t:"Organik Market Catering",d:"Etkinlik catering"},es:{t:"Catering de mercado orgánico",d:"Catering para eventos"},de:{t:"Bio-Markt Catering",d:"Event-Catering"},fr:{t:"Traiteur marché bio",d:"Traiteur événementiel"},ar:{t:"خدمات طعام السوق العضوي",d:"تقديم الطعام للفعاليات"},ru:{t:"Кейтеринг органического рынка",d:"Кейтеринг для мероприятий"},pt:{t:"Catering de mercado orgânico",d:"Catering para eventos"},it:{t:"Catering mercato biologico",d:"Catering per eventi"},zh:{t:"有机市场餐饮",d:"活动餐饮"}},
L_shopping_main:{en:{t:"Smart Shopping: Spend less. Smile more.",d:"Main shopping page - Your starting point"},tr:{t:"Akıllı Alışveriş: Az harca. Çok gülümse.",d:"Ana alışveriş sayfası"},es:{t:"Compras inteligentes: Gasta menos. Sonríe más.",d:"Página principal"},de:{t:"Smart Shopping: Weniger zahlen. Mehr lächeln.",d:"Hauptseite"},fr:{t:"Shopping intelligent : Dépensez moins. Souriez plus.",d:"Page principale"},ar:{t:"التسوق الذكي: أنفق أقل. ابتسم أكثر.",d:"صفحة التسوق الرئيسية"},ru:{t:"Умные покупки: Трать меньше. Улыбайся больше.",d:"Главная страница"},pt:{t:"Compras inteligentes: Gaste menos. Sorria mais.",d:"Página principal"},it:{t:"Shopping intelligente: Spendi meno. Sorridi di più.",d:"Pagina principale"},zh:{t:"智能购物：少花钱。多微笑。",d:"主购物页"}},
L_choice:{en:{t:"Highly Rated",d:"Highly-rated products - Top recommended"},tr:{t:"Yüksek Puanlı",d:"Yüksek puanlı ürünler"},es:{t:"Mejor valorados",d:"Productos mejor valorados"},de:{t:"Top-bewertet",d:"Top-bewertete Produkte"},fr:{t:"Très bien notés",d:"Produits bien notés"},ar:{t:"عالي التقييم",d:"منتجات عالية التقييم"},ru:{t:"Высоко оценённые",d:"Высоко оценённые товары"},pt:{t:"Bem avaliados",d:"Produtos bem avaliados"},it:{t:"Molto apprezzati",d:"Prodotti molto apprezzati"},zh:{t:"高评分",d:"高评分产品"}},
L_trending:{en:{t:"Trending Now",d:"Trending products - What's popular now"},tr:{t:"Şu Anda Trend",d:"Trend ürünler"},es:{t:"En tendencia",d:"Productos en tendencia"},de:{t:"Im Trend",d:"Trendprodukte"},fr:{t:"Tendances",d:"Produits tendance"},ar:{t:"الرائج الآن",d:"منتجات رائجة"},ru:{t:"В тренде",d:"Популярные товары"},pt:{t:"Em alta",d:"Produtos em alta"},it:{t:"Di tendenza",d:"Prodotti di tendenza"},zh:{t:"当前热门",d:"热门产品"}},
L_sameday:{en:{t:"Same-Day Store",d:"Same-day delivery - Get it today"},tr:{t:"Aynı Gün Mağaza",d:"Aynı gün teslimat"},es:{t:"Tienda del mismo día",d:"Entrega el mismo día"},de:{t:"Lieferung am selben Tag",d:"Lieferung heute"},fr:{t:"Livraison le jour même",d:"Livraison aujourd'hui"},ar:{t:"متجر التوصيل في نفس اليوم",d:"توصيل اليوم"},ru:{t:"Доставка в тот же день",d:"Доставка сегодня"},pt:{t:"Loja do mesmo dia",d:"Entrega no mesmo dia"},it:{t:"Consegna in giornata",d:"Consegna oggi"},zh:{t:"当日送达商店",d:"当日送达"}},
L_basics:{en:{t:"Essential Basics",d:"Essential product line - Quality at low prices"},tr:{t:"Temel Ürünler",d:"Temel ürün serisi - Düşük fiyata kalite"},es:{t:"Básicos esenciales",d:"Línea esencial"},de:{t:"Grundprodukte",d:"Grundproduktlinie"},fr:{t:"Gamme essentielle",d:"Gamme essentielle"},ar:{t:"الأساسيات",d:"خط المنتجات الأساسية"},ru:{t:"Базовые товары",d:"Базовая линейка"},pt:{t:"Básicos essenciais",d:"Linha essencial"},it:{t:"Essenziali",d:"Linea essenziale"},zh:{t:"基础必需品",d:"基础产品线"}},
L_gaming_deals:{en:{t:"Gaming Deals",d:"Game and equipment deals - Save on gaming"},tr:{t:"Oyun Fırsatları",d:"Oyun ve ekipman fırsatları"},es:{t:"Ofertas de gaming",d:"Ofertas de juegos"},de:{t:"Gaming-Angebote",d:"Spiele-Angebote"},fr:{t:"Offres gaming",d:"Offres jeux"},ar:{t:"عروض الألعاب",d:"عروض الألعاب"},ru:{t:"Игровые скидки",d:"Скидки на игры"},pt:{t:"Ofertas de jogos",d:"Ofertas de jogos"},it:{t:"Offerte gaming",d:"Offerte giochi"},zh:{t:"游戏优惠",d:"游戏优惠"}},
L_gift_cards:{en:{t:"Gift Cards",d:"Gift cards - Perfect last-minute gifts"},tr:{t:"Hediye Kartları",d:"Hediye kartları"},es:{t:"Tarjetas regalo",d:"Tarjetas regalo"},de:{t:"Geschenkkarten",d:"Geschenkkarten"},fr:{t:"Cartes cadeaux",d:"Cartes cadeaux"},ar:{t:"بطاقات هدايا",d:"بطاقات هدايا"},ru:{t:"Подарочные карты",d:"Подарочные карты"},pt:{t:"Cartões-presente",d:"Cartões-presente"},it:{t:"Carte regalo",d:"Carte regalo"},zh:{t:"礼品卡",d:"礼品卡"}},
L_audible_deals:{en:{t:"Audiobook Deals",d:"Audiobook deals - Listen while commuting"},tr:{t:"Sesli Kitap Fırsatları",d:"Sesli kitap fırsatları"},es:{t:"Ofertas de audiolibros",d:"Ofertas de audiolibros"},de:{t:"Hörbuch-Angebote",d:"Hörbuch-Angebote"},fr:{t:"Offres livres audio",d:"Offres livres audio"},ar:{t:"عروض الكتب الصوتية",d:"عروض الكتب الصوتية"},ru:{t:"Скидки на аудиокниги",d:"Скидки на аудиокниги"},pt:{t:"Ofertas de audiolivros",d:"Ofertas de audiolivros"},it:{t:"Offerte audiolibri",d:"Offerte audiolibri"},zh:{t:"有声读物优惠",d:"有声读物优惠"}},
L_clothing_main:{en:{t:"Clothing & Fashion",d:"Fashion collection - Complete your style"},tr:{t:"Giyim & Moda",d:"Moda koleksiyonu"},es:{t:"Ropa y moda",d:"Colección de moda"},de:{t:"Kleidung & Mode",d:"Modekollektion"},fr:{t:"Vêtements et mode",d:"Collection mode"},ar:{t:"الملابس والأزياء",d:"مجموعة الأزياء"},ru:{t:"Одежда и мода",d:"Модная коллекция"},pt:{t:"Roupas e moda",d:"Coleção de moda"},it:{t:"Abbigliamento e moda",d:"Collezione moda"},zh:{t:"服装与时尚",d:"时尚系列"}},
L_prime_trial:{en:{t:"Membership Free Trial",d:"30-day free trial - Test all benefits"},tr:{t:"Üyelik Ücretsiz Deneme",d:"30 günlük ücretsiz deneme"},es:{t:"Prueba gratuita de membresía",d:"Prueba gratuita 30 días"},de:{t:"Mitgliedschaft kostenlos testen",d:"30 Tage kostenlos testen"},fr:{t:"Essai gratuit d'adhésion",d:"Essai gratuit 30 jours"},ar:{t:"تجربة عضوية مجانية",d:"تجربة مجانية 30 يومًا"},ru:{t:"Бесплатная пробная подписка",d:"30-дневная пробная"},pt:{t:"Teste grátis de assinatura",d:"Teste grátis 30 dias"},it:{t:"Prova gratuita abbonamento",d:"Prova gratuita 30 giorni"},zh:{t:"会员免费试用",d:"30 天免费试用"}},
L_prime_young_trial:{en:{t:"Student Membership Trial",d:"Student trial - Half price for students"},tr:{t:"Öğrenci Üyelik Denemesi",d:"Öğrenci denemesi"},es:{t:"Prueba de membresía estudiante",d:"Prueba estudiante"},de:{t:"Studenten-Mitgliedschaft testen",d:"Studenten-Test"},fr:{t:"Essai adhésion étudiant",d:"Essai étudiant"},ar:{t:"تجربة عضوية الطلاب",d:"تجربة الطلاب"},ru:{t:"Студенческая подписка - пробная",d:"Студенческая пробная"},pt:{t:"Teste de assinatura estudante",d:"Teste estudante"},it:{t:"Prova abbonamento studenti",d:"Prova studenti"},zh:{t:"学生会员试用",d:"学生试用"}},
L_prime_paid:{en:{t:"Paid Membership",d:"Subscribe to membership - Best value"},tr:{t:"Ücretli Üyelik",d:"Üyeliğe abone olun"},es:{t:"Membresía de pago",d:"Suscríbete"},de:{t:"Kostenpflichtige Mitgliedschaft",d:"Mitgliedschaft abonnieren"},fr:{t:"Adhésion payante",d:"Abonnez-vous"},ar:{t:"عضوية مدفوعة",d:"اشترك"},ru:{t:"Платная подписка",d:"Оформить подписку"},pt:{t:"Assinatura paga",d:"Assine"},it:{t:"Abbonamento a pagamento",d:"Abbonati"},zh:{t:"付费会员",d:"订阅会员"}},
L_prime_young_paid:{en:{t:"Student Paid Membership",d:"Membership for young adults - Save 50%"},tr:{t:"Öğrenci Ücretli Üyelik",d:"Genç yetişkin üyeliği"},es:{t:"Membresía de pago para estudiantes",d:"Membresía para jóvenes"},de:{t:"Studenten-Mitgliedschaft",d:"Junge-Erwachsene-Abo"},fr:{t:"Adhésion payante étudiant",d:"Adhésion jeunes adultes"},ar:{t:"عضوية الطلاب المدفوعة",d:"عضوية الشباب"},ru:{t:"Студенческая платная подписка",d:"Подписка для молодёжи"},pt:{t:"Assinatura estudante paga",d:"Assinatura jovem"},it:{t:"Abbonamento studenti",d:"Abbonamento giovani"},zh:{t:"学生付费会员",d:"青少年会员"}},
L_prime_access_trial:{en:{t:"Access Membership - Free Trial or Paid",d:"For assistance recipients - Discounted rate"},tr:{t:"Erişim Üyeliği - Deneme veya Ücretli",d:"Yardım alanlar için"},es:{t:"Membresía de acceso - Prueba o pago",d:"Para beneficiarios"},de:{t:"Zugangs-Mitgliedschaft - Test oder Abo",d:"Für Unterstützungsempfänger"},fr:{t:"Adhésion d'accès - Essai ou payante",d:"Pour bénéficiaires"},ar:{t:"عضوية الوصول - تجربة أو مدفوعة",d:"لمتلقي المساعدة"},ru:{t:"Подписка Access - пробная или платная",d:"Для получателей помощи"},pt:{t:"Assinatura de acesso - teste ou paga",d:"Para beneficiários"},it:{t:"Abbonamento Access - prova o pagamento",d:"Per beneficiari"},zh:{t:"访问会员 - 试用或付费",d:"援助领取者"}},
L_prime_video_trial:{en:{t:"Video Streaming Add-ons - Free Trial",d:"Try video channels - 7-day free trial"},tr:{t:"Video Yayın Eklentileri - Ücretsiz Deneme",d:"Video kanallarını deneyin"},es:{t:"Complementos de video - Prueba gratis",d:"Prueba canales"},de:{t:"Video-Streaming-Add-ons - Gratis-Test",d:"Video-Kanäle testen"},fr:{t:"Modules vidéo - Essai gratuit",d:"Essayez les chaînes"},ar:{t:"إضافات الفيديو - تجربة مجانية",d:"تجربة قنوات الفيديو"},ru:{t:"Видео-дополнения - бесплатный тест",d:"Попробуйте видеоканалы"},pt:{t:"Complementos de vídeo - teste grátis",d:"Experimente canais"},it:{t:"Componenti video - prova gratis",d:"Prova canali video"},zh:{t:"视频流媒体附加订阅 - 免费试用",d:"试用视频频道"}},
L_prime_video_paid:{en:{t:"Video Streaming Add-ons - Paid",d:"Subscribe to video channels - Premium content"},tr:{t:"Video Yayın Eklentileri - Ücretli",d:"Video kanallarına abone olun"},es:{t:"Complementos de video - Pago",d:"Suscríbete a canales"},de:{t:"Video-Streaming-Add-ons - Kostenpflichtig",d:"Video-Kanäle abonnieren"},fr:{t:"Modules vidéo - Payant",d:"Abonnez-vous aux chaînes"},ar:{t:"إضافات الفيديو - مدفوعة",d:"اشترك في القنوات"},ru:{t:"Видео-дополнения - платные",d:"Подписка на видеоканалы"},pt:{t:"Complementos de vídeo - pagos",d:"Assine canais"},it:{t:"Componenti video - a pagamento",d:"Abbonati ai canali"},zh:{t:"视频流媒体附加订阅 - 付费",d:"订阅视频频道"}},
L_audible_plus_trial:{en:{t:"Audiobooks Plus Free Trial",d:"Try Audiobooks Plus - 30-day free trial"},tr:{t:"Sesli Kitaplar Plus Ücretsiz Deneme",d:"Sesli Kitaplar Plus'ı deneyin"},es:{t:"Prueba gratis Audiolibros Plus",d:"Prueba Audiolibros Plus"},de:{t:"Hörbücher Plus Gratis-Test",d:"Hörbücher Plus testen"},fr:{t:"Essai gratuit Livres audio Plus",d:"Essayez Livres audio Plus"},ar:{t:"تجربة الكتب الصوتية بلس",d:"تجربة الكتب الصوتية بلس"},ru:{t:"Аудиокниги Plus бесплатный тест",d:"Попробуйте Аудиокниги Plus"},pt:{t:"Teste grátis Audiolivros Plus",d:"Teste Audiolivros Plus"},it:{t:"Prova gratuita Audiolibri Plus",d:"Prova Audiolibri Plus"},zh:{t:"有声读物 Plus 免费试用",d:"试用有声读物 Plus"}},
L_audible_prem_trial:{en:{t:"Audiobooks Premium Free Trial",d:"Try Premium - Includes 1 free book"},tr:{t:"Sesli Kitaplar Premium Ücretsiz Deneme",d:"Premium'u deneyin"},es:{t:"Prueba Audiolibros Premium",d:"Prueba Premium"},de:{t:"Hörbücher Premium Gratis-Test",d:"Premium testen"},fr:{t:"Essai Livres audio Premium",d:"Essayez Premium"},ar:{t:"تجربة الكتب الصوتية بريميوم",d:"جرب بريميوم"},ru:{t:"Аудиокниги Premium бесплатный тест",d:"Попробуйте Premium"},pt:{t:"Teste Audiolivros Premium",d:"Teste Premium"},it:{t:"Prova Audiolibri Premium",d:"Prova Premium"},zh:{t:"有声读物 Premium 免费试用",d:"试用 Premium"}},
L_audible_plus:{en:{t:"Audiobooks Plus Membership",d:"Audiobooks Plus subscription - Unlimited listening"},tr:{t:"Sesli Kitaplar Plus Üyelik",d:"Sesli Kitaplar Plus aboneliği"},es:{t:"Membresía Audiolibros Plus",d:"Suscripción Audiolibros Plus"},de:{t:"Hörbücher Plus Mitgliedschaft",d:"Hörbücher Plus Abo"},fr:{t:"Adhésion Livres audio Plus",d:"Abonnement Livres audio Plus"},ar:{t:"عضوية الكتب الصوتية بلس",d:"اشتراك الكتب الصوتية بلس"},ru:{t:"Подписка Аудиокниги Plus",d:"Подписка Аудиокниги Plus"},pt:{t:"Assinatura Audiolivros Plus",d:"Assinatura Audiolivros Plus"},it:{t:"Abbonamento Audiolibri Plus",d:"Abbonamento Audiolibri Plus"},zh:{t:"有声读物 Plus 会员",d:"有声读物 Plus 订阅"}},
L_audible_prem_annual:{en:{t:"Audiobooks Premium Annual",d:"Annual audiobook - Best value, 12 credits"},tr:{t:"Sesli Kitaplar Premium Yıllık",d:"Yıllık sesli kitap"},es:{t:"Audiolibros Premium anual",d:"Audiolibro anual"},de:{t:"Hörbücher Premium Jahres-Abo",d:"Jährliches Hörbuch"},fr:{t:"Livres audio Premium annuel",d:"Livre audio annuel"},ar:{t:"الكتب الصوتية بريميوم السنوية",d:"اشتراك سنوي"},ru:{t:"Аудиокниги Premium годовые",d:"Годовая подписка"},pt:{t:"Audiolivros Premium anual",d:"Audiolivro anual"},it:{t:"Audiolibri Premium annuale",d:"Audiolibro annuale"},zh:{t:"有声读物 Premium 年度会员",d:"年度有声读物"}},
L_audible_prem_monthly:{en:{t:"Audiobooks Premium Monthly",d:"Monthly audiobook - 1 credit per month"},tr:{t:"Sesli Kitaplar Premium Aylık",d:"Aylık sesli kitap"},es:{t:"Audiolibros Premium mensual",d:"Audiolibro mensual"},de:{t:"Hörbücher Premium Monats-Abo",d:"Monatliches Hörbuch"},fr:{t:"Livres audio Premium mensuel",d:"Livre audio mensuel"},ar:{t:"الكتب الصوتية بريميوم الشهرية",d:"اشتراك شهري"},ru:{t:"Аудиокниги Premium месячные",d:"Месячная подписка"},pt:{t:"Audiolivros Premium mensal",d:"Audiolivro mensal"},it:{t:"Audiolibri Premium mensile",d:"Audiolibro mensile"},zh:{t:"有声读物 Premium 月度会员",d:"月度有声读物"}},
L_audible_gift:{en:{t:"Audiobooks Gift Membership: 1-3-6-12 months",d:"Gift audiobook - Perfect for book lovers"},tr:{t:"Sesli Kitaplar Hediye Üyelik: 1-3-6-12 ay",d:"Hediye sesli kitap"},es:{t:"Membresía regalo Audiolibros: 1-3-6-12 meses",d:"Audiolibro de regalo"},de:{t:"Hörbücher Geschenk-Abo: 1-3-6-12 Monate",d:"Hörbuch-Geschenk"},fr:{t:"Adhésion cadeau Livres audio : 1-3-6-12 mois",d:"Livre audio cadeau"},ar:{t:"عضوية الكتب الصوتية كهدية",d:"كتاب صوتي كهدية"},ru:{t:"Аудиокниги подарочная подписка",d:"Аудиокнига в подарок"},pt:{t:"Assinatura presente Audiolivros",d:"Audiolivro de presente"},it:{t:"Abbonamento regalo Audiolibri",d:"Audiolibro regalo"},zh:{t:"有声读物礼品会员",d:"有声读物礼品"}},
L_kindle_trial:{en:{t:"E-Books Unlimited Free Trial",d:"Try unlimited e-books - 30-day free trial"},tr:{t:"Sınırsız E-Kitap Ücretsiz Deneme",d:"Sınırsız e-kitap deneyin"},es:{t:"Prueba gratuita E-Books Unlimited",d:"Prueba e-books ilimitados"},de:{t:"E-Books Unbegrenzt Gratis-Test",d:"Unbegrenzte E-Books"},fr:{t:"Essai gratuit E-Books illimités",d:"E-books illimités"},ar:{t:"تجربة كتب إلكترونية غير محدودة",d:"تجربة كتب إلكترونية غير محدودة"},ru:{t:"Безлимитные книги бесплатный тест",d:"Неограниченные книги"},pt:{t:"Teste grátis E-Books Unlimited",d:"E-books ilimitados"},it:{t:"Prova gratuita E-Book illimitati",d:"E-book illimitati"},zh:{t:"无限电子书免费试用",d:"无限电子书"}},
L_kindle_promos:{en:{t:"E-Books Unlimited Special Promos",d:"E-book special offers - Limited time deals"},tr:{t:"Sınırsız E-Kitap Özel Promosyonlar",d:"E-kitap özel teklifleri"},es:{t:"Promos especiales E-Books Unlimited",d:"Ofertas de e-books"},de:{t:"E-Books Unbegrenzt Sonderangebote",d:"E-Book-Sonderangebote"},fr:{t:"Promos spéciales E-Books illimités",d:"Offres e-books"},ar:{t:"عروض الكتب الإلكترونية الخاصة",d:"عروض الكتب الإلكترونية"},ru:{t:"Безлимитные книги спецпредложения",d:"Специальные предложения"},pt:{t:"Promoções especiais E-Books Unlimited",d:"Ofertas de e-books"},it:{t:"Promo speciali E-Book illimitati",d:"Offerte e-book"},zh:{t:"无限电子书特惠",d:"电子书特惠"}},
L_kindle_membership:{en:{t:"E-Books Unlimited Membership: 6-12-24 months",d:"6-12-24 month membership - Save up to 30%"},tr:{t:"Sınırsız E-Kitap Üyelik: 6-12-24 ay",d:"6-12-24 aylık üyelik"},es:{t:"Membresía E-Books Unlimited: 6-12-24 meses",d:"Membresía 6-12-24 meses"},de:{t:"E-Books Unbegrenzt Abo: 6-12-24 Monate",d:"6-12-24 Monate"},fr:{t:"Adhésion E-Books illimités : 6-12-24 mois",d:"Abonnement 6-12-24 mois"},ar:{t:"عضوية الكتب الإلكترونية: 6-12-24 شهرًا",d:"عضوية 6-12-24"},ru:{t:"Безлимитные книги подписка: 6-12-24 мес.",d:"Подписка 6-12-24"},pt:{t:"Assinatura E-Books Unlimited: 6-12-24 meses",d:"Assinatura 6-12-24"},it:{t:"Abbonamento E-Book illimitati: 6-12-24 mesi",d:"Abbonamento 6-12-24"},zh:{t:"无限电子书会员：6-12-24 个月",d:"6-12-24 月会员"}},
L_music_trial:{en:{t:"Music Streaming Free Trial",d:"Try unlimited music - 30-day free trial"},tr:{t:"Müzik Yayını Ücretsiz Deneme",d:"Sınırsız müzik deneyin"},es:{t:"Prueba gratuita Música ilimitada",d:"Música ilimitada"},de:{t:"Musik-Streaming Gratis-Test",d:"Unbegrenzte Musik"},fr:{t:"Essai gratuit Musique illimitée",d:"Musique illimitée"},ar:{t:"تجربة بث الموسيقى المجانية",d:"تجربة موسيقى غير محدودة"},ru:{t:"Музыкальный стриминг бесплатный тест",d:"Неограниченная музыка"},pt:{t:"Teste grátis Música ilimitada",d:"Música ilimitada"},it:{t:"Prova gratuita Musica illimitata",d:"Musica illimitata"},zh:{t:"音乐流媒体免费试用",d:"无限音乐"}},
L_music_paid:{en:{t:"Music Streaming Paid Subscription",d:"Music subscription - 90 million songs"},tr:{t:"Müzik Yayını Ücretli Abonelik",d:"Müzik aboneliği"},es:{t:"Suscripción Música ilimitada",d:"Suscripción de música"},de:{t:"Musik-Streaming Abo",d:"Musik-Abo"},fr:{t:"Abonnement Musique illimitée",d:"Abonnement musique"},ar:{t:"اشتراك بث الموسيقى المدفوع",d:"اشتراك موسيقى"},ru:{t:"Музыкальный стриминг подписка",d:"Музыкальная подписка"},pt:{t:"Assinatura Música ilimitada",d:"Assinatura de música"},it:{t:"Abbonamento Musica illimitata",d:"Abbonamento musica"},zh:{t:"音乐流媒体付费订阅",d:"音乐订阅"}},
L_music_promos:{en:{t:"Music Streaming Special Promotions",d:"Music special offers - Student and family plans"},tr:{t:"Müzik Yayını Özel Promosyonlar",d:"Müzik özel teklifleri"},es:{t:"Promos especiales Música ilimitada",d:"Ofertas de música"},de:{t:"Musik-Streaming Sonderangebote",d:"Musik-Sonderangebote"},fr:{t:"Promos spéciales Musique illimitée",d:"Offres musique"},ar:{t:"عروض بث الموسيقى الخاصة",d:"عروض موسيقى"},ru:{t:"Музыкальный стриминг спецпредложения",d:"Спецпредложения"},pt:{t:"Promoções especiais Música ilimitada",d:"Ofertas de música"},it:{t:"Promo speciali Musica illimitata",d:"Offerte musica"},zh:{t:"音乐流媒体特惠",d:"音乐特惠"}},
L_prime_music_trial:{en:{t:"Music Streaming Free Trial",d:"Try Music Streaming - Included with Membership"},tr:{t:"Müzik Yayını Ücretsiz Deneme",d:"Müzik Yayını'nı deneyin - Üyeliğe dahil"},es:{t:"Prueba gratuita Música ilimitada",d:"Prueba Música ilimitada"},de:{t:"Musik-Streaming Gratis-Test",d:"Musik-Streaming testen"},fr:{t:"Essai gratuit Musique illimitée",d:"Essayez Musique illimitée"},ar:{t:"تجربة بث الموسيقى المجانية",d:"جرب بث الموسيقى"},ru:{t:"Музыкальный стриминг бесплатный тест",d:"Попробуйте музыкальный стриминг"},pt:{t:"Teste grátis Música ilimitada",d:"Teste Música ilimitada"},it:{t:"Prova gratuita Musica illimitata",d:"Prova Musica illimitata"},zh:{t:"音乐流媒体免费试用",d:"试用音乐流媒体"}},
L_baby_reg:{en:{t:"Baby Registry Create",d:"Create baby registry - Welcome box included"},tr:{t:"Bebek Listesi Oluştur",d:"Bebek listesi oluşturun"},es:{t:"Crear lista de bebé",d:"Crea lista de bebé"},de:{t:"Baby-Geschenkliste erstellen",d:"Baby-Geschenkliste"},fr:{t:"Créer liste de naissance",d:"Liste de naissance"},ar:{t:"إنشاء سجل مولود",d:"إنشاء سجل المولود"},ru:{t:"Создать список для малыша",d:"Список для малыша"},pt:{t:"Criar lista de bebê",d:"Lista de bebê"},it:{t:"Crea lista nascita",d:"Lista nascita"},zh:{t:"创建婴儿礼物清单",d:"婴儿礼物清单"}},
L_wedding_reg:{en:{t:"Wedding Registry Create",d:"Create wedding registry - Free thank you notes"},tr:{t:"Düğün Listesi Oluştur",d:"Düğün listesi oluşturun"},es:{t:"Crear lista de bodas",d:"Lista de bodas"},de:{t:"Hochzeitsliste erstellen",d:"Hochzeitsliste"},fr:{t:"Créer liste de mariage",d:"Liste de mariage"},ar:{t:"إنشاء سجل زفاف",d:"سجل الزفاف"},ru:{t:"Создать свадебный список",d:"Свадебный список"},pt:{t:"Criar lista de casamento",d:"Lista de casamento"},it:{t:"Crea lista nozze",d:"Lista nozze"},zh:{t:"创建婚礼礼物清单",d:"婚礼礼物清单"}},
L_ebt:{en:{t:"EBT Card Registration",d:"EBT card registration - Use benefits online"},tr:{t:"EBT Kart Kaydı",d:"EBT kart kaydı"},es:{t:"Registro tarjeta EBT",d:"Registro tarjeta EBT"},de:{t:"EBT-Kartenregistrierung",d:"EBT-Kartenregistrierung"},fr:{t:"Inscription carte EBT",d:"Inscription carte EBT"},ar:{t:"تسجيل بطاقة EBT",d:"تسجيل بطاقة EBT"},ru:{t:"Регистрация карты EBT",d:"Регистрация карты EBT"},pt:{t:"Registro cartão EBT",d:"Registro cartão EBT"},it:{t:"Registrazione carta EBT",d:"Registrazione carta EBT"},zh:{t:"EBT 卡注册",d:"EBT 卡注册"}},
L_business:{en:{t:"Business Solutions",d:"Business service - Multi-user accounts"},tr:{t:"İş Çözümleri",d:"İş hizmeti - Çok kullanıcılı"},es:{t:"Soluciones empresariales",d:"Servicio empresarial"},de:{t:"Geschäftslösungen",d:"Geschäftsdienst"},fr:{t:"Solutions professionnelles",d:"Service entreprise"},ar:{t:"حلول الأعمال",d:"خدمة الأعمال"},ru:{t:"Бизнес-решения",d:"Бизнес-сервис"},pt:{t:"Soluções empresariais",d:"Serviço empresarial"},it:{t:"Soluzioni business",d:"Servizio business"},zh:{t:"商业解决方案",d:"商业服务"}},
L_kids_trial:{en:{t:"Kids Content Free Trial",d:"Try kids content - 1 month free"},tr:{t:"Çocuk İçeriği Ücretsiz Deneme",d:"Çocuk içeriği deneyin"},es:{t:"Prueba gratuita contenido infantil",d:"Prueba contenido infantil"},de:{t:"Kinderinhalte Gratis-Test",d:"Kinderinhalte testen"},fr:{t:"Essai gratuit contenu jeunesse",d:"Contenu jeunesse"},ar:{t:"تجربة محتوى الأطفال",d:"تجربة محتوى الأطفال"},ru:{t:"Детский контент бесплатный тест",d:"Детский контент"},pt:{t:"Teste grátis conteúdo infantil",d:"Conteúdo infantil"},it:{t:"Prova gratuita contenuti bambini",d:"Contenuti per bambini"},zh:{t:"儿童内容免费试用",d:"儿童内容"}},
L_kids_3m:{en:{t:"Kids Content Special Promotions 3 Month",d:"3-month kids promotion - Save 25%"},tr:{t:"Çocuk İçeriği Özel Promosyonlar 3 Ay",d:"3 aylık çocuk promosyonu"},es:{t:"Promo contenido infantil 3 meses",d:"Promo infantil 3 meses"},de:{t:"Kinderinhalte Aktion 3 Monate",d:"3-Monats-Aktion"},fr:{t:"Promo contenu jeunesse 3 mois",d:"Promo enfants 3 mois"},ar:{t:"عروض محتوى الأطفال 3 أشهر",d:"عرض أطفال 3 أشهر"},ru:{t:"Детский контент акция 3 месяца",d:"3-месячная акция"},pt:{t:"Promoção conteúdo infantil 3 meses",d:"Promoção infantil 3 meses"},it:{t:"Promo contenuti bambini 3 mesi",d:"Promo bambini 3 mesi"},zh:{t:"儿童内容 3 个月促销",d:"3 个月儿童促销"}},
L_kids_1y:{en:{t:"Kids Content Special Promotions 1 Year",d:"1-year kids promotion - Best value"},tr:{t:"Çocuk İçeriği Özel Promosyonlar 1 Yıl",d:"1 yıllık çocuk promosyonu"},es:{t:"Promo contenido infantil 1 año",d:"Promo infantil 1 año"},de:{t:"Kinderinhalte Aktion 1 Jahr",d:"1-Jahres-Aktion"},fr:{t:"Promo contenu jeunesse 1 an",d:"Promo enfants 1 an"},ar:{t:"عروض محتوى الأطفال سنة",d:"عرض أطفال سنة"},ru:{t:"Детский контент акция 1 год",d:"Годовая акция"},pt:{t:"Promoção conteúdo infantil 1 ano",d:"Promoção infantil 1 ano"},it:{t:"Promo contenuti bambini 1 anno",d:"Promo bambini 1 anno"},zh:{t:"儿童内容 1 年促销",d:"1 年儿童促销"}},
L_prime_excl:{en:{t:"Member Exclusives",d:"Member-only offers - Extra 20% off"},tr:{t:"Üyelere Özel",d:"Üyelere özel teklifler"},es:{t:"Exclusivos para miembros",d:"Ofertas solo miembros"},de:{t:"Mitglieder-Exklusiv",d:"Nur für Mitglieder"},fr:{t:"Exclusivités membres",d:"Offres membres"},ar:{t:"حصري للأعضاء",d:"عروض للأعضاء"},ru:{t:"Эксклюзив для участников",d:"Только для участников"},pt:{t:"Exclusivos para membros",d:"Ofertas para membros"},it:{t:"Esclusive per membri",d:"Offerte solo membri"},zh:{t:"会员专享",d:"会员专享"}},
L_prime_gaming:{en:{t:"Gaming Benefits",d:"Gaming content - Free games monthly"},tr:{t:"Oyun Avantajları",d:"Oyun içeriği"},es:{t:"Beneficios gaming",d:"Contenido gaming"},de:{t:"Gaming-Vorteile",d:"Gaming-Inhalte"},fr:{t:"Avantages gaming",d:"Contenu gaming"},ar:{t:"مزايا الألعاب",d:"محتوى الألعاب"},ru:{t:"Игровые преимущества",d:"Игровой контент"},pt:{t:"Benefícios de jogos",d:"Conteúdo de jogos"},it:{t:"Vantaggi gaming",d:"Contenuti gaming"},zh:{t:"游戏福利",d:"游戏内容"}},
L_pet_food:{en:{t:"Pet Food & Supplies",d:"Pet products - 5% back with subscribe"},tr:{t:"Evcil Hayvan Maması & Malzemeleri",d:"Evcil hayvan ürünleri"},es:{t:"Comida y productos para mascotas",d:"Productos mascotas"},de:{t:"Tierfutter & Zubehör",d:"Tierprodukte"},fr:{t:"Nourriture et produits pour animaux",d:"Produits animaux"},ar:{t:"طعام الحيوانات ومستلزماتها",d:"منتجات الحيوانات"},ru:{t:"Корм и товары для животных",d:"Товары для животных"},pt:{t:"Comida e produtos para animais",d:"Produtos pet"},it:{t:"Cibo e prodotti per animali",d:"Prodotti animali"},zh:{t:"宠物食品和用品",d:"宠物产品"}},
L_prime_book_box:{en:{t:"Book Subscription Box",d:"Children's book subscription - New monthly"},tr:{t:"Kitap Abonelik Kutusu",d:"Çocuk kitabı aboneliği"},es:{t:"Caja de suscripción de libros",d:"Suscripción libros infantiles"},de:{t:"Buch-Abo-Box",d:"Kinderbuch-Abo"},fr:{t:"Box abonnement livres",d:"Abonnement livres enfants"},ar:{t:"صندوق اشتراك الكتب",d:"اشتراك كتب أطفال"},ru:{t:"Книжная подписка",d:"Детская книжная подписка"},pt:{t:"Caixa de assinatura de livros",d:"Assinatura livros infantis"},it:{t:"Box abbonamento libri",d:"Abbonamento libri bambini"},zh:{t:"图书订阅盒",d:"儿童图书订阅"}},
L_drop:{en:{t:"Fashion Alerts",d:"Fashion collection alerts - First access"},tr:{t:"Moda Uyarıları",d:"Moda koleksiyonu uyarıları"},es:{t:"Alertas de moda",d:"Alertas de moda"},de:{t:"Mode-Alerts",d:"Mode-Alerts"},fr:{t:"Alertes mode",d:"Alertes mode"},ar:{t:"تنبيهات الموضة",d:"تنبيهات الموضة"},ru:{t:"Модные уведомления",d:"Оповещения о моде"},pt:{t:"Alertas de moda",d:"Alertas de moda"},it:{t:"Avvisi moda",d:"Avvisi moda"},zh:{t:"时尚提醒",d:"时尚系列提醒"}},
L_prime_access_trial2:{en:{t:"Access Membership Free Trial",d:"Access program trial - Check eligibility"},tr:{t:"Erişim Üyeliği Ücretsiz Deneme",d:"Erişim programı denemesi"},es:{t:"Prueba Membresía de acceso",d:"Prueba programa acceso"},de:{t:"Zugangs-Mitgliedschaft Gratis-Test",d:"Zugangsprogramm"},fr:{t:"Essai Adhésion d'accès",d:"Programme d'accès"},ar:{t:"تجربة عضوية الوصول",d:"تجربة برنامج الوصول"},ru:{t:"Пробная подписка Access",d:"Пробная программа"},pt:{t:"Teste Assinatura de acesso",d:"Programa de acesso"},it:{t:"Prova Abbonamento Access",d:"Programma di accesso"},zh:{t:"访问会员免费试用",d:"访问计划试用"}},
L_home_services:{en:{t:"Home Services",d:"Professional home services - Vetted pros"},tr:{t:"Ev Hizmetleri",d:"Profesyonel ev hizmetleri"},es:{t:"Servicios del hogar",d:"Servicios del hogar"},de:{t:"Hausdienste",d:"Hausdienste"},fr:{t:"Services à domicile",d:"Services à domicile"},ar:{t:"خدمات منزلية",d:"خدمات منزلية"},ru:{t:"Услуги для дома",d:"Услуги для дома"},pt:{t:"Serviços domésticos",d:"Serviços domésticos"},it:{t:"Servizi domestici",d:"Servizi domestici"},zh:{t:"家庭服务",d:"专业家庭服务"}},
L_any_dept:{en:{t:"Any Department",d:"All departments - Browse everything"},tr:{t:"Tüm Departmanlar",d:"Tüm departmanlar - Her şeye göz atın"},es:{t:"Todos los departamentos",d:"Todos los departamentos"},de:{t:"Alle Abteilungen",d:"Alle Abteilungen"},fr:{t:"Tous les rayons",d:"Tous les rayons"},ar:{t:"جميع الأقسام",d:"جميع الأقسام"},ru:{t:"Все отделы",d:"Все отделы"},pt:{t:"Todos os departamentos",d:"Todos os departamentos"},it:{t:"Tutti i reparti",d:"Tutti i reparti"},zh:{t:"所有部门",d:"所有部门"}},
L_devices:{en:{t:"Tech Devices & Accessories",d:"Tech devices - Top rated"},tr:{t:"Teknoloji Cihazları & Aksesuarları",d:"Teknoloji cihazları"},es:{t:"Dispositivos y accesorios tecnológicos",d:"Dispositivos tecnológicos"},de:{t:"Technik-Geräte & Zubehör",d:"Technik-Geräte"},fr:{t:"Appareils et accessoires tech",d:"Appareils tech"},ar:{t:"أجهزة وملحقات تقنية",d:"أجهزة تقنية"},ru:{t:"Технические устройства",d:"Технические устройства"},pt:{t:"Dispositivos e acessórios tech",d:"Dispositivos tech"},it:{t:"Dispositivi e accessori tech",d:"Dispositivi tech"},zh:{t:"科技设备与配件",d:"科技设备"}},
L_renewed:{en:{t:"Renewed Products",d:"Renewed products - Like new, less cost"},tr:{t:"Yenilenmiş Ürünler",d:"Yenilenmiş ürünler"},es:{t:"Productos renovados",d:"Productos renovados"},de:{t:"Erneuerte Produkte",d:"Erneuerte Produkte"},fr:{t:"Produits reconditionnés",d:"Produits reconditionnés"},ar:{t:"منتجات مجددة",d:"منتجات مجددة"},ru:{t:"Восстановленные товары",d:"Восстановленные"},pt:{t:"Produtos renovados",d:"Produtos renovados"},it:{t:"Prodotti rinnovati",d:"Prodotti rinnovati"},zh:{t:"翻新产品",d:"翻新产品"}},
L_appliances:{en:{t:"Appliances",d:"Home appliances - Kitchen favorites"},tr:{t:"Beyaz Eşya",d:"Ev aletleri - Mutfak"},es:{t:"Electrodomésticos",d:"Electrodomésticos"},de:{t:"Haushaltsgeräte",d:"Haushaltsgeräte"},fr:{t:"Électroménager",d:"Électroménager"},ar:{t:"الأجهزة المنزلية",d:"الأجهزة المنزلية"},ru:{t:"Бытовая техника",d:"Бытовая техника"},pt:{t:"Eletrodomésticos",d:"Eletrodomésticos"},it:{t:"Elettrodomestici",d:"Elettrodomestici"},zh:{t:"家电",d:"家用电器"}},
L_apps_games:{en:{t:"Apps & Games",d:"Apps and games - Most downloaded"},tr:{t:"Uygulamalar & Oyunlar",d:"Uygulama ve oyunlar"},es:{t:"Apps y juegos",d:"Apps y juegos"},de:{t:"Apps & Spiele",d:"Apps und Spiele"},fr:{t:"Applications et jeux",d:"Apps et jeux"},ar:{t:"التطبيقات والألعاب",d:"التطبيقات والألعاب"},ru:{t:"Приложения и игры",d:"Приложения и игры"},pt:{t:"Apps e jogos",d:"Apps e jogos"},it:{t:"App e giochi",d:"App e giochi"},zh:{t:"应用与游戏",d:"应用和游戏"}},
L_arts:{en:{t:"Arts, Crafts & Sewing",d:"Craft supplies - Artist approved"},tr:{t:"Sanat, El İşi & Dikiş",d:"El işi malzemeleri"},es:{t:"Arte, manualidades y costura",d:"Manualidades"},de:{t:"Kunst, Basteln & Nähen",d:"Bastelmaterial"},fr:{t:"Arts, loisirs créatifs et couture",d:"Matériel créatif"},ar:{t:"الفنون والحرف والخياطة",d:"مستلزمات الحرف"},ru:{t:"Искусство, рукоделие и шитьё",d:"Товары для творчества"},pt:{t:"Artes, artesanato e costura",d:"Artesanato"},it:{t:"Arte, artigianato e cucito",d:"Materiali artistici"},zh:{t:"艺术、手工艺和缝纫",d:"手工艺用品"}},
L_audible_books:{en:{t:"Audiobooks & Originals",d:"Audiobooks - Bestselling listens"},tr:{t:"Sesli Kitaplar & Özgün",d:"Sesli kitaplar"},es:{t:"Audiolibros y originales",d:"Audiolibros"},de:{t:"Hörbücher & Originale",d:"Hörbücher"},fr:{t:"Livres audio et originaux",d:"Livres audio"},ar:{t:"الكتب الصوتية والأعمال الأصلية",d:"الكتب الصوتية"},ru:{t:"Аудиокниги и оригиналы",d:"Аудиокниги"},pt:{t:"Audiolivros e originais",d:"Audiolivros"},it:{t:"Audiolibri e originali",d:"Audiolibri"},zh:{t:"有声读物和原创",d:"有声读物"}},
L_automotive:{en:{t:"Automotive",d:"Auto products - Car care essentials"},tr:{t:"Otomotiv",d:"Oto ürünleri"},es:{t:"Automotriz",d:"Productos automotrices"},de:{t:"Auto & Motorrad",d:"Auto-Produkte"},fr:{t:"Automobile",d:"Produits auto"},ar:{t:"السيارات",d:"منتجات السيارات"},ru:{t:"Автотовары",d:"Автотовары"},pt:{t:"Automotivo",d:"Produtos automotivos"},it:{t:"Auto e moto",d:"Prodotti auto"},zh:{t:"汽车用品",d:"汽车产品"}},
L_baby:{en:{t:"Baby",d:"Baby products - Parent tested"},tr:{t:"Bebek",d:"Bebek ürünleri"},es:{t:"Bebé",d:"Productos para bebés"},de:{t:"Baby",d:"Baby-Produkte"},fr:{t:"Bébé",d:"Produits bébé"},ar:{t:"الأطفال",d:"منتجات الأطفال"},ru:{t:"Товары для малышей",d:"Детские товары"},pt:{t:"Bebê",d:"Produtos para bebês"},it:{t:"Bambini",d:"Prodotti per bambini"},zh:{t:"婴儿用品",d:"婴儿产品"}},
L_beauty:{en:{t:"Beauty & Personal Care",d:"Beauty products - Top rated"},tr:{t:"Güzellik & Kişisel Bakım",d:"Güzellik ürünleri"},es:{t:"Belleza y cuidado personal",d:"Productos de belleza"},de:{t:"Beauty & Körperpflege",d:"Beauty-Produkte"},fr:{t:"Beauté et soins personnels",d:"Produits de beauté"},ar:{t:"الجمال والعناية الشخصية",d:"منتجات الجمال"},ru:{t:"Красота и уход",d:"Товары для красоты"},pt:{t:"Beleza e cuidados pessoais",d:"Produtos de beleza"},it:{t:"Bellezza e cura personale",d:"Prodotti di bellezza"},zh:{t:"美容与个人护理",d:"美容产品"}},
L_books:{en:{t:"Books",d:"Best-selling books - Bestseller list"},tr:{t:"Kitaplar",d:"En çok satan kitaplar"},es:{t:"Libros",d:"Libros más vendidos"},de:{t:"Bücher",d:"Bestseller-Bücher"},fr:{t:"Livres",d:"Livres les plus vendus"},ar:{t:"الكتب",d:"الكتب الأكثر مبيعًا"},ru:{t:"Книги",d:"Бестселлеры"},pt:{t:"Livros",d:"Livros mais vendidos"},it:{t:"Libri",d:"Libri più venduti"},zh:{t:"图书",d:"畅销书"}},
L_camera:{en:{t:"Camera & Photo Products",d:"Camera gear - Photographer picks"},tr:{t:"Kamera & Fotoğraf Ürünleri",d:"Kamera ekipmanı"},es:{t:"Cámaras y fotografía",d:"Equipo de cámara"},de:{t:"Kameras & Foto",d:"Kamera-Ausrüstung"},fr:{t:"Appareils photo et accessoires",d:"Matériel photo"},ar:{t:"الكاميرات والتصوير",d:"معدات الكاميرا"},ru:{t:"Фото и видео",d:"Фототехника"},pt:{t:"Câmeras e fotografia",d:"Equipamento de câmera"},it:{t:"Fotocamere e foto",d:"Attrezzatura fotografica"},zh:{t:"相机和摄影",d:"相机装备"}},
L_cds:{en:{t:"CDs & Vinyl",d:"Music albums - Top charts"},tr:{t:"CD & Plak",d:"Müzik albümleri"},es:{t:"CDs y vinilos",d:"Álbumes de música"},de:{t:"CDs & Vinyl",d:"Musikalben"},fr:{t:"CD et vinyles",d:"Albums de musique"},ar:{t:"الأقراص والفينيل",d:"ألبومات الموسيقى"},ru:{t:"CD и винил",d:"Музыкальные альбомы"},pt:{t:"CDs e vinis",d:"Álbuns de música"},it:{t:"CD e vinili",d:"Album musicali"},zh:{t:"CD 和黑胶",d:"音乐专辑"}},
L_cell_phones:{en:{t:"Cell Phones & Accessories",d:"Phone accessories - Cases, chargers"},tr:{t:"Cep Telefonları & Aksesuarlar",d:"Telefon aksesuarları"},es:{t:"Teléfonos y accesorios",d:"Accesorios de teléfono"},de:{t:"Handys & Zubehör",d:"Handy-Zubehör"},fr:{t:"Téléphones et accessoires",d:"Accessoires téléphone"},ar:{t:"الهواتف المحمولة والملحقات",d:"ملحقات الهاتف"},ru:{t:"Мобильные телефоны",d:"Аксессуары для телефонов"},pt:{t:"Celulares e acessórios",d:"Acessórios de celular"},it:{t:"Cellulari e accessori",d:"Accessori cellulare"},zh:{t:"手机和配件",d:"手机配件"}},
L_clothing:{en:{t:"Clothing, Shoes & Jewelry",d:"Fashion items - Trendy styles"},tr:{t:"Giyim, Ayakkabı & Takı",d:"Moda ürünleri"},es:{t:"Ropa, zapatos y joyas",d:"Artículos de moda"},de:{t:"Kleidung, Schuhe & Schmuck",d:"Mode-Artikel"},fr:{t:"Vêtements, chaussures et bijoux",d:"Articles de mode"},ar:{t:"الملابس والأحذية والمجوهرات",d:"منتجات الأزياء"},ru:{t:"Одежда, обувь и украшения",d:"Модные товары"},pt:{t:"Roupas, sapatos e joias",d:"Itens de moda"},it:{t:"Abbigliamento, scarpe e gioielli",d:"Articoli di moda"},zh:{t:"服装、鞋子和珠宝",d:"时尚产品"}},
L_coins:{en:{t:"Collectible Coins",d:"Rare coins - Collector finds"},tr:{t:"Koleksiyon Paraları",d:"Nadir paralar"},es:{t:"Monedas de colección",d:"Monedas raras"},de:{t:"Sammlermünzen",d:"Seltene Münzen"},fr:{t:"Pièces de collection",d:"Pièces rares"},ar:{t:"العملات النادرة",d:"عملات نادرة"},ru:{t:"Коллекционные монеты",d:"Редкие монеты"},pt:{t:"Moedas de coleção",d:"Moedas raras"},it:{t:"Monete da collezione",d:"Monete rare"},zh:{t:"收藏硬币",d:"稀有硬币"}},
L_computers:{en:{t:"Computers & Accessories",d:"Computer products - Laptops, accessories"},tr:{t:"Bilgisayarlar & Aksesuarlar",d:"Bilgisayar ürünleri"},es:{t:"Computadoras y accesorios",d:"Productos de computadora"},de:{t:"Computer & Zubehör",d:"Computer-Produkte"},fr:{t:"Ordinateurs et accessoires",d:"Produits informatiques"},ar:{t:"أجهزة الكمبيوتر والملحقات",d:"منتجات الكمبيوتر"},ru:{t:"Компьютеры и аксессуары",d:"Компьютерные товары"},pt:{t:"Computadores e acessórios",d:"Produtos de informática"},it:{t:"Computer e accessori",d:"Prodotti informatici"},zh:{t:"电脑及配件",d:"电脑产品"}},
L_digital_edu:{en:{t:"Digital Educational Resources",d:"Learning materials - Educational"},tr:{t:"Dijital Eğitim Kaynakları",d:"Öğrenme materyalleri"},es:{t:"Recursos educativos digitales",d:"Materiales de aprendizaje"},de:{t:"Digitale Bildungsressourcen",d:"Lernmaterialien"},fr:{t:"Ressources éducatives numériques",d:"Matériel pédagogique"},ar:{t:"الموارد التعليمية الرقمية",d:"مواد تعليمية"},ru:{t:"Цифровые образовательные ресурсы",d:"Учебные материалы"},pt:{t:"Recursos educacionais digitais",d:"Materiais de aprendizagem"},it:{t:"Risorse educative digitali",d:"Materiali didattici"},zh:{t:"数字教育资源",d:"学习材料"}},
L_digital_music:{en:{t:"Digital Music",d:"Digital music - New releases"},tr:{t:"Dijital Müzik",d:"Dijital müzik"},es:{t:"Música digital",d:"Música digital"},de:{t:"Digitale Musik",d:"Digitale Musik"},fr:{t:"Musique numérique",d:"Musique numérique"},ar:{t:"الموسيقى الرقمية",d:"موسيقى رقمية"},ru:{t:"Цифровая музыка",d:"Цифровая музыка"},pt:{t:"Música digital",d:"Música digital"},it:{t:"Musica digitale",d:"Musica digitale"},zh:{t:"数字音乐",d:"数字音乐"}},
L_electronics:{en:{t:"Electronics",d:"Electronics - Gadgets galore"},tr:{t:"Elektronik",d:"Elektronik - Bolca gadget"},es:{t:"Electrónica",d:"Electrónica"},de:{t:"Elektronik",d:"Elektronik"},fr:{t:"Électronique",d:"Électronique"},ar:{t:"الإلكترونيات",d:"إلكترونيات"},ru:{t:"Электроника",d:"Электроника"},pt:{t:"Eletrônicos",d:"Eletrônicos"},it:{t:"Elettronica",d:"Elettronica"},zh:{t:"电子产品",d:"电子产品"}},
L_ent_collectibles:{en:{t:"Entertainment Collectibles",d:"Entertainment - Movies, games"},tr:{t:"Eğlence Koleksiyonları",d:"Eğlence"},es:{t:"Coleccionables de entretenimiento",d:"Entretenimiento"},de:{t:"Entertainment-Sammlerstücke",d:"Unterhaltung"},fr:{t:"Objets de collection",d:"Divertissement"},ar:{t:"مقتنيات الترفيه",d:"الترفيه"},ru:{t:"Коллекционное",d:"Развлечения"},pt:{t:"Colecionáveis de entretenimento",d:"Entretenimento"},it:{t:"Collezionabili intrattenimento",d:"Intrattenimento"},zh:{t:"娱乐收藏品",d:"娱乐"}},
L_gift_cards_cat:{en:{t:"Gift Cards",d:"Gift cards - Top brands"},tr:{t:"Hediye Kartları",d:"Hediye kartları"},es:{t:"Tarjetas regalo",d:"Tarjetas regalo"},de:{t:"Geschenkkarten",d:"Geschenkkarten"},fr:{t:"Cartes cadeaux",d:"Cartes cadeaux"},ar:{t:"بطاقات الهدايا",d:"بطاقات الهدايا"},ru:{t:"Подарочные карты",d:"Подарочные карты"},pt:{t:"Cartões-presente",d:"Cartões-presente"},it:{t:"Carte regalo",d:"Carte regalo"},zh:{t:"礼品卡",d:"礼品卡"}},
L_grocery:{en:{t:"Grocery & Gourmet Food",d:"Gourmet foods - Chef favorites"},tr:{t:"Market & Gurme Gıda",d:"Gurme gıdalar"},es:{t:"Comestibles y gourmet",d:"Alimentos gourmet"},de:{t:"Lebensmittel & Gourmet",d:"Gourmet-Lebensmittel"},fr:{t:"Épicerie et gastronomie",d:"Aliments gourmet"},ar:{t:"البقالة والأطعمة الفاخرة",d:"أطعمة فاخرة"},ru:{t:"Продукты и гурмэ",d:"Гурмэ-продукты"},pt:{t:"Mercearia e gourmet",d:"Alimentos gourmet"},it:{t:"Alimentari e gastronomia",d:"Cibo gourmet"},zh:{t:"杂货与美食",d:"美食"}},
L_handmade:{en:{t:"Handmade Products",d:"Handmade items - Artisan crafted"},tr:{t:"El Yapımı Ürünler",d:"El yapımı ürünler"},es:{t:"Productos hechos a mano",d:"Hechos a mano"},de:{t:"Handgemachte Produkte",d:"Handgemacht"},fr:{t:"Produits faits main",d:"Faits main"},ar:{t:"منتجات يدوية",d:"منتجات يدوية"},ru:{t:"Товары ручной работы",d:"Ручная работа"},pt:{t:"Produtos artesanais",d:"Artesanais"},it:{t:"Prodotti artigianali",d:"Artigianali"},zh:{t:"手工制品",d:"手工产品"}},
L_health:{en:{t:"Health & Household",d:"Health products - Wellness musts"},tr:{t:"Sağlık & Ev",d:"Sağlık ürünleri"},es:{t:"Salud y hogar",d:"Productos de salud"},de:{t:"Gesundheit & Haushalt",d:"Gesundheitsprodukte"},fr:{t:"Santé et maison",d:"Produits de santé"},ar:{t:"الصحة والمنزل",d:"منتجات صحية"},ru:{t:"Здоровье и дом",d:"Товары для здоровья"},pt:{t:"Saúde e casa",d:"Produtos de saúde"},it:{t:"Salute e casa",d:"Prodotti per la salute"},zh:{t:"健康与家居",d:"健康产品"}},
L_home_kitchen:{en:{t:"Home & Kitchen",d:"Home products - Home essentials"},tr:{t:"Ev & Mutfak",d:"Ev ürünleri"},es:{t:"Hogar y cocina",d:"Productos para el hogar"},de:{t:"Haus & Küche",d:"Haushaltsprodukte"},fr:{t:"Maison et cuisine",d:"Produits maison"},ar:{t:"المنزل والمطبخ",d:"منتجات منزلية"},ru:{t:"Дом и кухня",d:"Товары для дома"},pt:{t:"Casa e cozinha",d:"Produtos para casa"},it:{t:"Casa e cucina",d:"Prodotti casa"},zh:{t:"家居与厨房",d:"家居产品"}},
L_industrial:{en:{t:"Industrial & Scientific",d:"Industrial products - Professional grade"},tr:{t:"Endüstriyel & Bilimsel",d:"Endüstriyel ürünler"},es:{t:"Industrial y científico",d:"Productos industriales"},de:{t:"Industrie & Wissenschaft",d:"Industrieprodukte"},fr:{t:"Industriel et scientifique",d:"Produits industriels"},ar:{t:"الصناعة والعلوم",d:"منتجات صناعية"},ru:{t:"Промышленность и наука",d:"Промышленные товары"},pt:{t:"Industrial e científico",d:"Produtos industriais"},it:{t:"Industriale e scientifico",d:"Prodotti industriali"},zh:{t:"工业与科学",d:"工业产品"}},
L_kindle_store:{en:{t:"E-Book Store",d:"E-books - Bestseller list"},tr:{t:"E-Kitap Mağazası",d:"E-kitaplar"},es:{t:"Tienda de e-books",d:"E-books"},de:{t:"E-Book-Store",d:"E-Books"},fr:{t:"Boutique e-books",d:"E-books"},ar:{t:"متجر الكتب الإلكترونية",d:"كتب إلكترونية"},ru:{t:"Магазин электронных книг",d:"Электронные книги"},pt:{t:"Loja de e-books",d:"E-books"},it:{t:"Negozio e-book",d:"E-book"},zh:{t:"电子书商店",d:"电子书"}},
L_kitchen_dining:{en:{t:"Kitchen & Dining",d:"Kitchen products - Cookware, gadgets"},tr:{t:"Mutfak & Yemek",d:"Mutfak ürünleri"},es:{t:"Cocina y comedor",d:"Productos de cocina"},de:{t:"Küche & Essen",d:"Küchenprodukte"},fr:{t:"Cuisine et salle à manger",d:"Produits de cuisine"},ar:{t:"المطبخ والسفرة",d:"منتجات المطبخ"},ru:{t:"Кухня и столовая",d:"Кухонные товары"},pt:{t:"Cozinha e jantar",d:"Produtos de cozinha"},it:{t:"Cucina e sala da pranzo",d:"Prodotti da cucina"},zh:{t:"厨房和餐厅",d:"厨房产品"}},
L_movies_tv:{en:{t:"Movies & TV",d:"Movies and shows - DVD, Blu-ray"},tr:{t:"Film & TV",d:"Film ve diziler"},es:{t:"Películas y TV",d:"Películas y series"},de:{t:"Filme & TV",d:"Filme und Serien"},fr:{t:"Films et TV",d:"Films et séries"},ar:{t:"الأفلام والتلفزيون",d:"أفلام ومسلسلات"},ru:{t:"Фильмы и ТВ",d:"Фильмы и сериалы"},pt:{t:"Filmes e TV",d:"Filmes e séries"},it:{t:"Film e TV",d:"Film e serie"},zh:{t:"电影和电视",d:"电影和节目"}},
L_musical:{en:{t:"Musical Instruments",d:"Musical instruments - Music gear"},tr:{t:"Müzik Aletleri",d:"Müzik aletleri"},es:{t:"Instrumentos musicales",d:"Instrumentos musicales"},de:{t:"Musikinstrumente",d:"Musikinstrumente"},fr:{t:"Instruments de musique",d:"Instruments de musique"},ar:{t:"الآلات الموسيقية",d:"آلات موسيقية"},ru:{t:"Музыкальные инструменты",d:"Музыкальные инструменты"},pt:{t:"Instrumentos musicais",d:"Instrumentos musicais"},it:{t:"Strumenti musicali",d:"Strumenti musicali"},zh:{t:"乐器",d:"乐器"}},
L_office:{en:{t:"Office Products",d:"Office supplies - Work essentials"},tr:{t:"Ofis Ürünleri",d:"Ofis malzemeleri"},es:{t:"Productos de oficina",d:"Suministros de oficina"},de:{t:"Büroprodukte",d:"Bürobedarf"},fr:{t:"Produits de bureau",d:"Fournitures de bureau"},ar:{t:"منتجات المكتب",d:"مستلزمات المكتب"},ru:{t:"Офисные товары",d:"Офисные принадлежности"},pt:{t:"Produtos de escritório",d:"Material de escritório"},it:{t:"Prodotti per ufficio",d:"Forniture per ufficio"},zh:{t:"办公用品",d:"办公用品"}},
L_patio:{en:{t:"Patio, Lawn & Garden",d:"Garden products - Outdoor living"},tr:{t:"Balkon, Çim & Bahçe",d:"Bahçe ürünleri"},es:{t:"Patio, césped y jardín",d:"Productos de jardín"},de:{t:"Garten & Terrasse",d:"Gartenprodukte"},fr:{t:"Jardin et terrasse",d:"Produits de jardin"},ar:{t:"الفناء والحديقة",d:"منتجات الحديقة"},ru:{t:"Сад и терраса",d:"Садовые товары"},pt:{t:"Pátio, grama e jardim",d:"Produtos de jardim"},it:{t:"Giardino e terrazzo",d:"Prodotti da giardino"},zh:{t:"庭院、草坪和花园",d:"花园产品"}},
L_pet:{en:{t:"Pet Supplies",d:"Pet products - Pet favorites"},tr:{t:"Evcil Hayvan Ürünleri",d:"Evcil hayvan ürünleri"},es:{t:"Productos para mascotas",d:"Productos para mascotas"},de:{t:"Tierbedarf",d:"Tierprodukte"},fr:{t:"Produits pour animaux",d:"Produits pour animaux"},ar:{t:"مستلزمات الحيوانات",d:"مستلزمات الحيوانات"},ru:{t:"Товары для животных",d:"Товары для животных"},pt:{t:"Produtos para animais",d:"Produtos para animais"},it:{t:"Prodotti per animali",d:"Prodotti per animali"},zh:{t:"宠物用品",d:"宠物产品"}},
L_software:{en:{t:"Software",d:"Software - Digital downloads"},tr:{t:"Yazılım",d:"Yazılım - Dijital indirmeler"},es:{t:"Software",d:"Software - Descargas"},de:{t:"Software",d:"Software - Downloads"},fr:{t:"Logiciels",d:"Logiciels - Téléchargements"},ar:{t:"البرمجيات",d:"برامج"},ru:{t:"Программное обеспечение",d:"Программы"},pt:{t:"Software",d:"Software - downloads"},it:{t:"Software",d:"Software - download"},zh:{t:"软件",d:"软件 - 数字下载"}},
L_sports:{en:{t:"Sports & Outdoors",d:"Sports products - Gear, equipment"},tr:{t:"Spor & Dış Mekan",d:"Spor ürünleri"},es:{t:"Deportes y aire libre",d:"Productos deportivos"},de:{t:"Sport & Outdoor",d:"Sportprodukte"},fr:{t:"Sports et plein air",d:"Produits de sport"},ar:{t:"الرياضة والهواء الطلق",d:"منتجات رياضية"},ru:{t:"Спорт и отдых",d:"Спортивные товары"},pt:{t:"Esportes e ar livre",d:"Produtos esportivos"},it:{t:"Sport e tempo libero",d:"Prodotti sportivi"},zh:{t:"运动与户外",d:"运动产品"}},
L_sports_collect:{en:{t:"Sports Collectibles",d:"Sports collectibles - Memorabilia"},tr:{t:"Spor Koleksiyonları",d:"Spor koleksiyonları"},es:{t:"Coleccionables deportivos",d:"Coleccionables deportivos"},de:{t:"Sport-Sammlerstücke",d:"Sport-Sammlerstücke"},fr:{t:"Objets de collection sport",d:"Collection sport"},ar:{t:"مقتنيات رياضية",d:"مقتنيات رياضية"},ru:{t:"Спортивные коллекции",d:"Спортивные коллекции"},pt:{t:"Colecionáveis esportivos",d:"Colecionáveis esportivos"},it:{t:"Collezionabili sportivi",d:"Collezionabili sportivi"},zh:{t:"体育收藏品",d:"体育纪念品"}},
L_tools:{en:{t:"Tools & Home Improvement",d:"Tools - DIY essentials"},tr:{t:"Aletler & Ev Gelişimi",d:"Aletler - Kendin yap"},es:{t:"Herramientas y mejoras del hogar",d:"Herramientas - DIY"},de:{t:"Werkzeug & Heimwerken",d:"Werkzeuge - DIY"},fr:{t:"Outils et bricolage",d:"Outils - Bricolage"},ar:{t:"الأدوات وتحسين المنزل",d:"أدوات"},ru:{t:"Инструменты и ремонт",d:"Инструменты"},pt:{t:"Ferramentas e melhorias",d:"Ferramentas"},it:{t:"Utensili e fai da te",d:"Utensili"},zh:{t:"工具与家居装修",d:"工具"}},
L_toys:{en:{t:"Toys & Games",d:"Toys - Kids' favorites"},tr:{t:"Oyuncaklar & Oyunlar",d:"Oyuncaklar"},es:{t:"Juguetes y juegos",d:"Juguetes"},de:{t:"Spielzeug & Spiele",d:"Spielzeug"},fr:{t:"Jouets et jeux",d:"Jouets"},ar:{t:"الألعاب",d:"ألعاب"},ru:{t:"Игрушки и игры",d:"Игрушки"},pt:{t:"Brinquedos e jogos",d:"Brinquedos"},it:{t:"Giochi e giocattoli",d:"Giochi"},zh:{t:"玩具与游戏",d:"玩具"}},
L_unique:{en:{t:"Unique Finds",d:"Unique items - One of a kind"},tr:{t:"Benzersiz Buluntular",d:"Benzersiz ürünler"},es:{t:"Hallazgos únicos",d:"Artículos únicos"},de:{t:"Einzigartige Funde",d:"Einzigartige Artikel"},fr:{t:"Trouvailles uniques",d:"Articles uniques"},ar:{t:"اكتشافات فريدة",d:"عناصر فريدة"},ru:{t:"Уникальные находки",d:"Уникальные товары"},pt:{t:"Achados únicos",d:"Itens únicos"},it:{t:"Scoperte uniche",d:"Articoli unici"},zh:{t:"独特发现",d:"独特物品"}},
L_video_games:{en:{t:"Video Games",d:"Video games - PS5, Xbox, Switch"},tr:{t:"Video Oyunları",d:"Video oyunları - PS5, Xbox, Switch"},es:{t:"Videojuegos",d:"Videojuegos - PS5, Xbox"},de:{t:"Videospiele",d:"Videospiele - PS5, Xbox"},fr:{t:"Jeux vidéo",d:"Jeux vidéo - PS5, Xbox"},ar:{t:"ألعاب الفيديو",d:"ألعاب الفيديو"},ru:{t:"Видеоигры",d:"Видеоигры"},pt:{t:"Videogames",d:"Videogames"},it:{t:"Videogiochi",d:"Videogiochi"},zh:{t:"电子游戏",d:"电子游戏"}}
};
const CAT_NAMES = {
top_best_sellers:{en:"Best Sellers",tr:"En Çok Satanlar",es:"Más vendidos",de:"Bestseller",fr:"Meilleures ventes",ar:"الأكثر مبيعًا",ru:"Бестселлеры",pt:"Mais vendidos",it:"Più venduti",zh:"畅销榜"},
top_new_releases:{en:"New Releases",tr:"Yeni Çıkanlar",es:"Novedades",de:"Neuerscheinungen",fr:"Nouveautés",ar:"الجديد",ru:"Новинки",pt:"Lançamentos",it:"Novità",zh:"新品发布"},
top_movers_shakers:{en:"Movers & Shakers",tr:"Yükselenler",es:"Los más vendidos",de:"Aufsteiger",fr:"En forte hausse",ar:"الأكثر حركة",ru:"Растущие",pt:"Em alta",it:"In crescita",zh:"飙升榜"},
top_most_wished:{en:"Most Wished For",tr:"En Çok İstenenler",es:"Más deseados",de:"Meistgewünscht",fr:"Les plus souhaités",ar:"الأكثر رغبة",ru:"Желаемое",pt:"Mais desejados",it:"Più desiderati",zh:"心愿单"},
top_amazon_haul:{en:"Budget Finds",tr:"Bütçe Dostu",es:"Hallazgos económicos",de:"Schnäppchen",fr:"Bonnes affaires",ar:"اكتشافات اقتصادية",ru:"Бюджетные находки",pt:"Achados econômicos",it:"Occasioni economiche",zh:"经济之选"},
top_amazon_renewed:{en:"Renewed Products",tr:"Yenilenmiş Ürünler",es:"Productos renovados",de:"Erneuerte Produkte",fr:"Produits reconditionnés",ar:"منتجات مجددة",ru:"Восстановленные товары",pt:"Produtos renovados",it:"Prodotti rinnovati",zh:"翻新产品"},
cat_electronics:{en:"Electronics",tr:"Elektronik",es:"Electrónica",de:"Elektronik",fr:"Électronique",ar:"الإلكترونيات",ru:"Электроника",pt:"Eletrônicos",it:"Elettronica",zh:"电子产品"},
cat_computers:{en:"Computers & Accessories",tr:"Bilgisayarlar & Aksesuarlar",es:"Computadoras y accesorios",de:"Computer & Zubehör",fr:"Ordinateurs et accessoires",ar:"أجهزة الكمبيوتر والملحقات",ru:"Компьютеры и аксессуары",pt:"Computadores e acessórios",it:"Computer e accessori",zh:"电脑及配件"},
cat_clothing:{en:"Clothing, Shoes & Jewelry",tr:"Giyim, Ayakkabı & Takı",es:"Ropa, zapatos y joyas",de:"Kleidung, Schuhe & Schmuck",fr:"Vêtements, chaussures et bijoux",ar:"الملابس والأحذية والمجوهرات",ru:"Одежда, обувь и украшения",pt:"Roupas, sapatos e joias",it:"Abbigliamento, scarpe e gioielli",zh:"服装、鞋子和珠宝"},
cat_home_kitchen:{en:"Home & Kitchen",tr:"Ev & Mutfak",es:"Hogar y cocina",de:"Haus & Küche",fr:"Maison et cuisine",ar:"المنزل والمطبخ",ru:"Дом и кухня",pt:"Casa e cozinha",it:"Casa e cucina",zh:"家居与厨房"},
cat_beauty:{en:"Beauty & Personal Care",tr:"Güzellik & Kişisel Bakım",es:"Belleza y cuidado personal",de:"Beauty & Körperpflege",fr:"Beauté et soins personnels",ar:"الجمال والعناية الشخصية",ru:"Красота и уход",pt:"Beleza e cuidados pessoais",it:"Bellezza e cura personale",zh:"美容与个人护理"},
cat_books:{en:"Books",tr:"Kitaplar",es:"Libros",de:"Bücher",fr:"Livres",ar:"الكتب",ru:"Книги",pt:"Livros",it:"Libri",zh:"图书"},
cat_toys:{en:"Toys & Games",tr:"Oyuncaklar & Oyunlar",es:"Juguetes y juegos",de:"Spielzeug & Spiele",fr:"Jouets et jeux",ar:"الألعاب",ru:"Игрушки и игры",pt:"Brinquedos e jogos",it:"Giochi e giocattoli",zh:"玩具与游戏"},
cat_sports:{en:"Sports & Outdoors",tr:"Spor & Dış Mekan",es:"Deportes y aire libre",de:"Sport & Outdoor",fr:"Sports et plein air",ar:"الرياضة والهواء الطلق",ru:"Спорт и отдых",pt:"Esportes e ar livre",it:"Sport e tempo libero",zh:"运动与户外"},
cat_automotive:{en:"Automotive",tr:"Otomotiv",es:"Automotriz",de:"Auto & Motorrad",fr:"Automobile",ar:"السيارات",ru:"Автотовары",pt:"Automotivo",it:"Auto e moto",zh:"汽车用品"},
cat_industrial:{en:"Industrial & Scientific",tr:"Endüstriyel & Bilimsel",es:"Industrial y científico",de:"Industrie & Wissenschaft",fr:"Industriel et scientifique",ar:"الصناعة والعلوم",ru:"Промышленность и наука",pt:"Industrial e científico",it:"Industriale e scientifico",zh:"工业与科学"},
cat_grocery:{en:"Grocery & Gourmet Food",tr:"Market & Gurme Gıda",es:"Comestibles y gourmet",de:"Lebensmittel & Gourmet",fr:"Épicerie et gastronomie",ar:"البقالة والأطعمة الفاخرة",ru:"Продукты и гурмэ",pt:"Mercearia e gourmet",it:"Alimentari e gastronomia",zh:"杂货与美食"},
cat_tools:{en:"Tools & Home Improvement",tr:"Aletler & Ev Gelişimi",es:"Herramientas y mejoras del hogar",de:"Werkzeug & Heimwerken",fr:"Outils et bricolage",ar:"الأدوات وتحسين المنزل",ru:"Инструменты и ремонт",pt:"Ferramentas e melhorias",it:"Utensili e fai da te",zh:"工具与家居装修"},
cat_patio:{en:"Patio, Lawn & Garden",tr:"Balkon, Çim & Bahçe",es:"Patio, césped y jardín",de:"Garten & Terrasse",fr:"Jardin et terrasse",ar:"الفناء والحديقة",ru:"Сад и терраса",pt:"Pátio, grama e jardim",it:"Giardino e terrazzo",zh:"庭院、草坪和花园"},
cat_pet:{en:"Pet Supplies",tr:"Evcil Hayvan Ürünleri",es:"Productos para mascotas",de:"Tierbedarf",fr:"Produits pour animaux",ar:"مستلزمات الحيوانات الأليفة",ru:"Товары для животных",pt:"Produtos para animais",it:"Prodotti per animali",zh:"宠物用品"},
cat_apps:{en:"Apps & Games",tr:"Uygulamalar & Oyunlar",es:"Apps y juegos",de:"Apps & Spiele",fr:"Applications et jeux",ar:"التطبيقات والألعاب",ru:"Приложения и игры",pt:"Apps e jogos",it:"App e giochi",zh:"应用与游戏"},
cat_audible:{en:"Audiobooks & Originals",tr:"Sesli Kitaplar & Özgün",es:"Audiolibros y originales",de:"Hörbücher & Originale",fr:"Livres audio et originaux",ar:"الكتب الصوتية والأعمال الأصلية",ru:"Аудиокниги и оригиналы",pt:"Audiolivros e originais",it:"Audiolibri e originali",zh:"有声读物和原创"},
cat_devices:{en:"Tech Devices & Accessories",tr:"Teknoloji Cihazları & Aksesuarları",es:"Dispositivos y accesorios tecnológicos",de:"Technik-Geräte & Zubehör",fr:"Appareils et accessoires tech",ar:"أجهزة وملحقات تقنية",ru:"Технические устройства",pt:"Dispositivos e acessórios tech",it:"Dispositivi e accessori tech",zh:"科技设备与配件"}
};
const HOME_CAT_I18N = {
cat_main_title:{en:"Main Categories",tr:"Ana Kategoriler",es:"Categorías principales",de:"Hauptkategorien",fr:"Catégories principales",ar:"الفئات الرئيسية",ru:"Основные категории",pt:"Categorias principais",it:"Categorie principali",zh:"主要分类"},
cat_main_sub:{en:"Essential services and primary shopping categories",tr:"Temel hizmetler ve birincil alışveriş kategorileri",es:"Servicios esenciales y categorías primarias",de:"Wesentliche Dienste und primäre Kategorien",fr:"Services essentiels et catégories principales",ar:"الخدمات الأساسية والفئات الرئيسية",ru:"Основные услуги и категории",pt:"Serviços essenciais e categorias principais",it:"Servizi essenziali e categorie principali",zh:"基本服务和主要购物分类"},
cat_mem_title:{en:"Membership Programs",tr:"Üyelik Programları",es:"Programas de membresía",de:"Mitgliedschaftsprogramme",fr:"Programmes d'adhésion",ar:"برامج العضوية",ru:"Программы подписки",pt:"Programas de assinatura",it:"Programmi di abbonamento",zh:"会员计划"},
cat_mem_sub:{en:"Membership and subscription services",tr:"Üyelik ve abonelik hizmetleri",es:"Servicios de suscripción",de:"Mitgliedschafts- und Abonnementdienste",fr:"Services d'abonnement",ar:"خدمات العضوية والاشتراك",ru:"Подписки и членство",pt:"Serviços de assinatura",it:"Servizi di abbonamento",zh:"会员和订阅服务"},
cat_best_title:{en:"Best Sellers",tr:"En Çok Satanlar",es:"Más vendidos",de:"Bestseller",fr:"Meilleures ventes",ar:"الأكثر مبيعًا",ru:"Бестселлеры",pt:"Mais vendidos",it:"Più venduti",zh:"畅销榜"},
cat_best_sub:{en:"Most popular products and categories",tr:"En popüler ürünler ve kategoriler",es:"Productos y categorías más populares",de:"Beliebteste Produkte und Kategorien",fr:"Produits et catégories les plus populaires",ar:"المنتجات والفئات الأكثر شعبية",ru:"Популярные товары и категории",pt:"Produtos e categorias mais populares",it:"Prodotti e categorie più popolari",zh:"最热门的产品和分类"},
cat_trend_title:{en:"Rising Trends",tr:"Yükselen Trendler",es:"Tendencias",de:"Aufsteigende Trends",fr:"Tendances montantes",ar:"الاتجاهات الصاعدة",ru:"Растущие тренды",pt:"Tendências crescentes",it:"Tendenze in crescita",zh:"热门趋势"},
cat_trend_sub:{en:"Fastest rising products and trending categories",tr:"En hızlı yükselen ürünler ve trend kategoriler",es:"Productos de mayor crecimiento",de:"Schnell wachsende Produkte",fr:"Produits en forte croissance",ar:"المنتجات الأسرع نموًا",ru:"Быстрорастущие товары",pt:"Produtos em maior crescimento",it:"Prodotti in maggiore crescita",zh:"增长最快的产品和趋势分类"},
cat_new_title:{en:"New Releases",tr:"Yeni Çıkanlar",es:"Novedades",de:"Neuerscheinungen",fr:"Nouveautés",ar:"الجديد",ru:"Новинки",pt:"Lançamentos",it:"Novità",zh:"新品发布"},
cat_new_sub:{en:"Newly launched products and categories",tr:"Yeni piyasaya sürülen ürünler ve kategoriler",es:"Productos recién lanzados",de:"Neu eingeführte Produkte",fr:"Produits récemment lancés",ar:"المنتجات التي تم إطلاقها حديثًا",ru:"Недавно выпущенные товары",pt:"Produtos recém-lançados",it:"Prodotti appena lanciati",zh:"最新推出的产品和分类"},
cat_svc_title:{en:"Other Services",tr:"Diğer Hizmetler",es:"Otros servicios",de:"Andere Dienste",fr:"Autres services",ar:"خدمات أخرى",ru:"Другие услуги",pt:"Outros serviços",it:"Altri servizi",zh:"其他服务"},
cat_svc_sub:{en:"Registration, business, and other special services",tr:"Kayıt, iş ve diğer özel hizmetler",es:"Registro, negocios y otros servicios",de:"Registrierung, Business und mehr",fr:"Inscription, entreprise et services spéciaux",ar:"التسجيل والأعمال والخدمات الخاصة",ru:"Регистрация, бизнес и другое",pt:"Registro, negócios e outros serviços",it:"Registrazione, business e altri servizi",zh:"注册、商业和其他特殊服务"},
cat_main_desc:{en:"<p><strong>Our Analysis:</strong> We tested over 50 different smart home devices and shopping services.</p>",tr:"<p><strong>Analizimiz:</strong> 50'den fazla farklı akıllı ev cihazı ve alışveriş hizmetini test ettik.</p>",es:"<p><strong>Nuestro análisis:</strong> Probamos más de 50 dispositivos.</p>",de:"<p><strong>Unsere Analyse:</strong> Wir testeten über 50 Geräte.</p>",fr:"<p><strong>Notre analyse :</strong> Plus de 50 appareils testés.</p>",ar:"<p><strong>تحليلنا:</strong> اختبرنا أكثر من 50 جهازًا.</p>",ru:"<p><strong>Наш анализ:</strong> Более 50 устройств.</p>",pt:"<p><strong>Análise:</strong> Testamos 50 dispositivos.</p>",it:"<p><strong>Analisi:</strong> Oltre 50 dispositivi.</p>",zh:"<p><strong>我们的分析：</strong> 测试了超过 50 台设备。</p>"},
cat_mem_desc:{en:"<p><strong>Our Research:</strong> We compared all major membership programs.</p>",tr:"<p><strong>Araştırmamız:</strong> En iyi değeri bulmak için tüm büyük üyelik programlarını karşılaştırdık.</p>",es:"<p><strong>Nuestra investigación:</strong> Comparamos todos los programas.</p>",de:"<p><strong>Unsere Forschung:</strong> Wir verglichen alle Programme.</p>",fr:"<p><strong>Nos recherches :</strong> Tous les programmes comparés.</p>",ar:"<p><strong>بحثنا:</strong> قارنّا جميع البرامج.</p>",ru:"<p><strong>Исследование:</strong> Сравнили все программы.</p>",pt:"<p><strong>Pesquisa:</strong> Comparamos programas.</p>",it:"<p><strong>Ricerca:</strong> Confrontato programmi.</p>",zh:"<p><strong>我们的研究：</strong> 比较了所有计划。</p>"},
cat_best_desc:{en:"<p><strong>Our Data:</strong> We track best-seller rankings weekly.</p>",tr:"<p><strong>Verilerimiz:</strong> En çok satan sıralamalarını haftalık takip ediyoruz.</p>",es:"<p><strong>Datos:</strong> Seguimos rankings semanalmente.</p>",de:"<p><strong>Daten:</strong> Wöchentliches Ranking.</p>",fr:"<p><strong>Données :</strong> Suivi hebdomadaire.</p>",ar:"<p><strong>بياناتنا:</strong> تتبع أسبوعي.</p>",ru:"<p><strong>Данные:</strong> Еженедельно.</p>",pt:"<p><strong>Dados:</strong> Acompanhamento semanal.</p>",it:"<p><strong>Dati:</strong> Settimanale.</p>",zh:"<p><strong>数据：</strong> 每周追踪。</p>"},
cat_trend_desc:{en:"<p><strong>What We See:</strong> Rising trends show viral products before they sell out.</p>",tr:"<p><strong>Gördüklerimiz:</strong> Yükselen trendler viral ürünleri tükenmeden gösterir.</p>",es:"<p><strong>Lo que vemos:</strong> Productos virales antes de agotarse.</p>",de:"<p><strong>Was wir sehen:</strong> Virale Produkte vor dem Ausverkauf.</p>",fr:"<p><strong>Ce qu'on voit :</strong> Produits viraux avant rupture.</p>",ar:"<p><strong>ما نراه:</strong> منتجات قبل نفادها.</p>",ru:"<p><strong>Видим:</strong> Виральные товары.</p>",pt:"<p><strong>Vemos:</strong> Produtos virais.</p>",it:"<p><strong>Vediamo:</strong> Prodotti virali.</p>",zh:"<p><strong>我们看到：</strong> 病毒产品。</p>"},
cat_new_desc:{en:"<p><strong>Be the First:</strong> Our team checks new releases before anyone else.</p>",tr:"<p><strong>İlk Siz Olun:</strong> Ekibimiz yeni çıkanları herkesten önce kontrol eder.</p>",es:"<p><strong>Sé el primero:</strong> Revisamos novedades antes.</p>",de:"<p><strong>Sei der Erste:</strong> Neuheiten zuerst prüfen.</p>",fr:"<p><strong>Soyez le premier :</strong> Nouveautés vérifiées.</p>",ar:"<p><strong>كن الأول:</strong> نتحقق أولًا.</p>",ru:"<p><strong>Будьте первым:</strong> Проверяем новинки.</p>",pt:"<p><strong>Seja o primeiro:</strong> Verificamos antes.</p>",it:"<p><strong>Primo:</strong> Verifichiamo prima.</p>",zh:"<p><strong>抢先：</strong> 我们首先检查。</p>"},
cat_svc_desc:{en:"<p><strong>Hidden Gems:</strong> These services are often overlooked but incredibly useful.</p>",tr:"<p><strong>Gizli Mücevherler:</strong> Bu hizmetler gözden kaçar ama çok kullanışlıdır.</p>",es:"<p><strong>Joyas ocultas:</strong> Servicios útiles.</p>",de:"<p><strong>Versteckte Schätze:</strong> Nützliche Dienste.</p>",fr:"<p><strong>Trésors cachés :</strong> Services utiles.</p>",ar:"<p><strong>جواهر خفية:</strong> خدمات مفيدة.</p>",ru:"<p><strong>Скрытые жемчужины:</strong> Полезные сервисы.</p>",pt:"<p><strong>Joias ocultas:</strong> Serviços úteis.</p>",it:"<p><strong>Gemme nascoste:</strong> Servizi utili.</p>",zh:"<p><strong>隐藏宝藏：</strong> 有用服务。</p>"}
};
const I18N = {
en:{
nav_home:"Home",nav_cats:"Categories",nav_promos:"Promos",nav_settings:"Settings",
hero_home_title:"Discount Opportunity Campaign Universe",hero_home_sub:"Smart Shopping Tips & Exclusive Campaigns",
hero_cats_title:"Shop by Category",hero_cats_sub:"Browse all product categories.",
hero_promos_title:"Promo & Discount Codes 🎁",hero_promos_sub:"Copy valid discount codes.",
hero_about_title:"About Affiliate Product Showcase",hero_about_sub:"Everything you need to know.",
search_home_ph:"Search in categories...",search_cat_ph:"Search category...",search_promo_ph:"Search code...",
all_categories:"All Categories",
welcome_title:"🛍️ Welcome to Discount Opportunity Campaign Universe",
welcome_text:"We created this comprehensive shopping guide after years of experience in online retail and consumer behavior analysis. Our team works tirelessly to bring you the most relevant, up-to-date, and valuable shopping resources available. We believe that smart shopping should be accessible to everyone, which is why we've organized thousands of products and services into easy-to-navigate categories.",
chk_title:"Verified Links",chk_text:"We verify every link to ensure you're directed to official products and services. No broken links, no redirects.",
dly_title:"Daily Updates",dly_text:"Our team updates deals and promotions daily. We monitor thousands of products so you don't have to.",
exc_title:"Exclusive Access",exc_text:"We've partnered with major platforms to bring you early access to sales and member-only discounts.",
cur_title:"Curated Selection",cur_text:"We don't list everything - we curate only the best products based on real customer reviews and our own testing.",
cs_title:"Coming Soon!",cs_text:"Promo & discount codes will be added very soon. Stay tuned!",cs_sub:"🔔 Follow us so you don't miss exclusive deals.",
rate_title:"Rate the App",rate_text:"Enjoying the app? Give us a 5-star rating on Google Play — it helps us a lot!",rate_hint:"Tap a star to rate us on Google Play",
contact_title:"Contact",contact_text:"Have questions, suggestions or feedback? Reach out to us anytime.",
imp_title:"Important",imp_text:"<strong>Keep the app updated!</strong> To continue enjoying the latest deals, promo codes and features, please make sure you always use the most recent version of the app.",
imp_sub:"We regularly improve the app with new features, bug fixes and updated content.",
legal_title:"Legal",privacy_title:"Privacy Policy",terms_title:"Terms & Conditions",
info_title:"Information",info_about_title:"About This Site",
info_about_text:"We created this site to help shoppers discover the best products and services available online. Our team carefully selects and organizes links to various shopping platforms to make your experience easier and more enjoyable.",
info_mission_title:"Our Mission: Helping You Find the Best Deals",
info_mission_text:"Our primary goal is to help you discover the vast selection of products, services, and special offers available online. We curated these links to make your shopping experience more convenient and to highlight interesting campaigns and promotions you might otherwise miss.",
info_how_title:"How We Help You Save",
info_how_text:"• We organize extensive product catalogs into easy-to-navigate categories<br>• We highlight special promotions and limited-time offers<br>• We provide detailed descriptions to help you make informed decisions<br>• We showcase new releases and trending products<br>• We help you discover services you might not know about",
info_price_title:"Price and Availability Information",
info_price_text:"Product prices and availability change frequently and in real-time. The prices and product information shown on this site reflect data at the time of our last update. For the most current information, we recommend checking the official website of the respective platform before making a purchase.",
info_acc_title:"Content Accuracy",info_acc_text:"The information provided on this site is for general shopping guidance purposes. Product features, prices, and campaign details may be changed by the respective platforms. We recommend always checking the official website for the most current information.",
info_disc_title:"Disclaimer",info_disc_text:"The information on this site is provided for general shopping guidance. We do not provide recommendations or guarantees for any products or services. We recommend carefully reviewing product reviews and specifications before making purchasing decisions.",
info_updated:"Last Updated:",
aff_title:"Affiliate Disclosure",aff_text:"Some links in this app are affiliate links. If you purchase through them, we may earn a small commission at no extra cost to you. This helps keep the app free.",
blog_sec_title:"Smart Shopping Secrets",
blog_sec_intro:"Online shopping platforms offer millions of products and services, making them some of the world's largest online marketplaces. However, navigating this vast selection to find the best deals, staying updated on the right campaigns, and getting full value for your money requires a reliable guide.",
blog_offer_title:"What This Guide Offers You",
blog_offer_text:"• Learn all the advantages of membership programs<br>• Access the latest campaigns and discounts<br>• Discover best-selling products by category<br>• Utilize special services<br>• Get tips for safe and advantageous shopping",
blog_sec_footer:"Below, you'll find official links, campaigns, and special services organized into categories. Expand any category to access all related links and detailed descriptions to enhance your shopping experience.",
blog_all_title:"Everything You Need to Know About Shopping Services",
bp1_title:"Membership: More Than Just Fast Shipping",
bp1_text:"While most users know membership programs for their fast and free shipping benefits, these subscription services actually offer much more value than meets the eye. With millions of members worldwide, platforms have continuously expanded their programs to include a comprehensive suite of benefits that go far beyond delivery advantages.",
bp1_sub:"The Hidden Benefits of Membership",
bp1_list:"• Video Content: Thousands of movies, TV shows, and original productions<br>• Music Streaming: Ad-free millions of songs and thousands of playlists<br>• Gaming Benefits: Free games every month and in-game content<br>• Reading Opportunities: Access to thousands of books, magazines, and comics<br>• Fashion Try-On: Try before you buy fashion service<br>• Photo Storage: Unlimited photo backup<br>• Exclusive Discounts: Member-only savings opportunities",
bp1_footer:"Membership also gives you access to exclusive deals, early access to sales, and special promotions throughout the year. For frequent shoppers, annual membership offers significant savings compared to monthly billing.",
bp2_title:"Business Solutions: Solutions for Every Size Company",
bp2_text:"Platforms specifically designed for corporate customers provide tools and features that streamline business purchasing processes. Whether you're a small startup or a large corporation, these platforms offer solutions to make business procurement more efficient and cost-effective.",
bp2_list:"• Business Pricing: Get access to quantity discounts and business-only pricing<br>• Spend Control: Set purchasing limits and approval workflows for employees<br>• Tax Exemption: Easily upload tax exemption certificates for qualified purchases<br>• Analytics & Reporting: Detailed purchasing reports to track spending patterns<br>• Multi-User Accounts: Share account access while maintaining control",
bp2_footer:"These services help companies of all sizes optimize their procurement processes and reduce costs. The platforms integrate seamlessly with existing procurement systems and provide the transparency and control that businesses need.",
bp3_title:"Grocery Shopping: Revolutionary Services",
bp3_text:"Online shopping is transforming the grocery shopping experience. These services combine the convenience of online shopping with the quality and freshness that customers expect from premium grocery experiences.",
bp3_sub:"Benefits of Grocery Services",
bp3_list:"• Same-Day Delivery: Get fresh groceries delivered in hours<br>• Organic & Quality Options: High-quality products with premium standards<br>• Smart Recommendations: Personalized shopping lists based on your habits<br>• Member Discounts: Exclusive savings for members",
bp3_footer:"Eligible members can enjoy free grocery delivery, combining logistical expertise with quality reputation, creating a shopping experience that saves time while maintaining high standards for freshness and selection.",
bp4_title:"Unlimited Reading: A World of Books",
bp4_text:"For book lovers, unlimited reading services represent an exceptional value proposition. For a single monthly fee, subscribers gain unlimited access to over 1 million e-books, thousands of audiobooks, and current magazines. This service is particularly valuable for avid readers who consume multiple books each month.",
bp4_ideal:"Who is it ideal for?",
bp4_list:"• Readers who finish 2-3+ books per month<br>• Readers who enjoy exploring different genres<br>• Travelers who want to carry multiple books without the weight<br>• Literature enthusiasts looking to discover new authors<br>• Students and researchers needing access to various texts<br>• Families with multiple readers in the household",
bp4_footer:"The greatest advantage is that you can read as much as you want without worrying about individual book costs. New titles are added regularly.",
bp5_title:"Audiobooks: The Modern Way to Experience Books",
bp5_text:"Audiobook platforms have revolutionized how people consume literature in our busy modern world. As the largest audiobook platforms, they offer professionally narrated books that can be enjoyed during commutes, workouts, or while multitasking. For those with packed schedules, audiobooks provide a practical way to maintain reading habits.",
bp5_sub:"What Makes Audiobooks Special",
bp5_list:"• Professional Narration: Books performed by professional actors and narrators<br>• Speed Control: Adjust listening speed to your preference<br>• Offline Listening: Download books for listening without internet<br>• Original Content: Exclusive productions available only on these platforms<br>• Podcast Integration: Thousands of included podcasts",
bp5_footer:"With membership, you receive credits each month that can be exchanged for any title regardless of price, and these books remain yours even if you cancel your membership.",
bp6_title:"Main Categories - Your Shopping Headquarters",
bp6_text:"Main categories represent the core of what makes these platforms such comprehensive shopping destinations. These categories encompass everything from hardware ecosystems to specialized shopping experiences that cater to diverse consumer needs.",
bp6_sub:"Key Areas in Main Categories",
bp6_list:"• Devices: Smart speakers, tablets, e-readers, and security systems<br>• Shopping Experiences: Fresh groceries, luxury brands, discounted products<br>• Specialized Shopping: Personalized products, interactive shopping<br>• Content Services: Access to audiobooks, music, and video platforms",
bp6_footer:"Understanding main categories helps you navigate platforms more efficiently. Basic products offer affordable everyday essentials, while special badges highlight highly-rated, well-priced items ready to ship. The \"Trending Now\" section shows what's currently popular across all categories.",
bp7_title:"Best Sellers - What Everyone is Buying",
bp7_text:"Best Sellers lists represent the most purchased items across every category, updated hourly. This real-time ranking provides valuable insights into product popularity, customer preferences, and market trends that can inform your purchasing decisions.",
bp7_sub:"Why Best Sellers Matter",
bp7_list:"• Social Proof: Products with high sales volume often indicate customer satisfaction<br>• Trend Identification: Spot emerging product trends before they become mainstream<br>• Quality Indicators: Frequently best-selling items typically represent good value<br>• Seasonal Awareness: Track seasonal trends in various categories",
bp7_footer:"The Best Sellers page functions as a constantly updated recommendation engine based on actual purchase data. Each product's ranking reflects its sales velocity relative to other items in the same category over a specific time period.",
bp8_title:"Rising Trends - Spotting What's Hot",
bp8_text:"The \"Movers & Shakers\" section tracks products with the biggest sales gains over the past 24 hours, providing a real-time view of what's gaining momentum. This section is particularly valuable for identifying emerging trends, viral products, and items experiencing sudden popularity spikes.",
bp8_sub:"Key Benefits",
bp8_list:"• Real-Time Insights: See what's trending right now<br>• Early Adoption: Discover products before they hit mainstream awareness<br>• Seasonal Spikes: Track products gaining popularity due to seasonal factors<br>• Influencer Impact: Often reflects products featured in social media content",
bp8_footer:"Products in this section have typically seen significant sales increases relative to their usual sales volume. This could be due to various factors including media coverage, influencer endorsements, seasonal relevance, or price drops.",
bp9_title:"New Releases - First Access to Innovation",
bp9_text:"New Releases sections showcase recently launched products across all categories, providing early access to innovations, updated models, and fresh content. This section is essential for early adopters, tech enthusiasts, and anyone who wants to stay current with the latest products.",
bp9_sub:"Benefits of Monitoring New Releases",
bp9_list:"• Early Access: Be among the first to purchase newly available products<br>• Updated Technology: Discover the latest models with improved features<br>• Fresh Content: Access new books, music, movies, and games as they release<br>• Innovation Tracking: Stay informed about product innovations",
bp9_footer:"The New Releases section is organized by category and update frequency. For physical products, new releases often represent the latest generations with improved specifications. Many products in this section come with launch promotions or introductory pricing.",
about_svc_title:"About Our Service",
about_svc_text1:"We created this resource to help shoppers discover valuable campaigns and services that enhance their shopping experience. Our team carefully organizes and presents extensive product catalogs to make it easier for you to find what you're looking for and discover new opportunities.",
about_svc_text2:"Our focus is on providing useful information to help you make informed shopping decisions. We continuously update our links and descriptions to ensure accuracy and relevance.",
settings_title:"Settings",language_label:"Language",theme_label:"Theme",theme_dark:"Dark",theme_light:"Light",
copied_link:"Link copied! You can now share it.",copied_code:"Code copied! ✓",copied_email:"Email copied! ✓",
no_results:"No results",all_label:"All",expired:"Expired",expires:"Expires",copy_label:"Copy",
cg_top_title:"Top Lists",cg_top_sub:"Featured best-of collections",cg_best_title:"Best Sellers by Category",cg_best_sub:"Top-selling products",cg_std_title:"Standard Categories",cg_std_sub:"Full product catalog"
},
tr:{
nav_home:"Ana Sayfa",nav_cats:"Kategoriler",nav_promos:"Promosyonlar",nav_settings:"Ayarlar",
hero_home_title:"İndirim Fırsatı Kampanya Evreni",hero_home_sub:"Akıllı Alışveriş İpuçları ve Özel Kampanyalar",
hero_cats_title:"Kategoriye Göre Alışveriş",hero_cats_sub:"Tüm ürün kategorilerine göz atın.",
hero_promos_title:"Promosyon ve İndirim Kodları 🎁",hero_promos_sub:"Geçerli indirim kodlarını kopyalayın.",
hero_about_title:"Affiliate Product Showcase Hakkında",hero_about_sub:"Bilmeniz gereken her şey.",
search_home_ph:"Kategorilerde ara...",search_cat_ph:"Kategori ara...",search_promo_ph:"Kod ara...",
all_categories:"Tüm Kategoriler",
welcome_title:"🛍️ İndirim Fırsatı Kampanya Evrenine Hoş Geldiniz",
welcome_text:"Bu kapsamlı alışveriş rehberini, çevrimiçi perakende ve tüketici davranışı analizi konusundaki yılların deneyimiyle oluşturduk. Ekibimiz size en güncel ve değerli alışveriş kaynaklarını sunmak için yorulmadan çalışıyor. Akıllı alışverişin herkes için erişilebilir olması gerektiğine inanıyoruz, bu yüzden binlerce ürün ve hizmeti kolayca gezinebileceğiniz kategorilere ayırdık.",
chk_title:"Doğrulanmış Linkler",chk_text:"Her linkin resmi ürün ve hizmetlere yönlendirdiğinden emin olmak için doğruluyoruz. Bozuk link yok, yönlendirme yok.",
dly_title:"Günlük Güncelleme",dly_text:"Ekibimiz fırsatları ve promosyonları her gün güncelliyor. Binlerce ürünü sizin yerinize izliyoruz.",
exc_title:"Özel Erişim",exc_text:"Satışlara ve üyelere özel indirimlere erken erişim sağlamak için büyük platformlarla iş birliği yaptık.",
cur_title:"Küratörlü Seçim",cur_text:"Her şeyi listelemiyoruz - sadece gerçek müşteri yorumlarına ve kendi testlerimize dayanarak en iyi ürünleri seçiyoruz.",
cs_title:"Çok Yakında!",cs_text:"Promosyon ve indirim kodları çok yakında eklenecek. Takipte kalın!",cs_sub:"🔔 Özel fırsatları kaçırmamak için bizi takip edin.",
rate_title:"Uygulamayı Oyla",rate_text:"Uygulamadan keyif alıyor musunuz? Google Play'de 5 yıldız verin — bize çok yardımcı olur!",rate_hint:"Google Play'de oy vermek için bir yıldıza dokunun",
contact_title:"İletişim",contact_text:"Soru, öneri veya geri bildiriminiz mi var? Bize ulaşın.",
imp_title:"Önemli",imp_text:"<strong>Uygulamayı güncel tutun!</strong> En son fırsatlardan, promosyon kodlarından ve özelliklerden yararlanmaya devam etmek için lütfen uygulamanın en son sürümünü kullanın.",
imp_sub:"Uygulamayı yeni özellikler, hata düzeltmeleri ve güncel içerikle düzenli olarak geliştiriyoruz.",
legal_title:"Yasal",privacy_title:"Gizlilik Politikası",terms_title:"Şartlar ve Koşullar",
info_title:"Bilgi",info_about_title:"Bu Site Hakkında",
info_about_text:"Bu siteyi, alışveriş yapanların çevrimiçi mevcut en iyi ürün ve hizmetleri keşfetmelerine yardımcı olmak için oluşturduk. Ekibimiz, deneyiminizi daha kolay ve keyifli hale getirmek için çeşitli alışveriş platformlarına ait linkleri dikkatlice seçip düzenler.",
info_mission_title:"Misyonumuz: En İyi Fırsatları Bulmanıza Yardımcı Olmak",
info_mission_text:"Temel amacımız, çevrimiçi mevcut geniş ürün, hizmet ve özel teklif yelpazesini keşfetmenize yardımcı olmaktır. Alışveriş deneyiminizi daha uygun hale getirmek ve kaçırabileceğiniz ilginç kampanyaları ve promosyonları vurgulamak için bu linkleri seçtik.",
info_how_title:"Nasıl Tasarruf Etmenize Yardımcı Oluyoruz",
info_how_text:"• Geniş ürün kataloglarını kolay gezinilebilir kategorilere ayırıyoruz<br>• Özel promosyonları ve sınırlı süreli teklifleri vurguluyoruz<br>• Bilinçli kararlar vermenize yardımcı olacak ayrıntılı açıklamalar sunuyoruz<br>• Yeni çıkanları ve trend ürünleri gösteriyoruz<br>• Bilmediğiniz hizmetleri keşfetmenize yardımcı oluyoruz",
info_price_title:"Fiyat ve Stok Bilgileri",
info_price_text:"Ürün fiyatları ve stok durumu sık sık ve gerçek zamanlı olarak değişir. Bu sitede gösterilen fiyatlar ve ürün bilgileri, son güncelleme anındaki verileri yansıtır. En güncel bilgi için satın alma öncesi ilgili platformun resmi web sitesini kontrol etmenizi öneririz.",
info_acc_title:"İçerik Doğruluğu",info_acc_text:"Bu sitede sağlanan bilgiler genel alışveriş rehberliği amaçlıdır. Ürün özellikleri, fiyatları ve kampanya detayları ilgili platformlar tarafından değiştirilebilir. En güncel bilgi için her zaman resmi web sitesini kontrol etmenizi öneririz.",
info_disc_title:"Yasal Uyarı",info_disc_text:"Bu sitedeki bilgiler genel alışveriş rehberliği için sağlanmıştır. Herhangi bir ürün veya hizmet için öneri veya garanti vermiyoruz. Satın alma kararları vermeden önce ürün incelemelerini ve özelliklerini dikkatlice incelemenizi öneririz.",
info_updated:"Son Güncelleme:",
aff_title:"Satış Ortaklığı Bildirimi",aff_text:"Bu uygulamadaki bazı linkler satış ortaklığı linkleridir. Bunlar üzerinden alışveriş yaparsanız, size ek maliyet olmaksızın küçük bir komisyon kazanabiliriz. Bu, uygulamanın ücretsiz kalmasına yardımcı olur.",
blog_sec_title:"Akıllı Alışveriş Sırları",
blog_sec_intro:"Çevrimiçi alışveriş platformları milyonlarca ürün ve hizmet sunar, bu da onları dünyanın en büyük çevrimiçi pazar yerlerinden bazıları yapar. Ancak, en iyi fırsatları bulmak, doğru kampanyalardan haberdar olmak ve paranızın tam karşılığını almak için bu geniş seçimde gezinmek güvenilir bir rehber gerektirir.",
blog_offer_title:"Bu Rehber Size Neler Sunuyor",
blog_offer_text:"• Üyelik programlarının tüm avantajlarını öğrenin<br>• En son kampanya ve indirimlere erişin<br>• Kategoriye göre en çok satan ürünleri keşfedin<br>• Özel hizmetlerden yararlanın<br>• Güvenli ve avantajlı alışveriş için ipuçları alın",
blog_sec_footer:"Aşağıda, kategorilere göre düzenlenmiş resmi linkler, kampanyalar ve özel hizmetler bulacaksınız. Alışveriş deneyiminizi geliştirmek için ilgili tüm linklere ve ayrıntılı açıklamalara erişmek üzere herhangi bir kategoriyi genişletin.",
blog_all_title:"Alışveriş Hizmetleri Hakkında Bilmeniz Gereken Her Şey",
bp1_title:"Üyelik: Sadece Hızlı Kargodan Fazlası",bp1_text:"Çoğu kullanıcı üyelik programlarını hızlı ve ücretsiz kargo avantajlarıyla bilir, ancak bu abonelik hizmetleri aslında göründüğünden çok daha fazla değer sunar. Dünya çapında milyonlarca üyeyle platformlar, programlarını teslimat avantajlarının çok ötesine geçen kapsamlı bir avantaj paketi içerecek şekilde sürekli genişletti.",
bp1_sub:"Üyeliğin Gizli Avantajları",
bp1_list:"• Video İçerik: Binlerce film, dizi ve özgün yapım<br>• Müzik Yayını: Reklamsız milyonlarca şarkı ve binlerce çalma listesi<br>• Oyun Avantajları: Her ay ücretsiz oyunlar ve oyun içi içerik<br>• Okuma Fırsatları: Binlerce kitap, dergi ve çizgi romana erişim<br>• Moda Deneme: Satın almadan önce deneme hizmeti<br>• Fotoğraf Depolama: Sınırsız fotoğraf yedekleme<br>• Özel İndirimler: Üyelere özel tasarruf fırsatları",
bp1_footer:"Üyelik ayrıca size yıl boyunca özel fırsatlara, satışlara erken erişime ve özel promosyonlara erişim sağlar. Sık alışveriş yapanlar için yıllık üyelik, aylık faturalandırmaya kıyasla önemli tasarruflar sunar.",
bp2_title:"İş Çözümleri: Her Boyuttaki Şirket için Çözümler",bp2_text:"Kurumsal müşteriler için özel olarak tasarlanmış platformlar, iş satın alma süreçlerini kolaylaştıran araçlar ve özellikler sunar. Küçük bir girişim veya büyük bir şirket olun, bu platformlar iş tedarikini daha verimli ve uygun maliyetli hale getirecek çözümler sunar.",
bp2_list:"• İş Fiyatlandırması: Miktar indirimleri ve sadece işletmelere özel fiyatlandırmaya erişin<br>• Harcama Kontrolü: Çalışanlar için satın alma limitleri ve onay iş akışları belirleyin<br>• Vergi Muafiyeti: Uygun satın alımlar için vergi muafiyet sertifikalarını kolayca yükleyin<br>• Analitik & Raporlama: Harcama modellerini izlemek için ayrıntılı satın alma raporları<br>• Çok Kullanıcılı Hesaplar: Kontrolü koruyarak hesap erişimini paylaşın",
bp2_footer:"Bu hizmetler, her büyüklükteki şirketin satın alma süreçlerini optimize etmesine ve maliyetleri düşürmesine yardımcı olur. Platformlar mevcut satın alma sistemleriyle sorunsuz şekilde entegre olur ve işletmelerin ihtiyaç duyduğu şeffaflığı ve kontrolü sağlar.",
bp3_title:"Market Alışverişi: Devrim Niteliğinde Hizmetler",bp3_text:"Çevrimiçi alışveriş, market alışverişi deneyimini dönüştürüyor. Bu hizmetler, çevrimiçi alışverişin kolaylığını müşterilerin premium market deneyimlerinden beklediği kalite ve tazelikle birleştirir.",
bp3_sub:"Market Hizmetlerinin Avantajları",
bp3_list:"• Aynı Gün Teslimat: Taze market ürünlerini saatler içinde teslim alın<br>• Organik & Kaliteli Seçenekler: Premium standartlara sahip yüksek kaliteli ürünler<br>• Akıllı Öneriler: Alışkanlıklarınıza dayalı kişiselleştirilmiş alışveriş listeleri<br>• Üye İndirimleri: Üyelere özel tasarruflar",
bp3_footer:"Uygun üyeler, lojistik uzmanlığını kalite itibarıyla birleştiren ücretsiz market teslimatının keyfini çıkarabilir, tazelik ve seçim için yüksek standartları korurken zaman kazandıran bir alışveriş deneyimi yaratabilir.",
bp4_title:"Sınırsız Okuma: Bir Kitap Dünyası",bp4_text:"Kitap severler için sınırsız okuma hizmetleri olağanüstü bir değer sunar. Tek bir aylık ücretle aboneler 1 milyondan fazla e-kitaba, binlerce sesli kitaba ve güncel dergilere sınırsız erişim elde eder. Bu hizmet özellikle her ay birden fazla kitap tüketen hevesli okuyucular için değerlidir.",
bp4_ideal:"Kimler için ideal?",
bp4_list:"• Ayda 2-3+ kitap bitiren okuyucular<br>• Farklı türleri keşfetmeyi seven okuyucular<br>• Ağırlık olmadan birden fazla kitap taşımak isteyen gezginler<br>• Yeni yazarlar keşfetmek isteyen edebiyat meraklıları<br>• Çeşitli metinlere erişmesi gereken öğrenciler ve araştırmacılar<br>• Evde birden fazla okuyucunun olduğu aileler",
bp4_footer:"En büyük avantaj, bireysel kitap maliyetleri konusunda endişelenmeden istediğiniz kadar okuyabilmenizdir. Yeni başlıklar düzenli olarak eklenir.",
bp5_title:"Sesli Kitaplar: Kitapları Deneyimlemenin Modern Yolu",bp5_text:"Sesli kitap platformları, yoğun modern dünyamızda insanların edebiyatı tüketme biçimini kökten değiştirdi. En büyük sesli kitap platformları olarak, yolculuklar, egzersizler veya çoklu görevler sırasında keyif alınabilecek profesyonelce seslendirilmiş kitaplar sunarlar. Yoğun programları olanlar için sesli kitaplar, okuma alışkanlıklarını sürdürmenin pratik bir yolunu sağlar.",
bp5_sub:"Sesli Kitapları Özel Kılan Nedir",
bp5_list:"• Profesyonel Anlatım: Profesyonel aktörler ve anlatıcılar tarafından seslendirilen kitaplar<br>• Hız Kontrolü: Dinleme hızını tercihinize göre ayarlayın<br>• Çevrimdışı Dinleme: İnternet olmadan dinlemek için kitapları indirin<br>• Özgün İçerik: Sadece bu platformlarda bulunan özel yapımlar<br>• Podcast Entegrasyonu: Binlerce dahil podcast",
bp5_footer:"Üyelikle, her ay fiyatı ne olursa olsun herhangi bir başlıkla değiştirilebilecek krediler alırsınız ve bu kitaplar üyeliğinizi iptal etseniz bile size ait olmaya devam eder.",
bp6_title:"Ana Kategoriler - Alışveriş Merkeziniz",bp6_text:"Ana kategoriler, bu platformları bu kadar kapsamlı alışveriş destinasyonları yapan şeyin özünü temsil eder. Bu kategoriler, donanım ekosistemlerinden farklı tüketici ihtiyaçlarına hitap eden özel alışveriş deneyimlerine kadar her şeyi kapsar.",
bp6_sub:"Ana Kategorilerdeki Kilit Alanlar",
bp6_list:"• Cihazlar: Akıllı hoparlörler, tabletler, e-okuyucular ve güvenlik sistemleri<br>• Alışveriş Deneyimleri: Taze market, lüks markalar, indirimli ürünler<br>• Özel Alışveriş: Kişiselleştirilmiş ürünler, interaktif alışveriş<br>• İçerik Hizmetleri: Sesli kitap, müzik ve video platformlarına erişim",
bp6_footer:"Ana kategorileri anlamak, platformlarda daha verimli gezinmenize yardımcı olur. Temel ürünler uygun günlük ihtiyaçlar sunar, özel rozetler ise yüksek puanlı, iyi fiyatlı ürünleri vurgular. \"Trend Olanlar\" bölümü şu anda tüm kategorilerde popüler olanları gösterir.",
bp7_title:"En Çok Satanlar - Herkesin Aldığı",bp7_text:"En Çok Satanlar listeleri, her kategoride en çok satın alınan ürünleri temsil eder ve saatlik güncellenir. Bu gerçek zamanlı sıralama, satın alma kararlarınızı bilgilendirebilecek ürün popülerliği, müşteri tercihleri ve pazar trendleri hakkında değerli bilgiler sağlar.",
bp7_sub:"En Çok Satanlar Neden Önemli",
bp7_list:"• Sosyal Kanıt: Yüksek satış hacmine sahip ürünler genellikle müşteri memnuniyetini gösterir<br>• Trend Tanımlama: Yeni ürün trendlerini ana akıma girmeden önce tespit edin<br>• Kalite Göstergeleri: Sık en çok satan ürünler genellikle iyi değeri temsil eder<br>• Mevsimsel Farkındalık: Çeşitli kategorilerdeki mevsimsel eğilimleri takip edin",
bp7_footer:"En Çok Satanlar sayfası, gerçek satın alma verilerine dayalı, sürekli güncellenen bir öneri motoru işlevi görür. Her ürünün sıralaması, belirli bir zaman diliminde aynı kategorideki diğer öğelere göre satış hızını yansıtır.",
bp8_title:"Yükselen Trendler - Neyin Popüler Olduğunu Tespit Etme",bp8_text:"\"Yükselenler\" bölümü, son 24 saat içinde en büyük satış artışlarını yaşayan ürünleri izleyerek ivme kazanan şeylerin gerçek zamanlı bir görünümünü sağlar. Bu bölüm, ortaya çıkan trendleri, viral ürünleri ve ani popülerlik artışları yaşayan öğeleri belirlemek için özellikle değerlidir.",
bp8_sub:"Kilit Avantajlar",
bp8_list:"• Gerçek Zamanlı Bilgiler: Şu anda trend olanları görün<br>• Erken Benimseme: Ürünleri ana akım farkındalığa ulaşmadan keşfedin<br>• Mevsimsel Artışlar: Mevsimsel faktörler nedeniyle popülerlik kazanan ürünleri takip edin<br>• Etkileyici Etkisi: Genellikle sosyal medya içeriğinde yer alan ürünleri yansıtır",
bp8_footer:"Bu bölümdeki ürünler tipik olarak olağan satış hacimlerine göre önemli satış artışları görmüştür. Bu, medya kapsamı, etkileyici destekleri, mevsimsel alaka veya fiyat düşüşleri dahil olmak üzere çeşitli faktörlerden kaynaklanabilir.",
bp9_title:"Yeni Çıkanlar - İnovasyona İlk Erişim",bp9_text:"Yeni Çıkanlar bölümleri, tüm kategorilerde yeni piyasaya sürülen ürünleri sergileyerek inovasyonlara, güncellenmiş modellere ve taze içeriğe erken erişim sağlar. Bu bölüm, erken benimseyenler, teknoloji meraklıları ve en son ürünlerle güncel kalmak isteyen herkes için gereklidir.",
bp9_sub:"Yeni Çıkanları İzlemenin Avantajları",
bp9_list:"• Erken Erişim: Yeni mevcut ürünleri ilk satın alanlardan olun<br>• Güncellenmiş Teknoloji: Gelişmiş özelliklere sahip en son modelleri keşfedin<br>• Taze İçerik: Yeni kitap, müzik, film ve oyunlara yayınlandıkça erişin<br>• İnovasyon Takibi: Ürün inovasyonları hakkında bilgi sahibi olun",
bp9_footer:"Yeni Çıkanlar bölümü kategori ve güncelleme sıklığına göre düzenlenmiştir. Fiziksel ürünler için yeni çıkanlar genellikle gelişmiş özelliklere sahip en son nesilleri temsil eder. Bu bölümdeki birçok ürün lansman promosyonları veya tanıtım fiyatlandırmasıyla gelir.",
about_svc_title:"Hizmetimiz Hakkında",
about_svc_text1:"Bu kaynağı, alışveriş yapanların alışveriş deneyimlerini geliştiren değerli kampanyaları ve hizmetleri keşfetmelerine yardımcı olmak için oluşturduk. Ekibimiz, aradığınızı bulmanızı ve yeni fırsatlar keşfetmenizi kolaylaştırmak için kapsamlı ürün kataloglarını dikkatlice düzenler ve sunar.",
about_svc_text2:"Odağımız, bilinçli alışveriş kararları vermenize yardımcı olacak faydalı bilgiler sunmaktır. Doğruluk ve alaka düzeyini sağlamak için linklerimizi ve açıklamalarımızı sürekli güncelliyoruz.",
settings_title:"Ayarlar",language_label:"Dil",theme_label:"Tema",theme_dark:"Koyu",theme_light:"Açık",
copied_link:"Link kopyalandı, paylaşım yapabilirsiniz.",copied_code:"Kod kopyalandı! ✓",copied_email:"E-posta kopyalandı! ✓",
no_results:"Sonuç bulunamadı",all_label:"Tümü",expired:"Süresi doldu",expires:"Bitiş",copy_label:"Kopyala",
cg_top_title:"Öne Çıkan Listeler",cg_top_sub:"Öne çıkan koleksiyonlar",cg_best_title:"Kategoriye Göre En Çok Satanlar",cg_best_sub:"Her kategoride en çok satanlar",cg_std_title:"Standart Kategoriler",cg_std_sub:"Tam ürün kataloğu"
}
};


// script.js devamı - I18N diğer dilleri orijinal dosyadakiyle aynı (nav_about -> nav_settings değişikliği ile)
// ... (es, de, fr, ar, ru, pt, it, zh blokları orijinal kodla birebir aynı, sadece nav_about -> nav_settings)

const linksData = {
cat1Links:[
{text:"Smart Speaker & Voice Assistant",tid:"L_echo_alexa",link:"https://amzn.to/4xlTjfC",icon:"fas fa-microphone-alt"},
{text:"Affordable Tablets",tid:"L_fire_tablets",link:"https://amzn.to/4arT099",icon:"fas fa-tablet-alt"},
{text:"Cloud Gaming",tid:"L_luna",link:"https://amzn.to/4v4Ltpd",icon:"fas fa-cloud"},
{text:"Fresh Grocery",tid:"L_fresh",link:"https://amzn.to/3Q90VRY",icon:"fas fa-shopping-basket"},
{text:"Organic Market",tid:"L_wholefoods",link:"https://amzn.to/4g9HXFd",icon:"fas fa-leaf"},
{text:"Checkout-Free Store",tid:"L_go",link:"https://amzn.to/3QcYPQQ",icon:"fas fa-store"},
{text:"Budget Finds",tid:"L_haul",link:"https://amzn.to/4ek2aWp",icon:"fas fa-shopping-bag"},
{text:"Luxury Stores",tid:"L_luxury",link:"https://amzn.to/43sD9TV",icon:"fas fa-gem"},
{text:"Fashion Store",tid:"L_fashion",link:"https://amzn.to/4ezhUpJ",icon:"fas fa-tshirt"},
{text:"Gift Shop",tid:"L_gift_shop",link:"https://amzn.to/4vKjbQS",icon:"fas fa-gift"},
{text:"Shop By Interest",tid:"L_interest",link:"https://amzn.to/3RQ5Ckd",icon:"fas fa-heart"},
{text:"Custom Products",tid:"L_custom",link:"https://amzn.to/4efPdwP",icon:"fas fa-paint-brush"},
{text:"Discount Outlet",tid:"L_outlet",link:"https://amzn.to/4v5xmQu",icon:"fas fa-tag"},
{text:"Handpicked",tid:"L_handpicked",link:"https://amzn.to/49Ruf68",icon:"fas fa-star"},
{text:"Live Shopping",tid:"L_live",link:"https://amzn.to/4vGM2W1",icon:"fas fa-video"},
{text:"Organic Market Catering",tid:"L_wf_catering",link:"https://amzn.to/4us9pSe",icon:"fas fa-utensils"},
{text:"Smart Shopping: Spend less. Smile more.",tid:"L_shopping_main",link:"https://amzn.to/441Q3bG",icon:"fas fa-shopping-cart"},
{text:"Highly Rated",tid:"L_choice",link:"https://amzn.to/4uy4uiF",icon:"fas fa-award"},
{text:"Trending Now",tid:"L_trending",link:"https://amzn.to/43o3vXl",icon:"fas fa-fire"},
{text:"Same-Day Store",tid:"L_sameday",link:"https://amzn.to/4xlyeSu",icon:"fas fa-clock"},
{text:"Essential Basics",tid:"L_basics",link:"https://amzn.to/4xfDjvv",icon:"fas fa-box"},
{text:"Gaming Deals",tid:"L_gaming_deals",link:"https://amzn.to/4gdn8st",icon:"fas fa-gamepad"},
{text:"Gift Cards",tid:"L_gift_cards",link:"https://amzn.to/4edCL0n",icon:"fas fa-gift"},
{text:"Audiobook Deals",tid:"L_audible_deals",link:"https://amzn.to/43sEjyL",icon:"fas fa-headphones"},
{text:"Clothing & Fashion",tid:"L_clothing_main",link:"https://amzn.to/4v9N5hy",icon:"fas fa-tshirt"}
],
cat2Links:[
{text:"Membership Free Trial",tid:"L_prime_trial",link:"https://amzn.to/4vxJxp0",icon:"fas fa-crown"},
{text:"Student Membership Trial",tid:"L_prime_young_trial",link:"https://amzn.to/3S3t7Go",icon:"fas fa-user-graduate"},
{text:"Paid Membership",tid:"L_prime_paid",link:"https://amzn.to/4edHj7f",icon:"fas fa-crown"},
{text:"Student Paid Membership",tid:"L_prime_young_paid",link:"https://amzn.to/4xbl5eC",icon:"fas fa-user-graduate"},
{text:"Access Membership - Free Trial or Paid",tid:"L_prime_access_trial",link:"https://amzn.to/49NFeNV",icon:"fas fa-universal-access"},
{text:"Video Streaming Add-ons - Free Trial",tid:"L_prime_video_trial",link:"https://amzn.to/4oiaACp",icon:"fas fa-video"},
{text:"Video Streaming Add-ons - Paid",tid:"L_prime_video_paid",link:"https://amzn.to/4akhh0Q",icon:"fas fa-video"},
{text:"Audiobooks Plus Free Trial",tid:"L_audible_plus_trial",link:"https://amzn.to/4gbmBar",icon:"fas fa-headphones"},
{text:"Audiobooks Premium Free Trial",tid:"L_audible_prem_trial",link:"https://amzn.to/4ekHLRf",icon:"fas fa-headphones"},
{text:"Audiobooks Plus Membership",tid:"L_audible_plus",link:"https://amzn.to/4w0wooP",icon:"fas fa-headphones"},
{text:"Audiobooks Premium Annual",tid:"L_audible_prem_annual",link:"https://amzn.to/3SwdYNU",icon:"fas fa-headphones"},
{text:"Audiobooks Premium Monthly",tid:"L_audible_prem_monthly",link:"https://amzn.to/4gbmSdt",icon:"fas fa-headphones"},
{text:"Audiobooks Gift Membership: 1-3-6-12 months",tid:"L_audible_gift",link:"https://amzn.to/4dZwWoF",icon:"fas fa-gift"},
{text:"E-Books Unlimited Free Trial",tid:"L_kindle_trial",link:"https://amzn.to/4v7JCQo",icon:"fas fa-book"},
{text:"E-Books Unlimited Special Promos",tid:"L_kindle_promos",link:"https://amzn.to/4xmxqN5",icon:"fas fa-book"},
{text:"E-Books Unlimited Membership: 6-12-24 months",tid:"L_kindle_membership",link:"https://amzn.to/4aI7kKL",icon:"fas fa-book"},
{text:"Music Streaming Free Trial",tid:"L_music_trial",link:"https://amzn.to/4ghW37s",icon:"fas fa-music"},
{text:"Music Streaming Paid Subscription",tid:"L_music_paid",link:"https://amzn.to/4fCW4CW",icon:"fas fa-music"},
{text:"Music Streaming Special Promotions",tid:"L_music_promos",link:"https://amzn.to/4endJMK",icon:"fas fa-music"},
{text:"Music Streaming Free Trial",tid:"L_prime_music_trial",link:"https://amzn.to/4gcNsmB",icon:"fas fa-music"},
{text:"Baby Registry Create",tid:"L_baby_reg",link:"https://amzn.to/43XPiQX",icon:"fas fa-baby-carriage"},
{text:"Wedding Registry Create",tid:"L_wedding_reg",link:"https://amzn.to/4uvaxEO",icon:"fas fa-ring"},
{text:"EBT Card Registration",tid:"L_ebt",link:"https://amzn.to/4vFKHim",icon:"fas fa-credit-card"},
{text:"Business Solutions",tid:"L_business",link:"https://amzn.to/4edP9xr",icon:"fas fa-briefcase"},
{text:"Kids Content Free Trial",tid:"L_kids_trial",link:"https://amzn.to/4usbZaS",icon:"fas fa-child"},
{text:"Kids Content Special Promotions 3 Month",tid:"L_kids_3m",link:"https://amzn.to/3Sympbu",icon:"fas fa-child"},
{text:"Kids Content Special Promotions 1 Year",tid:"L_kids_1y",link:"https://amzn.to/43Wcn6C",icon:"fas fa-child"},
{text:"Member Exclusives",tid:"L_prime_excl",link:"https://amzn.to/43ZhR0l",icon:"fas fa-percent"},
{text:"Gaming Benefits",tid:"L_prime_gaming",link:"https://amzn.to/4ekJkP7",icon:"fas fa-gamepad"},
{text:"Pet Food & Supplies",tid:"L_pet_food",link:"https://amzn.to/4vl2tYx",icon:"fas fa-paw"},
{text:"Book Subscription Box",tid:"L_prime_book_box",link:"https://amzn.to/4edJGHb",icon:"fas fa-box-open"},
{text:"Fashion Alerts",tid:"L_drop",link:"https://amzn.to/4xjlH1R",icon:"fas fa-sms"},
{text:"Access Membership Free Trial",tid:"L_prime_access_trial2",link:"https://amzn.to/43skpE4",icon:"fas fa-universal-access"},
{text:"Home Services",tid:"L_home_services",link:"https://amzn.to/4v5ACeG",icon:"fas fa-home"}
],
cat3Links:[
{text:"Any Department",tid:"L_any_dept",link:"https://amzn.to/4eli82J",icon:"fas fa-th-large"},
{text:"Tech Devices & Accessories",tid:"L_devices",link:"https://amzn.to/3QABVDc",icon:"fas fa-laptop"},
{text:"Renewed Products",tid:"L_renewed",link:"https://amzn.to/4uxv8s3",icon:"fas fa-recycle"},
{text:"Appliances",tid:"L_appliances",link:"https://amzn.to/3QuKPSK",icon:"fas fa-blender"},
{text:"Apps & Games",tid:"L_apps_games",link:"https://amzn.to/4aICZvB",icon:"fas fa-mobile-alt"},
{text:"Arts, Crafts & Sewing",tid:"L_arts",link:"https://amzn.to/4vGK8Vq",icon:"fas fa-paint-brush"},
{text:"Audiobooks & Originals",tid:"L_audible_books",link:"https://amzn.to/4v5e5yA",icon:"fas fa-headphones"},
{text:"Automotive",tid:"L_automotive",link:"https://amzn.to/4olEqWn",icon:"fas fa-car"},
{text:"Baby",tid:"L_baby",link:"https://amzn.to/3RWjJV6",icon:"fas fa-baby"},
{text:"Beauty & Personal Care",tid:"L_beauty",link:"https://amzn.to/4oielYm",icon:"fas fa-spa"},
{text:"Books",tid:"L_books",link:"https://amzn.to/4old7vy",icon:"fas fa-book"},
{text:"Camera & Photo Products",tid:"L_camera",link:"https://amzn.to/4onkySP",icon:"fas fa-camera"},
{text:"CDs & Vinyl",tid:"L_cds",link:"https://amzn.to/4onkCSz",icon:"fas fa-compact-disc"},
{text:"Cell Phones & Accessories",tid:"L_cell_phones",link:"https://amzn.to/4fyJMeI",icon:"fas fa-mobile-alt"},
{text:"Clothing, Shoes & Jewelry",tid:"L_clothing",link:"https://amzn.to/3SwXhC0",icon:"fas fa-tshirt"},
{text:"Collectible Coins",tid:"L_coins",link:"https://amzn.to/441bg5C",icon:"fas fa-coins"},
{text:"Computers & Accessories",tid:"L_computers",link:"https://amzn.to/4uyD6B7",icon:"fas fa-desktop"},
{text:"Digital Educational Resources",tid:"L_digital_edu",link:"https://amzn.to/4v8Uei6",icon:"fas fa-graduation-cap"},
{text:"Digital Music",tid:"L_digital_music",link:"https://amzn.to/43WHE9w",icon:"fas fa-music"},
{text:"Electronics",tid:"L_electronics",link:"https://amzn.to/3Q6gjhX",icon:"fas fa-plug"},
{text:"Entertainment Collectibles",tid:"L_ent_collectibles",link:"https://amzn.to/4vakgl6",icon:"fas fa-film"},
{text:"Gift Cards",tid:"L_gift_cards_cat",link:"https://amzn.to/4vygpxU",icon:"fas fa-gift"},
{text:"Grocery & Gourmet Food",tid:"L_grocery",link:"https://amzn.to/4v1hpul",icon:"fas fa-utensils"},
{text:"Handmade Products",tid:"L_handmade",link:"https://amzn.to/4onkFxJ",icon:"fas fa-hands"},
{text:"Health & Household",tid:"L_health",link:"https://amzn.to/3RXN8OF",icon:"fas fa-heartbeat"},
{text:"Home & Kitchen",tid:"L_home_kitchen",link:"https://amzn.to/4anjDMq",icon:"fas fa-home"},
{text:"Industrial & Scientific",tid:"L_industrial",link:"https://amzn.to/3S3Zq88",icon:"fas fa-industry"},
{text:"E-Book Store",tid:"L_kindle_store",link:"https://amzn.to/4dZICrw",icon:"fas fa-book-reader"},
{text:"Kitchen & Dining",tid:"L_kitchen_dining",link:"https://amzn.to/4omZVWY",icon:"fas fa-utensils"},
{text:"Movies & TV",tid:"L_movies_tv",link:"https://amzn.to/4ed2feu",icon:"fas fa-film"},
{text:"Musical Instruments",tid:"L_musical",link:"https://amzn.to/4easHH3",icon:"fas fa-guitar"},
{text:"Office Products",tid:"L_office",link:"https://amzn.to/4xmTMOs",icon:"fas fa-briefcase"},
{text:"Patio, Lawn & Garden",tid:"L_patio",link:"https://amzn.to/3QdvTrW",icon:"fas fa-tree"},
{text:"Pet Supplies",tid:"L_pet",link:"https://amzn.to/4eavHli",icon:"fas fa-paw"},
{text:"Software",tid:"L_software",link:"https://amzn.to/4el8Rrl",icon:"fas fa-download"},
{text:"Sports & Outdoors",tid:"L_sports",link:"https://amzn.to/4oqnaQ8",icon:"fas fa-futbol"},
{text:"Sports Collectibles",tid:"L_sports_collect",link:"https://amzn.to/4uqofbO",icon:"fas fa-trophy"},
{text:"Tools & Home Improvement",tid:"L_tools",link:"https://amzn.to/3SxZ1ed",icon:"fas fa-tools"},
{text:"Toys & Games",tid:"L_toys",link:"https://amzn.to/3PQOXMM",icon:"fas fa-puzzle-piece"},
{text:"Unique Finds",tid:"L_unique",link:"https://amzn.to/43sgs2k",icon:"fas fa-gem"},
{text:"Video Games",tid:"L_video_games",link:"https://amzn.to/4eeJ9EC",icon:"fas fa-gamepad"}
],
cat4Links:[
{text:"Any Department",tid:"L_any_dept",link:"https://amzn.to/3PSNZQ7",icon:"fas fa-th-large"},
{text:"Tech Devices & Accessories",tid:"L_devices",link:"https://amzn.to/4easDWo",icon:"fas fa-laptop"},
{text:"Renewed Products",tid:"L_renewed",link:"https://amzn.to/4eDVGSD",icon:"fas fa-recycle"},
{text:"Appliances",tid:"L_appliances",link:"https://amzn.to/43uuPmJ",icon:"fas fa-blender"},
{text:"Apps & Games",tid:"L_apps_games",link:"https://amzn.to/4eleeqv",icon:"fas fa-mobile-alt"},
{text:"Arts, Crafts & Sewing",tid:"L_arts",link:"https://amzn.to/4426TqW",icon:"fas fa-paint-brush"},
{text:"Audiobooks & Originals",tid:"L_audible_books",link:"https://amzn.to/4uqpBTW",icon:"fas fa-headphones"},
{text:"Automotive",tid:"L_automotive",link:"https://amzn.to/43wpong",icon:"fas fa-car"},
{text:"Baby",tid:"L_baby",link:"https://amzn.to/3QyZ9tt",icon:"fas fa-baby"},
{text:"Beauty & Personal Care",tid:"L_beauty",link:"https://amzn.to/3S3zn0O",icon:"fas fa-spa"},
{text:"Books",tid:"L_books",link:"https://amzn.to/4e3j64A",icon:"fas fa-book"},
{text:"Camera & Photo Products",tid:"L_camera",link:"https://amzn.to/4galo3d",icon:"fas fa-camera"},
{text:"CDs & Vinyl",tid:"L_cds",link:"https://amzn.to/4ojRTyb",icon:"fas fa-compact-disc"},
{text:"Cell Phones & Accessories",tid:"L_cell_phones",link:"https://amzn.to/4e0PXqL",icon:"fas fa-mobile-alt"},
{text:"Clothing, Shoes & Jewelry",tid:"L_clothing",link:"https://amzn.to/4e0b38J",icon:"fas fa-tshirt"},
{text:"Collectible Coins",tid:"L_coins",link:"https://amzn.to/4eeiwzX",icon:"fas fa-coins"},
{text:"Computers & Accessories",tid:"L_computers",link:"https://amzn.to/3PQUnaA",icon:"fas fa-desktop"},
{text:"Digital Educational Resources",tid:"L_digital_edu",link:"https://amzn.to/4og9wPa",icon:"fas fa-graduation-cap"},
{text:"Digital Music",tid:"L_digital_music",link:"https://amzn.to/4fxT8r7",icon:"fas fa-music"},
{text:"Electronics",tid:"L_electronics",link:"https://amzn.to/4unNlrP",icon:"fas fa-plug"},
{text:"Entertainment Collectibles",tid:"L_ent_collectibles",link:"https://amzn.to/4uqAzJe",icon:"fas fa-film"},
{text:"Handmade Products",tid:"L_handmade",link:"https://amzn.to/3SwQDvw",icon:"fas fa-hands"},
{text:"Home & Kitchen",tid:"L_home_kitchen",link:"https://amzn.to/4w18fOX",icon:"fas fa-home"},
{text:"E-Book Store",tid:"L_kindle_store",link:"https://amzn.to/3QyZqN1",icon:"fas fa-book-reader"},
{text:"Kitchen & Dining",tid:"L_kitchen_dining",link:"https://amzn.to/4vB6eZm",icon:"fas fa-utensils"},
{text:"Movies & TV",tid:"L_movies_tv",link:"https://amzn.to/442tOSY",icon:"fas fa-film"},
{text:"Musical Instruments",tid:"L_musical",link:"https://amzn.to/49UWLnj",icon:"fas fa-guitar"},
{text:"Office Products",tid:"L_office",link:"https://amzn.to/4vGccbh",icon:"fas fa-briefcase"},
{text:"Patio, Lawn & Garden",tid:"L_patio",link:"https://amzn.to/4oiMmbb",icon:"fas fa-tree"},
{text:"Pet Supplies",tid:"L_pet",link:"https://amzn.to/4uqqSu4",icon:"fas fa-paw"},
{text:"Sports & Outdoors",tid:"L_sports",link:"https://amzn.to/4vGmtEG",icon:"fas fa-futbol"},
{text:"Sports Collectibles",tid:"L_sports_collect",link:"https://amzn.to/3S2aD9h",icon:"fas fa-trophy"},
{text:"Tools & Home Improvement",tid:"L_tools",link:"https://amzn.to/3SiTUi1",icon:"fas fa-tools"},
{text:"Toys & Games",tid:"L_toys",link:"https://amzn.to/4xncllL",icon:"fas fa-puzzle-piece"},
{text:"Unique Finds",tid:"L_unique",link:"https://amzn.to/49S7rTO",icon:"fas fa-gem"},
{text:"Video Games",tid:"L_video_games",link:"https://amzn.to/4v6aksK",icon:"fas fa-gamepad"}
],
cat5Links:[
{text:"Any Department",tid:"L_any_dept",link:"https://amzn.to/3PSNZQ7",icon:"fas fa-th-large"},
{text:"Tech Devices & Accessories",tid:"L_devices",link:"https://amzn.to/4easDWo",icon:"fas fa-laptop"},
{text:"Renewed Products",tid:"L_renewed",link:"https://amzn.to/4eDVGSD",icon:"fas fa-recycle"},
{text:"Appliances",tid:"L_appliances",link:"https://amzn.to/43uuPmJ",icon:"fas fa-blender"},
{text:"Apps & Games",tid:"L_apps_games",link:"https://amzn.to/4eleeqv",icon:"fas fa-mobile-alt"},
{text:"Arts, Crafts & Sewing",tid:"L_arts",link:"https://amzn.to/4426TqW",icon:"fas fa-paint-brush"},
{text:"Audiobooks & Originals",tid:"L_audible_books",link:"https://amzn.to/4uqpBTW",icon:"fas fa-headphones"},
{text:"Automotive",tid:"L_automotive",link:"https://amzn.to/43wpong",icon:"fas fa-car"},
{text:"Baby",tid:"L_baby",link:"https://amzn.to/3QyZ9tt",icon:"fas fa-baby"},
{text:"Beauty & Personal Care",tid:"L_beauty",link:"https://amzn.to/3S3zn0O",icon:"fas fa-spa"},
{text:"Books",tid:"L_books",link:"https://amzn.to/4e3j64A",icon:"fas fa-book"},
{text:"Camera & Photo Products",tid:"L_camera",link:"https://amzn.to/4galo3d",icon:"fas fa-camera"},
{text:"CDs & Vinyl",tid:"L_cds",link:"https://amzn.to/4ojRTyb",icon:"fas fa-compact-disc"},
{text:"Cell Phones & Accessories",tid:"L_cell_phones",link:"https://amzn.to/4e0PXqL",icon:"fas fa-mobile-alt"},
{text:"Clothing, Shoes & Jewelry",tid:"L_clothing",link:"https://amzn.to/4e0b38J",icon:"fas fa-tshirt"},
{text:"Collectible Coins",tid:"L_coins",link:"https://amzn.to/4eeiwzX",icon:"fas fa-coins"},
{text:"Computers & Accessories",tid:"L_computers",link:"https://amzn.to/3PQUnaA",icon:"fas fa-desktop"},
{text:"Digital Educational Resources",tid:"L_digital_edu",link:"https://amzn.to/4og9wPa",icon:"fas fa-graduation-cap"},
{text:"Digital Music",tid:"L_digital_music",link:"https://amzn.to/4fxT8r7",icon:"fas fa-music"},
{text:"Electronics",tid:"L_electronics",link:"https://amzn.to/4unNlrP",icon:"fas fa-plug"},
{text:"Entertainment Collectibles",tid:"L_ent_collectibles",link:"https://amzn.to/4uqAzJe",icon:"fas fa-film"},
{text:"Handmade Products",tid:"L_handmade",link:"https://amzn.to/3SwQDvw",icon:"fas fa-hands"},
{text:"Home & Kitchen",tid:"L_home_kitchen",link:"https://amzn.to/4w18fOX",icon:"fas fa-home"},
{text:"E-Book Store",tid:"L_kindle_store",link:"https://amzn.to/3QyZqN1",icon:"fas fa-book-reader"},
{text:"Kitchen & Dining",tid:"L_kitchen_dining",link:"https://amzn.to/4vB6eZm",icon:"fas fa-utensils"},
{text:"Movies & TV",tid:"L_movies_tv",link:"https://amzn.to/442tOSY",icon:"fas fa-film"},
{text:"Musical Instruments",tid:"L_musical",link:"https://amzn.to/49UWLnj",icon:"fas fa-guitar"},
{text:"Office Products",tid:"L_office",link:"https://amzn.to/4vGccbh",icon:"fas fa-briefcase"},
{text:"Patio, Lawn & Garden",tid:"L_patio",link:"https://amzn.to/4oiMmbb",icon:"fas fa-tree"},
{text:"Pet Supplies",tid:"L_pet",link:"https://amzn.to/4uqqSu4",icon:"fas fa-paw"},
{text:"Sports & Outdoors",tid:"L_sports",link:"https://amzn.to/4vGmtEG",icon:"fas fa-futbol"},
{text:"Sports Collectibles",tid:"L_sports_collect",link:"https://amzn.to/3S2aD9h",icon:"fas fa-trophy"},
{text:"Tools & Home Improvement",tid:"L_tools",link:"https://amzn.to/3SiTUi1",icon:"fas fa-tools"},
{text:"Toys & Games",tid:"L_toys",link:"https://amzn.to/4xncllL",icon:"fas fa-puzzle-piece"},
{text:"Unique Finds",tid:"L_unique",link:"https://amzn.to/49S7rTO",icon:"fas fa-gem"},
{text:"Video Games",tid:"L_video_games",link:"https://amzn.to/4v6aksK",icon:"fas fa-gamepad"}
],
cat6Links:[
{text:"Baby Registry Create",tid:"L_baby_reg",link:"https://amzn.to/43XPiQX",icon:"fas fa-baby-carriage"},
{text:"Wedding Registry Create",tid:"L_wedding_reg",link:"https://amzn.to/4uvaxEO",icon:"fas fa-ring"},
{text:"EBT Card Registration",tid:"L_ebt",link:"https://amzn.to/4vFKHim",icon:"fas fa-credit-card"},
{text:"Business Solutions",tid:"L_business",link:"https://amzn.to/4edP9xr",icon:"fas fa-briefcase"},
{text:"Kids Content Free Trial",tid:"L_kids_trial",link:"https://amzn.to/4usbZaS",icon:"fas fa-child"},
{text:"Kids Content Special Promotions 3 Month",tid:"L_kids_3m",link:"https://amzn.to/3Sympbu",icon:"fas fa-child"},
{text:"Kids Content Special Promotions 1 Year",tid:"L_kids_1y",link:"https://amzn.to/43Wcn6C",icon:"fas fa-child"},
{text:"Member Exclusives",tid:"L_prime_excl",link:"https://amzn.to/43ZhR0l",icon:"fas fa-percent"},
{text:"Gaming Benefits",tid:"L_prime_gaming",link:"https://amzn.to/4ekJkP7",icon:"fas fa-gamepad"},
{text:"Pet Food & Supplies",tid:"L_pet_food",link:"https://amzn.to/4vl2tYx",icon:"fas fa-paw"}
]
};
const categoriesMeta = [
{key:"cat1Links",icon:"fas fa-home",titleKey:"cat_main_title",subKey:"cat_main_sub",descKey:"cat_main_desc"},
{key:"cat2Links",icon:"fas fa-crown",titleKey:"cat_mem_title",subKey:"cat_mem_sub",descKey:"cat_mem_desc"},
{key:"cat3Links",icon:"fas fa-trophy",titleKey:"cat_best_title",subKey:"cat_best_sub",descKey:"cat_best_desc"},
{key:"cat4Links",icon:"fas fa-chart-line",titleKey:"cat_trend_title",subKey:"cat_trend_sub",descKey:"cat_trend_desc"},
{key:"cat5Links",icon:"fas fa-bell",titleKey:"cat_new_title",subKey:"cat_new_sub",descKey:"cat_new_desc"},
{key:"cat6Links",icon:"fas fa-cogs",titleKey:"cat_svc_title",subKey:"cat_svc_sub",descKey:"cat_svc_desc"}
];
const topListsData = [
{key:"top_best_sellers",icon:"fas fa-trophy",link:"https://link.amazon/B03CPy5N4"},
{key:"top_new_releases",icon:"fas fa-bell",link:"https://link.amazon/A00BTRIv5"},
{key:"top_movers_shakers",icon:"fas fa-chart-line",link:"https://link.amazon/A03E6T1o7"},
{key:"top_most_wished",icon:"fas fa-heart",link:"https://link.amazon/A02snpCo8"},
{key:"top_amazon_haul",icon:"fas fa-shopping-bag",link:"https://link.amazon/B07UKdx3J"},
{key:"top_amazon_renewed",icon:"fas fa-recycle",link:"https://link.amazon/B0agIpZkD"}
];
const bestSellersData = [
{key:"cat_electronics",icon:"fas fa-plug",link:"https://link.amazon/B0evpcbbU"},
{key:"cat_computers",icon:"fas fa-desktop",link:"https://link.amazon/B03jOgzXV"},
{key:"cat_clothing",icon:"fas fa-tshirt",link:"https://link.amazon/B07SkFN0x"},
{key:"cat_home_kitchen",icon:"fas fa-home",link:"https://link.amazon/B0cAjEbdY"},
{key:"cat_beauty",icon:"fas fa-spa",link:"https://link.amazon/B0arBRRQo"},
{key:"cat_books",icon:"fas fa-book",link:"https://link.amazon/B0fguHDcw"},
{key:"cat_toys",icon:"fas fa-puzzle-piece",link:"https://link.amazon/B0d7blDxB"},
{key:"cat_sports",icon:"fas fa-futbol",link:"https://link.amazon/B0fuiw9ua"},
{key:"cat_automotive",icon:"fas fa-car",link:"https://link.amazon/B0djVpNm8"},
{key:"cat_industrial",icon:"fas fa-industry",link:"https://link.amazon/B0a6BDGN4"},
{key:"cat_grocery",icon:"fas fa-utensils",link:"https://link.amazon/B07gc0LT3"},
{key:"cat_tools",icon:"fas fa-tools",link:"https://link.amazon/B07Xu8Zaq"},
{key:"cat_patio",icon:"fas fa-tree",link:"https://link.amazon/B0darJWtv"},
{key:"cat_pet",icon:"fas fa-paw",link:"https://link.amazon/B00jHjDEE"},
{key:"cat_apps",icon:"fas fa-mobile-alt",link:"https://link.amazon/B0cZbx52W"},
{key:"cat_audible",icon:"fas fa-headphones",link:"https://link.amazon/B00MJJnks"},
{key:"cat_devices",icon:"fas fa-laptop",link:"https://link.amazon/B0cnkBVHk"}
];
const standardData = [
{key:"cat_electronics",icon:"fas fa-plug",link:"https://link.amazon/B0jl8iKIg"},
{key:"cat_computers",icon:"fas fa-desktop",link:"https://link.amazon/B0huXieu0"},
{key:"cat_clothing",icon:"fas fa-tshirt",link:"https://link.amazon/B010yIEX3"},
{key:"cat_home_kitchen",icon:"fas fa-home",link:"https://link.amazon/B08CoDvsu"},
{key:"cat_beauty",icon:"fas fa-spa",link:"https://link.amazon/B0a0T24lb"},
{key:"cat_books",icon:"fas fa-book",link:"https://link.amazon/A0hfii24M"},
{key:"cat_toys",icon:"fas fa-puzzle-piece",link:"https://link.amazon/B0hiuNmsN"},
{key:"cat_sports",icon:"fas fa-futbol",link:"https://link.amazon/B0bvYtpry"},
{key:"cat_automotive",icon:"fas fa-car",link:"https://link.amazon/B0iHWK7tt"},
{key:"cat_industrial",icon:"fas fa-industry",link:"https://link.amazon/B0gE0DCFw"},
{key:"cat_grocery",icon:"fas fa-utensils",link:"https://link.amazon/B00s9ip8l"},
{key:"cat_tools",icon:"fas fa-tools",link:"https://link.amazon/B00i14FE6"},
{key:"cat_patio",icon:"fas fa-tree",link:"https://link.amazon/B0dTKDIh4"},
{key:"cat_pet",icon:"fas fa-paw",link:"https://link.amazon/B06T8a0tI"},
{key:"cat_apps",icon:"fas fa-mobile-alt",link:"https://link.amazon/B0buhpPha"},
{key:"cat_audible",icon:"fas fa-headphones",link:"https://link.amazon/B06KwEOye"},
{key:"cat_devices",icon:"fas fa-laptop",link:"https://link.amazon/B01Ta5LO9"}
];
const promoData = [];
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
let currentLang = 'en', currentTheme = 'dark';
function t(k){const l=I18N[currentLang]||I18N.en;return l[k]!==undefined?l[k]:(I18N.en[k]||k)}
function catName(k){const m=CAT_NAMES[k];if(!m)return k;return m[currentLang]||m.en||k}
function homeCatT(k){const m=HOME_CAT_I18N[k];if(!m)return '';return m[currentLang]||m.en||''}
function linkText(item){if(!item.tid)return item.text||'';const m=LINK_I18N[item.tid];if(!m)return item.text||'';const l=m[currentLang]||m.en;return (l&&l.t)?l.t:(item.text||'')}
function linkDesc(item){if(!item.tid)return '';const m=LINK_I18N[item.tid];if(!m)return '';const l=m[currentLang]||m.en;return (l&&l.d)?l.d:''}
let toastTimer;
function showToast(msg){const el=$('#toast');if(!el)return;$('#toastMsg').textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400)}
async function copyText(text,msg){try{await navigator.clipboard.writeText(text)}catch(e){const ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(_){};document.body.removeChild(ta)}showToast(msg)}
function formatDate(d){try{const ls={en:'en-GB',tr:'tr-TR',es:'es-ES',de:'de-DE',fr:'fr-FR',ar:'ar-EG',ru:'ru-RU',pt:'pt-BR',it:'it-IT',zh:'zh-CN'};const dt=new Date(d);return dt.toLocaleDateString(ls[currentLang]||'en-GB',{day:'2-digit',month:'short',year:'numeric'})}catch(e){return d}}
function daysLeft(d){const n=new Date();n.setHours(0,0,0,0);const dt=new Date(d);dt.setHours(0,0,0,0);return Math.round((dt-n)/86400000)}
function applyI18n(){
$$('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;const v=t(k);if(v)el.innerHTML=v});
$$('[data-i18n-ph]').forEach(el=>{const k=el.dataset.i18nPh;const v=t(k);if(v)el.placeholder=v});
document.documentElement.lang=currentLang;
document.body.dir=(currentLang==='ar')?'rtl':'ltr';
}
function buildLangGrid(){
const g=$('#langGrid');if(!g)return;g.innerHTML='';
LANGS.forEach(l=>{
const b=document.createElement('button');
b.className='opt-btn'+(l.code===currentLang?' active':'');
b.textContent=l.label;
b.addEventListener('click',()=>{
currentLang=l.code;
try{localStorage.setItem('aps_lang',l.code)}catch(_){}
buildLangGrid();applyI18n();
if(typeof renderHomeChips==='function')renderHomeChips();
if(typeof renderHomeCategories==='function')renderHomeCategories();
if(typeof renderCatGroups==='function')renderCatGroups();
if(typeof renderPromoChips==='function')renderPromoChips();
if(typeof renderPromos==='function')renderPromos();
updateThemeButtons();
showToast(l.label);
});
g.appendChild(b);
});
}
function setTheme(th){
currentTheme=th;
if(th==='light')document.body.classList.add('light');else document.body.classList.remove('light');
updateThemeButtons();
const m=$('#themeColorMeta');if(m)m.setAttribute('content',th==='light'?'#f5f6f8':'#0f1115');
try{localStorage.setItem('aps_theme',th)}catch(_){}
}
function updateThemeButtons(){$$('.opt-btn[data-theme]').forEach(b=>b.classList.toggle('active',b.dataset.theme===currentTheme))}
function renderLinkItem(item){
const el=document.createElement('div');
el.className='link-item';
el.innerHTML=`<div class="link-icon"><i class="${item.icon||'fas fa-link'}"></i></div><div class="link-text"><div>${linkText(item)}</div><span class="link-description">${linkDesc(item)}</span></div><div class="link-actions"><div class="share-btn" title="Copy link"><i class="fas fa-share-alt"></i></div></div><div class="link-arrow"><i class="fas fa-chevron-right"></i></div>`;
el.addEventListener('click',e=>{if(!e.target.closest('.share-btn'))window.open(item.link,'_blank')});
const sb=el.querySelector('.share-btn');
sb.addEventListener('click',e=>{e.stopPropagation();copyText(item.link,t('copied_link'));sb.classList.add('copied');setTimeout(()=>sb.classList.remove('copied'),1500)});
return el;
}
function renderCategoryCard(meta,container,forceOpen,filteredLinks){
const links=filteredLinks||linksData[meta.key]||[];
if(filteredLinks&&links.length===0)return;
const title=homeCatT(meta.titleKey),sub=homeCatT(meta.subKey),desc=homeCatT(meta.descKey);
const card=document.createElement('div');
card.className='category'+(forceOpen?' active':'');
card.innerHTML=`<div class="category-header"><div class="category-title"><div class="category-icon"><i class="${meta.icon}"></i></div><div class="category-name"><h2>${title}</h2><p>${sub} <span style="color:var(--primary);font-weight:700">(${links.length})</span></p></div></div><div class="toggle-icon"><i class="fas fa-chevron-down"></i></div></div><div class="category-description">${desc}</div><div class="links-container"><div class="links-grid"></div></div>`;
const grid=card.querySelector('.links-grid');
links.forEach(l=>grid.appendChild(renderLinkItem(l)));
card.querySelector('.category-header').addEventListener('click',()=>{
if(!card.classList.contains('active')){card.classList.add('active');setTimeout(()=>card.scrollIntoView({behavior:'smooth',block:'start'}),200)}else card.classList.remove('active');
});
container.appendChild(card);
}
let homeCatFilter='all',homeSearch='';
function renderHomeCategories(){
const wrap=$('#homeCategories');if(!wrap)return;wrap.innerHTML='';
const q=homeSearch.toLowerCase().trim();
let cnt=0;
if(q){
categoriesMeta.forEach(meta=>{
if(homeCatFilter!=='all'&&meta.key!==homeCatFilter)return;
const all=linksData[meta.key]||[];
const matched=all.filter(l=>linkText(l).toLowerCase().includes(q)||linkDesc(l).toLowerCase().includes(q));
const cT=homeCatT(meta.titleKey).toLowerCase(),cS=homeCatT(meta.subKey).toLowerCase();
if(cT.includes(q)||cS.includes(q)){if(all.length>0){renderCategoryCard(meta,wrap,true,all);cnt++}}
else if(matched.length>0){renderCategoryCard(meta,wrap,true,matched);cnt++}
});
} else {
categoriesMeta.forEach(meta=>{
if(homeCatFilter!=='all'&&meta.key!==homeCatFilter)return;
renderCategoryCard(meta,wrap,homeCatFilter!=='all',null);cnt++;
});
}
$('#homeCount').textContent=cnt;
if(cnt===0)wrap.innerHTML=`<div class="empty"><i class="fas fa-search"></i><p>${t('no_results')}</p></div>`;
}
function renderHomeChips(){
const wrap=$('#homeChips');if(!wrap)return;wrap.innerHTML='';
const opts=[{key:'all',label:t('all_label')}].concat(categoriesMeta.map(m=>({key:m.key,label:homeCatT(m.titleKey)})));
opts.forEach(o=>{
const c=document.createElement('div');
c.className='chip'+(o.key===homeCatFilter?' active':'');
c.textContent=o.label;
c.addEventListener('click',()=>{homeCatFilter=o.key;renderHomeChips();renderHomeCategories()});
wrap.appendChild(c);
});
}
function renderCatGroups(){
const wrap=$('#catGroups');if(!wrap)return;wrap.innerHTML='';
const mk=(icon,title,sub,bodyId)=>{const g=document.createElement('div');g.className='cat-group';g.innerHTML=`<div class="cat-group-header"><div class="cg-icon"><i class="${icon}"></i></div><div><h2>${title}</h2><p>${sub}</p></div></div><div class="cat-group-body" id="${bodyId}"></div>`;wrap.appendChild(g);return g};
mk('fas fa-crown',t('cg_top_title'),t('cg_top_sub'),'g1Body');
topListsData.forEach(item=>document.getElementById('g1Body').appendChild(renderCatLink(item)));
mk('fas fa-trophy',t('cg_best_title'),t('cg_best_sub'),'g2Body');
bestSellersData.forEach(item=>document.getElementById('g2Body').appendChild(renderCatLink(item)));
mk('fas fa-th-large',t('cg_std_title'),t('cg_std_sub'),'g3Body');
standardData.forEach(item=>document.getElementById('g3Body').appendChild(renderCatLink(item)));
}
function renderCatLink(item){
const el=document.createElement('div');el.className='cat-link';
el.innerHTML=`<div class="cl-ico"><i class="${item.icon||'fas fa-link'}"></i></div><div class="cl-text">${catName(item.key)}</div><div class="cl-arrow"><i class="fas fa-chevron-right"></i></div>`;
el.addEventListener('click',()=>window.open(item.link,'_blank'));
return el;
}
function renderPromoCard(p){
const dl=daysLeft(p.expiry),soon=dl>=0&&dl<=7,expired=dl<0;
const el=document.createElement('div');el.className='promo-card';el.style.opacity=expired?'.5':'1';
el.innerHTML=`<div class="promo-top"><span class="promo-badge">${p.category}</span><span class="promo-expiry ${soon?'soon':''}"><i class="fas fa-clock"></i>${expired?t('expired'):`${t('expires')}: ${formatDate(p.expiry)}${soon?' · '+dl+'d':''}`}</span></div><div class="promo-desc">${p.description}</div><div class="promo-code-row"><div class="promo-code">${p.code}</div><button class="promo-copy" ${expired?'disabled':''}><i class="fas fa-copy"></i> ${t('copy_label')}</button></div>`;
const btn=el.querySelector('.promo-copy');
if(!expired){btn.addEventListener('click',()=>{copyText(p.code,t('copied_code'));btn.classList.add('copied');btn.innerHTML='<i class="fas fa-check"></i> ✓';setTimeout(()=>{btn.classList.remove('copied');btn.innerHTML='<i class="fas fa-copy"></i> '+t('copy_label')},1500)})}
return el;
}
function getPromoCategories(){const s=new Set();promoData.forEach(p=>{if(p.category)s.add(p.category)});return[...s]}
let promoCatFilter='all',promoSearch='';
function renderPromoChips(){
const wrap=$('#promoChips');if(!wrap)return;wrap.innerHTML='';
if(!promoData.length){wrap.style.display='none';return}
wrap.style.display='flex';
const opts=[{key:'all',label:t('all_label')}].concat(getPromoCategories().map(c=>({key:c,label:c})));
opts.forEach(o=>{
const c=document.createElement('div');
c.className='chip'+(o.key===promoCatFilter?' active':'');c.textContent=o.label;
c.addEventListener('click',()=>{promoCatFilter=o.key;renderPromoChips();renderPromos()});
wrap.appendChild(c);
});
}
function renderPromos(){
const list=$('#promoList'),empty=$('#promoEmpty'),sw=$('#promoSearchWrap');
if(!promoData.length){
if(empty)empty.style.display='block';if(list)list.style.display='none';if(sw)sw.style.display='none';
const ch=$('#promoChips');if(ch)ch.style.display='none';return;
}
if(empty)empty.style.display='none';if(list)list.style.display='block';if(sw)sw.style.display='block';
let f=promoData;
if(promoCatFilter!=='all')f=f.filter(p=>p.category===promoCatFilter);
if(promoSearch){const q=promoSearch.toLowerCase();f=f.filter(p=>p.code.toLowerCase().includes(q)||p.description.toLowerCase().includes(q)||p.category.toLowerCase().includes(q))}
list.innerHTML='';
if(!f.length){list.innerHTML=`<div class="empty"><i class="fas fa-ticket-alt"></i><p>${t('no_results')}</p></div>`;return}
f.forEach(p=>list.appendChild(renderPromoCard(p)));
}
function switchView(name){
$$('.view').forEach(v=>v.classList.remove('active'));
$$('.nav-item').forEach(n=>n.classList.remove('active'));
const tgt=$('#view-'+name);if(tgt)tgt.classList.add('active');
const nav=document.querySelector(`.nav-item[data-view="${name}"]`);if(nav)nav.classList.add('active');
window.scrollTo({top:0,behavior:'smooth'});
}
function openModal(id){const m=document.getElementById(id);if(m){m.classList.add('active');document.body.style.overflow='hidden'}}
function closeModal(id){const m=document.getElementById(id);if(m){m.classList.remove('active');document.body.style.overflow=''}}

// Sayfa yüklendiğinde
document.addEventListener('DOMContentLoaded',()=>{
let st='dark';try{st=localStorage.getItem('aps_theme')||'dark'}catch(_){}setTheme(st);
try{currentLang=localStorage.getItem('aps_lang')||'en'}catch(_){}
if(!I18N[currentLang])currentLang='en';
buildLangGrid();applyI18n();

// index.html elementleri
if($('#homeCategories')){renderHomeChips();renderHomeCategories();}
if($('#catGroups')){renderCatGroups();}
if($('#promoList')||$('#promoEmpty')){renderPromoChips();renderPromos();}

// Nav item tıklamaları (index.html için)
$$('.nav-item[data-view]').forEach(n=>n.addEventListener('click',()=>{
const view=n.dataset.view;
if(view==='settings'){window.location.href='info.html';return;}
switchView(view);
}));

// Search inputları
const sh=$('#searchHome');if(sh)sh.addEventListener('input',e=>{homeSearch=e.target.value;renderHomeCategories()});
const sp=$('#searchPromo');if(sp)sp.addEventListener('input',e=>{promoSearch=e.target.value.trim();renderPromos()});
const sc=$('#searchCat');if(sc)sc.addEventListener('input',e=>{
const q=e.target.value.toLowerCase().trim();
$$('.cat-group').forEach(g=>{
let v=0;
g.querySelectorAll('.cat-link').forEach(l=>{
const n=l.querySelector('.cl-text').textContent.toLowerCase();
if(!q||n.includes(q)){l.style.display='flex';v++}else l.style.display='none';
});
g.style.display=(q===''||v>0)?'block':'none';
});
});

// Header buttons
const sb=$('#settingsBtn');if(sb)sb.addEventListener('click',()=>openModal('settingsModal'));
const bb=$('#backBtn');if(bb)bb.addEventListener('click',()=>{window.location.href='index.html';});

// Modal kapatma
$$('.modal-close').forEach(b=>b.addEventListener('click',()=>closeModal(b.dataset.close)));
$$('.modal-overlay').forEach(o=>o.addEventListener('click',e=>{if(e.target===o)closeModal(o.id)}));

// Theme buttons
$$('.opt-btn[data-theme]').forEach(b=>b.addEventListener('click',()=>setTheme(b.dataset.theme)));

// Stars
const sr=$('#starsRow');if(sr)sr.addEventListener('click',e=>{
const btn=e.target.closest('.star-btn');if(!btn)return;
const n=+btn.dataset.star;
$$('.star-btn').forEach(s=>s.classList.toggle('active',+s.dataset.star<=n));
setTimeout(()=>window.open(CONFIG.playStoreUrl,'_blank'),300);
});

// Copy mail
const cm=$('#copyMailBtn');if(cm)cm.addEventListener('click',e=>{
copyText(CONFIG.contactEmail,t('copied_email'));
e.currentTarget.classList.add('copied');
setTimeout(()=>e.currentTarget.classList.remove('copied'),1500);
});

// Legal buttons
const op=$('#openPrivacyBtn');if(op)op.addEventListener('click',()=>openModal('privacyModal'));
const ot=$('#openTermsBtn');if(ot)ot.addEventListener('click',()=>openModal('termsModal'));

// Input blur
document.addEventListener('click',(e)=>{
const t=e.target;
if(t.tagName!=='INPUT'&&t.tagName!=='TEXTAREA'&&!t.closest('input, textarea')){
const ae=document.activeElement;
if(ae&&(ae.tagName==='INPUT'||ae.tagName==='TEXTAREA'))ae.blur();
}
});
});
