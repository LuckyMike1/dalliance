const buttons = document.querySelectorAll(".filter-btn");
const items = document.querySelectorAll(".schedule-item");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.getAttribute("data-filter");

    items.forEach((item) => {
      const style = item.getAttribute("data-style");
      if (filter === "all" || style === filter || style === "all") {
        item.style.display = "flex";
      } else {
        item.style.display = "none";
      }
    });
  });
});

const TG_TOKEN = "9132300587:AAHTZgxIQXELtTxWKvTkghXL_T4hwk1CG-U".trim();
const TG_CHAT_ID = "-1005985974082";

const bookingForm = document.getElementById("bookingForm");
if (bookingForm) {
  bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const btn = this.querySelector('button[type="submit"]');
    btn.textContent = "Відправляємо...";
    btn.disabled = true;

    const inputs = this.querySelectorAll("input");
    const select = this.querySelector("select");

    const name = inputs[0].value.trim();
    const contact = inputs[1].value.trim();
    const style = select.options[select.selectedIndex].text;

    const message =
      `💃 Нова заявка з сайту DALLIANCE!\n\n` +
      `👤 Ім'я: ${name}\n` +
      `📱 Контакт: ${contact}\n` +
      `🎶 Напрямок: ${style}`;

    const url =
      "https://api." +
      "telegram.org/bot" +
      TG_TOKEN +
      "/sendMessage?chat_id=" +
      TG_CHAT_ID +
      "&text=" +
      encodeURIComponent(message);

    const tracker = new Image();
    tracker.src = url;

    setTimeout(() => {
      this.style.display = "none";
      document.getElementById("formMessage").style.display = "block";
    }, 500);
  });
}

const proto = "https:" + "//";
const mapFrame = document.getElementById("clubMap");
const mapBtn = document.getElementById("clubMapBtn");

if (mapFrame) {
  mapFrame.src =
    proto +
    "www.openstreet" +
    "map.org/export/embed.html?bbox=36.2305%2C49.9908%2C36.2360%2C49.9940&layer=mapnik&marker=49.99242%2C36.23334";
}
if (mapBtn) {
  mapBtn.href = proto + "maps.app.goo." + "gl/iT7oDcsT5RH2eRWJ9";
}

// Логика мобильного бургер-меню
const burgerBtn = document.getElementById("burgerBtn");
const navMenu = document.getElementById("navMenu");

if (burgerBtn && navMenu) {
  burgerBtn.addEventListener("click", () => {
    burgerBtn.classList.toggle("active");
    navMenu.classList.toggle("open");
  });

  // Закрываем меню автоматически при клике на любой пункт
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      burgerBtn.classList.remove("active");
      navMenu.classList.remove("open");
    });
  });
}

// Лайтбокс для фотографий зала
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const hallImages = document.querySelectorAll(".hall-item img");

if (lightbox && lightboxImg) {
  hallImages.forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightbox.classList.add("active");
    });
  });

  // Закрытие по клавише Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      lightbox.classList.remove("active");
    }
  });
}

