/* Тексты сайта на двух языках: uk — украинский, en — английский */
window.I18N = {
  uk: {
    'nav.services': 'Послуги', 'nav.result': 'До / після', 'nav.prices': 'Ціни',
    'nav.works': 'Роботи', 'nav.faq': 'Питання', 'nav.contacts': 'Контакти',
    'cta.book': 'Записатися', 'cta.calc': 'Розрахувати ціну',

    'hero.eyebrow': 'Детейлінг-студія · Київ',
    'hero.sub': 'Детейлінг, мийка та захисні плівки. Повертаємо авто глибокий чорний блиск — і зберігаємо його роками.',
    'hero.scroll': 'Гортайте',

    'about.label': 'Про нас',
    'about.title': 'Блиск, що не зникає після першого дощу.',
    'about.text': 'ONYRA — студія, де кожне авто проходить через руки майстра, а не через конвеєр. Працюємо вручну, з професійною хімією та світлом, яке не пробачає жодної подряпини.',
    'about.s1': 'авто після нас', 'about.s2': 'років досвіду', 'about.s3': 'ручна робота', 'about.s4': 'рейтинг у Google',

    'services.label': 'Послуги', 'services.title': 'Три напрями. Один стандарт.', 'services.more': 'Дивитися ціни',
    services: [
      { en: 'DETAILING', name: 'Детейлінг', img: 'polishing',
        text: 'Полірування, кераміка, хімчистка салону та реставрація оптики. Кузов отримує глибокий блиск і захист на роки.',
        tags: ['Полірування', 'Кераміка', 'Хімчистка салону', 'Реставрація оптики', 'Антидощ'] },
      { en: 'WASH', name: 'Мийка', img: 'wash',
        text: 'Двофазна мийка, безпечна для лаку. Від швидкої комплексної до детейлінг-мийки з воском.',
        tags: ['Комплексна мийка', 'Детейлінг-мийка', 'Очищення від бітуму', 'Твердий віск', 'Мийка двигуна'] },
      { en: 'WRAP', name: 'Оклеювання', img: 'ppf',
        text: 'Антигравійна плівка, зміна кольору та тонування. Захист від сколів і стиль, який обираєте ви.',
        tags: ['Антигравійна плівка', 'Зміна кольору', 'Антихром', 'Тонування'] }
    ],

    'layers.label': 'Як працює захист', 'layers.title': 'Броня у чотири шари.',
    'layers.hint': 'Прокручуйте — і ми розберемо захист вашого кузова шар за шаром.',
    layers: [
      { name: 'Кераміка', th: '≈ 2 мкм', text: 'Тверде скляне покриття. Вода збирається в краплі й скочується, бруд не в’їдається, блиск стає глибшим.' },
      { name: 'Плівка PPF', th: '≈ 200 мкм', text: 'Прозорий поліуретан бере на себе камінці, піщинки та дрібні подряпини. Сліди від миття затягуються від тепла.' },
      { name: 'Відполірований лак', th: '≈ 40 мкм', text: 'Перед захистом ми знімаємо павутинку й голограми. Під плівку йде вже ідеально рівна поверхня.' },
      { name: 'Колір і ґрунт', th: '≈ 60 мкм', text: 'Заводська фарба, заради якої все це. Вона лишається недоторканою — і через роки виглядає як нова.' },
    ],

    'result.label': 'Результат', 'result.title': 'Потягніть повзунок.',
    'result.tab1': 'Кузов', 'result.tab2': 'Оптика', 'result.before': 'До', 'result.after': 'Після',

    'packages.label': 'Пакети', 'packages.title': 'Обирайте рівень блиску.',
    'packages.popular': 'Популярний', 'packages.btn': 'Обрати пакет', 'packages.from': 'від',
    packages: [
      { name: 'Base', title: 'Базовий', price: 3500, img: 'ceramic',
        items: ['Детейлінг-мийка', 'Очищення дисків', 'Чорніння шин', 'Віск — захист на 1 місяць'] },
      { name: 'Premium', title: 'Преміум', price: 14000, img: 'interior', popular: true,
        items: ['Одноетапне полірування', 'Кераміка 1 шар — 1 рік', 'Хімчистка салону', 'Керамічний антидощ'] },
      { name: 'Onyx', title: 'Максимум', price: 45000, img: 'tint',
        items: ['Полірування у 2 етапи', 'Кераміка 3 шари — 3 роки', 'Антигравійна плівка на перед', 'Повний догляд за салоном'] }
    ],

    'calc.label': 'Калькулятор', 'calc.title': 'Порахуйте вартість за 10 секунд.',
    'calc.step1': 'Тип кузова', 'calc.step2': 'Послуги', 'calc.total': 'Орієнтовна вартість', 'calc.from': 'від',
    'calc.note': 'Точну ціну назвемо після огляду авто — вона залежить від розміру та стану лаку.',
    'calc.btn': 'Записатися з цим розрахунком', 'calc.empty': 'Оберіть хоча б одну послугу',
    bodies: ['Седан', 'Кросовер', 'Позашляховик'],
    calcServices: ['Детейлінг-мийка', 'Полірування', 'Кераміка', 'Хімчистка салону', 'Реставрація оптики', 'Керамічний антидощ', 'Антигравійна плівка (перед)', 'Тонування'],

    'works.label': 'Роботи', 'works.title': 'Результат, який видно.',
    works: ['Кераміка + полірування', 'Антигравійна плівка', 'Полірування у 2 етапи', 'Матова плівка', 'Детейлінг-мийка + кераміка'],

    'mat.label': 'Матеріали та гарантія', 'mat.title': 'Працюємо лише з тим, у що віримо.',
    'mat.g1v': '1 рік', 'mat.g1': 'гарантії на наші роботи',
    'mat.g2v': '5–7 років', 'mat.g2': 'гарантії виробника на плівку',
    'mat.g3v': 'Пн–Нд', 'mat.g3': 'працюємо з 09:00 до 21:00',

    'gift.label': 'Подарунок', 'gift.title': 'Подаруйте блиск.',
    'gift.text': 'Сертифікат на будь-яку суму або послугу. Ідеальний подарунок для того, хто любить своє авто.',
    'gift.btn': 'Замовити сертифікат', 'gift.nominal': 'Номінал',
    'gift.valid': 'Діє 12 місяців на будь-які послуги студії', 'gift.hint': 'Натисніть на картку, щоб перевернути',
    'gift.service': 'Подарунковий сертифікат',

    'reviews.label': 'Відгуки', 'reviews.title': 'Що кажуть клієнти.',
    reviews: [
      { name: 'Олександр', car: 'BMW X5', text: 'Забрав машину — не впізнав. Глибина чорного як у салоні дилера, навіть краще.' },
      { name: 'Марина', car: 'Audi Q7', text: 'Хімчистка салону після собаки: запаху нуль, плям нуль. Окрема подяка за фотозвіт.' },
      { name: 'Денис', car: 'Porsche Macan', text: 'Клеїв антигравійну плівку на перед. Стиків не видно взагалі, все дуже акуратно.' },
      { name: 'Ірина', car: 'Tesla Model 3', text: 'Записалась онлайн за хвилину, все чітко по часу. Кераміка тримається вже пів року.' }
    ],

    'faq.label': 'Питання', 'faq.title': 'Часті питання.',
    faq: [
      ['Скільки триває детейлінг?', 'Мийка займає 2–3 години, полірування з керамікою — 2–3 дні. Точний термін назвемо під час запису.'],
      ['Чи є гарантія?', 'Так. 1 рік на наші роботи та 5–7 років гарантії виробника на плівки.'],
      ['Скільки коштує полірування?', 'Від 9 000 ₴ для седана. Остаточна ціна залежить від розміру авто та стану лаку — порахуйте в калькуляторі вище.'],
      ['Ви працюєте лише з дорогими авто?', 'Ні. Нам однаково важливий кожен автомобіль — від міського хетчбека до суперкара.'],
      ['Чи можна почекати авто у студії?', 'Так, у нас є зона відпочинку з кавою та Wi-Fi. Для довгих робіт допоможемо з трансфером.'],
      ['Як записатися?', 'Залиште заявку на сайті, напишіть нам у Telegram чи WhatsApp або просто зателефонуйте.']
    ],

    'booking.label': 'Запис', 'booking.title': 'Залиште заявку.',
    'booking.text': 'Оберіть послугу, дату й час — ми підтвердимо запис протягом 15 хвилин.',
    'booking.call': 'Або зателефонуйте',
    'form.name': "Ваше ім'я", 'form.phone': 'Телефон', 'form.car': 'Автомобіль', 'form.carPh': 'Наприклад, BMW X5',
    'form.body': 'Тип кузова', 'form.service': 'Послуга', 'form.consult': 'Потрібна консультація',
    'form.date': 'Дата', 'form.time': 'Час', 'form.comment': 'Коментар', 'form.commentPh': 'Побажання',
    'form.submit': 'Надіслати заявку',
    'form.errName': "Вкажіть ім'я", 'form.errPhone': 'Вкажіть коректний телефон', 'form.errDate': 'Оберіть дату', 'form.errTime': 'Оберіть час',
    'msg.hello': 'Вітаю! Хочу записатися в ONYRA.',

    'modal.title': 'Заявку сформовано!', 'modal.text': 'Надішліть її нам у месенджер — і ми підтвердимо запис.',

    'contacts.label': 'Контакти', 'contacts.title': 'Чекаємо на вас.',
    'contacts.address': 'Адреса', 'contacts.addressV': 'вул. Нічна, 7, Київ', 'contacts.hours': 'Пн–Нд, 09:00–21:00',
    'contacts.route': 'Прокласти маршрут →', 'contacts.phone': 'Телефон і пошта',
    'contacts.messengers': 'Месенджери', 'contacts.social': 'Соцмережі',

    'footer.claim': 'ONYRA — детейлінг-студія та центр догляду за авто у Києві.',
    'footer.concept': 'Концепт-сайт для портфоліо.', 'footer.top': 'Нагору ↑',
    'meta.title': 'ONYRA — детейлінг-студія у Києві'
  },

  en: {
    'nav.services': 'Services', 'nav.result': 'Before / after', 'nav.prices': 'Prices',
    'nav.works': 'Works', 'nav.faq': 'FAQ', 'nav.contacts': 'Contacts',
    'cta.book': 'Book now', 'cta.calc': 'Get a price',

    'hero.eyebrow': 'Detailing studio · Kyiv',
    'hero.sub': 'Detailing, wash and protective films. We bring back a deep black gloss — and keep it for years.',
    'hero.scroll': 'Scroll',

    'about.label': 'About',
    'about.title': 'A shine that survives the first rain.',
    'about.text': 'ONYRA is a studio where every car goes through a master\'s hands, not a conveyor. We work by hand, with pro-grade chemicals and lighting that forgives no scratch.',
    'about.s1': 'cars detailed', 'about.s2': 'years of experience', 'about.s3': 'handmade work', 'about.s4': 'Google rating',

    'services.label': 'Services', 'services.title': 'Three directions. One standard.', 'services.more': 'See prices',
    services: [
      { en: 'DETAILING', name: 'Detailing', img: 'polishing',
        text: 'Polishing, ceramic coating, interior cleaning and headlight restoration. Deep gloss and protection for years.',
        tags: ['Polishing', 'Ceramic', 'Interior cleaning', 'Headlight restoration', 'Rain repellent'] },
      { en: 'WASH', name: 'Wash', img: 'wash',
        text: 'Two-phase wash that is safe for the paint. From a quick full wash to a detailing wash with wax.',
        tags: ['Full wash', 'Detailing wash', 'Tar removal', 'Hard wax', 'Engine wash'] },
      { en: 'WRAP', name: 'Wrap', img: 'ppf',
        text: 'Paint protection film, color change and window tint. Protection from chips and a style you choose.',
        tags: ['PPF', 'Color change', 'Chrome delete', 'Window tint'] }
    ],

    'layers.label': 'How protection works', 'layers.title': 'Armour in four layers.',
    'layers.hint': 'Keep scrolling — we will take your car’s protection apart layer by layer.',
    layers: [
      { name: 'Ceramic', th: '≈ 2 µm', text: 'A hard glass-like coating. Water beads up and rolls off, dirt doesn’t stick, and the gloss gets deeper.' },
      { name: 'PPF film', th: '≈ 200 µm', text: 'Clear polyurethane takes the stones, grit and light scratches. Wash marks heal themselves with heat.' },
      { name: 'Polished clear coat', th: '≈ 40 µm', text: 'Before protecting, we remove swirls and holograms, so the film goes onto a perfectly level surface.' },
      { name: 'Colour & primer', th: '≈ 60 µm', text: 'The factory paint all of this is for. It stays untouched — and looks new years later.' },
    ],

    'result.label': 'Result', 'result.title': 'Drag the slider.',
    'result.tab1': 'Body', 'result.tab2': 'Headlights', 'result.before': 'Before', 'result.after': 'After',

    'packages.label': 'Packages', 'packages.title': 'Choose your level of gloss.',
    'packages.popular': 'Popular', 'packages.btn': 'Choose package', 'packages.from': 'from',
    packages: [
      { name: 'Base', title: 'Basic', price: 3500, img: 'ceramic',
        items: ['Detailing wash', 'Wheel cleaning', 'Tire dressing', 'Wax — 1 month protection'] },
      { name: 'Premium', title: 'Premium', price: 14000, img: 'interior', popular: true,
        items: ['One-step polishing', 'Ceramic 1 layer — 1 year', 'Interior deep cleaning', 'Ceramic rain repellent'] },
      { name: 'Onyx', title: 'Maximum', price: 45000, img: 'tint',
        items: ['Two-step polishing', 'Ceramic 3 layers — 3 years', 'Front-end PPF', 'Full interior care'] }
    ],

    'calc.label': 'Calculator', 'calc.title': 'Get your price in 10 seconds.',
    'calc.step1': 'Body type', 'calc.step2': 'Services', 'calc.total': 'Estimated price', 'calc.from': 'from',
    'calc.note': 'The exact price is set after inspection — it depends on the car size and paint condition.',
    'calc.btn': 'Book with this estimate', 'calc.empty': 'Pick at least one service',
    bodies: ['Sedan', 'Crossover', 'SUV'],
    calcServices: ['Detailing wash', 'Polishing', 'Ceramic coating', 'Interior cleaning', 'Headlight restoration', 'Ceramic rain repellent', 'PPF (front end)', 'Window tint'],

    'works.label': 'Works', 'works.title': 'Results you can see.',
    works: ['Ceramic + polishing', 'Paint protection film', 'Two-step polishing', 'Matte wrap', 'Detailing wash + ceramic'],

    'mat.label': 'Materials & warranty', 'mat.title': 'We only use what we trust.',
    'mat.g1v': '1 year', 'mat.g1': 'warranty on our work',
    'mat.g2v': '5–7 years', 'mat.g2': 'manufacturer warranty on film',
    'mat.g3v': 'Mon–Sun', 'mat.g3': 'open from 09:00 to 21:00',

    'gift.label': 'Gift', 'gift.title': 'Give the gift of gloss.',
    'gift.text': 'A certificate for any amount or service. The perfect gift for someone who loves their car.',
    'gift.btn': 'Order a certificate', 'gift.nominal': 'Value',
    'gift.valid': 'Valid for 12 months on any studio service', 'gift.hint': 'Tap the card to flip it',
    'gift.service': 'Gift certificate',

    'reviews.label': 'Reviews', 'reviews.title': 'What clients say.',
    reviews: [
      { name: 'Oleksandr', car: 'BMW X5', text: 'Picked up my car and didn\'t recognize it. Black as deep as at the dealer — even better.' },
      { name: 'Maryna', car: 'Audi Q7', text: 'Interior cleaning after my dog: zero smell, zero stains. Special thanks for the photo report.' },
      { name: 'Denys', car: 'Porsche Macan', text: 'Got front-end PPF. You can\'t see the edges at all, very neat work.' },
      { name: 'Iryna', car: 'Tesla Model 3', text: 'Booked online in a minute, everything right on time. The ceramic still holds after half a year.' }
    ],

    'faq.label': 'FAQ', 'faq.title': 'Frequent questions.',
    faq: [
      ['How long does detailing take?', 'A wash takes 2–3 hours, polishing with ceramic takes 2–3 days. We confirm the exact time when you book.'],
      ['Do you give a warranty?', 'Yes. 1 year on our work and a 5–7 year manufacturer warranty on films.'],
      ['How much is polishing?', 'From 9 000 ₴ for a sedan. The final price depends on the car size and paint condition — try the calculator above.'],
      ['Do you only work with expensive cars?', 'No. Every car matters to us — from a city hatchback to a supercar.'],
      ['Can I wait at the studio?', 'Yes, we have a lounge with coffee and Wi-Fi. For longer jobs we help with a transfer.'],
      ['How do I book?', 'Leave a request on the site, message us on Telegram or WhatsApp, or just call.']
    ],

    'booking.label': 'Booking', 'booking.title': 'Leave a request.',
    'booking.text': 'Choose a service, date and time — we confirm your booking within 15 minutes.',
    'booking.call': 'Or call us',
    'form.name': 'Your name', 'form.phone': 'Phone', 'form.car': 'Car', 'form.carPh': 'For example, BMW X5',
    'form.body': 'Body type', 'form.service': 'Service', 'form.consult': 'I need a consultation',
    'form.date': 'Date', 'form.time': 'Time', 'form.comment': 'Comment', 'form.commentPh': 'Wishes',
    'form.submit': 'Send request',
    'form.errName': 'Enter your name', 'form.errPhone': 'Enter a valid phone', 'form.errDate': 'Choose a date', 'form.errTime': 'Choose a time',
    'msg.hello': 'Hi! I\'d like to book at ONYRA.',

    'modal.title': 'Request is ready!', 'modal.text': 'Send it to us in a messenger — and we will confirm your booking.',

    'contacts.label': 'Contacts', 'contacts.title': 'We are waiting for you.',
    'contacts.address': 'Address', 'contacts.addressV': '7 Nichna St, Kyiv', 'contacts.hours': 'Mon–Sun, 09:00–21:00',
    'contacts.route': 'Get directions →', 'contacts.phone': 'Phone & email',
    'contacts.messengers': 'Messengers', 'contacts.social': 'Social',

    'footer.claim': 'ONYRA — detailing studio and car care center in Kyiv.',
    'footer.concept': 'Concept website for a portfolio.', 'footer.top': 'Back to top ↑',
    'meta.title': 'ONYRA — detailing studio in Kyiv'
  }
};
