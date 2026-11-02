/*
  O.K HALJASTUS — ВЕСЬ ТЕКСТ САЙТА В ОДНОМ ФАЙЛЕ
  ================================================
  Здесь и только здесь нужно менять текст на сайте — на эстонском (et) и
  русском (ru). Логику и стили в других файлах трогать не нужно.

  Как редактировать:
    1. Откройте файл в Блокноте / TextEdit / VS Code.
    2. Найдите нужную строку (файл разбит на блоки с комментариями // ----).
    3. Меняйте текст ТОЛЬКО внутри кавычек " ... ", не трогайте кавычки,
       двоеточия и запятые вокруг.
    4. Если в тексте нужен перенос строки — используйте <br>, например:
       "Elupuude<br>istutamine<br>Tallinnas<br>"
    5. Сохраните файл и обновите страницу в браузере.

  et = эстонский текст, ru = русский текст. Ключ (слово слева от двоеточия,
  например "call") должен остаться одинаковым — по нему код находит место
  на странице. Менять нужно только то, что справа, в кавычках.
*/
window.SITE_TEXT = {
  et: {
    // ---- ВЕРХНЯЯ ОРАНЖЕВАЯ ПОЛОСА ----

    // ---- МЕНЮ (ШАПКА САЙТА) ----
    "nav_services": "Meie teenused",
    "nav_works": "Viimased tööd",
    "nav_contact": "Kontakt",

    // ---- КНОПКА «ПОЗВОНИТЬ» ----
    "call": "HELISTA KOHE",

    // ---- ГЛАВНЫЙ ЭКРАН — ЗАГОЛОВОК ----
    "s1_h1b": "Haljastusteenused ja elupuude müük Harjumaal",

    // ---- РАЗДЕЛ «TEENUSED» — ЗАГОЛОВОК И 4 БЛОКА С ФОТО ----
    "ey_services": "MEIE TEENUSED",
    "s_title": "Mida me pakkume?",
    "c1_t": "Haljastus",
    "c2_t": "Taimede müük",
    "c3_t": "Aeratsioon ja koristus",
    "c4_t": "Garantii ja hooldus",

    // ---- РАЗДЕЛ «TEENUSED» — ПОЛНЫЙ СПИСОК УСЛУГ (галочки под карточками) ----
    "sl2": "Elupuude istutamine",
    "sl3": "Hekkide ja elupuude lõikamine",
    "sl4": "Krundi planeerimine ja muru rajamine",
    "sl5": "Haljastus — aedade ja kinnistute kujundamine",
    "sl6": "Tilkniisutus ja bordüürid",
    "sl7": "Multšimine",

    // ---- РАЗДЕЛ «VIIMASED TÖÖD» (ГАЛЕРЕЯ) ----
    "ey_works": "MEIE TÖÖD",
    "p_title": "Viimased tööd",
    "all_projects": "Vaata kõiki töid",

    // ---- РАЗДЕЛ «KKK» (ЧАСТЫЕ ВОПРОСЫ — для SEO и посетителей) ----
    "faq_eyebrow": "KKK",
    "faq_title": "Korduma kippuvad küsimused",
    "faq1_q": "Kui kaua elupuude istutamine aega võtab?",
    "faq1_a": "Enamik töid teeme 1–2 päevaga, olenevalt mahust ja krundi suurusest. Täpsema ajakava anname pärast objekti ülevaatust.",
    "faq2_q": "Millised elupuu sordid ja suurused on saadaval?",
    "faq2_a": "Pakume sorte Brabant ja Smaragd kõrgusega 100–250 cm ning sorti Danica kõrgusega 10–80 cm. Müügil on ka hortensiad ja teised aiataimed.",
    "faq3_q": "Kas annate tööle garantii?",
    "faq3_a": "Jah, anname tööle kvaliteedigarantii kuni 1 aasta ning pakume vajadusel järelhooldust.",
    "faq4_q": "Kas töötate ainult Tallinnas?",
    "faq4_a": "Ei. Töötame Tallinnas ja Harjumaal — Saku, Saue, Viimsi, Rae ja Harku vallas — ning vajadusel üle kogu Eesti.",
    "faq5_q": "Kui palju maksab elupuude istutamine?",
    "faq5_a": "Hind sõltub sordist, suurusest ja kogusest. Küsige tasuta hinnapakkumist.",
    "faq6_q": "Kas pakute ka muru aeratsiooni ja kändude eemaldamist?",
    "faq6_a": "Jah, pakume muru aeratsiooni, kändude freesimist ning aiaprügi äravedu.",
    "faq7_q": "Kas teete ka hekkide lõikamist ja haljastust?",
    "faq7_a": "Jah. Lisaks elupuude istutamisele ja müügile lõikame hekke, rajame muru, paigaldame tilkniisutuse ja bordüürid ning teeme haljastustöid nii väikestel kui suurtel kruntidel.",
    "faq8_q": "Kas ülevaatus ja hinnapakkumine on tasuta?",
    "faq8_a": "Jah. Tuleme kohale, vaatame krundi üle ja teeme tasuta hinnapakkumise. Lihtsamate tööde puhul saab hinna anda ka fotode põhjal — saatke pildid Messengeris või päringuvormi kaudu.",
    "faq9_q": "Kuidas tööd tellida?",
    "faq9_a": "Helistage +372 565 1074, kirjutage Messengeris või saatke päring veebilehel. Lepime kokku ülevaatuse aja, teeme pakkumise ja pärast kinnitamist alustame tööga.",

    // ---- ЗЕЛЁНЫЙ БАННЕР ПЕРЕД ФУТЕРОМ (ПРИЗЫВ К ДЕЙСТВИЮ) ----
    "cta_ey": "VÕTA ÜHENDUST",
    "cta_h": "Soovite kaunimat ja rohelisemat aeda?",
    "cta_p": "Võtke meiega ühendust — muudame teie koduümbruse kaunimaks ja rohelisemaks!",

    // ---- ФОРМА ЗАЯВКИ ----
    "ey_form": "PÄRING",
    "fm_title": "Küsi hinnapakkumist",
    "fm_name": "Teie nimi",
    "fm_phone": "Telefon",
    "fm_email": "E-post",
    "fm_lbl_e": "E-post",
    "fm_bad_email": "Kontrollige e-posti aadressi.",
    "fm_bad_phone": "Kontrollige telefoninumbrit.",
    "fm_links": "Palun ärge lisage sõnumisse linke.",
    "fm_wait": "Päring on juba saadetud — uue saate saata minuti pärast.",
    "fm_msg": "Kirjeldage lühidalt, mida soovite",
    "fm_send": "SAADA PÄRING",
    "fm_err": "Palun sisestage nimi ja telefon.",
    "fm_ok": "Avame e-postiprogrammi…",
    "fm_sending": "Saadame päringut…",
    "fm_success": "Täname! Teie päring on saadetud. Võtame teiega peagi ühendust!",
    "fm_fail": "Vabandame, päringu saatmine ebaõnnestus. Palun kirjutage meile otse:",
    "fm_hello": "Tere! Soovin hinnapakkumist elupuude istutamiseks.",
    "fm_lbl_n": "Nimi",
    "fm_lbl_p": "Telefon",
    "all_gallery_title": "Kõik meie tööd",
    "f_useful": "Kasulik",
    "f_arts": "Artiklid",
    "f_areas": "Piirkonnad",
    "gal_empty": "Uute tööde fotod lisanduvad peagi.",
    "all_gallery_sub": "Vaadake kõiki meie teostatud haljastus- ja istutustöid.",
    "back_home": "← Tagasi avalehele",
    "fm_fallback_p": "Kui e-postiprogramm ei avanenud, kopeerige tekst ja saatke see ise:",
    "fm_copy": "Kopeeri tekst",
    "fm_copied": "Kopeeritud!",

    // ---- ФУТЕР (НИЗ САЙТА) ----
    "f_desc": "Kvaliteetne elupuude istutamine ja haljastusteenused Tallinnas ja Harjumaal.",
    "f_loc": "Tallinn ja Harjumaa",
    "f_rights": "© 2026 O.K Haljastus. Kõik õigused kaitstud.",
    "f_made": "Tehtud 💙 Eestis",
    "f_reg": "O.K5 HALJASTUS OÜ",
    "f_bank": "Luminor EE22 9609 6012 0002 7500",

    // ---- НОВЫЙ ДИЗАЙН: главный экран, шаги, заявка, вопросы, футер ----

    "hero_quote": "Küsi hinnapakkumist",
    "tr1": "Garantii kuni 1 aasta",
    "tr2": "Tasuta hinnapakkumine",
    "tr3": "Tallinn ja Harjumaa",
    "ey_steps": "KUIDAS ME TÖÖTAME",
    "st_title": "Neli sammu kauni aiani",
    "st1_t": "Võtate ühendust",
    "st1_p": "Helistage, kirjutage Messengeris või saatke päring veebilehel.",
    "st2_t": "Ülevaatus ja hind",
    "st2_p": "Vaatame objekti üle ja teeme tasuta hinnapakkumise.",
    "st3_t": "Istutamine",
    "st3_p": "Enamik töid teeme valmis 1–2 päevaga.",
    "st4_t": "Garantii ja hooldus",
    "st4_p": "Kvaliteedigarantii kuni 1 aasta ja järelhooldus.",
    "fm_lead": "Kirjeldage lühidalt oma soovi — võtame teiega ühendust ja pakume parima lahenduse.",
    "rc_phone": "Helista",
    "rc_mail": "Kirjuta",
    "faq_more": "Ei leidnud vastust? Helistage — vastame hea meelega.",
    "fs1": "Elupuude istutamine",
    "fs2": "Taimede müük",
    "fs3": "Muru aeratsioon",
    "fs4": "Kännufrees",

    // ---- ПРОЧЕЕ ----
    "c2i1": "Brabant 100–250 cm",
    "c2i2": "Smaragd 100–250 cm",
    "c2i3": "Danica 10–80 cm",
    "c2i4": "Hortensiad",
    "c3i1": "Muru aeratsioon",
    "c3i2": "Kännufrees (kändude freesimine)",
    "c3i3": "Aiaprügi äravedu",
    "c4i1": "Kvaliteedigarantii kuni 1 aasta",
    "c4i2": "Järelhooldus ja nõustamine",
    "c4i3": "Kiire abi probleemide korral",
    "c2i5": "Ja muud taimed",

  },
  ru: {
    // ---- ВЕРХНЯЯ ОРАНЖЕВАЯ ПОЛОСА ----

    // ---- МЕНЮ (ШАПКА САЙТА) ----
    "nav_services": "Наши услуги",
    "nav_works": "Последние работы",
    "nav_contact": "Контакты",

    // ---- КНОПКА «ПОЗВОНИТЬ» ----
    "call": "ПОЗВОНИТЬ",

    // ---- ГЛАВНЫЙ ЭКРАН — ЗАГОЛОВОК ----
    "s1_h1b": "Услуги озеленения и продажа туй в Харьюмаа",

    // ---- РАЗДЕЛ «TEENUSED» — ЗАГОЛОВОК И 4 БЛОКА С ФОТО ----
    "ey_services": "НАШИ УСЛУГИ",
    "s_title": "Что мы предлагаем?",
    "c1_t": "Озеленение",
    "c2_t": "Продажа растений",
    "c3_t": "Аэрация и уборка",
    "c4_t": "Гарантия и уход",

    // ---- РАЗДЕЛ «TEENUSED» — ПОЛНЫЙ СПИСОК УСЛУГ (галочки под карточками) ----
    "sl2": "Посадка туй",
    "sl3": "Стрижка изгородей и туй",
    "sl4": "Планировка участка и укладка газона",
    "sl5": "Озеленение — оформление садов и участков",
    "sl6": "Капельный полив и бордюры",
    "sl7": "Мульчирование",

    // ---- РАЗДЕЛ «VIIMASED TÖÖD» (ГАЛЕРЕЯ) ----
    "ey_works": "НАШИ РАБОТЫ",
    "p_title": "Последние работы",
    "all_projects": "Смотреть все работы",

    // ---- РАЗДЕЛ «KKK» (ЧАСТЫЕ ВОПРОСЫ — для SEO и посетителей) ----
    "faq_eyebrow": "ЧАСТЫЕ ВОПРОСЫ",
    "faq_title": "Часто задаваемые вопросы",
    "faq1_q": "Сколько времени занимает посадка туй?",
    "faq1_a": "Большинство работ мы выполняем за 1–2 дня, в зависимости от объёма и размера участка. Точные сроки называем после осмотра объекта.",
    "faq2_q": "Какие сорта и размеры туй доступны?",
    "faq2_a": "Предлагаем сорта Brabant и Smaragd высотой 100–250 см, а также Danica высотой 10–80 см. В продаже также гортензии и другие садовые растения.",
    "faq3_q": "Даёте ли вы гарантию на работу?",
    "faq3_a": "Да, даём гарантию качества до 1 года и при необходимости предлагаем последующий уход.",
    "faq4_q": "Вы работаете только в Таллинне?",
    "faq4_a": "Нет. Работаем в Таллинне и Харьюмаа (в волостях Саку, Сауэ, Виймси, Рае и Харку), а при необходимости — по всей Эстонии.",
    "faq5_q": "Сколько стоит посадка туй?",
    "faq5_a": "Цена зависит от сорта, размера и количества. Запросите бесплатное предложение.",
    "faq6_q": "Делаете ли вы аэрацию газона и удаление пней?",
    "faq6_a": "Да, предлагаем аэрацию газона, удаление пней фрезой (Kännufrees) и вывоз садового мусора.",
    "faq7_q": "Вы делаете стрижку изгородей и озеленение?",
    "faq7_a": "Да. Кроме посадки и продажи туй, стрижём изгороди, устраиваем газоны, устанавливаем капельный полив и бордюры, а также выполняем озеленение на участках любого размера.",
    "faq8_q": "Осмотр и предложение бесплатные?",
    "faq8_a": "Да. Приезжаем, осматриваем участок и готовим бесплатное предложение. Для простых работ цену можно назвать и по фотографиям — пришлите снимки в Messenger или через форму заявки.",
    "faq9_q": "Как заказать работу?",
    "faq9_a": "Позвоните +372 565 1074, напишите в Messenger или отправьте заявку на сайте. Договоримся о времени осмотра, подготовим предложение и после подтверждения начнём работу.",

    // ---- ЗЕЛЁНЫЙ БАННЕР ПЕРЕД ФУТЕРОМ (ПРИЗЫВ К ДЕЙСТВИЮ) ----
    "cta_ey": "СВЯЖИТЕСЬ С НАМИ",
    "cta_h": "Хотите более красивый и зелёный сад?",
    "cta_p": "Свяжитесь с нами — и мы красиво озеленим ваш участок!",

    // ---- ФОРМА ЗАЯВКИ ----
    "ey_form": "ЗАПРОС",
    "fm_title": "Запросить предложение",
    "fm_name": "Ваше имя",
    "fm_phone": "Телефон",
    "fm_email": "E-mail",
    "fm_lbl_e": "E-mail",
    "fm_bad_email": "Проверьте адрес e-mail.",
    "fm_bad_phone": "Проверьте номер телефона.",
    "fm_links": "Пожалуйста, не добавляйте ссылки в сообщение.",
    "fm_wait": "Заявка уже отправлена — новую можно отправить через минуту.",
    "fm_msg": "Кратко опишите, что вам нужно",
    "fm_send": "ОТПРАВИТЬ ЗАПРОС",
    "fm_err": "Пожалуйста, укажите имя и телефон.",
    "fm_ok": "Открываем почтовую программу…",
    "fm_sending": "Отправляем заявку…",
    "fm_success": "Спасибо! Ваша заявка отправлена. Мы скоро свяжемся с вами!",
    "fm_fail": "Извините, отправить заявку не удалось. Пожалуйста, напишите нам напрямую:",
    "fm_hello": "Здравствуйте! Хочу получить предложение по посадке туй.",
    "fm_lbl_n": "Имя",
    "fm_lbl_p": "Телефон",
    "all_gallery_title": "Все наши работы",
    "f_useful": "Полезное",
    "f_arts": "Статьи",
    "f_areas": "Районы",
    "gal_empty": "Фото новых работ скоро появятся.",
    "all_gallery_sub": "Посмотрите все наши выполненные работы по озеленению и посадке.",
    "back_home": "← На главную",
    "fm_fallback_p": "Если почтовая программа не открылась, скопируйте текст и отправьте его сами:",
    "fm_copy": "Скопировать текст",
    "fm_copied": "Скопировано!",

    // ---- ФУТЕР (НИЗ САЙТА) ----
    "f_desc": "Качественная посадка туй и услуги озеленения в Таллинне и Харьюмаа.",
    "f_loc": "Таллинн и Харьюмаа",
    "f_rights": "© 2026 O.K Haljastus. Все права защищены.",
    "f_made": "Сделано с 💙 в Эстонии",
    "f_reg": "O.K5 HALJASTUS OÜ",
    "f_bank": "Luminor EE22 9609 6012 0002 7500",

    // ---- НОВЫЙ ДИЗАЙН: главный экран, шаги, заявка, вопросы, футер ----

    "hero_quote": "Узнать цену",
    "tr1": "Гарантия до 1 года",
    "tr2": "Бесплатный расчёт стоимости",
    "tr3": "Таллинн и Харьюмаа",
    "ey_steps": "КАК МЫ РАБОТАЕМ",
    "st_title": "Четыре шага к красивому саду",
    "st1_t": "Вы связываетесь с нами",
    "st1_p": "Позвоните, напишите в Messenger или отправьте заявку на сайте.",
    "st2_t": "Осмотр и цена",
    "st2_p": "Осматриваем участок и бесплатно рассчитываем стоимость.",
    "st3_t": "Посадка",
    "st3_p": "Большинство работ выполняем за 1–2 дня.",
    "st4_t": "Гарантия и уход",
    "st4_p": "Гарантия качества до 1 года и последующий уход.",
    "fm_lead": "Коротко опишите, что вам нужно — мы свяжемся с вами и предложим лучшее решение.",
    "rc_phone": "Позвонить",
    "rc_mail": "Написать",
    "faq_more": "Не нашли ответ? Позвоните — с радостью ответим.",
    "fs1": "Посадка туй",
    "fs2": "Продажа растений",
    "fs3": "Аэрация газона",
    "fs4": "Удаление пней (Kännufrees)",

    // ---- ПРОЧЕЕ ----
    "c2i1": "Brabant 100–250 см",
    "c2i2": "Smaragd 100–250 см",
    "c2i3": "Danica 10–80 см",
    "c2i4": "Гортензии",
    "c3i1": "Аэрация газона",
    "c3i2": "Kännufrees (фрезерование пней)",
    "c3i3": "Вывоз садового мусора",
    "c4i1": "Гарантия качества до 1 года",
    "c4i2": "Последующий уход и консультации",
    "c4i3": "Оперативная помощь при возникновении проблем",
    "c2i5": "И другие растения",

  },
};
