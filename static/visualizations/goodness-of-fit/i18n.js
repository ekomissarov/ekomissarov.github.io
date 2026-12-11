(() => {
const ru = {
  "Gₙ(u) is the ECDF of the transformed observations uᵢ = F₀(xᵢ).": "Gₙ(u) — ЭФР преобразованных наблюдений uᵢ = F₀(xᵢ).",
  "If the Monte Carlo uncertainty interval crosses α, the decision can change with a more precise calibration.": "Если интервал неопределённости Монте-Карло пересекает α, решение может измениться при более точной калибровке.",
  "Unavailable": "Недоступно",
  "Language": "Язык",
  "Review notes": "Конспект",
  "Blog": "Блог",
  "What Do Goodness-of-Fit Tests Notice?": "Что замечают разные критерии согласия?",
  "One sample, one reference model, three ways to measure disagreement. Change the departure and follow where the discrepancy appears.": "Одна выборка, одна теоретическая модель и три способа измерить расхождение. Меняйте тип отличия и наблюдайте, где оно проявляется.",
  "H₀: F = N(0, 1). The reference mean and variance are fixed in advance, not estimated from the sample.": "H₀: F = N(0, 1). Теоретические среднее и дисперсия заданы заранее, а не оценены по выборке.",
  "Experiment settings": "Настройки эксперимента",
  "Departure": "Тип отличия",
  "No departure": "Без отличий",
  "Location shift": "Сдвиг",
  "Change in spread": "Изменение разброса",
  "Heavy tails": "Тяжёлые хвосты",
  "Sample size n": "Размер выборки n",
  "Significance level α": "Уровень значимости α",
  "Null simulations M": "Симуляций при H₀: M",
  "New sample": "Новая выборка",
  "Highlight a statistic": "Показать расхождение для критерия",
  "Kolmogorov–Smirnov": "Колмогоров — Смирнов",
  "Cramér–von Mises": "Крамер — Мизес",
  "Anderson–Darling": "Андерсон — Дарлинг",
  "Reference CDF F₀(x)": "Теоретическая CDF F₀(x)",
  "Sample ECDF Fₙ(x)": "ЭФР выборки Fₙ(x)",
  "Tail regions: F₀(x) < 0.1 or > 0.9": "Хвосты: F₀(x) < 0,1 или > 0,9",
  "Where the squared discrepancy accumulates": "Где накапливается квадрат расхождения",
  "Each bar is the contribution of a probability bin u = F₀(x). Bar totals equal the selected statistic. This is an integral with respect to F₀, not ordinary area between the CDF curves.": "Каждый столбец — вклад диапазона вероятностей u = F₀(x). Сумма вкладов равна выбранной статистике. Это интеграл по F₀, а не обычная площадь между кривыми CDF.",
  "The vertical scale changes with the selected statistic. Compare the pattern of contributions, not the heights across methods.": "Масштаб вертикальной оси меняется вместе с выбранной статистикой. Сравнивайте распределение вкладов, а не высоты столбцов разных методов.",
  "Three tests on the same data": "Три критерия на одних данных",
  "Statistics have different scales. Compare each p-value with the same α, rather than comparing D, W², and A² numerically.": "У статистик разные шкалы. Сравнивайте каждое p-value с одним и тем же α, а не значения D, W² и A² между собой.",
  "Null simulation progress": "Ход симуляции при H₀",
  "Test": "Критерий",
  "Statistic": "Статистика",
  "Monte Carlo p-value": "p-value Монте-Карло",
  "MC uncertainty (95%)": "Неопределённость МК (95%)",
  "Decision": "Решение",
  "Reject H₀ when p ≤ α. Failure to reject is not proof that the model is true. Decisions are for each individual test, without a multiple-testing correction.": "Отклоняем H₀ при p ≤ α. Неотклонение не доказывает истинность модели. Решения относятся к каждому тесту отдельно, без поправки на множественные проверки.",
  "How the comparison works": "Как устроено сравнение",
  "Anderson–Darling gives greater relative weight to tail discrepancies. This is not a guarantee that it will detect a particular departure in every sample.": "Критерий Андерсона — Дарлинга придаёт больший относительный вес хвостовым расхождениям. Это не гарантирует обнаружение конкретного отличия в каждой выборке.",
  "Under a fully specified continuous H₀, u = F₀(X) is uniform on (0, 1). We simulate M independent uniform samples of the same size n, calculate all three statistics, and use p = (k + 1)/(M + 1), where k is the number of null statistics at least as large as observed.": "При полностью заданной непрерывной H₀ величина u = F₀(X) равномерна на (0, 1). Генерируем M независимых равномерных выборок того же размера n, рассчитываем все три статистики и используем p = (k + 1)/(M + 1), где k — число нулевых статистик не меньше наблюдаемой.",
  "The uncertainty column is a Wilson interval for the simulated tail probability, not a confidence interval for the data-generating distribution. P-values have resolution 1/(M + 1). The calibration uses a separate fixed random stream, shared by all three tests and reused for new samples at the same n and M.": "Столбец неопределённости — интервал Уилсона для оцениваемой симуляцией хвостовой вероятности, а не доверительный интервал для исходного распределения. Шаг p-value равен 1/(M + 1). Калибровка использует отдельный фиксированный поток случайных чисел, общий для трёх тестов и повторно используемый для новых выборок при тех же n и M.",
  "Increasing M refines the p-value calculation. Increasing n adds observations. Repeatedly drawing samples or changing settings is exploratory; a single rejection does not measure power.": "Увеличение M уточняет расчёт p-value. Увеличение n добавляет наблюдения. Многократная генерация выборок и смена настроек служат исследованию; одно отклонение H₀ не измеряет мощность.",
  "If parameters were fitted from these data, or the reference distribution were discrete, this calibration would have to change.": "При оценке параметров по этим данным или при дискретном теоретическом распределении калибровку потребовалось бы изменить.",
  "Monte Carlo goodness-of-fit calibration": "Калибровка критериев методом Монте-Карло",
  "Cramér–von Mises statistic": "Статистика Крамера — Мизеса",
  "Anderson–Darling statistic": "Статистика Андерсона — Дарлинга",
  "Shift δ": "Сдвиг δ",
  "Standard deviation σ": "Стандартное отклонение σ",
  "Degrees of freedom ν": "Число степеней свободы ν",
  "No additional parameter": "Без дополнительного параметра",
  "Data: N(0, 1). No departure from H₀.": "Данные: N(0, 1). Распределение соответствует H₀.",
  "Data: N({}, 1). Only location changes; the variance stays 1.": "Данные: N({}, 1). Меняется только положение; дисперсия остаётся равной 1.",
  "Data: N(0, σ²), σ = {}. Only spread changes.": "Данные: N(0, σ²), σ = {}. Меняется только разброс.",
  "Data: √((ν − 2)/ν) × tν, ν = {}. Mean 0 and variance 1, with heavier tails than N(0, 1).": "Данные: √((ν − 2)/ν) × tν, ν = {}. Среднее 0 и дисперсия 1, хвосты тяжелее, чем у N(0, 1).",
  "Largest vertical gap: D = {} at x = {}. Both sides of every ECDF jump are checked.": "Максимальный вертикальный разрыв: D = {} при x = {}. Проверяются обе стороны каждого скачка ЭФР.",
  "Cramér–von Mises accumulates squared discrepancies across the whole probability scale, with equal weight per unit of u = F₀(x).": "Критерий Крамера — Мизеса накапливает квадраты отклонений по всей вероятностной шкале с одинаковым весом на единицу u = F₀(x).",
  "Anderson–Darling divides the squared discrepancy by u(1 − u), giving more relative weight near 0 and 1.": "Критерий Андерсона — Дарлинга делит квадрат расхождения на u(1 − u), увеличивая относительный вес вблизи 0 и 1.",
  "Contribution": "Вклад",
  "Probability scale u = F₀(x)": "Вероятностная шкала u = F₀(x)",
  "u from {} to {}: contribution {}": "u от {} до {}: вклад {}",
  "Tail bins (u < 0.1 or u > 0.9) contribute {}% of the total.": "Хвостовые диапазоны (u < 0,1 или u > 0,9) дают {}% суммарного вклада.",
  "CDF and ECDF of the same sample": "CDF и ЭФР одной выборки",
  "Probability": "Вероятность",
  "Calibrating null distributions: {} / {} samples…": "Калибровка нулевых распределений: {} / {} выборок…",
  "Calibration ready: M = {}, n = {}; minimum p-value = {}.": "Калибровка готова: M = {}, n = {}; минимальное p-value = {}.",
  "Calibration failed. Change n or M to retry.": "Ошибка калибровки. Измените n или M, чтобы повторить.",
  "Reject H₀": "Отклоняем H₀",
  "Do not reject": "Не отклоняем",
  "Calculating…": "Расчёт…",
  "Maximum gap": "Максимальный разрыв",
  "Sample seed: {}.": "Начальное значение генератора выборки: {}."
};
let language = 'en';
try { language = (localStorage.getItem('statistics-language') || localStorage.getItem('bootstrap-language')) === 'ru' ? 'ru' : 'en'; } catch (_) {}
const text = key => language === 'ru' ? (ru[key] ?? key) : key;
const number = (x, digits=3) => x.toLocaleString(language === 'ru' ? 'ru-RU' : 'en-US', {maximumFractionDigits:digits});
const msg = (parts, ...values) => text(parts.join('{}')).split('{}').reduce((s,p,i) => s+(i ? values[i-1] : '')+p, '');
const nodes=[], attributes=[];
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while(walker.nextNode()) {const node=walker.currentNode, key=node.textContent.trim(); if(!node.parentElement.closest('script,style') && ru[key]) nodes.push({node,key,original:node.textContent});}
document.querySelectorAll('[aria-label]').forEach(node=>attributes.push({node,key:node.getAttribute('aria-label')}));
const originalTitle=document.title;
function apply() {
 document.documentElement.lang=language; document.getElementById('language').value=language;
 for(const {node,key,original} of nodes) node.textContent=original.replace(key,text(key));
 for(const {node,key} of attributes) node.setAttribute('aria-label',text(key));
 document.title=originalTitle.split(' | ').map(text).join(' | ');
 for(const option of document.querySelectorAll('#M option')) option.textContent=number(Number(option.value),0);
 for(const option of document.querySelectorAll('#alpha option')) option.textContent=number(Number(option.value),2);
}
document.getElementById('language').addEventListener('change',event=>{language=event.target.value;try{localStorage.setItem('statistics-language',language);}catch(_){}apply();window.dispatchEvent(new Event('gof-language-change'));});
window.GOFI18n={text,number,msg,separator:()=>language==='ru'?'; ':', '}; apply();
})();