function closeLightbox(e) {
  // Закрываем, если кликнули по темному фону или крестику, но не по самой картинке
  if (e.target !== lightboxImg) {
    lightbox.classList.remove("active");
  }
}
// --- МУЛЬТИЯЗЫЧНОСТЬ (UA / RU / EN) ---
const i18nData = {
  uk: {
    nav_styles: "Напрямки",
    nav_teachers: "Викладачі",
    nav_schedule: "Розклад",
    nav_contacts: "Контакти",
    nav_events: "Наші заходи",
    nav_trial: "Перше заняття — 0 грн",
    hero_badge: "Затишний зал • Власна пара не потрібна • З нуля",
    hero_title: "Танцюй, спілкуйся та<br>лови свій <span>ритм</span>",
    hero_subtitle:
      "Школа соціальних парних танців із душевною атмосферою. Навчаємо енергійного Хастлу та музикального West Coast Swing у самому центрі Харкова.",
    hero_btn: "Записатися на безкоштовний урок",
    styles_title: "Два стилі — одна атмосфера",
    hustle_desc:
      "Динамічний, емоційний та дуже дружній парний танець. Ідеальний для тих, хто хоче швидко навчитися танцювати під будь-яку сучасну музику.",
    hustle_li1: "Проста база — танцюєте вже на першому занятті",
    hustle_li2: "Викладачі: <strong>Міша та Аня</strong>",
    hustle_li3: "Окрема група для новачків та 1-й рівень",
    hustle_li4: "Регулярні суботні практики",
    wcs_desc:
      "М'який, тягучий та неймовірно музикальний танець із максимумом свободи та імпровізації в парі.",
    wcs_li1: "Танцюється під R&B, поп, блюз та акустику",
    wcs_li2: "Викладачі: <strong>Андрій та Оксана</strong>",
    wcs_li3: "Глибока взаємодія та музикальність",
    wcs_li4: "Вечірки та міжнародне ком'юніті",
    teachers_title: "Ваші викладачі",
    teacher1_name: "Міша та Аня",
    teacher1_desc:
      "Навчають так, що ви почнете танцювати вже на першому занятті. Пояснюють складні зв'язки простою мовою, стежать за комфортом у парі та заряджають енергією на кожному тренуванні.",
    teacher2_name: "Андрій та Оксана",
    teacher2_desc:
      "Допоможуть розкрити музикальність, плавність та свободу імпровізації. Навчать чути акценти у треках і вести діалог у парі без завчених схем.",
    hall_title: "Наш затишний зал",
    hall_subtitle:
      "Просторий паркет, великі дзеркала, кондиціонер та м'яка зона відпочинку з пуфами, де приємно поспілкуватися за чашкою чаю після тренування.",
    schedule_title: "Розклад занять",
    filter_all: "Весь розклад",
    filter_hustle: "Тільки Hustle",
    filter_wcs: "Тільки West Coast Swing",
    sch_wcs_day: "<strong>Вівторок та П'ятниця</strong> — Група з WCS",
    sch_wcs_teach: "Викладачі: Андрій та Оксана",
    tag_hustle_beg: "Hustle (Початківці)",
    sch_hustle_thu: "<strong>Четвер</strong> — Група з нуля",
    sch_hustle_teach: "Викладачі: Міша та Аня",
    sch_hustle_sat_beg: "<strong>Субота</strong> — Група з нуля",
    tag_hustle_lvl1: "Hustle (1 рівень)",
    sch_hustle_sat_lvl1: "<strong>Субота</strong> — Продовжуюча група",
    tag_practice: "Практика / Самопідготовка",
    sch_practice_day:
      "<strong>Субота</strong> — Відпрацювання рухів та спілкування",
    sch_practice_who: "Для всіх учнів студії",
    faq_title: "Часті запитання новачків",
    faq_q1: "Чи потрібна власна пара для занять?",
    faq_a1:
      "Ні, власна пара не потрібна! На заняттях ми регулярно міняємося партнерами по колу. Це допомагає швидше навчитися танцювати з різними людьми, краще розуміти ведення та знайомитися з групою. Якщо ви прийшли зі своєю парою і хочете танцювати тільки разом — це також абсолютно нормально.",
    faq_q2: "Я ніколи раніше не танцював(ла). У мене вийде?",
    faq_a2:
      "Обов'язково вийде! Групи «з нуля» розраховані саме на тих, хто не має жодного танцювального досвіду. Ми починаємо з найпростіших кроків та ритму, а першу нескладну зв'язку ви станцюєте вже на пробному уроці.",
    faq_q3: "Що взяти з собою і у що перевдягнутися?",
    faq_a3:
      "Головне — чисте та зручне змінне взуття з немаркою підошвою (кеди, кросівки, балетки або туфлі без високих підборів). Одяг — будь-який вільний, у якому вам комфортно рухатися: футболка, джинси, лосини або легка сукня. У залі є роздягальня та вода.",
    faq_q4: "Який напрямок обрати: Хастл чи West Coast Swing?",
    faq_a4:
      "<strong>Хастл</strong> — більш енергійний, драйвовий та швидкий в освоєнні, чудово підходить під поп-хіти та клубну музику. <strong>West Coast Swing</strong> — більш плавний, тягучий та музикальний, з акцентом на імпровізацію під R&B, блюз та сучасну лірику. Приходьте на безкоштовні пробні уроки з обох стилів — і одразу відчуєте, що ближче!",
    faq_q5: "Як вас знайти за адресою?",
    faq_a5:
      "Ми знаходимося у самому центрі Харкова: <strong>вул. Григорія Сковороди (колишня Пушкінська), 5, 3 поверх, кімната 309</strong> (за кілька хвилин пішки від метро «Історичний музей» / «Майдан Конституції»). Після запису ми напишемо вам у Telegram та підкажемо точний орієнтир входу.",
    signup_title: "Записатися на пробний урок",
    signup_sub:
      "Візьміть із собою зручне змінне взуття — про решту ми подбаємо!",
    form_name: "Ваше ім'я",
    form_contact: "Телефон або нік у Telegram / Instagram",
    form_opt_def: "Який напрямок цікавить?",
    form_opt_hustle: "Hustle (Хастл) — з нуля",
    form_opt_both: "Хочу спробувати обидва напрямки",
    form_btn: "Записатися безкоштовно",
    direct_tg_text: "Або напишіть нам напряму без заповнення форми:",
    direct_tg_btn: "Написати в Telegram",
    form_success:
      "Заявку прийнято! Скоро напишемо вам і підкажемо, як нас знайти.",
    footer_addr:
      "<strong>Адреса залу:</strong> м. Харків, вул. Григорія Сковороди (колишня Пушкінська), 5, 3 поверх, к. 309",
    footer_metro:
      "Орієнтир: 2 хвилини пішки від ст. м. «Історичний музей» / «Майдан Конституції»",
    footer_map_btn: "📍 Прокласти маршрут у Google Картах",
    footer_copy: "© 2026 Танцювальний клуб-школа. Чекаємо на вас на паркеті!",
  },
};
i18nData.ru = {
  nav_styles: "Направления",
  nav_teachers: "Преподаватели",
  nav_schedule: "Расписание",
  nav_contacts: "Контакты",
  nav_events: "Наши мероприятия",
  nav_trial: "Первое занятие — 0 грн",
  hero_badge: "Уютный зал • Своя пара не нужна • С нуля",
  hero_title: "Танцуй, общайся и<br>лови свой <span>ритм</span>",
  hero_subtitle:
    "Школа социальных парных танцев с душевной атмосферой. Обучаем энергичному Хастлу и музыкальному West Coast Swing в самом центре Харькова.",
  hero_btn: "Записаться на бесплатный урок",
  styles_title: "Два стиля — одна атмосфера",
  hustle_desc:
    "Динамичный, эмоциональный и очень дружелюбный парный танец. Идеален для тех, кто хочет быстро научиться танцевать под любую современную музыку.",
  hustle_li1: "Простая база — танцуете уже на первом занятии",
  hustle_li2: "Преподаватели: <strong>Миша и Аня</strong>",
  hustle_li3: "Отдельная группа для новичков и 1-й уровень",
  hustle_li4: "Регулярные субботние практики",
  wcs_desc:
    "Мягкий, тягучий и невероятно музыкальный танец с максимумом свободы и импровизации в паре.",
  wcs_li1: "Танцуется под R&B, поп, блюз и акустику",
  wcs_li2: "Преподаватели: <strong>Андрей и Оксана</strong>",
  wcs_li3: "Глубокое взаимодействие и музыкальность",
  wcs_li4: "Вечеринки и международное комьюнити",
  teachers_title: "Ваши преподаватели",
  teacher1_name: "Миша и Аня",
  teacher1_desc:
    "Обучают так, что вы начнете танцевать уже на первом занятии. Объясняют сложные связки простым языком, следят за комфортом в паре и заряжают энергией на каждой тренировке.",
  teacher2_name: "Андрей и Оксана",
  teacher2_desc:
    "Помогут раскрыть музыкальность, плавность и свободу импровизации. Научат слышать акценты в треках и вести диалог в паре без заученных схем.",
  hall_title: "Наш уютный зал",
  hall_subtitle:
    "Просторный паркет, большие зеркала, кондиционер и мягкая зона отдыха с пуфами, где приятно пообщаться за чашкой чая после тренировки.",
  schedule_title: "Расписание занятий",
  filter_all: "Всё расписание",
  filter_hustle: "Только Hustle",
  filter_wcs: "Только West Coast Swing",
  sch_wcs_day: "<strong>Вторник и Пятница</strong> — Группа по WCS",
  sch_wcs_teach: "Преподаватели: Андрей и Оксана",
  tag_hustle_beg: "Hustle (Начинающие)",
  sch_hustle_thu: "<strong>Четверг</strong> — Группа с нуля",
  sch_hustle_teach: "Преподаватели: Миша и Аня",
  sch_hustle_sat_beg: "<strong>Суббота</strong> — Группа с нуля",
  tag_hustle_lvl1: "Hustle (1 уровень)",
  sch_hustle_sat_lvl1: "<strong>Суббота</strong> — Продолжающая группа",
  tag_practice: "Практика / Самоподготовка",
  sch_practice_day: "<strong>Суббота</strong> — Отработка движений и общение",
  sch_practice_who: "Для всех учеников студии",
  faq_title: "Частые вопросы новичков",
  faq_q1: "Нужна ли своя пара для занятий?",
  faq_a1:
    "Нет, своя пара не нужна! На занятиях мы регулярно меняемся партнерами по кругу. Это помогает быстрее научиться танцевать с разными людьми, лучше понимать ведение и знакомиться с группой. Если вы пришли со своей парой и хотите танцевать только вместе — это тоже абсолютно нормально.",
  faq_q2: "Я никогда раньше не танцевал(а). У меня получится?",
  faq_a2:
    "Обязательно получится! Группы «с нуля» рассчитаны именно на тех, у кого нет никакого танцевального опыта. Мы начинаем с самых простых шагов и ритма, а первую нескладную связку вы станцуете уже на пробном уроке.",
  faq_q3: "Что взять с собой и во что переодеться?",
  faq_a3:
    "Главное — чистая и удобная сменная обувь с немаркой подошвой (кеды, кроссовки, балетки или туфли без высокого каблука). Одежда — любая свободная, в которой вам комфортно двигаться: футболка, джинсы, лосины или легкое платье. В зале есть раздевалка и вода.",
  faq_q4: "Какое направление выбрать: Хастл или West Coast Swing?",
  faq_a4:
    "<strong>Хастл</strong> — более энергичный, драйвовый и быстрый в освоении, отлично подходит под поп-хиты и клубную музыку. <strong>West Coast Swing</strong> — более плавный, тягучий и музыкальный, с акцентом на импровизацию под R&B, блюз и современную лирику. Приходьте на бесплатные пробные уроки по обоим стилям — и сразу почувствуете, что ближе!",
  faq_q5: "Как вас найти по адресу?",
  faq_a5:
    "Мы находимся в самом центре Харькова: <strong>ул. Григория Сковороды (бывш. Пушкинская), 5, 3 этаж, комната 309</strong> (в паре минут ходьбы от метро «Исторический музей» / «Площадь Конституции»). После записи мы напишем вам в Telegram и подскажем точный ориентир входа.",
  signup_title: "Записаться на пробный урок",
  signup_sub:
    "Возьмите с собой удобную сменную обувь — об остальном мы позаботимся!",
  form_name: "Ваше имя",
  form_contact: "Телефон или ник в Telegram / Instagram",
  form_opt_def: "Какое направление интересно?",
  form_opt_hustle: "Hustle (Хастл) — с нуля",
  form_opt_both: "Хочу попробовать оба направления",
  form_btn: "Записаться бесплатно",
  direct_tg_text: "Или напишите нам напрямую без заполнения формы:",
  direct_tg_btn: "Написать в Telegram",
  form_success: "Заявка принята! Скоро напишем вам и подскажем, как нас найти.",
  footer_addr:
    "<strong>Адрес зала:</strong> г. Харьков, ул. Григория Сковороды (бывш. Пушкинская), 5, 3 этаж, к. 309",
  footer_metro:
    "Ориентир: 2 минуты пешком от ст. м. «Исторический музей» / «Площадь Конституции»",
  footer_map_btn: "📍 Построить маршрут в Google Картах",
  footer_copy: "© 2026 Танцевальный клуб-школа. Ждем вас на паркете!",
};
i18nData.en = {
  nav_styles: "Styles",
  nav_teachers: "Instructors",
  nav_schedule: "Schedule",
  nav_contacts: "Contacts",
  nav_events: "Our Events",
  nav_trial: "First class — Free",
  hero_badge: "Cozy studio • No partner needed • From scratch",
  hero_title: "Dance, socialize &<br>catch your <span>rhythm</span>",
  hero_subtitle:
    "Social partner dance school with a warm atmosphere. Teaching energetic Hustle and musical West Coast Swing in the heart of Kharkiv.",
  hero_btn: "Book a free trial class",
  styles_title: "Two styles — One vibe",
  hustle_desc:
    "Dynamic, emotional, and super friendly partner dance. Ideal if you want to quickly start dancing to any modern pop music.",
  hustle_li1: "Easy basics — you dance from the very first class",
  hustle_li2: "Instructors: <strong>Misha & Anya</strong>",
  hustle_li3: "Separate beginner & Level 1 groups",
  hustle_li4: "Regular Saturday practice sessions",
  wcs_desc:
    "Smooth, elastic, and deeply musical dance offering maximum freedom and partner improvisation.",
  wcs_li1: "Danced to R&B, pop, blues, and acoustic music",
  wcs_li2: "Instructors: <strong>Andriy & Oksana</strong>",
  wcs_li3: "Deep connection and musicality",
  wcs_li4: "Parties and international community",
  teachers_title: "Your Instructors",
  teacher1_name: "Misha & Anya",
  teacher1_desc:
    "They teach so you start dancing right from class one. Explaining complex moves simply, ensuring partner comfort, and bringing great energy.",
  teacher2_name: "Andriy & Oksana",
  teacher2_desc:
    "They help unlock musicality, smoothness, and freedom of improvisation. Teaching you to hear track accents and converse without memorized routines.",
  hall_title: "Our Cozy Studio",
  hall_subtitle:
    "Spacious parquet floor, large mirrors, A/C, and a chill zone with beanbags to chat over a cup of tea after class.",
  schedule_title: "Class Schedule",
  filter_all: "Full Schedule",
  filter_hustle: "Hustle Only",
  filter_wcs: "West Coast Swing Only",
  sch_wcs_day: "<strong>Tuesday & Friday</strong> — WCS Group",
  sch_wcs_teach: "Instructors: Andriy & Oksana",
  tag_hustle_beg: "Hustle (Beginners)",
  sch_hustle_thu: "<strong>Thursday</strong> — Beginner Group",
  sch_hustle_teach: "Instructors: Misha & Anya",
  sch_hustle_sat_beg: "<strong>Saturday</strong> — Beginner Group",
  tag_hustle_lvl1: "Hustle (Level 1)",
  sch_hustle_sat_lvl1: "<strong>Saturday</strong> — Continuing Group",
  tag_practice: "Practice / Open Floor",
  sch_practice_day: "<strong>Saturday</strong> — Drills & Socializing",
  sch_practice_who: "For all studio students",
  faq_title: "FAQ for Beginners",
  faq_q1: "Do I need a dance partner to join?",
  faq_a1:
    "No partner needed! We rotate partners regularly during class, which helps you learn faster, adapt to different leads/follows, and meet everyone. If you come with a partner and prefer to dance only together, that's totally fine too.",
  faq_q2: "I have never danced before. Will I be able to learn?",
  faq_a2:
    "Definitely! Our beginner groups are designed specifically for people with zero dance background. We start with basic steps and rhythm, and you'll dance your first mini-combo on day one.",
  faq_q3: "What should I bring and wear?",
  faq_a3:
    "Most importantly, clean comfortable indoor shoes with non-marking soles (sneakers, flats, or low-heel dance shoes). Wear any casual clothes you can move freely in: T-shirt, jeans, leggings, or a light dress. Changing room and water are provided.",
  faq_q4: "Which style should I choose: Hustle or West Coast Swing?",
  faq_a4:
    "<strong>Hustle</strong> is more energetic, upbeat, and quick to pick up, great for pop hits and club tracks. <strong>West Coast Swing</strong> is smoother, slower, and deeply musical, focusing on improvisation to R&B, blues, and contemporary music. Try free intro classes in both styles to see what clicks!",
  faq_q5: "How do I find your studio?",
  faq_a5:
    "We are located in central Kharkiv: <strong>5 Hryhoriia Skovorody St (formerly Pushkinska), 3rd floor, Room 309</strong> (a 2-minute walk from Istorychnyi Muzei / Maidan Konstytutsii metro). Once you sign up, we'll message you on Telegram with exact entrance directions.",
  signup_title: "Sign Up for a Free Trial",
  signup_sub: "Bring comfortable indoor shoes — we'll take care of the rest!",
  form_name: "Your name",
  form_contact: "Phone or Telegram / Instagram handle",
  form_opt_def: "Which style interests you?",
  form_opt_hustle: "Hustle — from scratch",
  form_opt_both: "I want to try both styles",
  form_btn: "Sign Up for Free",
  direct_tg_text: "Or message us directly without filling out the form:",
  direct_tg_btn: "Message on Telegram",
  form_success: "Request received! We'll message you shortly with directions.",
  footer_addr:
    "<strong>Studio address:</strong> 5 Hryhoriia Skovorody St (formerly Pushkinska), 3rd floor, Room 309, Kharkiv",
  footer_metro:
    "Landmark: 2-minute walk from Istorychnyi Muzei / Maidan Konstytutsii metro stations",
  footer_map_btn: "📍 Get Directions on Google Maps",
  footer_copy: "© 2026 Dance Club & School. See you on the dance floor!",
};

// Функция переключения языков
function setLanguage(lang) {
  if (!i18nData[lang]) return;

  document.documentElement.lang = lang;
  localStorage.setItem("dalliance_lang", lang);

  // Подсвечиваем активную кнопку языка
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  // Меняем тексты всех элементов с data-i18n
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (i18nData[lang][key]) {
      el.innerHTML = i18nData[lang][key];
    }
  });

  // Меняем подсказки (placeholder) в полях формы
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (i18nData[lang][key]) {
      el.placeholder = i18nData[lang][key];
    }
  });
}

// Вешаем клик на кнопки UA | RU | EN
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

// Восстанавливаем выбранный язык при перезагрузке страницы
const savedLang = localStorage.getItem("dalliance_lang");
if (savedLang && savedLang !== "uk") {
  setLanguage(savedLang);
}

// Кнопка плавной прокрутки наверх
const scrollTopBtn = document.getElementById("scrollTopBtn");
if (scrollTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add("visible");
    } else {
      scrollTopBtn.classList.remove("visible");
    }
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
