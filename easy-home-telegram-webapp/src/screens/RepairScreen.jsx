import React from 'react'

function ImageSection({ beforeLabel, afterLabel }) {
  return (
    <div className="grid grid-cols-2 gap-2 my-4">
      <div className="space-y-1">
        <div className="text-center text-sm font-medium italic">{beforeLabel}</div>
        <div className="w-full h-32 bg-white/10 rounded-lg" />
      </div>
      <div className="space-y-1">
        <div className="text-center text-sm font-medium italic">{afterLabel}</div>
        <div className="w-full h-32 bg-white/10 rounded-lg" />
      </div>
    </div>
  )
}

function InfoCard({ icon, title, children }) {
  return (
    <section className="rounded-xl p-4 bg-[#0E0E10]">
      <h2 className="flex items-center gap-2 font-bold text-white text-[17px]">
        <span className="text-xl">{icon}</span>
        {title}
      </h2>
      <div className="mt-1 italic text-white text-[15px]">{children}</div>
    </section>
  )
}

function Separator() {
  return (
    <div className="w-full h-px bg-gradient-to-r from-transparent via-white to-transparent" />
  )
}

const WORKS_RU = [
  `Проведение сливных труб\nДля кондиционеров. Заранее на черновом этапе, что бы потом не пришлось портить целостность стен.`,
  `Проведение опто волоконного кабеля интернета\nВ гофрированной трубе для более презентабельного вида квартиры и более быстрого первичного подключения интернета.`,
  `Установка сантехники\nСмесители для бойлера, раковины в ванной, кухни.`,
  `Монтаж вентиляции\nВ ванной комнате.`,
  `Установка электроприборов\nРозетки, выключатели, автоматы по всем комнатам.`,
  `Кафель и сантехнические работы в ванной\nУкладка кафеля, установка унитаза, раковины, сифонов, смесителей, монтаж душевой кабины из каленого стекла, гранитного порога, нанесение силиконовой краски на гротто, герметизация, нанесение кальматрона зашита от протечек.`,
  `Установка бойлера\nДля горячей воды.`,
  `Монтаж стирка и отопление\nУстановка стиральной машина и отопления для спальни.`,
  `Малярные работы\nГрунтовка и покраска всех стен белой краской, малярные работы.`,
  `Монтаж ламината\nЛаминат и плинтуса во всех комнатах.`,
  `Установка внутренних дверей\nПокупка, монтаж, регулировка.`,
  `Монтаж натяжного потолка (барисоль)\nС установкой LED спотов, уголков для потолка.`,
  `Установка кондиционеров – покупка и монтаж.`,
  `Проведение интернета\nУстановка интернет-ящика, контроль подключения и абонементов.`,
  `Электрика и освещения\nПокупка и монтаж освещения во всех комнатах, штепсели и выключатели.`,
  `Установка умной ручки на входную дверь\nОткрывается с помощью карточки, кода, отпечатка пальца и ключа.`,
  `Заказ и монтаж кухни\nС вытяжкой, холодильником, индукционной плитой, + установка кухонного фартука с освещением на сенсоре.`,
  `Меблировка квартиры\nУстановка кровати в спальне, дивана в салоне, стола и стульев для кухни, гардероба, пуфика в прихожую или вешалки, тумбочек в спальню.`,
  `Декор и стейджинг\nУстановка занавесок, декора, ковров, ножей, вилок и других аксессуаров для удобной жизни в квартире.`,
  `Финальный контроль всех систем\nБойлеров, кондиционеров, электричества и интернета.`,
  `Подготовка к клиентам\nКлининг в 2 этапа, после ремонта и до заезда.`,
  `Сдача вашей квартиры\nМы займемся сдачей вашей квартиры, будем приходить открывать двери и показывать клиентам квартиры, клиенты будут проходить наш фейс контроль.`,
  `Управление вашей квартиры\nНаша управляющая компания будет управлять вашей квартирой и следить за ее сохранностью.`,
]

