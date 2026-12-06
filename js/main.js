(function () {
  'use strict';
  var T = {
    en: {
      skip:'Skip to content', nav_about:'About', nav_edu:'Education', nav_int:'Interests', nav_ach:'Achievements', nav_proj:'Projects', nav_future:'Future', nav_contact:'Contact',
      hero_eyebrow:'Student · Future software engineer', hero_title:"Hi, I'm Almat Uralbayev",
      hero_lead:'I study AI-driven software engineering and build useful web and data projects with the help of AI tools.', hero_cta:'See my projects',
      about_h:'About me', about_p:'I am a university student from Kazakhstan. I like turning ideas into working software, and I am learning how to use AI responsibly: write clear prompts, review the generated code, test it and understand every line before using it.',
      edu_h:'Education', edu_t:'Software Engineering (AI-driven)', edu_u:'Kazakh-British Technical University (KBTU), Kazakhstan · 2025 – present',
      edu_p:'Current course: AI-driven Software Engineering (Fall 2026) — Git team workflow, code review, testing, dashboards, low-code vs code, deployment.',
      int_h:'Interests', int_1:'AI-assisted programming', int_2:'Web development', int_3:'Data & dashboards', int_4:'Low-code tools', int_5:'Software testing',
      ach_h:'Achievements', ach_1:'Built and tested a Smart Campus prototype that checks room availability.', ach_2:'Created a BI dashboard for local market sales data (Excel).',
      ach_3:'Practised a real team Git workflow: branches, pull requests and code review.', ach_4:'Compared code and low-code approaches, including security risks of AI-generated code.',
      proj_h:'Projects', p1_t:'Smart Campus', p1_d:'A prototype that shows which campus rooms are free and which are busy.',
      p2_t:'Local Market BI Dashboard', p2_d:'An Excel dashboard that analyses 2025 retail sales: trends, top products and regions.',
      p3_t:'Code vs Low-code', p3_d:'A comparison of one feature built by hand and with a low-code tool, with an AI review and a security check.',
      fut_h:'Future plans', fut_1:'Finish my degree with a strong portfolio of deployed projects.', fut_2:'Get an internship as a junior software engineer.',
      fut_3:'Learn cloud deployment, automated testing and secure coding.', fut_4:'Build tools that make education and local business in Kazakhstan easier.',
      con_h:'Contact', con_p:'Write to me — I am happy to talk about projects and internships.', foot:'© 2026 Almat Uralbayev. Built with AI assistance and reviewed by me.'
    },
    ru: {
      skip:'Перейти к содержимому', nav_about:'Обо мне', nav_edu:'Образование', nav_int:'Интересы', nav_ach:'Достижения', nav_proj:'Проекты', nav_future:'Планы', nav_contact:'Контакты',
      hero_eyebrow:'Студент · Будущий инженер-программист', hero_title:'Привет, я Алмат Уралбаев',
      hero_lead:'Я изучаю программную инженерию с ИИ и создаю полезные веб- и дата-проекты с помощью ИИ-инструментов.', hero_cta:'Смотреть проекты',
      about_h:'Обо мне', about_p:'Я студент университета из Казахстана. Мне нравится превращать идеи в работающее ПО, и я учусь ответственно использовать ИИ: писать чёткие промпты, проверять сгенерированный код, тестировать его и понимать каждую строку перед использованием.',
      edu_h:'Образование', edu_t:'Программная инженерия (AI-driven)', edu_u:'Казахстанско-Британский технический университет (КБТУ), Казахстан · 2025 – настоящее время',
      edu_p:'Текущий курс: AI-driven Software Engineering (осень 2026) — командная работа в Git, код-ревью, тестирование, дашборды, low-code и код, развёртывание.',
      int_h:'Интересы', int_1:'Программирование с помощью ИИ', int_2:'Веб-разработка', int_3:'Данные и дашборды', int_4:'Low-code инструменты', int_5:'Тестирование ПО',
      ach_h:'Достижения', ach_1:'Создал и протестировал прототип Smart Campus для проверки доступности аудиторий.', ach_2:'Сделал BI-дашборд по продажам местного рынка (Excel).',
      ach_3:'Освоил командный процесс в Git: ветки, pull request и код-ревью.', ach_4:'Сравнил подходы «код» и low-code, включая риски безопасности ИИ-кода.',
      proj_h:'Проекты', p1_t:'Smart Campus', p1_d:'Прототип, который показывает, какие аудитории кампуса свободны, а какие заняты.',
      p2_t:'BI-дашборд местного рынка', p2_d:'Excel-дашборд с анализом розничных продаж 2025 года: тренды, лучшие товары и регионы.',
      p3_t:'Код против Low-code', p3_d:'Сравнение одной функции, сделанной вручную и в low-code, с ИИ-ревью и проверкой безопасности.',
      fut_h:'Планы на будущее', fut_1:'Закончить университет с сильным портфолио развёрнутых проектов.', fut_2:'Получить стажировку junior-разработчика.',
      fut_3:'Освоить облачное развёртывание, автотесты и безопасное программирование.', fut_4:'Создавать инструменты, которые упростят образование и местный бизнес в Казахстане.',
      con_h:'Контакты', con_p:'Пишите — буду рад обсудить проекты и стажировки.', foot:'© 2026 Алмат Уралбаев. Создано с помощью ИИ и проверено мной.'
    },
    kk: {
      skip:'Мазмұнға өту', nav_about:'Мен туралы', nav_edu:'Білім', nav_int:'Қызығушылықтар', nav_ach:'Жетістіктер', nav_proj:'Жобалар', nav_future:'Жоспарлар', nav_contact:'Байланыс',
      hero_eyebrow:'Студент · Болашақ бағдарламалық инженер', hero_title:'Сәлем, мен Алмат Уралбаев',
      hero_lead:'Мен ЖИ негізіндегі бағдарламалық инженерияны оқимын және ЖИ құралдарының көмегімен пайдалы веб және дерекқор жобаларын жасаймын.', hero_cta:'Жобаларды көру',
      about_h:'Мен туралы', about_p:'Мен Қазақстандағы университет студентімін. Идеяларды жұмыс істейтін бағдарламаға айналдырғанды ұнатамын және ЖИ-ді жауапты пайдалануды үйреніп жатырмын: нақты промпт жазу, жасалған кодты тексеру, сынау және қолданар алдында әр жолын түсіну.',
      edu_h:'Білім', edu_t:'Бағдарламалық инженерия (AI-driven)', edu_u:'Қазақстан-Британ техникалық университеті (ҚБТУ), Қазақстан · 2025 – қазіргі уақыт',
      edu_p:'Қазіргі курс: AI-driven Software Engineering (2026 күз) — Git-тегі командалық жұмыс, код-ревью, тестілеу, дашбордтар, low-code пен код, орналастыру.',
      int_h:'Қызығушылықтар', int_1:'ЖИ көмегімен бағдарламалау', int_2:'Веб-әзірлеу', int_3:'Деректер мен дашбордтар', int_4:'Low-code құралдары', int_5:'Бағдарламаны тестілеу',
      ach_h:'Жетістіктер', ach_1:'Аудиториялардың бос-бос еместігін тексеретін Smart Campus прототипін жасап, сынадым.', ach_2:'Жергілікті нарық сатылымдары бойынша BI-дашборд жасадым (Excel).',
      ach_3:'Git-тегі командалық процесті меңгердім: тармақтар, pull request және код-ревью.', ach_4:'«Код» және low-code тәсілдерін, оның ішінде ЖИ кодының қауіпсіздік тәуекелдерін салыстырдым.',
      proj_h:'Жобалар', p1_t:'Smart Campus', p1_d:'Кампустағы қай аудиториялар бос, қайсысы бос емес екенін көрсететін прототип.',
      p2_t:'Жергілікті нарықтың BI-дашборды', p2_d:'2025 жылғы бөлшек сатылымды талдайтын Excel-дашборд: трендтер, үздік тауарлар мен өңірлер.',
      p3_t:'Код пен Low-code', p3_d:'Бір функцияны қолмен және low-code арқылы жасап салыстыру, ЖИ-шолу және қауіпсіздік тексеруімен.',
      fut_h:'Болашақ жоспарлары', fut_1:'Университетті орналастырылған жобалардан тұратын мықты портфолиомен бітіру.', fut_2:'Junior-бағдарламашы ретінде тағылымдамадан өту.',
      fut_3:'Бұлттық орналастыруды, автотестілеуді және қауіпсіз бағдарламалауды үйрену.', fut_4:'Қазақстандағы білім беруді және жергілікті бизнесті жеңілдететін құралдар жасау.',
      con_h:'Байланыс', con_p:'Маған жазыңыз — жобалар мен тағылымдама туралы сөйлесуге қуаныштымын.', foot:'© 2026 Алмат Уралбаев. ЖИ көмегімен жасалып, мен тексердім.'
    }
  };
  var titles = { en:'Almat Uralbayev — Personal Website', ru:'Алмат Уралбаев — Личный сайт', kk:'Алмат Уралбаев — Жеке сайт' };
  var KEY = 'site-lang';

  function safeGet(){ try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function safeSet(v){ try { localStorage.setItem(KEY, v); } catch (e) {} }

  function detect(){
    var s = safeGet(); if (T[s]) return s;
    var n = (navigator.language || 'en').slice(0,2).toLowerCase();
    return T[n] ? n : 'en';
  }

  function apply(lang){
    var d = T[lang];
    document.documentElement.lang = lang;
    document.title = titles[lang];
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var k = el.getAttribute('data-i18n'); if (d[k] !== undefined) el.textContent = d[k];
    });
    document.querySelectorAll('.lang button').forEach(function(b){
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    safeSet(lang);
  }

  document.querySelectorAll('.lang button').forEach(function(b){
    b.addEventListener('click', function(){ apply(b.dataset.lang); });
  });

  var burger = document.getElementById('burger'), nav = document.getElementById('nav');
  burger.addEventListener('click', function(){
    var open = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', function(e){
    if (e.target.tagName === 'A'){ nav.classList.remove('open'); burger.setAttribute('aria-expanded','false'); }
  });

  apply(detect());
})();
