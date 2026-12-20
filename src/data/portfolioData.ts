import { PortfolioData } from '../types';

export const portfolioData: PortfolioData = {
  personal: {
    name: 'AFORI',
    legalName: 'Алексей Журбин',
    role: 'Фуллстек-разработчик · Backend · React · Telegram',
    taglineRoles: [
      'Фуллстек-разработчик',
      'Backend и автоматизация',
      'Telegram-боты и поиск лидов',
      'React, Django, FastAPI',
    ],
    pitchEn:
      'Fullstack developer: backends, interfaces, Telegram bots, lead search, data pipelines and LLM integrations. I own the work from requirements to production.',
    pitchRu:
      'Фуллстек-разработчик: backend, интерфейс и автоматизация. Telegram-боты, сбор данных, поиск лидов, партнёрские системы и интеграции LLM. Закрываю задачу целиком — от ТЗ до продакшена.',
    aboutStory: [
      'Фуллстек-разработчик: backend, интерфейс и автоматизация. Python, Django, FastAPI, Flask, Aiogram, React. Основные направления — Telegram-боты, сбор и обработка данных, поиск лидов, партнёрские системы, интеграции LLM.',
      'Отвечаю за задачу целиком — от ТЗ до продакшена: проектирую архитектуру и базу данных, пишу backend и интерфейс, деплою и поддерживаю. В разработке использую AI-инструменты.',
      'Из проектной работы: Lead Monitor для поиска лидов в Telegram, сборщик B2B-компаний и партнёрская система Partneer. Из практики в ИТ ССК «Звезда»: RIGBI — 3500+ таблиц, поиск с 4 мин до 0,03 с, инструмент внедрён в отделе.',
      'Пет-проект «Мурка»: RAG с изоляцией по пользователям, ротация LLM-ключей и голос Edge TTS → RVC. Код модулей открыт на GitHub.',
    ],
    location: 'Удалённо',
    workStatus: 'Открыт к работе и проектам',
    availabilityNote: 'Открыт к офферам: фуллстек, backend, боты, автоматизация, AI-интеграции',
    email: 'aforigidroshlupka@gmail.com',
    phone: '+7 (914) 695-53-12',
    telegramUsername: '@shlalalalalalalo',
    telegramLink: 'https://t.me/shlalalalalalalo',
    githubUrl: 'https://github.com/gidroshlupka-ops',
    contactWorkerUrl: 'https://portfolio-contact-relay.afori.workers.dev',
    resumePdf: 'resume.pdf',
    resumeDownloadName: 'Zhurbin-Alexey-Resume.pdf',
    experienceYears: 'проектная',
    metricsSummary: [
      {
        value: '15/15',
        label: 'Живые запросы',
        description: 'Lead Monitor на тесте из 35 сообщений',
      },
      {
        value: '3500+',
        label: 'Excel в RIGBI',
        description: 'Внедрено в ИТ-отделе ССК «Звезда»',
      },
      {
        value: '0,03 с',
        label: 'Поиск по архиву',
        description: 'Было 4 минуты на обход таблиц',
      },
      {
        value: 'Open',
        label: 'К работе',
        description: 'Удалённо, фуллстек и проекты',
      },
    ],
  },

  skillCategories: [
    { id: 'all', label: 'Все технологии' },
    { id: 'backend', label: 'Backend' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'ai_bots', label: 'Боты и LLM' },
    { id: 'database', label: 'Базы' },
    { id: 'devops', label: 'Деплой' },
  ],

  skills: [
    {
      name: 'Python',
      category: 'backend',
      categoryLabel: 'Backend',
      iconName: 'Code2',
      highlight: 'asyncio, typing, Django, FastAPI, Flask',
      featured: true,
    },
    {
      name: 'Django',
      category: 'backend',
      categoryLabel: 'Backend',
      iconName: 'Server',
      highlight: 'ORM, views, шаблоны, миграции, админ-панели',
      featured: true,
    },
    {
      name: 'React + TypeScript',
      category: 'frontend',
      categoryLabel: 'Frontend',
      iconName: 'Layout',
      highlight: 'Vite, Tailwind CSS, Framer Motion',
      featured: true,
    },
    {
      name: 'Aiogram 3',
      category: 'ai_bots',
      categoryLabel: 'Telegram',
      iconName: 'Bot',
      highlight: 'Боты управления, постинг, админки',
      featured: true,
    },
    {
      name: 'PostgreSQL / SQLite',
      category: 'database',
      categoryLabel: 'Databases',
      iconName: 'Database',
      highlight: 'PostgreSQL, в том числе Supabase, SQLite, ChromaDB',
      featured: true,
    },
    {
      name: 'Сбор данных',
      category: 'backend',
      categoryLabel: 'Data',
      iconName: 'Layers',
      highlight: 'aiohttp, Playwright, python-calamine, openpyxl',
      featured: true,
    },
    {
      name: 'LLM API',
      category: 'ai_bots',
      categoryLabel: 'AI',
      iconName: 'Sparkles',
      highlight: 'Gemini, OpenAI, Groq, Ollama; ротация ключей, скоринг',
      featured: true,
    },
    {
      name: 'RAG / ChromaDB',
      category: 'ai_bots',
      categoryLabel: 'AI',
      iconName: 'Database',
      highlight: 'Гибридный ранкер, маяки, изоляция по пользователям',
      featured: true,
    },
    {
      name: 'Voice · RVC',
      category: 'ai_bots',
      categoryLabel: 'AI',
      iconName: 'Sparkles',
      highlight: 'Edge TTS → RVC, автопитч F0',
      featured: false,
    },
    {
      name: 'Telethon',
      category: 'ai_bots',
      categoryLabel: 'Telegram',
      iconName: 'Send',
      highlight: 'Слушатели чатов, несколько сессий, прокси',
      featured: false,
    },
    {
      name: 'FastAPI / Flask',
      category: 'backend',
      categoryLabel: 'Backend',
      iconName: 'Network',
      highlight: 'REST API, редиректоры, короткие ссылки',
      featured: false,
    },
    {
      name: 'Docker',
      category: 'devops',
      categoryLabel: 'DevOps',
      iconName: 'Container',
      highlight: 'Docker / compose, Amvera, постоянный диск',
      featured: false,
    },
    {
      name: 'Git + Pages',
      category: 'devops',
      categoryLabel: 'DevOps',
      iconName: 'Terminal',
      highlight: 'GitHub Pages, Cloudflare Workers',
      featured: false,
    },
    {
      name: 'Tailwind CSS',
      category: 'frontend',
      categoryLabel: 'Frontend',
      iconName: 'Palette',
      highlight: 'Адаптив, модалки, анимации',
      featured: false,
    },
  ],

  projectCategories: [
    { id: 'all', label: 'Все проекты' },
    { id: 'fullstack', label: 'Сайты' },
    { id: 'ai_llm', label: 'AI' },
    { id: 'telegram_bot', label: 'Боты' },
    { id: 'backend', label: 'Автоматизация' },
  ],

  projects: [
    {
      id: 'lead-monitor',
      title: 'Lead Monitor',
      tagline: 'Поиск лидов в Telegram-чатах',
      category: 'telegram_bot',
      categoryLabel: 'Проект · лиды',
      shortTabLabel: 'Лиды',
      statusLabel: '3 НИШИ · В РАБОТЕ',
      shortDescription:
        'Слушает рабочие чаты и поднимает только сообщения с потребностью компании: подбор, услуга по 1С или HR-консалтинг. Вакансии, самореклама и шум до алерта не доходят.',
      quoteHighlight: 'фильтр · Groq · Gemini · алерт от 6',
      previewImage: '/projects/lead-monitor-preview.webp',
      tags: ['Telethon', 'Aiogram 3', 'Groq', 'Gemini', 'PostgreSQL'],
      githubUrl: 'https://github.com/gidroshlupka-ops/lead-monitor',
      accentColor: '#22C55E',
      accentGradient: 'from-emerald-500 to-lime-400',
      iconName: 'FileSearch',
      featured: true,
      caseStudy: {
        overview:
          'Lead Monitor читает Telegram-чаты и оставляет сообщения, в которых видна потребность компании. Админ получает карточку с нишей, баллом и исходным текстом.',
        problem:
          'В чатах смешаны живые запросы, голые вакансии, самореклама подрядчиков и бытовой шум. Ручной просмотр не масштабируется, а грубый поиск по словам даёт ложные алерты.',
        solution:
          'Сообщение проходит локальный фильтр, затем Groq решает, есть ли потребность и какая ниша, Gemini ставит балл. Алерт уходит при балле 6 и выше. Списки слов, порог и промпты правятся из бота управления.',
        architecture:
          'Чаты → Telethon → локальный фильтр → Groq → Gemini → алерт. Слушатель и бот управления работают отдельно и пишут в одну PostgreSQL.',
        keyFeatures: [
          'Три ниши без смешивания: подбор, услуги 1С, HR-консалтинг',
          'Локальный фильтр отсекает стоп-слова, соискателей и саморекламу до вызова моделей',
          'Groq выбирает нишу и наличие потребности, балл не ставит',
          'Gemini оценивает текст по промпту ниши; порог алерта по умолчанию 6',
          'На тесте из 35 сообщений все 15 живых запросов стали алертами',
        ],
        metrics: [
          { label: 'Ниши', value: '3' },
          { label: 'Порог алерта', value: '6' },
          { label: 'Живые запросы на тесте', value: '15 / 15' },
        ],
        techDetails: [
          { area: 'Слушатель', stack: 'Telethon, несколько аккаунтов, прокси' },
          { area: 'Фильтр', stack: 'локальный гейт, Groq, Gemini' },
          { area: 'Управление', stack: 'Aiogram 3, PostgreSQL' },
        ],
        screenshots: [
          {
            title: 'Карточка лида',
            url: '/projects/lead-monitor/lead.webp',
            description: 'Алерт с нишей, баллом, исходным сообщением и кнопками оценки',
          },
        ],
      },
    },
    {
      id: 'rigbi',
      title: 'RIGBI — поиск по Excel-архиву',
      tagline: 'Индексация 3500+ таблиц для ИТ-отдела',
      category: 'backend',
      categoryLabel: 'Практика · внедрение',
      shortTabLabel: 'RIGBI',
      statusLabel: 'ВНЕДРЕНО В ИТ',
      shortDescription:
        'Поиск по инвентарным карточкам. openpyxl не справлялся с объёмом — многопоточная индексация, обновление по mtime и очистка некорректных дат.',
      quoteHighlight: '3500+ таблиц · поиск с 4 мин до 0,03 с',
      previewImage: '/projects/rigbi-preview.webp',
      tags: ['Python', 'python-calamine', 'SQLite'],
      githubUrl: 'https://github.com/gidroshlupka-ops/RIGBI_V2-calamine-',
      accentColor: '#3B82F6',
      accentGradient: 'from-blue-500 to-cyan-500',
      iconName: 'Database',
      featured: true,
      caseStudy: {
        overview:
          'Инструмент для ИТ-отдела ССК «Звезда»: искать по архиву инвентарных карточек без обхода тысяч Excel-файлов.',
        problem:
          'Искать по инвентарным карточкам. openpyxl не справлялся с объёмом.',
        solution:
          'Многопоточная индексация, обновление по mtime, очистка некорректных дат.',
        architecture:
          'Папка с Excel → python-calamine + потоки → очистка дат → индекс → поиск по карточке.',
        keyFeatures: [
          '3500+ таблиц в архиве',
          'Поиск с 4 мин до 0,03 с',
          'Внедрено в ИТ-отделе',
        ],
        metrics: [
          { label: 'Таблиц в архиве', value: '3500+' },
          { label: 'Поиск', value: '4 мин → 0,03 с' },
        ],
        techDetails: [
          { area: 'Парсинг', stack: 'python-calamine' },
          { area: 'Индекс', stack: 'Python, многопоточность' },
        ],
        screenshots: [
          {
            title: 'Поиск карточки',
            url: '/projects/rigbi/search.webp',
            description: 'Индекс Excel и поиск по инвентарному номеру поверх открытой карточки',
          },
        ],
      },
    },
    {
      id: 'murka',
      title: 'Мурка',
      tagline: 'AI Telegram-бот с памятью и голосом',
      category: 'ai_llm',
      categoryLabel: 'Пет · AI',
      shortTabLabel: 'Мурка',
      statusLabel: 'ПЕТ · КОД НА GITHUB',
      shortDescription:
        'Диалоговый бот с памятью и голосом. RAG с изоляцией по пользователям и маяками. Ротация LLM-ключей, кулдауны. Синтез голоса с автопитчем.',
      quoteHighlight: 'RAG 0,5 / 0,3 / 0,2 · Edge TTS → RVC',
      previewImage: '/projects/murka/murka-card.webp',
      tags: ['ChromaDB', 'SQLite', 'Edge TTS', 'RVC'],
      githubUrl: 'https://github.com/gidroshlupka-ops/murka-showcase',
      voiceSample: {
        url: '/projects/murka/murka-voice.wav',
        durationLabel: '00:03',
        title: 'Мурка',
        caption: 'RVC',
      },
      accentColor: '#3390EC',
      accentGradient: 'from-sky-500 to-blue-400',
      iconName: 'Bot',
      featured: true,
      caseStudy: {
        overview:
          'Пет-проект: диалоговый Telegram-бот с памятью и голосом. Публичный срез модулей — на GitHub.',
        problem:
          'Диалоговый бот с памятью и голосом.',
        solution:
          'RAG с изоляцией по пользователям и маяками. Ротация LLM-ключей, кулдауны. Синтез голоса с автопитчем.',
        architecture:
          'Telegram → память по пользователю → живой ключ LLM → текст или голос Edge TTS → RVC.',
        keyFeatures: [
          'Изоляция памяти по пользователям',
          'Маяки для долгих фактов',
          'Ротация LLM-ключей и кулдауны',
          'Голос с автопитчем',
        ],
        metrics: [
          { label: 'Сходство', value: '0,5' },
          { label: 'Свежесть', value: '0,3' },
          { label: 'Важность', value: '0,2' },
        ],
        techDetails: [
          { area: 'Память', stack: 'ChromaDB, SQLite' },
          { area: 'Голос', stack: 'Edge TTS, RVC' },
        ],
        screenshots: [
          {
            title: 'Три модуля',
            url: '/projects/murka/hero.webp',
            description: 'Память, пул ключей и голос — то, что вынесено в публичный срез',
          },
          {
            title: 'Ранкер памяти',
            url: '/projects/murka/score-demo.webp',
            description: 'Как старый важный факт бьёт свежий оффтоп',
          },
          {
            title: 'Ротация ключей',
            url: '/projects/murka/keys-demo.webp',
            description: 'Минутный 429 и дневной лимит обрабатываются по-разному',
          },
        ],
      },
    },
    {
      id: 'b2b-leads',
      title: 'Сборщик B2B-лидов',
      tagline: 'Компании и контакты лиц, принимающих решения',
      category: 'backend',
      categoryLabel: 'Проект · данные',
      shortTabLabel: 'B2B',
      statusLabel: '6 КАТЕГОРИЙ · EXCEL',
      shortDescription:
        'Собирает компании по шести категориям и дописывает контакты ЛПР. Юрлицо, вакансия, сайт и роль проверяются по нескольким источникам, результат уходит в Excel.',
      quoteHighlight: '6 категорий · ЛПР · выгрузка в Excel',
      previewImage: '/projects/b2b-leads-preview.webp',
      tags: ['aiohttp', 'Playwright', 'Checko', 'DaData', 'Serper'],
      accentColor: '#F97316',
      accentGradient: 'from-orange-500 to-amber-400',
      iconName: 'Layers',
      featured: false,
      caseStudy: {
        overview:
          'Сборщик B2B-базы: находит компании нужной категории, проверяет юрлицо и дописывает человека, который принимает решение.',
        problem:
          'Для продаж нужна не просто выгрузка названий, а компания с сайтом, телефоном и контактом ЛПР. Ручной сбор по HH, реестрам и сайтам занимает дни и быстро устаревает.',
        solution:
          'Категория задаёт ОКВЭД, регион и правила отбора. Checko и DaData подтверждают юрлицо, HH даёт вакансии, Serper и обход сайта помогают найти ЛПР. Ключи ротируются, таблицы сохраняются с резервной копией.',
        architecture:
          'Категория → поиск компаний → проверка юрлица → сайт и вакансия → контакт ЛПР → строка Excel.',
        keyFeatures: [
          'Шесть категорий: ритейл, производство, медицина, IT, франчайзи, специалисты 1С',
          'В строке Excel: компания, город, вакансия, сайт, телефон, ФИО и роль контакта',
          'Отбор по численности, выручке и обязательной вакансии там, где это задано категорией',
          'Ротация ключей API и резервные копии таблиц',
        ],
        metrics: [
          { label: 'Категорий', value: '6' },
          { label: 'Поля контакта', value: 'ФИО и роль' },
          { label: 'Выгрузка', value: 'Excel' },
        ],
        techDetails: [
          { area: 'Сбор', stack: 'aiohttp, Playwright' },
          { area: 'Источники', stack: 'Checko, DaData, HH, Serper' },
          { area: 'Разбор', stack: 'Ollama, openpyxl' },
        ],
      },
    },
    {
      id: 'partner-bot-ecosystem',
      title: 'Partneer',
      tagline: 'Каталог, админка и редиректор',
      category: 'telegram_bot',
      categoryLabel: 'Проект · партнёрка',
      shortTabLabel: 'Partneer',
      statusLabel: '3 СЕРВИСА · В РАБОТЕ',
      shortDescription:
        'Партнёрская система: персональная ссылка, учёт переходов и статистика в Telegram. Каталог, админка и Flask-редиректор работают на общей базе.',
      quoteHighlight: 'каталог · админка · редиректор',
      previewImage: '/projects/partner-bot-preview.webp',
      tags: ['Flask', 'Aiogram 3', 'SQLite', 'Amvera'],
      githubUrl: 'https://github.com/gidroshlupka-ops/partneer',
      accentColor: '#EC4899',
      accentGradient: 'from-pink-500 to-rose-500',
      iconName: 'Workflow',
      featured: false,
      caseStudy: {
        overview:
          'Partneer ведёт партнёрскую программу в Telegram: партнёр получает свою ссылку, система считает переходы, администратор видит сводку.',
        problem:
          'Переходы по партнёрским ссылкам нужно считать без внешней CRM и без ручных таблиц. Ссылка должна вести в бот, чат или канал и сохранять метку партнёра.',
        solution:
          'Короткая ссылка проходит через Flask-редиректор, переход пишется в базу, партнёр смотрит статистику в админ-боте. Роли partner и admin разделены. База лежит на постоянном диске.',
        architecture:
          'Короткая ссылка → Flask-редиректор → бот, чат или канал. Каталог и админка пишут в ту же SQLite.',
        keyFeatures: [
          'Персональная ссылка для каждого партнёра',
          'Личный кабинет партнёра и сводный отчёт администратора',
          'Редирект в бот, чат или канал с меткой перехода',
          'Статистика сохраняется между деплоями',
        ],
        metrics: [
          { label: 'Сервисов', value: '3' },
          { label: 'База', value: 'общая SQLite' },
        ],
        techDetails: [
          { area: 'Редирект', stack: 'Flask, Amvera' },
          { area: 'Боты', stack: 'Aiogram 3' },
          { area: 'Данные', stack: 'SQLite, постоянный диск' },
        ],
      },
    },
    {
      id: 'aromo-gid',
      title: 'Aromo Gid',
      tagline: 'Каталог парфюмерии на React',
      category: 'fullstack',
      categoryLabel: 'Сайт · каталог',
      shortTabLabel: 'Aromo',
      statusLabel: 'ДЕМО НА PAGES',
      shortDescription:
        'Каталог с карточками, модалками, свайпами и отзывами. Интерфейс на React, Vite, Tailwind CSS и Framer Motion.',
      quoteHighlight: 'React · карточки · свайпы',
      previewImage: '/projects/aromo-gid-preview.webp',
      tags: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
      githubUrl: 'https://github.com/gidroshlupka-ops/aromo-gid',
      liveUrl: 'https://gidroshlupka-ops.github.io/aromo-gid/',
      accentColor: '#F59E0B',
      accentGradient: 'from-amber-500 to-orange-500',
      iconName: 'Sparkles',
      featured: false,
      caseStudy: {
        overview:
          'Витрина ароматов: карточки, модалки, свайпы, отзывы. Связка с партнёрской системой Aromo.',
        problem:
          'Нужен каталог, который нормально открывается с телефона.',
        solution:
          'SPA на Vite. Анимации — Framer Motion. Карточки, модалки и галерея отзывов.',
        architecture: 'React + Vite → GitHub Pages.',
        keyFeatures: [
          'Карточки и модалки',
          'Свайпы на мобильном',
          'Галерея отзывов',
        ],
        metrics: [],
        techDetails: [
          { area: 'Frontend', stack: 'React, Vite, Tailwind CSS, Framer Motion' },
        ],
      },
    },
  ],

  experiences: [
    {
      id: 'exp-projects',
      role: 'Фуллстек-разработчик',
      company: 'Проектная разработка',
      period: '2025 — н. в.',
      type: 'Проекты',
      location: 'Удалённо',
      summary:
        'Разработка ботов, парсеров, веб-инструментов и интеграций LLM под ключ: от ТЗ и архитектуры БД до деплоя и поддержки.',
      achievements: [
        'Lead Monitor: три ниши, фильтр до алерта, на тесте 15 из 15 живых запросов.',
        'Сборщик B2B-лидов: 6 категорий, контакты ЛПР, выгрузка в Excel.',
        'Partneer: 3 сервиса на общей базе, статистика сохраняется между деплоями.',
      ],
      technologies: ['Python', 'Django', 'FastAPI', 'Aiogram', 'React', 'PostgreSQL'],
    },
    {
      id: 'exp-zvezda',
      role: 'Практика',
      company: 'ССК «Звезда», ИТ-отдел',
      period: '01.2026 — 05.2026',
      type: 'Практика',
      location: 'Очно / задачи отдела',
      summary:
        'Внутренние инструменты отдела: инвентаризация, учёт, обработка Excel-архива, код-ревью.',
      achievements: [
        'Писал на Python инструменты для инвентаризации и учёта.',
        'Обрабатывал Excel-архив инвентарных карточек, очищал некорректные даты.',
        'RIGBI: 3500+ таблиц, поиск с 4 мин до 0,03 с, внедрено в ИТ-отделе.',
      ],
      technologies: ['Python', 'python-calamine', 'SQLite'],
    },
  ],

  socials: [
    {
      platform: 'Telegram',
      url: 'https://t.me/shlalalalalalalo',
      label: 'Написать в Telegram',
      iconName: 'Send',
      handle: '@shlalalalalalalo',
    },
    {
      platform: 'GitHub',
      url: 'https://github.com/gidroshlupka-ops',
      label: 'Профиль на GitHub',
      iconName: 'Github',
      handle: 'github.com/gidroshlupka-ops',
    },
    {
      platform: 'Email',
      url: 'aforigidroshlupka@gmail.com',
      label: 'Отправить Email',
      iconName: 'Mail',
      handle: 'aforigidroshlupka@gmail.com',
    },
  ],

  resume: {
    fullName: 'Журбин Алексей',
    title: 'ФУЛЛСТЕК-РАЗРАБОТЧИК',
    email: 'aforigidroshlupka@gmail.com',
    phone: '+7 (914) 695-53-12',
    telegram: '@shlalalalalalalo',
    github: 'github.com/gidroshlupka-ops',
    location: 'Удалённо',
    profile: [
      'Фуллстек-разработчик: backend, интерфейс и автоматизация. Python, Django, FastAPI, Flask, Aiogram, React. Основные направления — Telegram-боты, сбор и обработка данных, поиск лидов, партнёрские системы, интеграции LLM.',
      'Отвечаю за задачу целиком — от ТЗ до продакшена: проектирую архитектуру и базу данных, пишу backend и интерфейс, деплою и поддерживаю. В разработке использую AI-инструменты.',
    ],
    technologies: [
      { label: 'Языки', value: 'Python (asyncio, typing), TypeScript' },
      { label: 'Backend и API', value: 'Django (ORM, views, шаблоны, миграции), FastAPI, Flask, REST API' },
      { label: 'Telegram', value: 'Aiogram 3.x, Telethon' },
      { label: 'Frontend', value: 'React, Vite, Tailwind CSS, Framer Motion' },
      { label: 'Базы данных', value: 'PostgreSQL (в т.ч. Supabase), SQLite, ChromaDB' },
      { label: 'Сбор и обработка', value: 'aiohttp, Playwright, python-calamine, openpyxl' },
      { label: 'Инфраструктура', value: 'Git, Docker / compose, Amvera, GitHub Pages, Cloudflare Workers' },
    ],
    ai: [
      { label: 'AI в разработке', value: 'Cursor, Claude' },
      { label: 'LLM в продуктах', value: 'Gemini API, OpenAI API, Groq, Ollama; ротация ключей, скоринг сообщений' },
      { label: 'RAG', value: 'ChromaDB, гибридный ранкер, маяки' },
      { label: 'Голос', value: 'Edge TTS → RVC, автопитч F0' },
    ],
    jobs: [
      {
        title: 'Проектная разработка',
        role: 'Фуллстек-разработчик',
        period: '2025 — н. в.',
        intro:
          'Разработка ботов, парсеров, веб-инструментов и интеграций LLM под ключ: от ТЗ и архитектуры БД до деплоя и поддержки.',
        projects: [
          {
            title: 'Lead Monitor',
            subtitle: 'поиск лидов в Telegram-чатах',
            rows: [
              { label: 'Задача', lines: ['Находить в чатах потребность компании и не поднимать вакансии, рекламу и шум.'] },
              { label: 'Решение', lines: ['Локальный фильтр, Groq для ниши и потребности, Gemini для балла. Бот управления.'] },
              {
                label: 'Результат',
                lines: [
                  'Три ниши: подбор, услуги 1С, HR-консалтинг',
                  'Алерт при балле 6 и выше',
                  'Тест на 35 сообщениях: 15 из 15 живых запросов найдены',
                ],
              },
              { label: 'Стек', lines: ['Telethon, Aiogram 3, Groq, Gemini, PostgreSQL'] },
            ],
          },
          {
            title: 'Сборщик B2B-лидов',
            rows: [
              { label: 'Задача', lines: ['Собирать компании и контакты лиц, принимающих решения.'] },
              { label: 'Решение', lines: ['Поиск по категории, проверка юрлица, сайт, вакансия и контакт ЛПР.'] },
              { label: 'Результат', lines: ['6 категорий, ФИО и роль контакта, выгрузка в Excel'] },
              { label: 'Стек', lines: ['aiohttp, Playwright, Checko, DaData, HH, Serper, Ollama'] },
            ],
          },
          {
            title: 'Partneer',
            subtitle: 'каталог, админка, редиректор',
            rows: [
              { label: 'Задача', lines: ['Учитывать реферальные переходы и управлять партнёрами.'] },
              { label: 'Решение', lines: ['Персональные ссылки, роли partner/admin, постоянный диск.'] },
              {
                label: 'Результат',
                lines: ['3 сервиса на общей базе', 'Статистика сохраняется между деплоями'],
              },
              { label: 'Стек', lines: ['Flask, Aiogram 3, SQLite, Amvera'] },
            ],
          },
        ],
      },
      {
        title: 'ССК «Звезда», ИТ-отдел',
        role: 'практика',
        period: '01.2026 — 05.2026',
        intro: 'Внутренние инструменты отдела.',
        bullets: [
          'Задачи: получал задачи отдела и выполнял свою часть работы.',
          'Разработка: писал на Python инструменты для инвентаризации и учёта.',
          'Данные: обрабатывал Excel-архив инвентарных карточек, очищал некорректные даты.',
          'Код-ревью: сдавал код на проверку, дорабатывал по замечаниям.',
        ],
        projects: [
          {
            title: 'RIGBI',
            subtitle: 'поиск по архиву Excel',
            rows: [
              { label: 'Задача', lines: ['Искать по инвентарным карточкам. openpyxl не справлялся с объёмом.'] },
              { label: 'Решение', lines: ['Многопоточная индексация, обновление по mtime, очистка некорректных дат.'] },
              { label: 'Результат', lines: ['3500+ таблиц, поиск с 4 мин до 0,03 с', 'Внедрено в ИТ-отделе'] },
              { label: 'Стек', lines: ['Python, python-calamine'] },
            ],
          },
        ],
      },
    ],
    pets: [
      {
        title: '«Мурка»',
        subtitle: 'AI Telegram-бот',
        rows: [
          { label: 'Задача', lines: ['Диалоговый бот с памятью и голосом.'] },
          {
            label: 'Решение',
            lines: ['RAG с изоляцией по пользователям и маяками. Ротация LLM-ключей, кулдауны. Синтез голоса с автопитчем.'],
          },
          {
            label: 'Результат',
            lines: [
              'Ранжирование памяти: сходство 0,5, свежесть 0,3, важность 0,2',
              'Код модулей: github.com/gidroshlupka-ops/murka-showcase',
            ],
          },
          { label: 'Стек', lines: ['ChromaDB, SQLite, Edge TTS, RVC'] },
        ],
      },
    ],
    education: [
      { label: 'СПО', value: 'Информационные системы и программирование' },
      { label: 'Языки', value: ['Русский — родной', 'Английский — B2'] },
    ],
  },
};