const WORKS_EN = [
  `Installation of drain pipes\nFor air conditioners. Done at the rough stage so that the integrity of the walls isn't compromised later.`,
  `Running fiber-optic internet cable\nIn a corrugated conduit for a more presentable look of the apartment and faster initial internet connection.`,
  `Installation of plumbing\nMixers for the boiler, sinks in the bathroom and kitchen.`,
  `Ventilation installation\nIn the bathroom.`,
  `Installation of electrical devices\nSockets, switches, breakers in all rooms.`,
  `Tile and plumbing work in the bathroom\nLaying tiles, installing the toilet, sink, siphons, mixers, assembling a tempered glass shower cabin, granite threshold, applying silicone paint to the grotto, sealing, applying Calmatron for leak protection.`,
  `Boiler installation\nFor hot water.`,
  `Laundry and heating installation\nInstalling a washing machine and heating for the bedroom.`,
  `Painting work\nPriming and painting all walls with white paint.`,
  `Laminate installation\nLaminate and baseboards in all rooms.`,
  `Installation of interior doors\nPurchase, installation, adjustment.`,
  `Stretch ceiling installation (Barrisol)\nWith LED spots and ceiling corners.`,
  `Installation of air conditioners – purchase and installation.`,
  `Internet connection\nInstalling the internet box, controlling connection and subscriptions.`,
  `Electricity and lighting\nPurchase and installation of lighting in all rooms, sockets and switches.`,
  `Installation of a smart handle on the front door\nOpens with a card, code, fingerprint, and key.`,
  `Ordering and installing the kitchen\nWith hood, refrigerator, induction hob, plus installing a kitchen backsplash with sensor lighting.`,
  `Furnishing the apartment\nInstalling a bed in the bedroom, a sofa in the living room, a table and chairs for the kitchen, a wardrobe, a pouf or hanger in the hallway, bedside tables in the bedroom.`,
  `Decor and staging\nInstalling curtains, decor, rugs, knives, forks and other accessories for comfortable living in the apartment.`,
  `Final check of all systems\nBoilers, air conditioners, electricity and internet.`,
  `Preparation for clients\nCleaning in 2 stages, after renovation and before move-in.`,
  `Renting out your apartment\nWe will rent out your apartment, come to open doors and show the apartment to clients, clients will pass our face control.`,
  `Managing your apartment\nOur management company will manage your apartment and monitor its preservation.`,
]

const WORKS_HE = [
  `העברת צינורות ניקוז\nלמזגנים. מראש בשלב הגולמי כדי שלא נצטרך אחר כך לפגוע בשלמות הקירות.`,
  `העברת כבל אינטרנט סיבי\nבצינור גלי למראה ייצוגי יותר וחיבור אינטרנט ראשוני מהיר יותר.`,
  `התקנת סניטריה\nברזים לדוד, כיורים בחדר רחצה ובמטבח.`,
  `התקנת אוורור\nבחדר הרחצה.`,
  `התקנת מכשירים חשמליים\nשקעים, מתגים, ממסרים בכל החדרים.`,
  `עבודות קרמיקה וסניטריה בחדר הרחצה\nהנחת אריחים, התקנת אסלה, כיור, סיפונים, ברזים, הרכבת מקלחון מזכוכית מחוסמת, סף גרניט, מריחת צבע סיליקון על הגרוטו, אטימה, מריחת קלמטרון להגנה מנזילות.`,
  `התקנת דוד\nלחימום מים.`,
  `התקנת כביסה וחימום\nהתקנת מכונת כביסה וחימום לחדר השינה.`,
  `עבודות צבע\nיסוד וצבע לבן על כל הקירות.`,
  `התקנת פרקט\nפרקט ופנלים בכל החדרים.`,
  `התקנת דלתות פנימיות\nקנייה, התקנה, כיוונון.`,
  `התקנת תקרת מתיחה (Barrisol)\nעם התקנת ספוטים LED ופינות לתקרה.`,
  `התקנת מזגנים – קנייה והתקנה.`,
  `העברת אינטרנט\nהתקנת ארון אינטרנט, בקרה על חיבור ומנויים.`,
  `חשמל ותאורה\nקנייה והתקנת תאורה בכל החדרים, תקעים ומפסקים.`,
  `התקנת ידית חכמה לדלת הכניסה\nנפתחת בכרטיס, קוד, טביעת אצבע ומפתח.`,
  `הזמנה והתקנת מטבח\nעם קולט אדים, מקרר, כיריים אינדוקציה, והתקנת חיפוי מטבח עם תאורה חיישנית.`,
  `ריהוט הדירה\nהתקנת מיטה בחדר השינה, ספה בסלון, שולחן וכיסאות למטבח, ארון, הדום או מתלה בכניסה, שידות בחדר השינה.`,
  `דקור וסטייג'ינג\nהתקנת וילונות, דקור, שטיחים, סכינים, מזלגות ואביזרים נוספים לנוחות החיים בדירה.`,
  `בדיקה סופית של כל המערכות\nדודים, מזגנים, חשמל ואינטרנט.`,
  `הכנה ללקוחות\nניקיון בשני שלבים, אחרי השיפוץ ולפני הכניסה.`,
  `השכרת הדירה שלכם\nנטפל בהשכרה, נבוא לפתוח דלתות ולהראות ללקוחות, הלקוחות יעברו בקרת פנים.`,
  `ניהול הדירה שלכם\nחברת הניהול שלנו תנהל את דירתכם ותשמור על שלמותה.`,
]

