(function () {
  "use strict";

  const PRODUCTS = [
    {
      id: "anti-age",
      name: "Увлажняющий и регенерирующий уход Soin Hydratant Anti-Age, 50 мл",
      shortName: "Soin Hydratant Anti-Age, 50 мл",
      line: "Academie Visage",
      lineCode: "visage",
      type: "Крем",
      typeCode: "cream",
      skin: ["Обезвоженная", "Возрастная"],
      skinCodes: ["dehydrated", "age"],
      price: 13215,
      oldPrice: 14364,
      image: "src/assets/anti-age-cream.png",
      alternateImage: "src/assets/radiance-care.png",
      badge: "Хит",
      popular: true,
      isNew: false,
      discount: true,
      rating: "Нет отзывов",
      description: "Интенсивный уход для обезвоженной кожи с признаками возрастных изменений. Помогает поддерживать комфорт, гладкость и увлажнённость кожи.",
      usage: "Наносите утром и вечером на очищенную кожу лица и шеи после сыворотки.",
      composition: "Гиалуроновая кислота, питательный комплекс, увлажняющие компоненты.",
    },
    {
      id: "hypo-toner",
      name: "Гипоаллергенный тоник Academie, 200 мл",
      shortName: "Гипоаллергенный тоник, 200 мл",
      line: "Hypo-Sensible",
      lineCode: "hypo",
      type: "Тоник",
      typeCode: "toner",
      skin: ["Чувствительная", "Обезвоженная"],
      skinCodes: ["sensitive", "dehydrated"],
      price: 4264,
      oldPrice: 4635,
      image: "src/assets/hypo-toner.png",
      alternateImage: "src/assets/vitamin-c-mask.png",
      badge: "Популярное",
      popular: true,
      isNew: false,
      discount: true,
      rating: "Отзывы (3)",
      description: "Мягко завершает очищение чувствительной кожи, освежает и подготавливает её к дальнейшему уходу.",
      usage: "Нанесите на ватный диск и протрите кожу лица и шеи, избегая области вокруг глаз.",
      composition: "Успокаивающий комплекс, увлажняющие компоненты, мягкая тонизирующая основа.",
    },
    {
      id: "vitamin-mask",
      name: "Восстанавливающая маска с витамином C, 30 мл",
      shortName: "Маска с витамином C, 30 мл",
      line: "Derm Acte",
      lineCode: "derm-acte",
      type: "Маска",
      typeCode: "mask",
      skin: ["Тусклая", "Возрастная"],
      skinCodes: ["dull", "age"],
      price: 1527,
      oldPrice: 1660,
      image: "src/assets/vitamin-c-mask.png",
      alternateImage: "src/assets/anti-age-cream.png",
      badge: "Скидка",
      popular: true,
      isNew: false,
      discount: true,
      rating: "Нет отзывов",
      description: "Экспресс-маска для восстановления сияния и более ровного визуального тона кожи.",
      usage: "Распределите по очищенной коже на 10–15 минут, затем удалите остатки.",
      composition: "Производное витамина C, увлажняющая база, антиоксидантный комплекс.",
    },
    {
      id: "multi-correction",
      name: "Derm Acte восстанавливающий крем-мультикорректор, 50 мл",
      shortName: "Крем-мультикорректор, 50 мл",
      line: "Derm Acte",
      lineCode: "derm-acte",
      type: "Крем",
      typeCode: "cream",
      skin: ["Возрастная", "Обезвоженная"],
      skinCodes: ["age", "dehydrated"],
      price: 17388,
      oldPrice: 18900,
      image: "src/assets/multicorrection-cream.png",
      alternateImage: "src/assets/lift-cream.png",
      badge: "Derm Acte",
      popular: true,
      isNew: true,
      discount: true,
      rating: "Нет отзывов",
      description: "Комплексный профессиональный уход для кожи с выраженными признаками возрастных изменений.",
      usage: "Наносите небольшое количество на лицо и шею утром и вечером.",
      composition: "Гиалуроновая кислота, пептидный комплекс, смягчающие компоненты.",
    },
    {
      id: "restructuring-serum",
      name: "Реструктурирующая сыворотка Academie, 30 мл",
      shortName: "Реструктурирующая сыворотка, 30 мл",
      line: "Scientific System",
      lineCode: "scientific",
      type: "Сыворотка",
      typeCode: "serum",
      skin: ["Возрастная", "Тусклая"],
      skinCodes: ["age", "dull"],
      price: 27473,
      oldPrice: 29862,
      image: "src/assets/restructuring-serum.png",
      alternateImage: "src/assets/radiance-care.png",
      badge: "Новинка",
      popular: true,
      isNew: true,
      discount: false,
      rating: "Нет отзывов",
      description: "Концентрированная сыворотка для поддержания плотности, гладкости и ухоженного вида кожи.",
      usage: "Используйте курсом под основной крем утром или вечером.",
      composition: "Пептиды, увлажняющий комплекс, антиоксиданты.",
    },
    {
      id: "jungle-mask",
      name: "Освежающая маска Jungle Tropicale, 20 мл",
      shortName: "Маска Jungle Tropicale, 20 мл",
      line: "Academie Visage",
      lineCode: "visage",
      type: "Маска",
      typeCode: "mask",
      skin: ["Тусклая", "Все типы"],
      skinCodes: ["dull", "all"],
      price: 1527,
      oldPrice: 1660,
      image: "src/assets/jungle-mask.png",
      alternateImage: "src/assets/vitamin-c-mask.png",
      badge: "Экспресс-уход",
      popular: false,
      isNew: true,
      discount: true,
      rating: "Нет отзывов",
      description: "Освежающий экспресс-уход с экстрактом папайи для визуально более гладкой кожи.",
      usage: "Нанесите на 10 минут, затем смойте тёплой водой.",
      composition: "Экстракт папайи, увлажняющие компоненты, мягкая кремовая база.",
    },
    {
      id: "lift-cream",
      name: "Крем с лифтинг-эффектом Academie, 50 мл",
      shortName: "Крем с лифтинг-эффектом, 50 мл",
      line: "Academie Visage",
      lineCode: "visage",
      type: "Крем",
      typeCode: "cream",
      skin: ["Возрастная"],
      skinCodes: ["age"],
      price: 25560,
      oldPrice: 27783,
      image: "src/assets/lift-cream.png",
      alternateImage: "src/assets/anti-age-cream.png",
      badge: "Премиум",
      popular: false,
      isNew: false,
      discount: false,
      rating: "Отзывы (2)",
      description: "Насыщенный уход для кожи, которой необходимы комфорт и поддержка упругости.",
      usage: "Распределите по массажным линиям после сыворотки.",
      composition: "Кальций, пептиды, питательные масла.",
    },
    {
      id: "radiance-serum",
      name: "Абрикосовая сыворотка-сияние 12 часов, 30 мл",
      shortName: "Абрикосовая сыворотка-сияние, 30 мл",
      line: "Academie Visage",
      lineCode: "visage",
      type: "Сыворотка",
      typeCode: "serum",
      skin: ["Тусклая", "Все типы"],
      skinCodes: ["dull", "all"],
      price: 8346,
      oldPrice: 9072,
      image: "src/assets/radiance-care.png",
      alternateImage: "src/assets/restructuring-serum.png",
      badge: "Сияние",
      popular: true,
      isNew: false,
      discount: true,
      rating: "Нет отзывов",
      description: "Сыворотка для свежего вида и визуально более ровного тона кожи.",
      usage: "Нанесите 2–3 капли перед кремом.",
      composition: "Абрикосовый комплекс, увлажняющие компоненты, светоотражающие частицы.",
    },
  ];

  const FILTER_GROUPS = [
    {
      id: "type",
      title: "Тип продукта",
      options: [
        ["cream", "Крем"],
        ["serum", "Сыворотка"],
        ["mask", "Маска"],
        ["toner", "Тоник"],
      ],
    },
    {
      id: "line",
      title: "Линия",
      options: [
        ["derm-acte", "Derm Acte"],
        ["visage", "Academie Visage"],
        ["hypo", "Hypo-Sensible"],
        ["scientific", "Scientific System"],
      ],
    },
    {
      id: "skin",
      title: "Задача кожи",
      options: [
        ["dehydrated", "Обезвоженность"],
        ["sensitive", "Чувствительность"],
        ["age", "Возрастные изменения"],
        ["dull", "Тусклый тон"],
        ["all", "Все типы кожи"],
      ],
    },
  ];

  const LINE_PAGES = [
    { code: "derm-acte", title: "Derm Acte", lead: "Интенсивная коррекция и профессиональные формулы", copy: "Уход для обезвоженной кожи, признаков увядания, неровного тона и других целевых задач.", image: "src/assets/multicorrection-cream.png" },
    { code: "visage", title: "Academie Visage", lead: "Ежедневный профессиональный уход", copy: "Очищение, увлажнение и поддержка разных типов и состояний кожи.", image: "src/assets/anti-age-cream.png" },
    { code: "hypo", title: "Hypo-Sensible", lead: "Уход для чувствительной кожи", copy: "Мягкие текстуры для комфорта и поддержки защитного барьера.", image: "src/assets/hypo-toner.png" },
    { code: "hydraderm", title: "100% Hydraderm", lead: "Интенсивное увлажнение", copy: "Последовательный уход для обезвоженной кожи и длительного ощущения комфорта.", image: "src/assets/radiance-care.png" },
    { code: "academy-men", title: "Academie Men", lead: "Профессиональный домашний уход для мужчин", copy: "Очищение, увлажнение и восстановление в лаконичном протоколе.", image: "src/assets/lift-cream.png" },
    { code: "academy-body", title: "Academie Body", lead: "Уход за кожей тела", copy: "Очищение, питание и поддержка гладкости кожи в ежедневном ритуале.", image: "src/assets/restructuring-serum.png" },
    { code: "scientific", title: "Scientific System", lead: "Активные профессиональные формулы", copy: "Концентрированные решения для последовательного курса домашнего ухода.", image: "src/assets/restructuring-serum.png" },
    { code: "aromatherapie", title: "Aromatherapie", lead: "Растительные экстракты и комфорт", copy: "Текстуры для восстановления и спокойного ритуала заботы о коже.", image: "src/assets/radiance-care.png" },
    { code: "vintage", title: "Vintage", lead: "Лимитированные формулы", copy: "Премиальный anti-age уход с историческими рецептурами и акцентом на ритуал.", image: "src/assets/anti-age-cream.png" },
    { code: "bronzecran", title: "Bronzecran", lead: "Защита кожи от солнца", copy: "Средства для лица и тела с разным уровнем SPF и уходом после загара.", image: "src/assets/lift-cream.png" },
    { code: "bronzexpress", title: "Bronz’express", lead: "Средства для автозагара", copy: "Формулы для ровного оттенка кожи с увлажняющим и смягчающим действием.", image: "src/assets/radiance-care.png" },
    { code: "acadepil", title: "Acad’Epil", lead: "Уход после депиляции", copy: "Смягчение кожи, снижение ощущения дискомфорта и поддержка гладкости.", image: "src/assets/hypo-toner.png" },
    { code: "make-up", title: "Make-Up", lead: "Тон и ухаживающий макияж", copy: "Ровное покрытие и сочетание декоративного эффекта с ежедневным уходом.", image: "src/assets/anti-age-cream.png" },
    { code: "ampoules", title: "Ampoules", lead: "Концентрированные курсы", copy: "Ампулы для увлажнения, сияния и интенсивных программ домашнего ухода.", image: "src/assets/restructuring-serum.png" },
    { code: "sets", title: "Academie Set", lead: "Готовые наборы ухода", copy: "Сочетания продуктов для подарка, знакомства с линией или полного протокола.", image: "src/assets/vitamin-c-mask.png" },
    { code: "youth-active-lift", title: "Youth Active Lift", lead: "Возрастная поддержка кожи", copy: "Уход для плотности, увлажнения и более гладкого визуального рельефа.", image: "src/assets/lift-cream.png" },
  ];

  const FAQS = [
    ["Как подобрать продукт по типу кожи?", "Используйте фильтры «Тип продукта», «Линия» и «Задача кожи». Для сложного запроса можно открыть форму консультации в карточке товара."],
    ["Как узнать стоимость доставки?", "СДЭК стоит 650 ₽ и бесплатен при заказе от 8 000 ₽. Почта России и EMS стоят 850 ₽; для Почты России бесплатный порог — 12 000 ₽."],
    ["Можно ли изменить заказ после оформления?", "В прототипе изменение доступно до перехода к оплате. В реальном магазине после оформления нужно связаться с менеджером."],
    ["Как вернуть средства при отсутствии товара?", "Согласно публичным условиям магазина, возврат средств выполняется в течение трёх рабочих дней."],
    ["Где посмотреть историю заказов?", "Откройте «Личный кабинет», затем раздел «Мои заказы». В прототипе там доступен пример заказа и его повторение."],
  ];

  const JOURNEY = [
    {
      step: "01",
      title: "Возникла потребность",
      goal: "Понять, какое профессиональное средство решает текущую задачу кожи.",
      action: "Переходит на главную, изучает категории, линии и преимущества бренда.",
      risk: "Профессиональная терминология перегружает нового покупателя.",
      decision: "Сделать вход через понятные задачи кожи и типы продуктов, сохранив брендовые линии.",
      signal: "Переход в каталог или линию без возврата на главную.",
    },
    {
      step: "02",
      title: "Ищет подходящий уход",
      goal: "Сократить ассортимент до релевантного набора товаров.",
      action: "Открывает фильтры, выбирает тип продукта, линию и задачу кожи.",
      risk: "Закрытые аккордеоны и слабая обратная связь делают фильтры незаметными.",
      decision: "Три независимых аккордеона, явные плюс/минус, выбранные значения в chips и общий сброс.",
      signal: "filter_apply и появление релевантной выдачи.",
    },
    {
      step: "03",
      title: "Оценивает товар",
      goal: "Проверить пользу, способ применения, состав, цену и наличие.",
      action: "Открывает карточку, меняет фото и вкладки, выбирает количество.",
      risk: "Цена и профессиональное описание не дают уверенности без контекста доставки.",
      decision: "Показать доставку рядом с CTA и оставить консультацию как альтернативный путь.",
      signal: "product_view → add_to_cart или consultation_open.",
    },
    {
      step: "04",
      title: "Формирует корзину",
      goal: "Проверить состав заказа, количество, скидку и итоговую сумму.",
      action: "Меняет количество, удаляет позиции, вводит промокод.",
      risk: "Неожиданный порог бесплатной доставки снижает готовность продолжить.",
      decision: "Показывать прогресс до бесплатной доставки и пересчитывать итог без перезагрузки.",
      signal: "cart_update → checkout_start.",
    },
    {
      step: "05",
      title: "Оформляет заказ",
      goal: "Быстро заполнить данные и выбрать понятный вариант доставки.",
      action: "Заполняет контакты, сравнивает СДЭК, Почту России и EMS, выбирает оплату.",
      risk: "Разные пороги и условия предоплаты создают ошибки выбора.",
      decision: "Разделить checkout на три шага и сравнивать условия в карточках выбора.",
      signal: "checkout_start → payment_submit без возврата назад.",
    },
    {
      step: "06",
      title: "Получает подтверждение",
      goal: "Убедиться, что заказ принят и следующий шаг понятен.",
      action: "Видит номер заказа, состав, доставку и ссылку в личный кабинет.",
      risk: "Без ясного статуса пользователь повторяет оплату или обращается в поддержку.",
      decision: "Отдельный success-state с номером заказа и дальнейшими действиями.",
      signal: "payment_success → order_status_view.",
    },
  ];

  const ROADMAP = [
    {
      number: "01",
      phase: "Исследование",
      period: "Недели 1–2",
      scope: "Аудит публичного сайта, структуры каталога, доставки, контента и основных тупиков пути.",
      decision: "Сфокусировать проблему на выборе профессионального ухода и прозрачности checkout.",
      result: "Problem statement, карта пути, ограничения публичных данных.",
      exit: "Согласован основной сценарий и риски по этапам.",
    },
    {
      number: "02",
      phase: "Приоритизация",
      period: "Недели 3–4",
      scope: "Гипотезы P0/P1, границы MVP, события аналитики и guardrail-метрики.",
      decision: "В P0 входят фильтры, карточка, корзина, доставка и оплата; контентные страницы — supporting scope.",
      result: "Приоритизированный backlog и measurement plan.",
      exit: "У каждой P0-гипотезы есть метрика и критерий проверки.",
    },
    {
      number: "03",
      phase: "MVP",
      period: "Недели 5–7",
      scope: "Рабочий каталог, три фильтра, PDP, корзина, checkout и подтверждение заказа.",
      decision: "Собирать реальные DOM-компоненты и состояния вместо набора статичных картинок.",
      result: "Автономный кликабельный web-прототип и Figma-сценарий.",
      exit: "Happy path проходится без тупиков и недействующих кнопок.",
      featured: true,
    },
    {
      number: "04",
      phase: "Тестирование",
      period: "Недели 8–9",
      scope: "Юзабилити-сценарии, проверка терминологии, ошибок форм и мобильного каталога.",
      decision: "Тестировать не визуальные экраны, а задачи: найти, сравнить, добавить и оформить.",
      result: "Список проблем по severity и обновлённые гипотезы.",
      exit: "Критические блокеры P0 устранены или приняты осознанно.",
    },
    {
      number: "05",
      phase: "Запуск",
      period: "Недели 10–11",
      scope: "Analytics QA, проверка событий, контента доставки и контроль ключевых ошибок.",
      decision: "Запускать с guardrails: ошибки оплаты, отмены, обращения и скорость пути.",
      result: "Готовый release checklist и базовый мониторинг воронки.",
      exit: "События корректны, контент проверен, rollback-сценарий описан.",
    },
    {
      number: "06",
      phase: "Итерации",
      period: "Неделя 12+",
      scope: "Анализ воронки, поисковых тупиков, доставки и повторных заказов.",
      decision: "Приоритизировать улучшения по влиянию на customer value и подтверждённым данным.",
      result: "Цикл измерение → вывод → решение → эксперимент.",
      exit: "Следующий backlog основан на сигналах, а не на субъективных предпочтениях.",
    },
  ];

  const ROUTE_TITLES = {
    home: "Главная",
    catalog: "Каталог",
    popular: "Популярные товары",
    complexes: "Комплексы ухода",
    new: "Новинки",
    discounts: "Скидки",
    lines: "Линии Académie",
    line: "Линия Académie",
    search: "Поиск",
    product: "Карточка товара",
    cart: "Корзина",
    checkout: "Оформление заказа",
    success: "Заказ принят",
    delivery: "Доставка и оплата",
    contacts: "Контакты",
    about: "О магазине",
    blog: "Блог",
    "blog-archive": "Архив блога",
    article: "Статья",
    newsletter: "Рассылки",
    review: "Отзыв о товаре",
    faq: "Часто задаваемые вопросы",
    login: "Вход",
    register: "Регистрация",
    forgot: "Восстановление пароля",
    account: "Личный кабинет",
    addresses: "Адреса доставки",
    orders: "Мои заказы",
    journey: "Пользовательский путь",
    roadmap: "Продуктовая дорожная карта",
    "ui-kit": "Компоненты интерфейса",
  };

  const STORAGE_KEY = "academy-shop-working-prototype-v6";
  const defaultState = {
    cart: {},
    filters: { type: [], line: [], skin: [] },
    openFilters: [],
    sort: "popular",
    catalogPage: 1,
    search: "",
    productQuantity: 1,
    modalQuantity: 1,
    galleryIndex: 0,
    productTab: "description",
    promo: "",
    promoError: "",
    mobileMenu: false,
    megaMenu: "",
    modal: null,
    faqOpen: [],
    checkoutStep: 1,
    checkoutData: { name: "", phone: "", email: "", city: "Москва", address: "" },
    checkoutErrors: {},
    delivery: "cdek",
    payment: "card",
    consent: true,
    contactSuccess: false,
    auth: false,
    profileSaved: false,
    newsletterSuccess: false,
    reviewSuccess: false,
    addresses: [
      { id: "main", title: "Основной адрес", city: "Москва", street: "ул. Тверская, 12", flat: "24" },
    ],
    lastOrder: null,
  };

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!saved || typeof saved !== "object") return structuredCloneSafe(defaultState);
      return {
        ...structuredCloneSafe(defaultState),
        ...saved,
        filters: { ...defaultState.filters, ...(saved.filters || {}) },
        checkoutData: { ...defaultState.checkoutData, ...(saved.checkoutData || {}) },
      };
    } catch (_) {
      return structuredCloneSafe(defaultState);
    }
  }

  function structuredCloneSafe(value) {
    return JSON.parse(JSON.stringify(value));
  }

  const state = loadState();
  const app = document.getElementById("app");
  const modalRoot = document.getElementById("modal-root");
  const toast = document.getElementById("toast");
  let toastTimer = 0;

  function saveState() {
    const persistable = {
      cart: state.cart,
      filters: state.filters,
      sort: state.sort,
      promo: state.promo,
      auth: state.auth,
      addresses: state.addresses,
      lastOrder: state.lastOrder,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
    } catch (_) {
      // Прототип продолжает работать без localStorage.
    }
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function money(value) {
    return `${new Intl.NumberFormat("ru-RU").format(value)} ₽`;
  }

  function getRoute() {
    const raw = (location.hash || "#home").slice(1);
    const parts = raw.split("/").filter(Boolean);
    return { name: parts[0] || "home", param: parts.slice(1).join("/") };
  }

  function productById(id) {
    return PRODUCTS.find((product) => product.id === id) || PRODUCTS[0];
  }

  function cartItems() {
    return Object.entries(state.cart)
      .filter(([, quantity]) => quantity > 0)
      .map(([id, quantity]) => ({ product: productById(id), quantity }));
  }

  function cartCount() {
    return cartItems().reduce((sum, item) => sum + item.quantity, 0);
  }

  function cartSubtotal() {
    return cartItems().reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }

  function promoDiscount() {
    return state.promo === "ACADEMIE" ? Math.round(cartSubtotal() * 0.07) : 0;
  }

  function deliveryCost() {
    const subtotal = cartSubtotal() - promoDiscount();
    if (state.delivery === "cdek") return subtotal >= 8000 ? 0 : 650;
    if (state.delivery === "post") return subtotal >= 12000 ? 0 : 850;
    return 850;
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  function breadcrumbs(items) {
    return `<nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="#home">Главная</a>${items
      .map((item) => `<span>—</span>${item.href ? `<a href="${item.href}">${escapeHtml(item.label)}</a>` : `<span aria-current="page">${escapeHtml(item.label)}</span>`}`)
      .join("")}</nav>`;
  }

  function pageHead(title, lead = "", items = []) {
    return `<div class="page-head container">${breadcrumbs(items.length ? items : [{ label: title }])}<h1 class="page-title">${escapeHtml(title)}</h1>${lead ? `<p class="page-lead">${escapeHtml(lead)}</p>` : ""}</div>`;
  }

  function renderCaseStrip() {
    return `<div class="case-strip"><div class="case-strip__inner container"><span class="case-strip__label">Портфолио • роль: Product Manager</span><nav class="case-strip__links" aria-label="Материалы продуктового кейса"><a href="#journey">Пользовательский путь</a><a href="#roadmap">Дорожная карта</a><a href="#ui-kit">Компоненты</a></nav></div></div>`;
  }

  function renderHeader(route) {
    const accountRoute = state.auth ? "account" : "login";
    return `${renderCaseStrip()}<div class="topbar"><div class="topbar__inner container"><span>Официальный интернет-магазин</span><span>Бесплатная доставка от 8 000 ₽</span><a href="https://wa.me/79035095535" target="_blank" rel="noreferrer">WhatsApp +7 903 509-55-35</a></div></div>
      <header class="site-header">
        <div class="header-main container">
          <a class="logo" href="#home" aria-label="Académie — на главную"><span class="logo__word">académie</span><span class="logo__sub">Scientifique de beauté</span></a>
          <div class="header-search">
            <form class="search-form" data-form="search" role="search"><input id="site-search" name="query" type="search" value="${escapeHtml(state.search)}" placeholder="Поиск по каталогу" autocomplete="off" aria-label="Поиск по каталогу"><button type="submit" aria-label="Найти">⌕</button></form>
            <div id="search-suggestions" class="search-suggestions" aria-label="Подсказки поиска"></div>
          </div>
          <div class="header-actions">
            <a class="header-action header-action--account" href="#${accountRoute}"><span class="header-action__icon" aria-hidden="true">♙</span><span class="header-action__label">${state.auth ? "Кабинет" : "Войти"}</span></a>
            <a class="header-action" href="#cart"><span class="header-action__icon" aria-hidden="true">⌑</span><span class="header-action__label">Корзина</span>${cartCount() ? `<span class="cart-badge">${cartCount()}</span>` : ""}</a>
            <button class="mobile-menu-button" type="button" data-action="toggle-mobile" aria-expanded="${state.mobileMenu}" aria-label="Открыть меню">${state.mobileMenu ? "×" : "☰"}</button>
          </div>
        </div>
        <nav class="main-nav" aria-label="Основная навигация"><div class="main-nav__inner container">
          <a class="nav-link ${route.name === "catalog" ? "is-active" : ""}" href="#catalog">Каталог</a>
          <a class="nav-link ${route.name === "popular" ? "is-active" : ""}" href="#popular">Популярное</a>
          <a class="nav-link ${route.name === "complexes" ? "is-active" : ""}" href="#complexes">Комплексы</a>
          <button class="nav-menu-button ${route.name === "lines" || route.name === "line" || state.megaMenu === "lines" ? "is-active" : ""}" type="button" data-action="toggle-mega" data-menu="lines" aria-expanded="${state.megaMenu === "lines"}">Линии</button>
          <button class="nav-menu-button ${state.megaMenu === "products" ? "is-active" : ""}" type="button" data-action="toggle-mega" data-menu="products" aria-expanded="${state.megaMenu === "products"}">Продукция</button>
          <a class="nav-link ${route.name === "delivery" ? "is-active" : ""}" href="#delivery">Доставка и оплата</a>
          <a class="nav-link ${route.name === "contacts" ? "is-active" : ""}" href="#contacts">Контакты</a>
          <a class="nav-link ${route.name === "discounts" ? "is-active" : ""}" href="#discounts">Скидки</a>
          <a class="nav-link ${route.name === "new" ? "is-active" : ""}" href="#new">Новинки</a>
        </div></nav>
        ${renderMegaMenu()}
        ${renderMobileMenu()}
      </header>`;
  }

  function renderMegaMenu() {
    if (!state.megaMenu) return "";
    const lines = state.megaMenu === "lines";
    return `<div class="mega-menu is-open"><div class="mega-menu__inner container">
      <div><div class="mega-menu__title">${lines ? "Профессиональные линии" : "Уход за лицом"}</div><ul class="mega-menu__list">
        ${lines
          ? `<li><a href="#line/derm-acte">Derm Acte</a></li><li><a href="#line/visage">Academie Visage</a></li><li><a href="#line/hypo">Hypo-Sensible</a></li><li><a href="#line/hydraderm">100% Hydraderm</a></li>`
          : `<li><a href="#catalog/type/cream">Кремы</a></li><li><a href="#catalog/type/serum">Сыворотки</a></li><li><a href="#catalog/type/mask">Маски</a></li><li><a href="#catalog/type/toner">Тоники</a></li>`}
      </ul></div>
      <div><div class="mega-menu__title">${lines ? "Специальный уход" : "По назначению"}</div><ul class="mega-menu__list">${lines ? `<li><a href="#line/vintage">Vintage</a></li><li><a href="#line/bronzecran">Bronzecran</a></li><li><a href="#line/bronzexpress">Bronz’express</a></li><li><a href="#line/ampoules">Ампулы</a></li>` : `<li><a href="#catalog/skin/dehydrated">Обезвоженная кожа</a></li><li><a href="#catalog/skin/sensitive">Чувствительная кожа</a></li><li><a href="#catalog/skin/age">Возрастные изменения</a></li><li><a href="#catalog/skin/dull">Тусклый тон</a></li>`}</ul></div>
      <div><div class="mega-menu__title">${lines ? "Другие линии" : "Подбор"}</div><ul class="mega-menu__list">${lines ? `<li><a href="#line/make-up">Make-Up</a></li><li><a href="#line/acadepil">Acad’Epil</a></li><li><a href="#line/sets">Наборы</a></li><li><a href="#lines">Все 16 линий</a></li>` : `<li><a href="#popular">Популярные товары</a></li><li><a href="#new">Новинки</a></li><li><a href="#discounts">Скидки</a></li><li><a href="#faq">Вопросы и ответы</a></li>`}</ul></div>
      <a class="mega-menu__feature" href="${lines ? "#line/youth-active-lift" : "#product/anti-age"}"><span class="eyebrow">${lines ? "Линия месяца" : "Выбор покупателей"}</span><strong>${lines ? "Youth Active Lift" : "Soin Hydratant Anti-Age"}</strong><span class="text-link">Открыть →</span></a>
    </div></div>`;
  }

  function renderMobileMenu() {
    if (!state.mobileMenu) return "";
    return `<nav class="mobile-nav is-open" aria-label="Мобильная навигация"><form class="search-form mobile-search" data-form="search"><input name="query" type="search" value="${escapeHtml(state.search)}" placeholder="Поиск по каталогу" aria-label="Поиск по каталогу"><button type="submit" aria-label="Найти">⌕</button></form><a href="#catalog">Каталог</a><a href="#popular">Популярные товары</a><a href="#complexes">Комплексы</a><a href="#lines">Линии</a><a href="#catalog/type/cream">Продукция</a><a href="#delivery">Доставка и оплата</a><a href="#contacts">Контакты</a><a href="#discounts">Скидки</a><a href="#new">Новинки</a><a href="#faq">Вопросы и ответы</a><a href="#newsletter">Рассылки</a></nav>`;
  }

  function renderFooter() {
    return `<footer class="site-footer"><div class="footer-grid container"><div><a class="logo footer-logo" href="#home"><span class="logo__word">académie</span><span class="logo__sub">Scientifique de beauté</span></a><p class="footer-copy">Автономный интерактивный прототип на основе публичной структуры Academy Shop. Все действия выполняются локально и не создают реальный заказ.</p></div><div><div class="footer-title">Покупателям</div><div class="footer-links"><a href="#catalog">Каталог</a><a href="#lines">Все линии</a><a href="#delivery">Доставка и оплата</a><a href="#faq">Вопросы и ответы</a><a href="#contacts">Контакты</a></div></div><div><div class="footer-title">О магазине</div><div class="footer-links"><a href="#about">О магазине</a><a href="#blog">Блог</a><a href="#blog-archive">Архив материалов</a><a href="#newsletter">Рассылки</a><a href="#new">Новинки</a></div></div><div><div class="footer-title">Продуктовый кейс</div><div class="footer-links"><a href="#journey">Пользовательский путь</a><a href="#roadmap">Дорожная карта</a><a href="#ui-kit">Компоненты</a><a href="https://www.figma.com/design/8xKoi7aSgeEo21Nm7lpgMM" target="_blank" rel="noreferrer">Открыть Figma-файл</a></div></div></div><div class="footer-bottom container"><span>© 2026. Портфолио-прототип Александра Кирилова.</span><span>Роль: Product Manager • продуктовые решения автора • AI-assisted production</span></div></footer>`;
  }

  function renderHome() {
    return `<main id="main-content" class="page"><section class="hero"><div class="hero__inner container"><div class="hero__content"><div class="eyebrow">Профессиональный уход Académie</div><h1 class="hero__title">Уход, который понимает вашу кожу</h1><p class="hero__copy">Подберите профессиональную косметику по типу продукта, линии и задаче кожи. Условия доставки видны до оформления заказа.</p><div class="hero__actions"><a class="button" href="#catalog">Перейти в каталог</a><a class="button button--outline" href="#delivery">Условия доставки</a></div></div><div class="hero__visual"><img src="src/assets/anti-age-cream.png" alt="Увлажняющий уход Académie Anti-Age"></div></div></section>
      <section class="section"><div class="container"><div class="section-head"><div><div class="eyebrow">Начните с задачи</div><h2 class="section-title">Найдите свой сценарий ухода</h2></div><a class="text-link" href="#catalog">Весь каталог →</a></div><div class="category-grid">${[
        ["01", "Обезвоженность", "Комфорт, восстановление защитного барьера и поддержка увлажнённости.", "#catalog/skin/dehydrated"],
        ["02", "Чувствительность", "Мягкие формулы и поддерживающий уход для реактивной кожи.", "#catalog/skin/sensitive"],
        ["03", "Возрастные изменения", "Профессиональные программы для плотности и гладкости кожи.", "#catalog/skin/age"],
        ["04", "Тусклый тон", "Средства для свежего вида, сияния и визуально ровного тона.", "#catalog/skin/dull"],
      ].map(([number, title, copy, href]) => `<a class="category-card" href="${href}"><span class="category-card__number">${number}</span><div><h3 class="category-card__title">${title}</h3><p class="category-card__copy">${copy}</p></div></a>`).join("")}</div></div></section>
      <section class="section section--warm"><div class="container"><div class="section-head"><div><div class="eyebrow">Популярные товары</div><h2 class="section-title">Выбор покупателей</h2></div><a class="text-link" href="#popular">Смотреть всё →</a></div><div class="product-grid">${PRODUCTS.filter((product) => product.popular).slice(0, 4).map(renderProductCard).join("")}</div></div></section>
      <section class="section section--dark"><div class="container"><div class="section-head"><div><div class="eyebrow">Сервис магазина</div><h2 class="section-title">Понятный путь до заказа</h2></div></div><div class="benefit-grid"><article class="benefit"><span class="benefit__number">01</span><h3>Подбор по задаче</h3><p>Три независимых фильтра сокращают ассортимент до релевантных вариантов.</p></article><article class="benefit"><span class="benefit__number">02</span><h3>Прозрачная доставка</h3><p>Стоимость СДЭК, Почты России и EMS показана до оплаты.</p></article><article class="benefit"><span class="benefit__number">03</span><h3>Помощь с выбором</h3><p>Консультация доступна прямо из карточки товара.</p></article></div></div></section>
    </main>`;
  }

  function renderProductCard(product) {
    return `<article class="product-card"><div class="product-card__media"><span class="product-card__badge">${escapeHtml(product.badge)}</span><button class="product-card__media-button" type="button" data-action="open-product" data-product="${product.id}" aria-label="Открыть ${escapeHtml(product.shortName)}"><img src="${product.image}" alt="${escapeHtml(product.shortName)}"></button><button class="product-card__quick" type="button" data-action="quick-view" data-product="${product.id}">Быстрый просмотр</button></div><div class="product-card__body"><div class="product-card__meta">${escapeHtml(product.line)} • ${escapeHtml(product.type)}</div><h3 class="product-card__title"><a href="#product/${product.id}">${escapeHtml(product.name)}</a></h3><div class="price-row"><span class="price">${money(product.price)}</span>${product.oldPrice ? `<span class="old-price">${money(product.oldPrice)}</span>` : ""}</div><div class="card-actions"><button class="button button--small" type="button" data-action="add-card" data-product="${product.id}">В корзину</button><button class="icon-button" type="button" data-action="quick-view" data-product="${product.id}" aria-label="Быстрый просмотр">＋</button></div></div></article>`;
  }

  function getCatalogContext(route) {
    let title = "Каталог Académie";
    let lead = "Профессиональный уход для лица и тела";
    let base = PRODUCTS.slice();
    const parts = route.param.split("/").filter(Boolean);
    if (route.name === "popular") {
      title = "Популярные товары";
      lead = "Средства, которые чаще выбирают покупатели";
      base = base.filter((product) => product.popular);
    } else if (route.name === "new") {
      title = "Новинки";
      lead = "Новые продукты и актуальные программы ухода";
      base = base.filter((product) => product.isNew);
    } else if (route.name === "discounts") {
      title = "Скидки и специальные предложения";
      lead = "Товары со сниженной ценой";
      base = base.filter((product) => product.discount);
    } else if (route.name === "complexes") {
      title = "Комплексы ухода";
      lead = "Готовые сочетания для последовательного домашнего ухода";
    } else if (route.name === "catalog" && parts.length >= 2) {
      const [group, value] = parts;
      if (group === "type") {
        const label = FILTER_GROUPS[0].options.find(([code]) => code === value)?.[1] || "Продукция";
        title = label;
        lead = `Категория «${label}»`;
        base = base.filter((product) => product.typeCode === value);
      }
      if (group === "line") {
        const label = FILTER_GROUPS[1].options.find(([code]) => code === value)?.[1] || "Линия";
        title = `Линия ${label}`;
        lead = "Профессиональная программа ухода Académie";
        base = base.filter((product) => product.lineCode === value);
      }
      if (group === "skin") {
        const label = FILTER_GROUPS[2].options.find(([code]) => code === value)?.[1] || "Задача кожи";
        title = label;
        lead = "Подбор продуктов по задаче кожи";
        base = base.filter((product) => product.skinCodes.includes(value));
      }
    }
    return { title, lead, base };
  }

  function filteredProducts(base) {
    let list = base.filter((product) => {
      const typeMatch = !state.filters.type.length || state.filters.type.includes(product.typeCode);
      const lineMatch = !state.filters.line.length || state.filters.line.includes(product.lineCode);
      const skinMatch = !state.filters.skin.length || product.skinCodes.some((code) => state.filters.skin.includes(code));
      return typeMatch && lineMatch && skinMatch;
    });
    if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (state.sort === "new") list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    if (state.sort === "popular") list.sort((a, b) => Number(b.popular) - Number(a.popular));
    return list;
  }

  function filterLabel(groupId, value) {
    return FILTER_GROUPS.find((group) => group.id === groupId)?.options.find(([code]) => code === value)?.[1] || value;
  }

  function renderFilterPanel() {
    return `<aside class="filter-panel" aria-label="Фильтры каталога"><div class="filter-heading">Фильтры</div>${FILTER_GROUPS.map((group) => {
      const isOpen = state.openFilters.includes(group.id);
      return `<section class="filter-group"><button class="filter-toggle" type="button" data-action="toggle-filter" data-group="${group.id}" aria-expanded="${isOpen}"><span>${group.title}</span><span class="filter-toggle__icon" aria-hidden="true">${isOpen ? "−" : "+"}</span></button>${isOpen ? `<div class="filter-options">${group.options.map(([code, label]) => `<label class="check-row"><input type="checkbox" data-filter-option="${group.id}" value="${code}" ${state.filters[group.id].includes(code) ? "checked" : ""}><span>${label}</span></label>`).join("")}</div>` : ""}</section>`;
    }).join("")}<button class="button button--ghost button--small filter-reset" type="button" data-action="reset-filters" ${FILTER_GROUPS.some((group) => state.filters[group.id].length) ? "" : "disabled"}>Сбросить фильтры</button></aside>`;
  }

  function renderActiveFilters() {
    const chips = FILTER_GROUPS.flatMap((group) => state.filters[group.id].map((value) => ({ group: group.id, value, label: filterLabel(group.id, value) })));
    if (!chips.length) return "";
    return `<div class="active-filters" aria-label="Выбранные фильтры">${chips.map((chip) => `<button class="filter-chip" type="button" data-action="remove-filter" data-group="${chip.group}" data-value="${chip.value}">${escapeHtml(chip.label)} <span aria-hidden="true">×</span></button>`).join("")}</div>`;
  }

  function renderCatalog(route) {
    const context = getCatalogContext(route);
    const products = filteredProducts(context.base);
    return `<main id="main-content" class="page">${pageHead(context.title, context.lead, [{ label: "Каталог", href: "#catalog" }, ...(context.title !== "Каталог Académie" ? [{ label: context.title }] : [])])}<div class="catalog-layout container">${renderFilterPanel()}<section class="catalog-main" aria-label="Товары"><div class="catalog-tools"><span class="catalog-count">Найдено: ${products.length} ${products.length === 1 ? "товар" : "товаров"}</span><label><span class="breadcrumbs" style="margin:0 0 5px">Сортировка</span><select class="sort-select" data-sort aria-label="Сортировка товаров"><option value="popular" ${state.sort === "popular" ? "selected" : ""}>По популярности</option><option value="new" ${state.sort === "new" ? "selected" : ""}>Сначала новинки</option><option value="price-asc" ${state.sort === "price-asc" ? "selected" : ""}>Цена: по возрастанию</option><option value="price-desc" ${state.sort === "price-desc" ? "selected" : ""}>Цена: по убыванию</option></select></label></div>${renderActiveFilters()}${products.length ? `<div class="product-grid">${products.map(renderProductCard).join("")}</div><nav class="pagination" aria-label="Страницы каталога"><button type="button" data-action="catalog-page" data-page="1" class="${state.catalogPage === 1 ? "is-active" : ""}">1</button><button type="button" data-action="catalog-page" data-page="2" class="${state.catalogPage === 2 ? "is-active" : ""}">2</button><button type="button" data-action="catalog-page" data-page="3" class="${state.catalogPage === 3 ? "is-active" : ""}">3</button></nav>` : `<div class="empty-state"><div><span class="empty-state__icon" aria-hidden="true">⌕</span><h2>Ничего не найдено</h2><p>Уберите один из фильтров или сбросьте подбор.</p><button class="button" type="button" data-action="reset-filters">Сбросить фильтры</button></div></div>`}</section></div></main>`;
  }

  function renderLines() {
    return `<main id="main-content" class="page">${pageHead("Линии Académie", "Полная структура профессиональных линий и специальных форматов", [{ label: "Линии" }])}<section class="section" style="padding-top:18px"><div class="line-directory container">${LINE_PAGES.map((line) => `<a class="line-card" href="#line/${line.code}"><span class="line-card__media"><img src="${line.image}" alt=""></span><span class="eyebrow">Линия Académie</span><strong>${escapeHtml(line.title)}</strong><span>${escapeHtml(line.lead)}</span><span class="text-link">Открыть линию →</span></a>`).join("")}</div></section></main>`;
  }

  function renderLine(route) {
    const index = Math.max(0, LINE_PAGES.findIndex((item) => item.code === route.param));
    const line = LINE_PAGES[index] || LINE_PAGES[0];
    const curated = [0, 3, 4, 1].map((offset) => PRODUCTS[(index + offset) % PRODUCTS.length]);
    const tasks = line.code === "derm-acte"
      ? [["Обезвоженная кожа", "#catalog/skin/dehydrated"], ["Признаки увядания", "#catalog/skin/age"], ["Неровный тон", "#catalog/skin/dull"]]
      : line.code === "visage"
        ? [["Сухая кожа", "#catalog/skin/dehydrated"], ["Чувствительная кожа", "#catalog/skin/sensitive"], ["Все типы кожи", "#catalog/skin/all"]]
        : [];
    return `<main id="main-content" class="page"><section class="hero"><div class="hero__inner container"><div class="hero__content"><div class="eyebrow">Линия Académie</div><h1 class="hero__title">${escapeHtml(line.title)}</h1><p class="hero__copy"><strong>${escapeHtml(line.lead)}.</strong> ${escapeHtml(line.copy)}</p><div class="hero__actions"><a class="button" href="#catalog">Смотреть товары</a><a class="button button--outline" href="#lines">Все линии</a></div></div><div class="hero__visual"><img src="${line.image}" alt="${escapeHtml(line.title)}"></div></div></section>${tasks.length ? `<section class="section"><div class="container"><div class="section-head"><div><div class="eyebrow">Подбор внутри линии</div><h2 class="section-title">Выберите задачу кожи</h2></div></div><div class="category-grid">${tasks.map(([label, href], taskIndex) => `<a class="category-card" href="${href}"><span class="category-card__number">0${taskIndex + 1}</span><h3>${escapeHtml(label)}</h3><span class="text-link">Открыть подбор →</span></a>`).join("")}</div></div></section>` : ""}<section class="section section--warm"><div class="container"><div class="section-head"><div><div class="eyebrow">Товары линии</div><h2 class="section-title">Рекомендуемый старт</h2></div><a class="text-link" href="#catalog">Весь каталог →</a></div><div class="product-grid">${curated.map(renderProductCard).join("")}</div></div></section></main>`;
  }

  function renderNewsletter() {
    const body = state.newsletterSuccess
      ? `<div class="form-success" style="margin-bottom:22px">Подписка оформлена внутри демонстрационного прототипа.</div><h2>Спасибо за интерес к Academy Shop</h2><p>Мы показали полный success-state. Реальная отправка данных не выполнялась.</p><div class="button-row"><a class="button" href="#home">На главную</a><a class="button button--outline" href="#blog">Читать блог</a></div>`
      : `<form data-form="newsletter"><div class="form-grid"><div class="form-field"><label for="newsletter-name">Имя</label><input class="input" id="newsletter-name" name="name" required></div><div class="form-field"><label for="newsletter-email">Электронная почта</label><input class="input" id="newsletter-email" name="email" type="email" required></div><label class="check-row form-field--full"><input type="checkbox" name="consent" required><span>Согласен получать материалы и принимаю условия демонстрационного прототипа.</span></label></div><button class="button button--wide" style="margin-top:22px" type="submit">Подписаться</button></form>`;
    return `<main id="main-content" class="page">${pageHead("Рассылки Academy Shop", "Новые формулы, уход и сервис — в одном письме", [{ label: "Рассылки" }])}<div class="auth-wrap container"><section class="form-card"><div class="eyebrow">Academie Letter</div>${body}</section></div></main>`;
  }

  function renderReview(route) {
    const product = productById(route.param);
    const body = state.reviewSuccess
      ? `<div class="form-success" style="margin-bottom:22px">Отзыв принят и сохранён только внутри прототипа.</div><h2>Спасибо за обратную связь</h2><p>Оценка: 5 из 5. После демонстрационной модерации отзыв вернулся бы в карточку товара.</p><a class="button" href="#product/${product.id}">Вернуться к товару</a>`
      : `<form data-form="review"><input type="hidden" name="product" value="${product.id}"><div class="form-grid"><div class="form-field form-field--full"><label>Оценка</label><div class="review-stars" aria-label="Оценка 5 из 5">★ ★ ★ ★ ★</div></div><div class="form-field"><label for="review-name">Имя</label><input class="input" id="review-name" name="name" required></div><div class="form-field"><label for="review-email">Электронная почта</label><input class="input" id="review-email" name="email" type="email" required></div><div class="form-field form-field--full"><label for="review-copy">Отзыв</label><textarea class="textarea" id="review-copy" name="review" required>Комфортная текстура и заметное увлажнение. Средство хорошо подошло для ежедневного ухода.</textarea></div></div><div class="button-row" style="margin-top:22px"><button class="button" type="submit">Отправить отзыв</button><a class="button button--outline" href="#product/${product.id}">Отменить</a></div></form>`;
    return `<main id="main-content" class="page">${pageHead("Отзыв о товаре", product.shortName, [{ label: "Каталог", href: "#catalog" }, { label: product.shortName, href: `#product/${product.id}` }, { label: "Отзыв" }])}<div class="review-layout container"><aside class="review-product"><img src="${product.image}" alt="${escapeHtml(product.shortName)}"><span class="eyebrow">${escapeHtml(product.line)}</span><h2>${escapeHtml(product.shortName)}</h2></aside><section class="form-card">${body}</section></div></main>`;
  }

  function renderProduct(route) {
    const product = productById(route.param);
    const images = [product.image, product.alternateImage, product.image];
    const tabs = {
      description: ["Описание", product.description],
      usage: ["Применение", product.usage],
      reviews: ["Отзывы", product.rating === "Нет отзывов" ? "Отзывов пока нет. Станьте первым покупателем, который поделится впечатлением." : "Покупатели отмечают комфортную текстуру и понятный способ применения."],
      composition: ["Состав", product.composition],
    };
    const activeTab = tabs[state.productTab] || tabs.description;
    const reviewAction = state.productTab === "reviews" ? `<a class="button button--outline" href="#review/${product.id}">Оставить отзыв</a>` : "";
    return `<main id="main-content" class="page">${pageHead(product.shortName, "", [{ label: "Каталог", href: "#catalog" }, { label: product.type, href: `#catalog/type/${product.typeCode}` }, { label: product.shortName }])}<div class="product-detail container"><div class="product-thumbs">${images.map((image, index) => `<button class="thumb-button ${state.galleryIndex === index ? "is-active" : ""}" type="button" data-action="gallery" data-index="${index}" aria-label="Изображение ${index + 1}"><img src="${image}" alt=""></button>`).join("")}</div><div class="product-main-image"><img src="${images[state.galleryIndex] || product.image}" alt="${escapeHtml(product.shortName)}"></div><section class="product-info"><div class="product-info__line">${escapeHtml(product.line)} • ${escapeHtml(product.type)}</div><h1>${escapeHtml(product.name)}</h1><div class="product-rating">☆ ${escapeHtml(product.rating)} • Артикул: AS-${product.id.toUpperCase()}</div><div class="price-row"><span class="product-price">${money(product.price)}</span><span class="old-price">${money(product.oldPrice)}</span></div><p class="product-description">${escapeHtml(product.description)}</p><div class="purchase-row"><div class="quantity" aria-label="Количество"><button type="button" data-action="product-quantity" data-delta="-1" aria-label="Уменьшить количество" ${state.productQuantity <= 1 ? "disabled" : ""}>−</button><output aria-live="polite">${state.productQuantity}</output><button type="button" data-action="product-quantity" data-delta="1" aria-label="Увеличить количество" ${state.productQuantity >= 9 ? "disabled" : ""}>＋</button></div><button class="button" type="button" data-action="add-product" data-product="${product.id}">Добавить в корзину</button></div><button class="button button--outline button--wide" type="button" data-action="consult" data-product="${product.id}">Получить консультацию</button><div class="delivery-note"><strong>Доставка:</strong> СДЭК — 650 ₽, бесплатно при заказе от 8 000 ₽. Стоимость уточняется в корзине.</div></section></div><section class="product-tabs container"><div class="tab-list" role="tablist">${Object.entries(tabs).map(([id, [label]]) => `<button class="tab-button ${state.productTab === id ? "is-active" : ""}" type="button" role="tab" data-action="product-tab" data-tab="${id}" aria-selected="${state.productTab === id}">${label}</button>`).join("")}</div><div class="tab-panel" role="tabpanel"><h3>${activeTab[0]}</h3><p>${escapeHtml(activeTab[1])}</p>${reviewAction}</div></section></main>`;
  }

  function renderSearch() {
    const query = state.search.trim().toLowerCase();
    const results = query
      ? PRODUCTS.filter((product) => [product.name, product.type, product.line, ...product.skin].join(" ").toLowerCase().includes(query))
      : PRODUCTS;
    return `<main id="main-content" class="page">${pageHead("Результаты поиска", state.search ? `По запросу «${state.search}»` : "Введите название товара, линии или задачи кожи", [{ label: "Поиск" }])}<section class="section" style="padding-top:20px"><div class="container"><form class="search-form" data-form="search" role="search" style="max-width:720px;margin-bottom:32px"><input name="query" type="search" value="${escapeHtml(state.search)}" placeholder="Например, крем для обезвоженной кожи" aria-label="Поиск по каталогу"><button type="submit" aria-label="Найти">⌕</button></form>${results.length ? `<div class="catalog-tools"><span class="catalog-count">Найдено: ${results.length}</span></div><div class="product-grid">${results.map(renderProductCard).join("")}</div>` : `<div class="empty-state"><div><span class="empty-state__icon">⌕</span><h2>По вашему запросу ничего нет</h2><p>Попробуйте «крем», «сыворотка» или «Derm Acte».</p><a class="button" href="#catalog">Открыть каталог</a></div></div>`}</div></section></main>`;
  }

  function renderOrderSummary(options = {}) {
    const items = options.items || cartItems();
    const subtotal = options.subtotal ?? cartSubtotal();
    const discount = options.discount ?? promoDiscount();
    const delivery = options.delivery ?? deliveryCost();
    const total = subtotal - discount + delivery;
    return `<aside class="summary-card" aria-label="Состав заказа"><h2>Ваш заказ</h2>${items.map((item) => `<div class="summary-line"><span>${escapeHtml(item.product.shortName)} × ${item.quantity}</span><strong>${money(item.product.price * item.quantity)}</strong></div>`).join("")}<div class="summary-line"><span>Товары</span><strong>${money(subtotal)}</strong></div>${discount ? `<div class="summary-line"><span>Скидка</span><strong>−${money(discount)}</strong></div>` : ""}<div class="summary-line"><span>Доставка</span><strong>${delivery ? money(delivery) : "Бесплатно"}</strong></div><div class="summary-total"><span>Итого</span><strong>${money(total)}</strong></div>${options.button || ""}</aside>`;
  }

  function renderCart() {
    const items = cartItems();
    if (!items.length) {
      return `<main id="main-content" class="page">${pageHead("Корзина", "", [{ label: "Корзина" }])}<div class="container" style="padding-bottom:90px"><div class="empty-state"><div><span class="empty-state__icon" aria-hidden="true">⌑</span><h2>В корзине пока нет товаров</h2><p>Подберите уход по типу продукта, линии или задаче кожи.</p><a class="button" href="#catalog">Перейти в каталог</a></div></div></main>`;
    }
    const freeLeft = Math.max(0, 8000 - (cartSubtotal() - promoDiscount()));
    return `<main id="main-content" class="page">${pageHead("Корзина", `${cartCount()} ${cartCount() === 1 ? "товар" : "товара"}`, [{ label: "Корзина" }])}<div class="cart-layout container"><section><div class="cart-list">${items.map(({ product, quantity }) => `<article class="cart-item"><a class="cart-item__image" href="#product/${product.id}"><img src="${product.image}" alt="${escapeHtml(product.shortName)}"></a><div><h2 class="cart-item__title"><a href="#product/${product.id}">${escapeHtml(product.name)}</a></h2><div class="cart-item__meta">${escapeHtml(product.line)} • ${money(product.price)} за шт.</div></div><div class="quantity" aria-label="Количество ${escapeHtml(product.shortName)}"><button type="button" data-action="cart-quantity" data-product="${product.id}" data-delta="-1" aria-label="Уменьшить количество">−</button><output>${quantity}</output><button type="button" data-action="cart-quantity" data-product="${product.id}" data-delta="1" aria-label="Увеличить количество">+</button></div><div class="cart-item__total">${money(product.price * quantity)}</div><button class="remove-button" type="button" data-action="remove-cart" data-product="${product.id}" aria-label="Удалить ${escapeHtml(product.shortName)}">×</button></article>`).join("")}</div><div class="promo-box"><h2 style="font-size:12px;text-transform:uppercase">Промокод</h2><form class="promo-form" data-form="promo"><input class="input" name="promo" value="${escapeHtml(state.promo)}" placeholder="Введите промокод" aria-label="Промокод"><button class="button button--dark" type="submit">Применить</button></form>${state.promoError ? `<p class="form-error">${escapeHtml(state.promoError)}</p>` : state.promo ? `<p class="form-success" style="margin-bottom:0">Промокод применён: скидка 7%</p>` : ""}</div></section>${renderOrderSummary({ button: `<p class="form-note">${freeLeft ? `До бесплатной доставки СДЭК осталось ${money(freeLeft)}.` : "Доступна бесплатная доставка СДЭК."}</p><a class="button button--wide" href="#checkout">Перейти к оформлению</a>` })}</div></main>`;
  }

  function checkoutSteps() {
    return `<div class="checkout-steps" aria-label="Шаги оформления"><div class="checkout-step ${state.checkoutStep === 1 ? "is-active" : state.checkoutStep > 1 ? "is-done" : ""}">1. Контакты</div><div class="checkout-step ${state.checkoutStep === 2 ? "is-active" : state.checkoutStep > 2 ? "is-done" : ""}">2. Доставка</div><div class="checkout-step ${state.checkoutStep === 3 ? "is-active" : ""}">3. Оплата</div></div>`;
  }

  function checkoutField(name, label, type = "text", extra = {}) {
    const value = state.checkoutData[name] || "";
    const error = state.checkoutErrors[name] || "";
    return `<div class="form-field ${extra.full ? "form-field--full" : ""}"><label for="checkout-${name}">${label}</label><input class="input" id="checkout-${name}" name="${name}" type="${type}" value="${escapeHtml(value)}" ${extra.placeholder ? `placeholder="${escapeHtml(extra.placeholder)}"` : ""} aria-invalid="${Boolean(error)}">${error ? `<span class="field-error">${escapeHtml(error)}</span>` : ""}</div>`;
  }

  function renderCheckout() {
    if (!cartItems().length) return renderCart();
    let content = "";
    if (state.checkoutStep === 1) {
      content = `<div class="form-card"><h2>Контактные данные</h2><form data-form="checkout-contacts"><div class="form-grid">${checkoutField("name", "Имя и фамилия", "text", { placeholder: "Александр Кирилов" })}${checkoutField("phone", "Телефон", "tel", { placeholder: "+7 900 000-00-00" })}${checkoutField("email", "Электронная почта", "email", { placeholder: "mail@example.ru" })}${checkoutField("city", "Город")}${checkoutField("address", "Адрес доставки", "text", { full: true, placeholder: "Улица, дом, квартира" })}</div><div class="button-row" style="margin-top:24px"><button class="button" type="submit">Продолжить</button><a class="button button--ghost" href="#cart">Вернуться в корзину</a></div></form></div>`;
    } else if (state.checkoutStep === 2) {
      content = `<div class="form-card"><h2>Выберите доставку</h2><div class="choice-grid">${[
        ["cdek", "СДЭК", "650 ₽", "Бесплатно от 8 000 ₽. Получение в удобном пункте выдачи."],
        ["post", "Почта России", "850 ₽", "100% предоплата. Бесплатно от 12 000 ₽."],
        ["ems", "Курьер EMS", "850 ₽", "100% предоплата. Доставка курьером по России."],
      ].map(([id, title, price, copy]) => `<label class="choice-card"><input type="radio" name="delivery" data-delivery value="${id}" ${state.delivery === id ? "checked" : ""}><strong>${title}</strong><span>${price}</span><span>${copy}</span></label>`).join("")}</div><div class="button-row" style="margin-top:24px"><button class="button" type="button" data-action="checkout-to-payment">Продолжить к оплате</button><button class="button button--ghost" type="button" data-action="checkout-back">Назад</button></div></div>`;
    } else {
      content = `<div class="form-card"><h2>Способ оплаты</h2><form data-form="checkout-payment"><div class="choice-grid">${[
        ["card", "Банковская карта", "VISA, MasterCard, Maestro и МИР"],
        ["wallet", "Электронный кошелёк", "Демонстрационный способ оплаты"],
        ["manager", "После подтверждения", "Менеджер уточнит доступный способ"],
      ].map(([id, title, copy]) => `<label class="choice-card"><input type="radio" name="payment" data-payment value="${id}" ${state.payment === id ? "checked" : ""}><strong>${title}</strong><span>${copy}</span></label>`).join("")}</div><label class="check-row" style="margin-top:24px"><input type="checkbox" data-consent ${state.consent ? "checked" : ""}><span>Я согласен с обработкой данных и условиями оформления демонстрационного заказа.</span></label>${state.checkoutErrors.consent ? `<p class="form-error">${escapeHtml(state.checkoutErrors.consent)}</p>` : ""}<div class="button-row" style="margin-top:24px"><button class="button" type="submit">Подтвердить заказ</button><button class="button button--ghost" type="button" data-action="checkout-back">Назад</button></div></form></div>`;
    }
    return `<main id="main-content" class="page">${pageHead("Оформление заказа", "Три понятных шага без перехода на внешний сервис", [{ label: "Корзина", href: "#cart" }, { label: "Оформление заказа" }])}<div class="checkout-layout container"><section>${checkoutSteps()}${content}</section>${renderOrderSummary()}</div></main>`;
  }

  function renderSuccess() {
    const order = state.lastOrder;
    if (!order) return `<main id="main-content" class="page">${pageHead("Заказ не найден", "Сначала оформите демонстрационный заказ.")}<div class="container" style="padding-bottom:80px"><a class="button" href="#catalog">Перейти в каталог</a></div></main>`;
    const items = order.items.map((item) => ({ product: productById(item.id), quantity: item.quantity }));
    return `<main id="main-content" class="page">${pageHead("Заказ принят", "Подтверждение демонстрационного заказа", [{ label: "Заказ принят" }])}<div class="checkout-layout container"><section class="form-card"><div class="eyebrow">Спасибо за заказ</div><h2 style="font-size:32px">Номер ${escapeHtml(order.number)}</h2><p>Мы сохранили заказ локально в прототипе. Реальная оплата и отправка данных не выполнялись.</p><div class="form-success">Статус: заказ создан и готов к демонстрации дальнейшего пути.</div><div class="button-row" style="margin-top:26px"><a class="button" href="#orders">Посмотреть в кабинете</a><a class="button button--outline" href="#catalog">Продолжить покупки</a></div></section>${renderOrderSummary({ items, subtotal: order.subtotal, discount: order.discount, delivery: order.delivery })}</div></main>`;
  }

  function renderDelivery() {
    return `<main id="main-content" class="page">${pageHead("Доставка и оплата", "Условия приведены по публичной странице Academy Shop", [{ label: "Доставка и оплата" }])}<section class="section" style="padding-top:18px"><div class="container"><div class="delivery-table-wrap"><table class="delivery-table"><thead><tr><th>Способ</th><th>Стоимость</th><th>Бесплатная доставка</th><th>Условия</th></tr></thead><tbody><tr><td>СДЭК</td><td>650 ₽</td><td>От 8 000 ₽</td><td>До удобного пункта выдачи</td></tr><tr><td>Почта России</td><td>850 ₽</td><td>От 12 000 ₽</td><td>100% предоплата</td></tr><tr><td>Курьер EMS</td><td>850 ₽</td><td>Не указана</td><td>100% предоплата</td></tr></tbody></table></div><div class="section-head"><div><div class="eyebrow">Оплата</div><h2 class="section-title">Доступные способы</h2></div></div><div class="payment-grid"><article class="payment-card"><h3>Банковские карты</h3><p>VISA, VISA Electron, MasterCard, Maestro и МИР.</p></article><article class="payment-card"><h3>Электронная оплата</h3><p>Способ выбирается на шаге оплаты демонстрационного checkout.</p></article><article class="payment-card"><h3>Возврат средств</h3><p>При отсутствии товара возврат выполняется в течение трёх рабочих дней.</p></article></div><div class="button-row" style="margin-top:34px"><a class="button" href="#catalog">Перейти в каталог</a><a class="button button--outline" href="#faq">Задать вопрос</a></div></div></section></main>`;
  }

  function renderContacts() {
    return `<main id="main-content" class="page">${pageHead("Контакты", "Свяжитесь с магазином или оставьте сообщение в демонстрационной форме", [{ label: "Контакты" }])}<div class="content-sidebar-layout container"><section class="form-card"><h2>Написать сообщение</h2>${state.contactSuccess ? `<div class="form-success">Сообщение принято в прототипе. Данные никуда не отправлялись.</div><button class="button button--outline" style="margin-top:20px" type="button" data-action="contact-again">Отправить ещё одно</button>` : `<form data-form="contact"><div class="form-grid"><div class="form-field"><label for="contact-name">Имя</label><input class="input" id="contact-name" name="name" required></div><div class="form-field"><label for="contact-phone">Телефон</label><input class="input" id="contact-phone" name="phone" type="tel" required></div><div class="form-field form-field--full"><label for="contact-message">Сообщение</label><textarea class="textarea" id="contact-message" name="message" required></textarea></div></div><button class="button" style="margin-top:22px" type="submit">Отправить сообщение</button></form>`}</section><aside class="side-card"><h2>Связаться напрямую</h2><p><strong>WhatsApp</strong><br><a class="text-link" href="https://wa.me/79035095535" target="_blank" rel="noreferrer">+7 903 509-55-35 →</a></p><p class="form-note">Физический адрес и электронная почта не добавлены, потому что они не подтверждены предоставленными публичными материалами.</p></aside></div></main>`;
  }

  function renderAbout() {
    return `<main id="main-content" class="page">${pageHead("О магазине", "Профессиональная косметика Académie для домашнего ухода", [{ label: "О магазине" }])}<section class="section" style="padding-top:20px"><div class="container"><div class="case-summary-grid"><article class="case-summary-card"><div class="eyebrow">Ассортимент</div><h2>Профессиональный уход</h2><p>Линии для разных типов и состояний кожи, а также продукты для последовательных программ ухода.</p></article><article class="case-summary-card"><div class="eyebrow">Подбор</div><h2>Понятная навигация</h2><p>Каталог объединяет тип продукта, профессиональную линию и пользовательскую задачу кожи.</p></article><article class="case-summary-card"><div class="eyebrow">Сервис</div><h2>Доставка по России</h2><p>В прототипе сравниваются СДЭК, Почта России и EMS с публичными условиями магазина.</p></article></div><div class="article-body" style="padding-top:48px"><h2>Концепция Académie</h2><p>Académie Scientifique de Beauté — французский бренд профессиональной косметики. Публичный сайт объединяет продукты для домашнего и профессионального ухода, линии по состоянию кожи и консультационный сценарий.</p><p>В этой портфельной версии интерфейс переработан как продуктовый прототип: сохранены ассортиментная логика, фирменный красно-чёрный визуальный язык и факты доставки, но действия выполняются локально и не создают реальный заказ.</p></div></div></section></main>`;
  }

  function renderBlog() {
    const articles = [
      ["22.04.2021", "Бесплатная доставка СДЭК по России", "Как работает бесплатный порог и когда он применяется."],
      ["10.04.2021", "Academie: бережный подход к возрастной коже", "Как построить последовательный домашний уход."],
      ["21.08.2020", "Косметика по уходу за лицом для мужчин", "Основные категории и принципы подбора средств."],
    ];
    return `<main id="main-content" class="page">${pageHead("Блог", "Материалы об уходе и сервисе магазина", [{ label: "Блог" }])}<section class="section" style="padding-top:18px"><div class="container"><div class="section-head"><span></span><a class="button button--outline" href="#blog-archive">Открыть архив</a></div><div class="article-grid">${articles.map(([date, title, copy], index) => `<article class="article-card"><span class="article-card__date">${date}</span><h3>${title}</h3><p>${copy}</p><a class="text-link" href="#article/${index + 1}">Читать →</a></article>`).join("")}</div></div></section></main>`;
  }

  function renderBlogArchive() {
    const articles = [
      ["26.07.2021", "Подарок к заказу", "Как собрать уход и получить дополнительный продукт."],
      ["22.04.2021", "Бесплатная доставка", "Условия СДЭК и пороги бесплатного получения."],
      ["10.04.2021", "Уход за возрастной кожей", "Последовательность домашнего anti-age протокола."],
      ["13.03.2021", "Комплексный уход", "Как сочетать очищение, сыворотку и крем."],
      ["06.02.2021", "Как читать состав", "На что смотреть в карточке профессионального продукта."],
      ["21.08.2020", "Academie Men", "Базовый уход за кожей лица для мужчин."],
    ];
    return `<main id="main-content" class="page">${pageHead("Архив материалов", "Статьи о подборе ухода, продукте и сервисе магазина", [{ label: "Блог", href: "#blog" }, { label: "Архив" }])}<section class="section" style="padding-top:18px"><div class="article-grid container">${articles.map(([date, title, copy], index) => `<article class="article-card"><span class="article-card__date">${date}</span><h3>${title}</h3><p>${copy}</p><a class="text-link" href="#article/${(index % 3) + 1}">Читать →</a></article>`).join("")}</div></section></main>`;
  }

  function renderArticle(route) {
    const articleNumber = route.param || "1";
    const title = articleNumber === "1" ? "Бесплатная доставка СДЭК по России" : articleNumber === "2" ? "Бережный подход к возрастной коже" : "Уход за лицом для мужчин";
    return `<main id="main-content" class="page">${pageHead(title, "Редакционный материал прототипа", [{ label: "Блог", href: "#blog" }, { label: title }])}<article class="article-body container"><p>Профессиональный уход начинается не с количества средств, а с понимания задачи кожи и последовательности применения. Каталог помогает сузить выбор по типу продукта, линии и ожидаемому сценарию.</p><h2>С чего начать</h2><p>Определите основную задачу, затем выберите подходящий тип продукта. В карточке товара проверьте применение, состав, стоимость и условия доставки. Если выбор остаётся сложным, воспользуйтесь консультацией.</p><h2>Как проверить заказ</h2><p>Перед оформлением проверьте количество, промокод и прогресс до бесплатной доставки. На этапе checkout сравните способы получения и условия предоплаты.</p><div class="button-row"><a class="button" href="#catalog">Подобрать уход</a><a class="button button--outline" href="#blog">Вернуться в блог</a></div></article></main>`;
  }

  function renderFaq() {
    const allOpen = state.faqOpen.length === FAQS.length;
    return `<main id="main-content" class="page">${pageHead("Часто задаваемые вопросы", "Подбор, оформление, доставка и личный кабинет", [{ label: "Вопросы и ответы" }])}<section class="section" style="padding-top:12px"><div class="container"><div class="section-head"><span></span><button class="text-link" type="button" data-action="faq-all">${allOpen ? "Закрыть все" : "Раскрыть все"}</button></div><div class="faq-list">${FAQS.map(([question, answer], index) => { const open = state.faqOpen.includes(index); return `<article class="faq-item"><h2 style="margin:0"><button class="faq-question" type="button" data-action="faq-toggle" data-index="${index}" aria-expanded="${open}"><span>${question}</span><span aria-hidden="true">${open ? "−" : "+"}</span></button></h2>${open ? `<div class="faq-answer">${answer}</div>` : ""}</article>`; }).join("")}</div></div></section></main>`;
  }

  function renderAuth(route) {
    const register = route.name === "register";
    const forgot = route.name === "forgot";
    const title = register ? "Регистрация" : forgot ? "Восстановление пароля" : "Вход в личный кабинет";
    const formName = register ? "register" : forgot ? "forgot" : "login";
    return `<main id="main-content" class="page">${pageHead(title, "Все данные остаются только внутри локального прототипа", [{ label: title }])}<div class="auth-wrap container"><section class="form-card"><form data-form="${formName}"><div class="form-grid">${register ? `<div class="form-field form-field--full"><label for="auth-name">Имя</label><input class="input" id="auth-name" name="name" required></div>` : ""}<div class="form-field form-field--full"><label for="auth-email">Электронная почта</label><input class="input" id="auth-email" name="email" type="email" required></div>${forgot ? "" : `<div class="form-field form-field--full"><label for="auth-password">Пароль</label><input class="input" id="auth-password" name="password" type="password" minlength="4" required></div>`}${register ? `<label class="check-row form-field--full"><input type="checkbox" name="consent" required><span>Согласен с обработкой данных внутри демонстрационного прототипа.</span></label>` : ""}</div><button class="button button--wide" style="margin-top:22px" type="submit">${register ? "Создать аккаунт" : forgot ? "Получить инструкцию" : "Войти"}</button></form><div class="auth-links">${register ? `<a href="#login">Уже есть аккаунт</a>` : `<a href="#register">Создать аккаунт</a>`}${forgot ? `<a href="#login">Вернуться ко входу</a>` : `<a href="#forgot">Забыли пароль?</a>`}</div></section></div></main>`;
  }

  function accountNav(active) {
    return `<nav class="account-nav" aria-label="Личный кабинет"><a class="${active === "account" ? "is-active" : ""}" href="#account">Обзор</a><a class="${active === "orders" ? "is-active" : ""}" href="#orders">Мои заказы</a><a class="${active === "addresses" ? "is-active" : ""}" href="#addresses">Адреса доставки</a><button class="button button--dark" style="margin:16px" type="button" data-action="logout">Выйти</button></nav>`;
  }

  function renderAccount(route) {
    if (!state.auth) return renderAuth({ name: "login" });
    let body = "";
    if (route.name === "addresses") {
      body = `<section><div class="section-head"><div><div class="eyebrow">Сохранённые данные</div><h2 class="section-title">Адреса доставки</h2></div><button class="button" type="button" data-action="open-address">Добавить адрес</button></div><div class="address-grid">${state.addresses.map((address) => `<article class="address-card"><span class="status-pill">Сохранён</span><h3 style="margin-top:18px">${escapeHtml(address.title)}</h3><p>${escapeHtml(address.city)}, ${escapeHtml(address.street)}${address.flat ? `, кв. ${escapeHtml(address.flat)}` : ""}</p><div class="address-card__actions"><button class="plain-button" type="button" data-action="edit-address" data-address="${address.id}">Изменить</button><button class="plain-button" type="button" data-action="delete-address" data-address="${address.id}">Удалить</button></div></article>`).join("")}<button class="address-card" style="font:inherit;cursor:pointer" type="button" data-action="open-address"><span style="font-size:36px;color:var(--red)">＋</span><h3>Добавить адрес</h3><p>Открыть форму нового адреса</p></button></div></section>`;
    } else if (route.name === "orders") {
      const order = state.lastOrder;
      body = `<section><div class="eyebrow">История покупок</div><h2 class="section-title" style="margin-bottom:28px">Мои заказы</h2>${order ? `<div class="order-grid"><article class="order-card"><span class="status-pill">Принят</span><h3 style="margin-top:18px">Заказ ${escapeHtml(order.number)}</h3><p>${order.items.reduce((sum, item) => sum + item.quantity, 0)} товара • ${money(order.total)}</p><div class="address-card__actions"><a class="text-link" href="#success">Подробнее →</a><button class="plain-button" type="button" data-action="repeat-order">Повторить заказ</button></div></article></div>` : `<div class="empty-state"><div><h2>Заказов пока нет</h2><p>Соберите демонстрационный заказ, чтобы проверить этот сценарий.</p><a class="button" href="#catalog">Перейти в каталог</a></div></div>`}</section>`;
    } else {
      body = `<section><div class="eyebrow">Личный кабинет</div><h2 class="section-title" style="margin-bottom:28px">Здравствуйте, Александр</h2>${state.profileSaved ? `<div class="form-success" style="margin-bottom:18px">Изменения профиля сохранены.</div>` : ""}<div class="form-card"><h2>Профиль</h2><form data-form="profile"><div class="form-grid"><div class="form-field"><label for="profile-name">Имя</label><input class="input" id="profile-name" name="name" value="Александр"></div><div class="form-field"><label for="profile-phone">Телефон</label><input class="input" id="profile-phone" name="phone" value="+7 900 000-00-00"></div><div class="form-field form-field--full"><label for="profile-email">Электронная почта</label><input class="input" id="profile-email" name="email" value="example@mail.ru"></div></div><button class="button" style="margin-top:22px" type="submit">Сохранить изменения</button></form></div></section>`;
    }
    return `<main id="main-content" class="page">${pageHead(ROUTE_TITLES[route.name] || "Личный кабинет", "", [{ label: "Личный кабинет" }])}<div class="account-layout container">${body}${accountNav(route.name)}</div></main>`;
  }

  function caseNav(active) {
    return `<nav class="case-nav" aria-label="Навигация продуктового кейса"><div class="case-nav__inner container"><a class="${active === "journey" ? "is-active" : ""}" href="#journey">Пользовательский путь</a><a class="${active === "roadmap" ? "is-active" : ""}" href="#roadmap">Дорожная карта</a><a class="${active === "ui-kit" ? "is-active" : ""}" href="#ui-kit">Компоненты</a><a href="https://www.figma.com/design/8xKoi7aSgeEo21Nm7lpgMM" target="_blank" rel="noreferrer">Открыть Figma-файл</a></div></nav>`;
  }

  function caseHero(title, copy) {
    return `<section class="case-hero"><div class="case-hero__grid container"><div><div class="eyebrow" style="color:#d5a5a5">Продуктовый кейс Academy Shop</div><h1>${title}</h1><p>${copy}</p></div><div class="case-meta"><div class="case-meta__item"><span>Роль</span><strong>Product Manager</strong></div><div class="case-meta__item"><span>Владение решениями</span><strong>Продуктовые решения и приоритизация — Александр Кирилов</strong></div><div class="case-meta__item"><span>AI</span><strong>Ускорение аудита, прототипирования и производства</strong></div></div></div></section>`;
  }

  function renderJourney() {
    return `<main id="main-content" class="page">${caseHero("Пользовательский путь", "Путь построен вокруг задачи покупателя — найти профессиональный уход, понять условия и уверенно завершить заказ.")}${caseNav("journey")}<section class="section"><div class="container"><div class="section-head"><div><div class="eyebrow">Customer Journey Map</div><h2 class="section-title">Шесть этапов покупки</h2></div></div><div class="journey-grid">${JOURNEY.map((item) => `<article class="journey-card"><div class="journey-card__head"><div><span class="journey-card__step">${item.step}</span><h3>${item.title}</h3></div></div><dl><div class="journey-field"><dt>Цель</dt><dd>${item.goal}</dd></div><div class="journey-field"><dt>Действие</dt><dd>${item.action}</dd></div><div class="journey-field"><dt>Риск</dt><dd>${item.risk}</dd></div><div class="journey-field journey-field--decision"><dt>Product Decision</dt><dd>${item.decision}</dd></div><div class="journey-field journey-field--signal"><dt>Signal</dt><dd>${item.signal}</dd></div></dl></article>`).join("")}</div></div></section><section class="section section--warm"><div class="container"><div class="section-head"><div><div class="eyebrow">Связь с решением</div><h2 class="section-title">Что изменено в прототипе</h2></div></div><div class="case-summary-grid"><article class="case-summary-card"><h3>Фильтры</h3><p>Отдельные плюсики, реальные чекбоксы, выбранные chips и общий сброс.</p></article><article class="case-summary-card"><h3>Корзина</h3><p>Рабочее количество, удаление, промокод и прогресс бесплатной доставки.</p></article><article class="case-summary-card"><h3>Оформление</h3><p>Три шага, валидация и сравнение способов доставки до оплаты.</p></article></div></div></section></main>`;
  }

  function renderRoadmap() {
    return `<main id="main-content" class="page">${caseHero("Продуктовая дорожная карта", "Roadmap описывает самостоятельный план развития продукта: от исследования и приоритизации до запуска и последующих итераций.")}${caseNav("roadmap")}<section class="section"><div class="container"><div class="section-head"><div><div class="eyebrow">12 недель</div><h2 class="section-title">От исследования к итерациям</h2></div></div><div class="roadmap-track">${ROADMAP.map((phase) => `<article class="roadmap-phase ${phase.featured ? "roadmap-phase--mvp" : ""}"><span class="roadmap-phase__number">${phase.number}</span><h3>${phase.phase}</h3><span class="roadmap-period">${phase.period}</span><span class="roadmap-label">Scope</span><p>${phase.scope}</p><span class="roadmap-label">Решение Product Manager</span><p>${phase.decision}</p><span class="roadmap-label">Артефакт</span><p>${phase.result}</p><span class="roadmap-label">Критерий выхода</span><p>${phase.exit}</p></article>`).join("")}</div></div></section><section class="section section--warm"><div class="container"><div class="section-head"><div><div class="eyebrow">План измерения</div><h2 class="section-title">KPI framework</h2></div></div><div class="kpi-grid"><article class="kpi-card"><span class="kpi-card__label">North Star</span><h3>Успешно оплаченные и выполненные заказы</h3><p>Определение метрики, а не заявление о фактическом uplift.</p></article><article class="kpi-card"><span class="kpi-card__label">Воронка</span><h3>Каталог → товар → корзина → checkout → оплата</h3><p>Ключевые события позволяют увидеть этап потери пользователя.</p></article><article class="kpi-card"><span class="kpi-card__label">Guardrails</span><h3>Ошибки оплаты, отмены, возвраты и обращения</h3><p>Рост конверсии не должен ухудшать качество заказа и сервиса.</p></article></div></div></section></main>`;
  }

  function renderUiKit() {
    return `<main id="main-content" class="page">${caseHero("Компоненты интерфейса", "Рабочие варианты кнопок, полей, фильтров, количества и карточек — те же компоненты используются в сайте.")}${caseNav("ui-kit")}<section class="section"><div class="container"><div class="ui-kit-section"><div class="eyebrow">Кнопки</div><h2>Состояния и иерархия</h2><div class="ui-kit-row"><button class="button" type="button" data-action="demo-toast" data-message="Основное действие работает">Основное действие</button><button class="button button--dark" type="button" data-action="demo-toast" data-message="Тёмная кнопка работает">Тёмная кнопка</button><button class="button button--outline" type="button" data-action="demo-toast" data-message="Контурная кнопка работает">Контурная кнопка</button><button class="button" type="button" disabled>Недоступно</button></div></div><div class="ui-kit-section"><div class="eyebrow">Поля</div><h2>Формы</h2><div class="form-grid" style="max-width:760px"><div class="form-field"><label for="kit-input">Обычное поле</label><input class="input" id="kit-input" placeholder="Введите значение"></div><div class="form-field"><label for="kit-select">Список</label><select class="select" id="kit-select"><option>Первый вариант</option><option>Второй вариант</option></select></div><div class="form-field form-field--full"><label for="kit-error">Поле с ошибкой</label><input class="input" id="kit-error" aria-invalid="true" value="Неверное значение"><span class="field-error">Проверьте введённые данные</span></div></div></div><div class="ui-kit-section"><div class="eyebrow">Фильтр</div><h2>Аккордеон</h2><div style="max-width:420px">${renderFilterPanel()}</div></div><div class="ui-kit-section"><div class="eyebrow">Карточка товара</div><h2>Действия</h2><div style="max-width:310px">${renderProductCard(PRODUCTS[0])}</div></div></div></section></main>`;
  }

  function renderNotFound() {
    return `<main id="main-content" class="page">${pageHead("Страница не найдена", "Проверьте адрес или вернитесь в каталог", [{ label: "404" }])}<div class="container" style="padding-bottom:90px"><div class="button-row"><a class="button" href="#home">На главную</a><a class="button button--outline" href="#catalog">В каталог</a></div></div></main>`;
  }

  function renderModal() {
    if (!state.modal) {
      modalRoot.innerHTML = "";
      document.body.classList.remove("modal-open");
      return;
    }
    document.body.classList.add("modal-open");
    const modal = state.modal;
    if (modal.type === "quick") {
      const product = productById(modal.productId);
      modalRoot.innerHTML = `<div class="modal-backdrop" role="presentation"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="quick-title"><button class="modal-close" type="button" data-action="close-modal" aria-label="Закрыть">×</button><div class="quick-view"><div class="quick-view__image"><img src="${product.image}" alt="${escapeHtml(product.shortName)}"></div><div><div class="eyebrow">${escapeHtml(product.line)} • ${escapeHtml(product.type)}</div><h2 id="quick-title" style="font-size:30px;text-transform:uppercase">${escapeHtml(product.name)}</h2><div class="price-row"><span class="product-price">${money(product.price)}</span><span class="old-price">${money(product.oldPrice)}</span></div><p>${escapeHtml(product.description)}</p><div class="purchase-row"><div class="quantity"><button type="button" data-action="modal-quantity" data-delta="-1" aria-label="Уменьшить количество">−</button><output>${state.modalQuantity}</output><button type="button" data-action="modal-quantity" data-delta="1" aria-label="Увеличить количество">+</button></div><button class="button" type="button" data-action="add-modal" data-product="${product.id}">Добавить в корзину</button></div><a class="text-link" href="#product/${product.id}">Полная карточка →</a></div></div></section></div>`;
      return;
    }
    if (modal.type === "consult") {
      const product = productById(modal.productId);
      modalRoot.innerHTML = `<div class="modal-backdrop"><section class="modal modal--small" role="dialog" aria-modal="true" aria-labelledby="consult-title"><button class="modal-close" type="button" data-action="close-modal" aria-label="Закрыть">×</button><div class="eyebrow">Консультация по товару</div><h2 id="consult-title">${escapeHtml(product.shortName)}</h2><form data-form="consult"><div class="form-grid"><div class="form-field form-field--full"><label for="consult-name">Имя</label><input class="input" id="consult-name" name="name" required></div><div class="form-field form-field--full"><label for="consult-phone">Телефон</label><input class="input" id="consult-phone" name="phone" type="tel" required></div><div class="form-field form-field--full"><label for="consult-question">Вопрос</label><textarea class="textarea" id="consult-question" name="question" required>Помогите понять, подходит ли этот товар моей коже.</textarea></div></div><button class="button button--wide" style="margin-top:22px" type="submit">Отправить запрос</button></form></section></div>`;
      return;
    }
    if (modal.type === "address") {
      const address = state.addresses.find((item) => item.id === modal.addressId) || { id: "", title: "Новый адрес", city: "", street: "", flat: "" };
      modalRoot.innerHTML = `<div class="modal-backdrop"><section class="modal modal--small" role="dialog" aria-modal="true" aria-labelledby="address-title"><button class="modal-close" type="button" data-action="close-modal" aria-label="Закрыть">×</button><div class="eyebrow">Личный кабинет</div><h2 id="address-title">${address.id ? "Изменить адрес" : "Добавить адрес"}</h2><form data-form="address"><input type="hidden" name="id" value="${escapeHtml(address.id)}"><div class="form-grid"><div class="form-field form-field--full"><label for="address-name">Название</label><input class="input" id="address-name" name="title" value="${escapeHtml(address.title)}" required></div><div class="form-field"><label for="address-city">Город</label><input class="input" id="address-city" name="city" value="${escapeHtml(address.city)}" required></div><div class="form-field"><label for="address-flat">Квартира</label><input class="input" id="address-flat" name="flat" value="${escapeHtml(address.flat)}"></div><div class="form-field form-field--full"><label for="address-street">Улица и дом</label><input class="input" id="address-street" name="street" value="${escapeHtml(address.street)}" required></div></div><button class="button" style="margin-top:22px" type="submit">Сохранить адрес</button></form></section></div>`;
      return;
    }
    if (modal.type === "delete-address") {
      modalRoot.innerHTML = `<div class="modal-backdrop"><section class="modal modal--small" role="dialog" aria-modal="true" aria-labelledby="delete-title"><button class="modal-close" type="button" data-action="close-modal" aria-label="Закрыть">×</button><div class="eyebrow">Подтверждение</div><h2 id="delete-title">Удалить адрес?</h2><p>Адрес будет удалён только из локального состояния прототипа.</p><div class="button-row"><button class="button" type="button" data-action="confirm-delete-address" data-address="${modal.addressId}">Удалить</button><button class="button button--ghost" type="button" data-action="close-modal">Отменить</button></div></section></div>`;
    }
  }

  function renderPage(route) {
    if (route.name === "home") return renderHome();
    if (["catalog", "popular", "complexes", "new", "discounts"].includes(route.name)) return renderCatalog(route);
    if (route.name === "lines") return renderLines();
    if (route.name === "line") return renderLine(route);
    if (route.name === "search") return renderSearch();
    if (route.name === "product") return renderProduct(route);
    if (route.name === "review") return renderReview(route);
    if (route.name === "cart") return renderCart();
    if (route.name === "checkout") return renderCheckout();
    if (route.name === "success") return renderSuccess();
    if (route.name === "delivery") return renderDelivery();
    if (route.name === "contacts") return renderContacts();
    if (route.name === "about") return renderAbout();
    if (route.name === "blog") return renderBlog();
    if (route.name === "blog-archive") return renderBlogArchive();
    if (route.name === "article") return renderArticle(route);
    if (route.name === "newsletter") return renderNewsletter();
    if (route.name === "faq") return renderFaq();
    if (["login", "register", "forgot"].includes(route.name)) return renderAuth(route);
    if (["account", "addresses", "orders"].includes(route.name)) return renderAccount(route);
    if (route.name === "journey") return renderJourney();
    if (route.name === "roadmap") return renderRoadmap();
    if (route.name === "ui-kit") return renderUiKit();
    return renderNotFound();
  }

  function runInteractionAudit() {
    const buttons = [...document.querySelectorAll("button")];
    const anchors = [...document.querySelectorAll("a")];
    const quantities = [...document.querySelectorAll(".quantity")];
    const deadButtons = buttons.filter((button) => button.type !== "submit" && !button.disabled && !button.dataset.action);
    const deadAnchors = anchors.filter((anchor) => !anchor.getAttribute("href"));
    const brokenQuantities = quantities.filter((control) => {
      const stepButtons = [...control.querySelectorAll("button")];
      return stepButtons.length !== 2
        || !stepButtons.some((button) => button.dataset.delta === "-1")
        || !stepButtons.some((button) => button.dataset.delta === "1");
    });
    const audit = {
      route: getRoute().name,
      buttons: buttons.length,
      links: anchors.length,
      deadButtons: deadButtons.map((button) => button.textContent.trim()),
      deadAnchors: deadAnchors.map((anchor) => anchor.textContent.trim()),
      brokenQuantities: brokenQuantities.length,
      language: document.documentElement.lang,
      passed: deadButtons.length === 0 && deadAnchors.length === 0 && brokenQuantities.length === 0 && document.documentElement.lang === "ru",
    };
    window.__ACADEMY_AUDIT__ = audit;
    return audit;
  }

  function render() {
    const route = getRoute();
    document.title = `${ROUTE_TITLES[route.name] || "Académie"} — Academy Shop`;
    app.innerHTML = `${renderHeader(route)}${renderPage(route)}${renderFooter()}`;
    renderModal();
    runInteractionAudit();
  }

  function changeRoute(hash) {
    const target = hash.startsWith("#") ? hash : `#${hash}`;
    if (location.hash === target) {
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      location.hash = target;
    }
  }

  function addToCart(productId, quantity) {
    state.cart[productId] = Math.min(9, (state.cart[productId] || 0) + Math.max(1, quantity));
    saveState();
    render();
    showToast("Товар добавлен в корзину");
  }

  function closeModal() {
    state.modal = null;
    state.modalQuantity = 1;
    renderModal();
  }

  function handleAction(button) {
    const action = button.dataset.action;
    if (!action) return;
    if (action === "toggle-mobile") {
      state.mobileMenu = !state.mobileMenu;
      state.megaMenu = "";
      render();
    } else if (action === "toggle-mega") {
      state.megaMenu = state.megaMenu === button.dataset.menu ? "" : button.dataset.menu;
      state.mobileMenu = false;
      render();
    } else if (action === "toggle-filter") {
      const group = button.dataset.group;
      state.openFilters = state.openFilters.includes(group) ? state.openFilters.filter((item) => item !== group) : [...state.openFilters, group];
      render();
    } else if (action === "remove-filter") {
      const group = button.dataset.group;
      state.filters[group] = state.filters[group].filter((value) => value !== button.dataset.value);
      state.catalogPage = 1;
      saveState();
      render();
    } else if (action === "reset-filters") {
      state.filters = { type: [], line: [], skin: [] };
      state.catalogPage = 1;
      saveState();
      render();
      showToast("Фильтры сброшены");
    } else if (action === "catalog-page") {
      state.catalogPage = Number(button.dataset.page) || 1;
      render();
      document.querySelector(".catalog-main")?.scrollIntoView({ block: "start", behavior: "smooth" });
    } else if (action === "open-product") {
      state.galleryIndex = 0;
      state.productTab = "description";
      state.productQuantity = 1;
      changeRoute(`#product/${button.dataset.product}`);
    } else if (action === "quick-view") {
      state.modal = { type: "quick", productId: button.dataset.product };
      state.modalQuantity = 1;
      renderModal();
    } else if (action === "close-modal") {
      closeModal();
    } else if (action === "add-card") {
      addToCart(button.dataset.product, 1);
    } else if (action === "product-quantity") {
      state.productQuantity = Math.min(9, Math.max(1, state.productQuantity + Number(button.dataset.delta)));
      render();
    } else if (action === "add-product") {
      addToCart(button.dataset.product, state.productQuantity);
    } else if (action === "gallery") {
      state.galleryIndex = Number(button.dataset.index) || 0;
      render();
    } else if (action === "product-tab") {
      state.productTab = button.dataset.tab;
      render();
    } else if (action === "consult") {
      state.modal = { type: "consult", productId: button.dataset.product };
      renderModal();
    } else if (action === "modal-quantity") {
      state.modalQuantity = Math.min(9, Math.max(1, state.modalQuantity + Number(button.dataset.delta)));
      renderModal();
    } else if (action === "add-modal") {
      const quantity = state.modalQuantity;
      const productId = button.dataset.product;
      closeModal();
      addToCart(productId, quantity);
    } else if (action === "cart-quantity") {
      const productId = button.dataset.product;
      state.cart[productId] = Math.min(9, Math.max(0, (state.cart[productId] || 0) + Number(button.dataset.delta)));
      if (!state.cart[productId]) delete state.cart[productId];
      saveState();
      render();
    } else if (action === "remove-cart") {
      delete state.cart[button.dataset.product];
      saveState();
      render();
      showToast("Товар удалён из корзины");
    } else if (action === "checkout-to-payment") {
      state.checkoutStep = 3;
      state.checkoutErrors = {};
      render();
    } else if (action === "checkout-back") {
      state.checkoutStep = Math.max(1, state.checkoutStep - 1);
      state.checkoutErrors = {};
      render();
    } else if (action === "faq-toggle") {
      const index = Number(button.dataset.index);
      state.faqOpen = state.faqOpen.includes(index) ? state.faqOpen.filter((item) => item !== index) : [...state.faqOpen, index];
      render();
    } else if (action === "faq-all") {
      state.faqOpen = state.faqOpen.length === FAQS.length ? [] : FAQS.map((_, index) => index);
      render();
    } else if (action === "contact-again") {
      state.contactSuccess = false;
      render();
    } else if (action === "logout") {
      state.auth = false;
      saveState();
      changeRoute("#home");
      showToast("Вы вышли из личного кабинета");
    } else if (action === "open-address") {
      state.modal = { type: "address", addressId: "" };
      renderModal();
    } else if (action === "edit-address") {
      state.modal = { type: "address", addressId: button.dataset.address };
      renderModal();
    } else if (action === "delete-address") {
      state.modal = { type: "delete-address", addressId: button.dataset.address };
      renderModal();
    } else if (action === "confirm-delete-address") {
      state.addresses = state.addresses.filter((address) => address.id !== button.dataset.address);
      saveState();
      closeModal();
      render();
      showToast("Адрес удалён");
    } else if (action === "repeat-order") {
      if (state.lastOrder) {
        state.cart = Object.fromEntries(state.lastOrder.items.map((item) => [item.id, item.quantity]));
        saveState();
        changeRoute("#cart");
        showToast("Товары из заказа добавлены в корзину");
      }
    } else if (action === "demo-toast") {
      showToast(button.dataset.message || "Компонент работает");
    }
  }

  function handleSubmit(form) {
    const formData = new FormData(form);
    const name = form.dataset.form;
    if (name === "search") {
      state.search = String(formData.get("query") || "").trim();
      changeRoute("#search");
    } else if (name === "promo") {
      const value = String(formData.get("promo") || "").trim().toUpperCase();
      if (value === "ACADEMIE") {
        state.promo = value;
        state.promoError = "";
        showToast("Промокод применён");
      } else {
        state.promo = "";
        state.promoError = "Промокод не найден. Для проверки используйте ACADEMIE.";
      }
      saveState();
      render();
    } else if (name === "checkout-contacts") {
      const data = Object.fromEntries(formData.entries());
      const errors = {};
      if (String(data.name || "").trim().length < 2) errors.name = "Укажите имя и фамилию.";
      if (!/^\+?[0-9 ()-]{10,}$/.test(String(data.phone || ""))) errors.phone = "Проверьте номер телефона.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email || ""))) errors.email = "Проверьте электронную почту.";
      if (String(data.city || "").trim().length < 2) errors.city = "Укажите город.";
      if (String(data.address || "").trim().length < 5) errors.address = "Укажите улицу и дом.";
      state.checkoutData = { ...state.checkoutData, ...data };
      state.checkoutErrors = errors;
      if (!Object.keys(errors).length) state.checkoutStep = 2;
      render();
    } else if (name === "checkout-payment") {
      if (!state.consent) {
        state.checkoutErrors = { consent: "Нужно подтвердить согласие с условиями прототипа." };
        render();
        return;
      }
      const items = cartItems().map((item) => ({ id: item.product.id, quantity: item.quantity }));
      const subtotal = cartSubtotal();
      const discount = promoDiscount();
      const delivery = deliveryCost();
      state.lastOrder = {
        number: `AS-${String(Date.now()).slice(-6)}`,
        items,
        subtotal,
        discount,
        delivery,
        total: subtotal - discount + delivery,
        deliveryMethod: state.delivery,
        paymentMethod: state.payment,
      };
      state.cart = {};
      state.checkoutStep = 1;
      state.checkoutErrors = {};
      saveState();
      changeRoute("#success");
    } else if (name === "newsletter") {
      state.newsletterSuccess = true;
      render();
      showToast("Подписка оформлена в демонстрационном режиме");
    } else if (name === "review") {
      state.reviewSuccess = true;
      render();
      showToast("Отзыв сохранён внутри прототипа");
    } else if (name === "contact") {
      state.contactSuccess = true;
      render();
      showToast("Сообщение принято в прототипе");
    } else if (name === "login" || name === "register") {
      state.auth = true;
      saveState();
      changeRoute("#account");
      showToast(name === "login" ? "Вход выполнен" : "Демонстрационный аккаунт создан");
    } else if (name === "forgot") {
      showToast("Инструкция показана в демонстрационном режиме");
      changeRoute("#login");
    } else if (name === "profile") {
      state.profileSaved = true;
      render();
      showToast("Профиль сохранён");
    } else if (name === "consult") {
      closeModal();
      showToast("Запрос на консультацию сохранён локально");
    } else if (name === "address") {
      const data = Object.fromEntries(formData.entries());
      const id = String(data.id || `address-${Date.now()}`);
      const address = { id, title: String(data.title), city: String(data.city), street: String(data.street), flat: String(data.flat || "") };
      const existing = state.addresses.findIndex((item) => item.id === id);
      if (existing >= 0) state.addresses[existing] = address;
      else state.addresses.push(address);
      saveState();
      closeModal();
      render();
      showToast(existing >= 0 ? "Адрес изменён" : "Адрес добавлен");
    }
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (button) {
      event.preventDefault();
      handleAction(button);
      return;
    }
    const internalLink = event.target.closest('a[href^="#"]');
    if (internalLink) {
      state.mobileMenu = false;
      state.megaMenu = "";
      state.modal = null;
    }
    if (event.target.classList.contains("modal-backdrop")) closeModal();
    if (!event.target.closest(".header-search")) document.getElementById("search-suggestions")?.classList.remove("is-open");
  });

  document.addEventListener("submit", (event) => {
    const form = event.target.closest("form[data-form]");
    if (!form) return;
    event.preventDefault();
    handleSubmit(form);
  });

  document.addEventListener("change", (event) => {
    const target = event.target;
    if (target.matches("[data-filter-option]")) {
      const group = target.dataset.filterOption;
      const value = target.value;
      const values = new Set(state.filters[group]);
      target.checked ? values.add(value) : values.delete(value);
      state.filters[group] = [...values];
      state.catalogPage = 1;
      saveState();
      render();
    } else if (target.matches("[data-sort]")) {
      state.sort = target.value;
      saveState();
      render();
    } else if (target.matches("[data-delivery]")) {
      state.delivery = target.value;
      render();
    } else if (target.matches("[data-payment]")) {
      state.payment = target.value;
      render();
    } else if (target.matches("[data-consent]")) {
      state.consent = target.checked;
      state.checkoutErrors = {};
      render();
    }
  });

  document.addEventListener("input", (event) => {
    if (event.target.id !== "site-search") return;
    const query = event.target.value.trim().toLowerCase();
    const container = document.getElementById("search-suggestions");
    if (!container) return;
    if (!query) {
      container.classList.remove("is-open");
      container.innerHTML = "";
      return;
    }
    const matches = PRODUCTS.filter((product) => [product.name, product.type, product.line].join(" ").toLowerCase().includes(query)).slice(0, 4);
    container.innerHTML = matches.length ? matches.map((product) => `<a href="#product/${product.id}"><span>${escapeHtml(product.shortName)}</span><small>${money(product.price)}</small></a>`).join("") : `<button type="button" data-action="demo-toast" data-message="Попробуйте другой запрос"><span>Совпадений нет</span><small>Изменить запрос</small></button>`;
    container.classList.add("is-open");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (state.modal) closeModal();
      else if (state.megaMenu || state.mobileMenu) {
        state.megaMenu = "";
        state.mobileMenu = false;
        render();
      }
    }
  });

  window.addEventListener("hashchange", () => {
    state.mobileMenu = false;
    state.megaMenu = "";
    state.modal = null;
    state.galleryIndex = 0;
    state.productQuantity = 1;
    state.productTab = "description";
    render();
    window.scrollTo({ top: 0, behavior: "auto" });
  });

  window.ACADEMY_SHOP_APP = {
    version: 6,
    products: PRODUCTS,
    journey: JOURNEY,
    roadmap: ROADMAP,
    state,
    render,
    audit: runInteractionAudit,
  };

  if (!location.hash) location.hash = "home";
  render();
})();
