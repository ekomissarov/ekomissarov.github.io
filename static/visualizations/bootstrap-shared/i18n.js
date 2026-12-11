(() => {
  const ru = {
  "2.5%": "2,5%", "97.5%": "97,5%",
  "Article": "Статья",
  "Resampling": "Перевыборки",
  "Intervals": "Интервалы",
  "Coverage": "Покрытие",
  "Bootstrap experiments": "Эксперименты с бутстрапом",
  "How a Bootstrap Distribution Takes Shape": "Как строится бутстрап-распределение",
  "Three Ways to Build a Bootstrap Interval": "Три способа построить бутстрап-интервал",
  "Do Bootstrap Intervals Cover the True Mean?": "Накрывают ли бутстрап-интервалы истинное среднее?",
  "Draw n observations from the original sample with replacement. Each new resample adds one statistic to the distribution on the right.": "Возьмём n наблюдений из исходной выборки с возвращением. Каждая перевыборка добавляет одно значение статистики в распределение справа.",
  "Compare nominal 95% intervals for a population mean, using the same original sample and the same bootstrap replicates.": "Сравните интервалы с номинальным уровнем доверия 95% для среднего генеральной совокупности на одной исходной выборке и одних бутстрап-перевыборках.",
  "Draw independent original samples from a known population. Within each, draw B bootstrap resamples to construct a nominal 95% confidence interval for the population mean.": "Получаем независимые исходные выборки из известного распределения. Для каждой делаем B бутстрап-перевыборок и строим интервал для среднего с номинальным уровнем доверия 95%.",
  "Experiment settings": "Настройки эксперимента",
  "Interval settings": "Настройки интервалов",
  "Coverage experiment settings": "Настройки эксперимента с покрытием",
  "Population model": "Распределение генеральной совокупности",
  "Normal(0, 1)": "Нормальное N(0, 1)",
  "Exponential, rate 1": "Экспоненциальное, интенсивность 1",
  "Lognormal, log-mean 0, log-SD 1": "Логнормальное, ln X ~ N(0, 1)",
  "Original sample size n": "Размер исходной выборки n",
  "Statistic": "Статистика",
  "Mean": "Среднее",
  "Median": "Медиана",
  "New original sample": "Новая исходная выборка",
  "One resample": "Одна перевыборка",
  "Add 1,000 resamples": "Добавить 1000 перевыборок",
  "Original sample": "Исходная выборка",
  "Each numbered observation has probability 1/n per draw. Hover, tap, or focus a tile to highlight its copies.": "На каждом шаге вероятность выбора каждого номера равна 1/n. Наведите указатель, нажмите на ячейку или выделите её клавишей Tab, чтобы подсветить её копии.",
  "Original statistic": "Исходная статистика",
  "Latest resample": "Последняя перевыборка",
  "The same n draws can include an observation several times. Numbers refer to the original indices.": "Среди n элементов одно наблюдение может встретиться несколько раз. Номера соответствуют индексам в исходной выборке.",
  "Resample statistic": "Статистика перевыборки",
  "Distinct original indices": "Различных исходных индексов",
  "Expected distinct indices per resample:": "Ожидаемое число различных индексов в перевыборке:",
  ". This count fluctuates between resamples.": ". Это число меняется от перевыборки к перевыборке.",
  "Bootstrap distribution": "Бутстрап-распределение",
  "Repetitions B": "Число перевыборок B",
  "All replicates use this one original sample. More B refines this conditional distribution.": "Все перевыборки получены из одной исходной выборки. Увеличение B уточняет это условное распределение.",
  "What changes when n or B changes?": "Что меняется при изменении n или B?",
  "Increasing n draws more original observations from the population. Increasing B repeats the resampling of the data already on screen. Changing the statistic keeps the original observations and restarts the bootstrap.": "При увеличении n получаем больше исходных наблюдений из генеральной совокупности. При увеличении B повторяем перевыборку уже показанных данных. Смена статистики сохраняет исходные наблюдения и запускает бутстрап заново.",
  "The population generator supplies demonstration data. The bootstrap uses only the observed values and never samples directly from the population model.": "Генератор распределения создаёт демонстрационные данные. Сам бутстрап использует только наблюдённые значения и не обращается к модели генеральной совокупности.",
  "Bootstrap repetitions B": "Число бутстрап-перевыборок B",
  "Interval method": "Метод построения интервала",
  "Percentile": "Перцентильный",
  "Basic": "Базовый",
  "Bootstrap-t": "Бутстрап-t",
  "Original mean θ̂": "Исходное среднее θ̂",
  "Original SE = s/√n": "Исходная стандартная ошибка = s/√n",
  "Selected interval": "Выбранный интервал",
  "How the selected method uses the quantiles": "Как выбранный метод использует квантили",
  "Distribution used for the interval": "Распределение для построения интервала",
  "Switching methods keeps the same resamples. Percentile and basic use the bootstrap means. Bootstrap-t uses their studentized errors.": "При смене метода перевыборки сохраняются. Перцентильный и базовый методы используют бутстрап-средние. Бутстрап-t использует их стьюдентизированные ошибки.",
  "Intervals on a common scale": "Интервалы на общей шкале",
  "Method": "Метод",
  "Lower": "Нижняя граница",
  "Upper": "Верхняя граница",
  "Length": "Длина",
  "Data and computation": "Данные и расчёт",
  "Original observations": "Исходные наблюдения",
  "Quantiles use linear interpolation between order statistics (type 7). A bootstrap-t standard error is s*/√n within each resample. The original standard error s/√n scales the final interval. These are intervals for the mean, with no inner bootstrap.": "Квантили рассчитаны линейной интерполяцией между порядковыми статистиками (тип 7). В бутстрап-t стандартная ошибка каждой перевыборки равна s*/√n. Исходная ошибка s/√n задаёт масштаб итогового интервала. Здесь строятся интервалы для среднего без вложенного бутстрапа.",
  "Different endpoints on a single dataset do not establish which method has better coverage. Explore repeated original samples in the": "Различие границ на одном наборе данных не показывает, какой метод обеспечивает лучшее покрытие. Сравните независимые исходные выборки в",
  "coverage experiment": "эксперименте с покрытием",
  "Original samples R": "Число исходных выборок R",
  "Random seed": "Начальное значение генератора",
  "Run experiment": "Запустить эксперимент",
  "Stop": "Остановить",
  "Simulation progress": "Ход симуляции",
  "Estimated coverage": "Оценка покрытия",
  "95% Wilson interval for coverage": "95%-й интервал Уилсона для покрытия",
  "Mean interval length": "Средняя длина интервала",
  "Intervals across original samples": "Интервалы для разных исходных выборок",
  "Covers true mean": "Накрывает истинное среднее",
  "Misses true mean": "Не накрывает истинное среднее",
  "n, B, and R play different roles": "У n, B и R разные роли",
  "n controls the information in each original sample. B controls the Monte Carlo approximation within that sample. R controls the precision of this experiment's coverage estimate. Increasing B cannot replace collecting more original data.": "n определяет объём информации в каждой исходной выборке. B определяет точность приближения методом Монте-Карло внутри этой выборки. R определяет точность оценки покрытия в эксперименте. Увеличение B не заменяет сбор новых исходных данных.",
  "Keep the seed and n fixed to compare methods or B on the same original datasets. Changing a setting clears the results. Wilson intervals quantify Monte Carlo uncertainty at a fixed R; partially completed runs and repeated checking are exploratory.": "Сохраните начальное значение генератора и n, чтобы сравнить методы или значения B на тех же исходных данных. Изменение настроек очищает результаты. Интервал Уилсона отражает неопределённость Монте-Карло при фиксированном R; промежуточные результаты и многократные проверки служат для исследования.",
  "Each resample contains n observations drawn with replacement. Bootstrap-t uses s*/√n. Infinite studentized errors remain in the quantiles. If a studentized error is undefined (0/0), that sample's bootstrap-t procedure is unavailable and counts as noncoverage in the displayed rate; it is never silently removed. Arrowheads indicate unbounded intervals.": "Каждая перевыборка содержит n наблюдений, выбранных с возвращением. Бутстрап-t использует s*/√n. Бесконечные стьюдентизированные ошибки сохраняются при расчёте квантилей. Если ошибка не определена (0/0), бутстрап-t для этой выборки недоступен и учитывается как непокрытие; такая выборка не исключается из расчёта. Стрелки обозначают неограниченные интервалы.",
  "The population models all have finite variance. Lognormal data can have sparse, influential upper tails in small samples. Coverage results depend on the chosen model, n, B, and method.": "У всех предложенных распределений конечная дисперсия. В малых логнормальных выборках редкие наблюдения из верхнего хвоста могут сильно влиять на результат. Покрытие зависит от модели, n, B и выбранного метода.",
  "Original observation #{}: {}": "Исходное наблюдение №{}: {}",
  "{} of {}": "{} из {}",
  "Bootstrap mean": "Бутстрап-среднее",
  "Bootstrap median": "Бутстрап-медиана",
  "Original": "Исходная оценка",
  "20,000 resamples reached. Start a new sample to reset.": "Достигнуто 20 000 перевыборок. Начните новую исходную выборку для сброса.",
  "Each action adds independent resamples, conditional on the displayed data.": "Каждое действие добавляет независимые перевыборки при фиксированных исходных данных.",
  "Unavailable": "Недоступно",
  "unavailable": "недоступно",
  "[q*₀.₀₂₅, q*₀.₉₇₅] = [{}, {}]. Use the quantiles of the bootstrap means directly.": "[q*₀.₀₂₅, q*₀.₉₇₅] = [{}; {}]. Используем квантили бутстрап-средних напрямую.",
  "[2θ̂ − q*₀.₉₇₅, 2θ̂ − q*₀.₀₂₅] = [2 × {} − {}, 2 × {} − {}]. Reflect the bootstrap quantiles around the original estimate, reversing their order.": "[2θ̂ − q*₀.₉₇₅, 2θ̂ − q*₀.₀₂₅] = [2 × {} − {}; 2 × {} − {}]. Отражаем бутстрап-квантили относительно исходной оценки, меняя их порядок.",
  "t* = (θ̂* − θ̂) / (s*/√n). Interval = [θ̂ − t*₀.₉₇₅ × SE, θ̂ − t*₀.₀₂₅ × SE]. The t* quantiles are {} and {}; the original SE is {}.": "t* = (θ̂* − θ̂) / (s*/√n). Интервал = [θ̂ − t*₀.₉₇₅ × SE, θ̂ − t*₀.₀₂₅ × SE]. Квантили t*: {} и {}; исходная стандартная ошибка: {}.",
  "Studentized bootstrap error t*": "Стьюдентизированная бутстрап-ошибка t*",
  "Bootstrap sample mean θ̂*": "Бутстрап-среднее θ̂*",
  "Parameter scale; dashed line = original estimate θ̂": "Шкала параметра; пунктир — исходная оценка θ̂",
  "{} resamples; {} with zero standard error, including {} with undefined 0/0 studentized errors. Infinite t* values remain in the quantiles. If any t* is undefined, bootstrap-t is unavailable. Unbounded endpoints are shown with arrows. The histogram displays finite values only.": "Перевыборок: {}; с нулевой стандартной ошибкой: {}, в том числе с неопределённой ошибкой 0/0: {}. Бесконечные t* сохраняются в квантилях. При наличии неопределённого t* бутстрап-t недоступен. Стрелки обозначают неограниченные границы. Гистограмма показывает только конечные значения.",
  "Exponential(rate 1)": "Экспоненциальное (интенсивность 1)",
  "Lognormal(log-mean 0, log-SD 1)": "Логнормальное (ln X ~ N(0, 1))",
  "{} of {} procedures covered the true mean. Unavailable intervals: {} (counted as noncoverage); unbounded intervals: {}. Average length uses available intervals and is infinite if any is unbounded.": "Истинное среднее накрыли {} из {} процедур. Недоступных интервалов: {} (учтены как непокрытие); неограниченных: {}. Средняя длина рассчитана по доступным интервалам и бесконечна, если хотя бы один неограничен.",
  "Running {} / {} original samples…": "Обработано исходных выборок: {} / {}…",
  "Completed {} independent original samples.": "Обработано независимых исходных выборок: {}.",
  "Stopped after {} original samples.": "Остановлено после {} исходных выборок.",
  "Parameter scale; dashed line = true population mean": "Шкала параметра; пунктир — истинное среднее",
  "Displayed: the first {} intervals only. Selected in settings: R = {}; completed: {}. Coverage uses all {} completed procedures.": "На графике показаны только первые {} интервалов. В настройках выбрано R = {}; обработано выборок: {}. Покрытие рассчитано по всем {} обработанным выборкам.",
  "Intervals missing the true mean (red): {} on this chart; {} across the whole experiment so far. Unavailable intervals: {} on this chart; {} overall, counted as noncoverage.": "Не накрывают истинное среднее (красные): {} на графике; {} во всём эксперименте на данный момент. Недоступных интервалов: {} на графике; {} всего — учтены как непокрытие.",
  "Settings changed. Run a new experiment to calculate coverage.": "Настройки изменены. Запустите новый эксперимент для расчёта покрытия.",
  "{}; true mean {}; n = {}, B = {}; {}; seed {}.": "{}; истинное среднее {}; n = {}, B = {}; {}; начальное значение генератора {}.",
  "Starting simulation…": "Запуск симуляции…",
  "Sample {}": "Выборка {}",
  "The simulation could not finish. Reload the page and try a smaller experiment.": "Симуляцию не удалось завершить. Перезагрузите страницу и попробуйте уменьшить размер эксперимента.",
  "Generate resamples to build the distribution.": "Создайте перевыборки для построения распределения.",
  "{} to {}: {} resamples": "От {} до {}: перевыборок {}",
  "Resample count": "Число перевыборок",
  "Reference {}": "Ориентир {}",
  ", covers target": ", накрывает параметр",
  ", misses target": ", не накрывает параметр"
};
  let language = 'en';
  try { language = localStorage.getItem('bootstrap-language') === 'ru' ? 'ru' : 'en'; } catch (_) {}
  const separator = () => language === 'ru' ? '; ' : ', ';
  const percent = value => value.toLocaleString(language === 'ru' ? 'ru-RU' : 'en-US', {minimumFractionDigits: 1, maximumFractionDigits: 1}) + '%';
  const text = key => language === 'ru' ? (ru[key] ?? key) : key;
  function msg(parts, ...values) {
    const translated = text(parts.join('{}')).split('{}');
    return translated.reduce((result, part, i) => result + (i ? values[i - 1] : '') + part, '');
  }
  const nodes = [], attributes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest('script, style')) continue;
    const key = node.textContent.trim();
    if (key && ru[key]) nodes.push({ node, value: node.textContent, key });
  }
  document.querySelectorAll('[aria-label]').forEach(node => attributes.push({node, key: node.getAttribute('aria-label')}));
  const title = document.title;
  const chooser = document.createElement('label');
  chooser.className = 'language-control';
  const caption = document.createElement('span');
  const select = document.createElement('select');
  select.id = 'language';
  for (const [value, label] of [['en', 'English'], ['ru', 'Русский']]) {
    const option = document.createElement('option'); option.value = value; option.textContent = label; select.append(option);
  }
  chooser.append(caption, select);
  document.querySelector('main').prepend(chooser);
  function apply() {
    document.documentElement.lang = language;
    select.value = language;
    caption.textContent = language === 'ru' ? 'Язык' : 'Language';
    select.setAttribute('aria-label', caption.textContent);
    for (const {node, value, key} of nodes) node.textContent = value.replace(key, text(key));
    for (const {node, key} of attributes) node.setAttribute('aria-label', text(key));
    document.querySelectorAll('#B option, #repetitions option').forEach(option => { option.textContent = Number(option.value).toLocaleString(language === 'ru' ? 'ru-RU' : 'en-US'); });
    document.title = title.split(' | ').map(text).join(' | ');
  }
  select.addEventListener('change', () => {
    language = select.value;
    try { localStorage.setItem('bootstrap-language', language); } catch (_) {}
    apply();
    window.dispatchEvent(new Event('bootstrap-language-change'));
  });
  window.BootstrapI18n = {text, msg, separator, percent, locale: () => language === 'ru' ? 'ru-RU' : 'en-US'};
  apply();
})();