const WORKS_ES = [
  `Instalación de tubos de drenaje\nPara los aires acondicionados. Se realiza en la etapa de obra gris para no comprometer la integridad de las paredes más adelante.`,
  `Tendido de cable de internet de fibra óptica\nEn un conducto corrugado para una apariencia más presentable del apartamento y una conexión inicial a internet más rápida.`,
  `Instalación de fontanería\nMezcladores para el calentador, fregaderos en el baño y la cocina.`,
  `Instalación de ventilación\nEn el baño.`,
  `Instalación de dispositivos eléctricos\nEnchufes, interruptores y disyuntores en todas las habitaciones.`,
  `Trabajos de azulejería y fontanería en el baño\nColocación de azulejos, instalación del inodoro, lavabo, sifones, grifos, montaje de cabina de ducha de vidrio templado, umbral de granito, aplicación de pintura de silicona en el hueco, sellado, aplicación de Calmatron para la protección contra fugas.`,
  `Instalación del calentador de agua\nPara agua caliente.`,
  `Instalación de lavandería y calefacción\nInstalación de lavadora y calefacción para el dormitorio.`,
  `Trabajos de pintura\nImprimación y pintura de todas las paredes con pintura blanca.`,
  `Instalación de laminado\nLaminado y rodapiés en todas las habitaciones.`,
  `Instalación de puertas interiores\nCompra, instalación y ajuste.`,
  `Instalación de techo tensado (Barrisol)\nCon focos LED y esquinas de techo.`,
  `Instalación de aires acondicionados – compra e instalación.`,
  `Conexión a internet\nInstalación del cuadro de internet, control de conexión y suscripciones.`,
  `Electricidad e iluminación\nCompra e instalación de iluminación en todas las habitaciones, enchufes e interruptores.`,
  `Instalación de una manija inteligente en la puerta principal\nSe abre con tarjeta, código, huella dactilar y llave.`,
  `Pedido e instalación de la cocina\nCon campana, refrigerador, placa de inducción, más instalación de salpicadero con iluminación por sensor.`,
  `Amueblamiento del apartamento\nInstalación de cama en el dormitorio, sofá en la sala de estar, mesa y sillas para la cocina, armario, puf o perchero en la entrada, mesitas de noche en el dormitorio.`,
  `Decoración y staging\nInstalación de cortinas, decoración, alfombras, cuchillos, tenedores y otros accesorios para una vida cómoda en el apartamento.`,
  `Comprobación final de todos los sistemas\nCalentadores, aires acondicionados, electricidad e internet.`,
  `Preparación para los clientes\nLimpieza en 2 etapas, después de la reforma y antes de la mudanza.`,
  `Alquiler de su apartamento\nNos encargamos de alquilar su apartamento, venimos a abrir las puertas y mostrar el apartamento a los clientes, los clientes pasarán nuestro control de acceso.`,
  `Gestión de su apartamento\nNuestra empresa administradora gestionará su apartamento y controlará su conservación.`,
]

