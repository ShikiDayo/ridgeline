// Popup language can differ from the browser locale used for the manifest.
const ridgeI18n = (() => {
  const languages = ['en', 'ru', 'zh-CN'];
  const messages = {
    // English, Russian, Simplified Chinese. Keep command names as typed in APEX.
    module: ['UI MODULE', 'ИНТЕРФЕЙС', '界面模块'],
    language: ['Interface language', 'Язык интерфейса', '界面语言'],
    auto: ['Auto · {0}', 'Авто · {0}', '自动 · {0}'],
    enabled: ['APEX theme', 'Тема APEX', 'APEX 主题'],
    sections: ['Settings sections', 'Разделы настроек', '设置分类'],
    style: ['Style', 'Стиль', '风格'],
    layers: ['Layers', 'Слои', '图层'],
    maps: ['Maps', 'Карты', '地图'],
    signals: ['Alerts', 'Сигналы', '提醒'],
    profiles: ['Profiles', 'Профили', '方案'],
    layout: ['Panel style', 'Оформление', '面板风格'],
    tactical: ['Tactical', 'Тактика', '战术'],
    industrial: ['Industrial', 'Industrial', '工业'],
    accent: ['Accent color', 'Цвет акцента', '强调色'],
    amber: ['Amber', 'Янтарь', '琥珀黄'],
    ice: ['Ice', 'Лёд', '冰蓝'],
    coral: ['Coral', 'Коралл', '珊瑚红'],
    light: ['Light title bars', 'Светлые заголовки', '浅色标题栏'],
    icons: ['Material icons · Refined PrUn', 'Значки товаров · Refined PrUn', '物资图标 · Refined PrUn'],
    native: ['Original', 'Исходные', '原版'],
    basic: ['Basic', 'Базовые', '基础'],
    full: ['Full', 'Полные', '完整'],
    iconsHint: [
      'Set per style. Basic covers 70 materials, Full covers 370. Requires Refined PrUn.',
      'Для каждого стиля отдельно. Базовые — 70 тикеров, полные — 370. Нужен Refined PrUn.',
      '每种风格可单独设置。基础版包含 70 种物资，完整版包含 370 种。需要安装 Refined PrUn。'
    ],
    chartLight: ['Light price chart', 'Светлый график цен', '浅色价格图表'],
    chartHint: [
      'Light background and axes for CXPC candlesticks. POPR follows the panel style.',
      'Светлая область свечей и шкал в CXPC. График населения POPR следует стилю панелей.',
      'CXPC 的 K 线图和坐标轴使用浅色主题。POPR 人口图表沿用面板风格。'
    ],
    autoScene: ['Artwork by buffer type', 'Рисунок по типу буфера', '按窗口类型匹配背景图'],
    autoSceneHint: [
      'Factory, terminal, fleet or exchange. Other buffers use the artwork selected below.',
      'Завод, терминал, флот и биржа. Для остальных буферов используется рисунок ниже.',
      '自动匹配工厂、货运站、舰队或交易所。其他窗口使用下方选择的背景图。'
    ],
    scene: ['Panel artwork', 'Рисунок панелей', '面板背景图'],
    none: ['None', 'Нет', '无'],
    ridge: ['Peaks', 'Горы', '山脉'],
    orbit: ['Orbit', 'Орбита', '轨道'],
    port: ['Port', 'Порт', '港口'],
    sceneLevel: ['Artwork', 'Рисунок', '背景图'],
    grid: ['Grid', 'Сетка', '网格'],
    survey: ['Marks', 'Метки', '标记'],
    squares: ['Squares', 'Клетка', '方格'],
    dots: ['Dots', 'Точки', '点阵'],
    space: ['3D map background', 'Фон 3D-карт', '3D 地图背景'],
    graphite: ['Graphite', 'Графит', '石墨灰'],
    slate: ['Slate', 'Сланец', '岩板灰'],
    night: ['Night', 'Ночь', '夜空'],
    aurora: ['Aurora', 'Сияние', '极光'],
    dawn: ['Dawn', 'Рассвет', '黎明'],
    spaceHint: ['Graphite and Slate have no decorative stars.', '«Графит» и «Сланец» — без декоративных звёзд.', '石墨灰和岩板灰背景不含装饰性星点。'],
    hud: ['Tactical map overlay', 'Тактическая разметка карт', '战术地图标线'],
    mapLabels: ['High-contrast MS labels', 'Контрастные подписи MS', '高对比度 MS 标签'],
    mapIcons: ['Tactical icons on MU and MS', 'Тактические значки MU и MS', 'MU 和 MS 战术图标'],
    mapIconsHint: ['Outlined markers with icons that match the legend.', 'Контурные маркеры и значки в цвет легенды.', '使用轮廓标记，图标颜色与图例一致。'],
    shipTint: ['Cyan triangles on MS', 'Голубые треугольники MS', 'MS 青蓝色三角标记'],
    shipTintHint: [
      'Experimental filter. May also tint other gray details or reduce frame rate.',
      'Экспериментальный фильтр. Может окрасить и другие серые детали или снизить FPS.',
      '实验性滤镜。可能会改变其他灰色元素的颜色或降低帧率。'
    ],
    indicators: ['Status indicators', 'Индикация состояния', '状态指示'],
    idle: ['Idle production slots', 'Простой производства', '生产工位闲置'],
    idleHint: [
      'PROD · Highlights unused production slots. Empty queue slots do not count.',
      'PROD · Не все рабочие места заняты. Пустые ячейки очереди не учитываются.',
      'PROD · 突出显示闲置的生产工位，不计入队列中的空位。'
    ],
    supply: ['Consumable supplies', 'Запас расходников', '消耗品库存'],
    supplyHint: [
      'WF and XIT BURN · Warning at 3 days of supplies or less. Critical at 1 day or less.',
      'WF и XIT BURN · Осталось не более 3 дней, критично — 1 день или меньше.',
      'WF 和 XIT BURN · 库存仅够 3 天或更少时警告，仅够 1 天或更少时告急。'
    ],
    storageAlert: ['Storage capacity', 'Заполнение склада', '仓储占用率'],
    storageHint: [
      'INV and SHPI · Warning at 90% of mass or volume capacity. Critical when full.',
      'INV и SHPI · По массе или объёму от 90%, критично — при полном заполнении.',
      'INV 和 SHPI · 重量或体积达到上限的 90% 时警告，满载时告急。'
    ],
    warning: ['Warning', 'Внимание', '警告'],
    critical: ['Critical', 'Критично', '告急'],
    signalsHint: [
      'Only highlights open buffers. No background requests or notifications.',
      'Подсветка только в открытых буферах. Без фоновых запросов и уведомлений.',
      '仅在已打开的窗口中高亮显示。不会发送后台请求或通知。'
    ],
    localProfiles: ['Local profiles', 'Локальные профили', '本地方案'],
    profilesHint: [
      'Enter a name to save the current settings. Select a saved profile by name to apply it.',
      'Введите имя и сохраните текущий вид. Для переключения нажмите на название профиля.',
      '输入名称并保存当前设置。点击已保存的方案名称即可应用。'
    ],
    resetHint: ['Resetting the theme keeps your profiles.', 'Сброс темы не удаляет сохранённые профили.', '重置主题不会删除已保存的方案。'],
    profile: ['Profile {0}', 'Профиль {0}', '方案 {0}'],
    profileName: ['Name for profile {0}', 'Название профиля {0}', '方案 {0} 的名称'],
    save: ['Save', 'Сохранить', '保存'],
    edit: ['Update', 'Обновить', '更新'],
    replace: ['Replace', 'Заменить', '替换'],
    cancel: ['Cancel', 'Отмена', '取消'],
    delete: ['Delete', 'Удалить', '删除'],
    confirmDelete: ['Delete “{0}”?', 'Удалить «{0}»?', '删除“{0}”？'],
    reset: ['Reset', 'Сбросить', '重置'],
    version: ['Version {0}', 'Версия {0}', '版本 {0}'],
    saveError: ['Save failed', 'Ошибка сохранения', '保存失败'],
    unavailable: ['Settings unavailable', 'Настройки недоступны', '设置不可用']
  };

  function resolve(choice, browserLanguage) {
    if (languages.includes(choice)) return choice;
    const code = browserLanguage.split(/[-_]/)[0].toLowerCase();
    if (code === 'zh') return 'zh-CN';
    return code === 'ru' ? 'ru' : 'en';
  }

  function text(language, key, value) {
    const entry = messages[key];
    const template = entry[languages.indexOf(language)];
    // Profile names may contain '$&' and other replacement patterns.
    return template.replace('{0}', () => value);
  }

  return { languages, resolve, text };
})();