const STAGING_RU = [
  'Микроволновка – 1',
  'Духовка – 1',
  'Чайник – 1',
  'Кастрюля – 1',
  'Сковородка – 1',
  'Фруктовница – 1',
  'Большие тарелки – 4',
  'Маленькие тарелки – 4',
  'Глубокие тарелки – 2',
  'Салатница – 1',
  'Кружки с блюдцем для кофе/чая – 2',
  'Стаканы – 4',
  'Бокалы – 4',
  'Разделочная доска – 1',
  'Набор кухонных приборов – 1',
  'Набор кухонных ножей – 1',
  'Нож для масла – 4',
  'Вилки – 4',
  'Ложки – 4',
  'Чайные ложки – 4',
  'Чай, кофе, сахар – 1',
  'Штопор – 1',
  'Полотенца для кухни – 4',
  'Губка для посуды – 1',
  'Ведро для мусора – 1',
  'Раскладной диван – 1',
  'Коврик для ног – 1',
  'Занавески + установка (на все окна) – 1',
  'Мыльница для раковины – 1',
  'Дозатор для жидкого мыла – 1',
  'Стакан для зубных щеток – 1',
  'Мыло, шампунь – 2',
  'Штора для душа – 1',
  'Полотенца для рук – 2',
  'Полотенца для ног – 2',
  'Большие полотенца для тела – 2',
  'Фен – 1',
  'Урна для туалета – 1',
  'Ершик – 1',
  'Туалетная бумага – 2',
  'Сушилка для белья – 1',
  'Гладильная доска – 1',
  'Утюг – 1',
  'Пылесос – 1',
  'Швабра – 1',
  'Постельное белье – 2',
  'Подушки – 2',
  'Одеяло – 1',
  'Вешалки для одежды – 8',
  'Телевизор с подвеской + установка.',
  'Роутер + установка + месяц интернета – 1',
  'Балконные стулья – 2',
  'Балконный стол + сборка – 1',
  'Выбор базовых и контрастных цветов, покраска акцентной стены',
  'Ковер -- 1',
  'Сервировка стола на 2-4 персоны',
]

const STAGING_EN = [
  'Microwave – 1',
  'Oven – 1',
  'Kettle – 1',
  'Pot – 1',
  'Frying pan – 1',
  'Fruit bowl – 1',
  'Large plates – 4',
  'Small plates – 4',
  'Deep plates – 2',
  'Salad bowl – 1',
  'Cups with saucers for coffee/tea – 2',
  'Glasses – 4',
  'Wine glasses – 4',
  'Cutting board – 1',
  'Kitchen utensil set – 1',
  'Kitchen knife set – 1',
  'Butter knife – 4',
  'Forks – 4',
  'Spoons – 4',
  'Teaspoons – 4',
  'Tea, coffee, sugar – 1',
  'Corkscrew – 1',
  'Kitchen towels – 4',
  'Dish sponge – 1',
  'Trash bin – 1',
  'Sofa bed – 1',
  'Foot mat – 1',
  'Curtains + installation (for all windows) – 1',
  'Soap dish for the sink – 1',
  'Liquid soap dispenser – 1',
  'Cup for toothbrushes – 1',
  'Soap, shampoo – 2',
  'Shower curtain – 1',
  'Hand towels – 2',
  'Foot towels – 2',
  'Large body towels – 2',
  'Hairdryer – 1',
  'Toilet bin – 1',
  'Toilet brush – 1',
  'Toilet paper – 2',
  'Clothes dryer – 1',
  'Ironing board – 1',
  'Iron – 1',
  'Vacuum cleaner – 1',
  'Mop – 1',
  'Bed linen – 2',
  'Pillows – 2',
  'Blanket – 1',
  'Clothes hangers – 8',
  'TV with mount + installation.',
  'Router + installation + one month internet – 1',
  'Balcony chairs – 2',
  'Balcony table + assembly – 1',
  'Selection of base and contrast colors, painting an accent wall',
  'Rug -- 1',
  'Table setting for 2-4 persons',
]

const STAGING_HE = [
  'מיקרוגל – 1',
  'תנור – 1',
  'קומקום – 1',
  'סיר – 1',
  'מחבת – 1',
  'קערת פירות – 1',
  'צלחות גדולות – 4',
  'צלחות קטנות – 4',
  'קערות עמוקות – 2',
  'קערת סלט – 1',
  'ספלים עם תחתית לקפה/תה – 2',
  'כוסות – 4',
  'כוסות יין – 4',
  'קרש חיתוך – 1',
  'סט כלי מטבח – 1',
  'סט סכיני מטבח – 1',
  'סכין לחמאה – 4',
  'מזלגות – 4',
  'כפות – 4',
  'כפיות – 4',
  'תה, קפה, סוכר – 1',
  'פותחן יין – 1',
  'מגבות מטבח – 4',
  'ספוג לכלים – 1',
  'דלי אשפה – 1',
  'ספת נפתחת – 1',
  'שטיחון לרגליים – 1',
  'וילונות + התקנה (לכל החלונות) – 1',
  'סבונייה לכיור – 1',
  'מתקן לסבון נוזלי – 1',
  'כוס למברשות שיניים – 1',
  'סבון, שמפו – 2',
  'וילון למקלחת – 1',
  'מגבות ידיים – 2',
  'מגבות רגליים – 2',
  'מגבות גוף גדולות – 2',
  'מייבש שיער – 1',
  'פח לאסלה – 1',
  'מברשת לשירותים – 1',
  'נייר טואלט – 2',
  'מתקן לייבוש כביסה – 1',
  'קרש גיהוץ – 1',
  'מגהץ – 1',
  'שואב אבק – 1',
  'מטאטא/מגב – 1',
  'מצעי מיטה – 2',
  'כריות – 2',
  'שמיכה – 1',
  'קולבים לבגדים – 8',
  'טלוויזיה עם מתקן תלייה + התקנה.',
  'נתב + התקנה + חודש אינטרנט – 1',
  'כיסאות למרפסת – 2',
  'שולחן למרפסת + הרכבה – 1',
  'בחירת צבעים בסיסיים וקונטרסטיים, צביעת קיר דגש',
  'שטיח -- 1',
  'עריכת שולחן ל-2-4 אנשים',
]

const STAGING_ES = [
  'Microondas – 1',
  'Horno – 1',
  'Hervidor – 1',
  'Olla – 1',
  'Sartén – 1',
  'Frutero – 1',
  'Platos grandes – 4',
  'Platos pequeños – 4',
  'Platos hondos – 2',
  'Ensaladera – 1',
  'Tazas con plato para café/té – 2',
  'Vasos – 4',
  'Copas de vino – 4',
  'Tabla de cortar – 1',
  'Juego de utensilios de cocina – 1',
  'Juego de cuchillos de cocina – 1',
  'Cuchillos para mantequilla – 4',
  'Tenedores – 4',
  'Cucharas – 4',
  'Cucharillas – 4',
  'Té, café, azúcar – 1',
  'Sacacorchos – 1',
  'Toallas de cocina – 4',
  'Esponja para platos – 1',
  'Cubo de basura – 1',
  'Sofá cama – 1',
  'Alfombrilla – 1',
  'Cortinas + instalación (para todas las ventanas) – 1',
  'Jabonera para el lavabo – 1',
  'Dispensador de jabón líquido – 1',
  'Vaso para cepillos de dientes – 1',
  'Jabón, champú – 2',
  'Cortina de ducha – 1',
  'Toallas de mano – 2',
  'Toallas de pies – 2',
  'Toallas grandes para el cuerpo – 2',
  'Secador de pelo – 1',
  'Cubo para baño – 1',
  'Cepillo de baño – 1',
  'Papel higiénico – 2',
  'Tendedero – 1',
  'Tabla de planchar – 1',
  'Plancha – 1',
  'Aspiradora – 1',
  'Mopa – 1',
  'Ropa de cama – 2',
  'Almohadas – 2',
  'Manta – 1',
  'Perchas – 8',
  'Televisor con soporte + instalación.',
  'Router + instalación + un mes de internet – 1',
  'Sillas de balcón – 2',
  'Mesa de balcón + montaje – 1',
  'Selección de colores base y de contraste, pintura de una pared de acento',
  'Alfombra – 1',
  'Montaje de mesa para 2-4 personas',
]

const CONTENT = {
  ru: {
    title: 'Превратите пустую квартиру в тбилиси \nв прибыльный бизнес 💸',
    before: '(было)',
    after: '(стало)',
    receive: 'Пустую квартиру, без стен, без ванной комнаты, без мебели, без потолка и пола, без управляющей компании, без возможности покрытия ипотеки арендным платежом, без вещей первой необходимости для жизни, без стейджинга. Просто пустую коробку.',
    stagingTitle: 'Что включает в себя \nСТЕЙДЖИНГ',
    stagingIcon: '⬇️',
    deliver: 'Готовый бизнес в недвижимости с управляющей компанией, которая найдет клиентов, сдаст квартиру, будет следить за своевременной оплатой всех коммунальных услуг, с мебелью, с ванной, со стенами потолками и полом, с стейджингом, со всем нужным для того, что бы вы получили готовый бизнес в недвижимости за которым следят и который находится под контролем.',
    prices: '23 000$ Студия\n26 000$ 1+1 Двушка\n29 000$ 1+2 Трешка',
    order: 'Заказать',
    receiveTitle: 'Мы получаем',
    receiveIcon: '🤝',
    doTitle: 'Мы делаем',
    doIcon: '🙌',
    deliverTitle: 'Мы отдаем',
    deliverIcon: '🤲',
    pricesTitle: 'Цены',
    pricesIcon: '💰',
  },
  en: {
    title: 'Turn an empty apartment in Tbilisi \ninto a profitable business 💸',
    before: '(before)',
    after: '(after)',
    receive: 'An empty apartment, without walls, without a bathroom, without furniture, without ceiling and floor, without a management company, without the possibility to cover the mortgage with rent, without essentials for living, without staging. Just an empty box.',
    stagingTitle: 'What staging includes',
    stagingIcon: '⬇️',
    deliver: 'A ready-made real estate business with a management company that will find clients, rent out the apartment, monitor timely payment of all utilities, with furniture, with a bathroom, with walls, ceilings and floor, with staging, with everything needed so that you get a ready-made real estate business that is looked after and under control.',
    prices: '23 000$ Studio\n26 000$ 1+1 Two-room\n29 000$ 1+2 Three-room',
    order: 'Order',
    receiveTitle: 'We receive',
    receiveIcon: '🤝',
    doTitle: 'We do',
    doIcon: '🙌',
    deliverTitle: 'We deliver',
    deliverIcon: '🤲',
    pricesTitle: 'Prices',
    pricesIcon: '💰',
  },
  he: {
    title: 'הפכו דירה ריקה בטביליסי \nלעסק רווחי 💸',
    before: '(לפני)',
    after: '(אחרי)',
    receive: 'דירה ריקה, בלי קירות, בלי חדר רחצה, בלי ריהוט, בלי תקרה ורצפה, בלי חברת ניהול, בלי אפשרות לכסות משכנתא מתשלום שכירות, בלי דברים בסיסיים לחיים, בלי סטייג\'ינג. סתם קופסה ריקה.',
    stagingTitle: 'מה כולל סטייג\'ינג',
    stagingIcon: '⬇️',
    deliver: 'עסק נדל"ן מוכן עם חברת ניהול שתמצא לקוחות, תשכיר את הדירה, תעקוב אחר תשלום בזמן של כל חשבונות השירות, עם ריהוט, עם חדר רחצה, עם קירות תקרות ורצפה, עם סטייג\'ינג, עם כל מה שצריך כדי שתקבלו עסק נדל"ן מוכן שמנוהל ונמצא תחת שליטה.',
    prices: '23 000$ סטודיו\n26 000$ 1+1 דירה עם שני חדרים\n29 000$ 1+2 דירה עם שלושה חדרים',
    order: 'להזמין',
    receiveTitle: 'אנחנו מקבלים',
    receiveIcon: '🤝',
    doTitle: 'אנחנו עושים',
    doIcon: '🙌',
    deliverTitle: 'אנחנו מוסרים',
    deliverIcon: '🤲',
    pricesTitle: 'מחירים',
    pricesIcon: '💰',
  },
  es: {
    title: 'Convierte un apartamento vacío en Tbilisi \nen un negocio rentable 💸',
    before: '(antes)',
    after: '(después)',
    receive: 'Un apartamento vacío, sin paredes, sin baño, sin muebles, sin techo ni suelo, sin empresa gestora, sin posibilidad de cubrir la hipoteca con el alquiler, sin artículos esenciales para vivir, sin staging. Solo una caja vacía.',
    stagingTitle: 'Qué incluye\nel staging',
    stagingIcon: '⬇️',
    deliver: 'Un negocio inmobiliario listo con una empresa gestora que encontrará clientes, alquilará el apartamento, controlará el pago puntual de todos los servicios, con muebles, con baño, con paredes, techos y suelo, con staging, con todo lo necesario para que obtenga un negocio inmobiliario listo que está vigilado y bajo control.',
    prices: '23 000$ Estudio\n26 000$ 1+1 Dos habitaciones\n29 000$ 1+2 Tres habitaciones',
    order: 'Solicitar',
    receiveTitle: 'Recibimos',
    receiveIcon: '🤝',
    doTitle: 'Hacemos',
    doIcon: '🙌',
    deliverTitle: 'Entregamos',
    deliverIcon: '🤲',
    pricesTitle: 'Precios',
    pricesIcon: '💰',
  },
}

export default function RepairScreen({ lang }) {
  const cfg = CONTENT[lang] || CONTENT.ru
  const works = lang === 'ru' ? WORKS_RU : lang === 'en' ? WORKS_EN : lang === 'he' ? WORKS_HE : WORKS_ES
  const staging = lang === 'ru' ? STAGING_RU : lang === 'en' ? STAGING_EN : lang === 'he' ? STAGING_HE : STAGING_ES
  return (
    <div className="space-y-4">
      <h1 className="whitespace-pre-line text-2xl font-bold">{cfg.title}</h1>
      <ImageSection beforeLabel={cfg.before} afterLabel={cfg.after} />

      <Separator />

      <InfoCard icon={cfg.receiveIcon} title={cfg.receiveTitle}>
        <p className="whitespace-pre-line">{cfg.receive}</p>
      </InfoCard>

      <Separator />

      <InfoCard icon={cfg.doIcon} title={cfg.doTitle}>
        <ol className="list-decimal pl-4 space-y-2 mt-1">
          {works.map((w, i) => (
            <li key={i} className="whitespace-pre-line">{w}</li>
          ))}
        </ol>
      </InfoCard>

      <Separator />

      <InfoCard
        icon={cfg.stagingIcon}
        title={cfg.stagingTitle}
      >
        <ol className="list-decimal pl-4 space-y-1 mt-1">
          {staging.map((s, i) => (
            <li key={i} className="whitespace-pre-line">{s}</li>
          ))}
        </ol>
      </InfoCard>

      <Separator />

      <InfoCard icon={cfg.deliverIcon} title={cfg.deliverTitle}>
        <p className="whitespace-pre-line">{cfg.deliver}</p>
      </InfoCard>

      <Separator />

      <InfoCard icon={cfg.pricesIcon} title={cfg.pricesTitle}>
        <div className="flex justify-between mt-2">
          {cfg.prices.split('\n').map((p, i) => (
            <button
              key={i}
              onClick={() => window.open('https://t.me/leon_shavit', '_blank')}
              className="flex-1 mx-1 rounded-xl bg-white text-black py-2 text-sm font-semibold"
            >
              {p}
            </button>
          ))}
        </div>
      </InfoCard>

      <Separator />

      <button
        onClick={() => window.open('https://t.me/leon_shavit', '_blank')}
        className="mt-4 w-full rounded-xl bg-white text-black py-3 font-semibold"
      >
        {cfg.order}
      </button>
    </div>
  )
}

