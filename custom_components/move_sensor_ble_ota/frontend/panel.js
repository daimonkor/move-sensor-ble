// Move Sensor BLE — integration panel (v1.20; texts localized to the HA language since v1.24).
// Tabs Overview / Settings / Advanced built from Home Assistant's own cards (tile + card features,
// heading badges, history graph, entities). No custom card libraries needed.
//  * Overview: status badges, "Needs attention" (only when something is wrong), four tiles.
//    Tap a tile = our sheet (history + that value's settings); hold = Home Assistant's own dialog.
//  * Settings: the everyday settings, rarely used ones under "Show more".
//  * Advanced: firmware, Bluetooth, Wi-Fi (service mode), calibration, diagnostics — collapsed sections.
// Entities come from the integration (panel.config.devices[].ids, keyed by unique_id suffix).

// Panel texts follow the Home Assistant language (profile → Language). English strings are the keys;
// a missing translation falls back to English. Entity names stay as they are (English).
const I18N = {
  ru: {
    "Elapsed": "Прошло", "Left": "Осталось", "Volts": "Вольтаж", "Elapsed {t}": "Прошло {t}", "Left {t}": "Осталось {t}", "{d} d": "{d} д",
    "Time on battery since the last charge and the forecast until empty": "Время от батареи с последней зарядки и прогноз до разряда",
    "On battery {t}": "От батареи {t}", "On the charger {t}": "На зарядке {t}",
    "{d} d {h} h": "{d} д {h} ч", "{h} h": "{h} ч", "{h} h {m} min": "{h} ч {m} мин", "{m} min": "{m} мин",
    "Since {when}, it was at {p} %. Used {u} %.": "С {when}, тогда было {p} %. Израсходовано {u} %.",
    "Since {when}.": "С {when}.",
    "The exact charge time is unknown: counting from when the integration saw a charged battery.": "Точное время зарядки неизвестно: отсчёт с момента, когда интеграция увидела заряженную батарею.",
    "The counter starts again when the sensor comes off the charger.": "Счётчик начнётся заново, когда датчик снимут с зарядки.",
    "On the charger. Elapsed starts again when it is unplugged; Left and Remaining come back an hour later.": "На зарядке. «Прошло» начнётся заново после снятия с зарядки, «Осталось» и «Остаток» вернутся через час.",
    "Charged. Left comes back an hour after the charger.": "Заряжено. «Осталось» вернётся через час после зарядки.",
    "«Left» is an estimate for now: the exact forecast appears after 2 days on battery.": "«Осталось» пока оценка: точный прогноз появится после 2 суток от батареи.",
    "On battery since the last charge": "Работает от батареи с последней зарядки",
    "Usage": "Расход", "Now": "Сейчас", "Last time": "Прошлый раз", "Counted for": "Время счёта", "Charge": "Заряд", "Starts": "Запусков",
    "One start": "Один запуск", "Average current": "Средний ток", "{n} s": "{n} с", "{n} mA": "{n} мА",
    "New numbers come when it wakes up.": "Новые числа придут, когда он проснётся.",
    "Counted by the sensor, read {when}.": "Считает сам датчик, прочитано {when}.",
    "It learns the exact usage after the first full discharge.": "Точный расход он узнает после первого полного разряда.",
    "Discharges learned from: {n}.": "Учтено разрядов: {n}.",
    "With Wi-Fi": "С Wi-Fi", "Wi-Fi takes {n} mA.": "Wi-Fi берёт {n} мА.", "Left with Wi-Fi {t}": "Осталось с Wi-Fi {t}",
    "Wi-Fi is on: «Left» is the time with it. Turn Wi-Fi off and the usual forecast comes back.": "Включён Wi-Fi: «Осталось» — время вместе с ним. Выключите Wi-Fi, и вернётся обычный прогноз.",
    "Overview": "Обзор", "Settings": "Настройки", "Advanced": "Расширенные",
    "Motion": "Движение", "Temperature": "Температура", "Humidity": "Влажность", "Battery": "Батарея",
    "Temperature & humidity": "Температура и влажность",
    "Waiting for the sensor…": "Ждём датчик…", "Blinking · {n} s": "Мигает · {n} с", "Failed, try again": "Не вышло, ещё раз",
    "Firmware": "Прошивка", "Bluetooth": "Bluetooth", "Connection": "Связь", "Wi-Fi (service mode)": "Wi-Fi (сервисный режим)",
    "Calibration": "Калибровка", "Diagnostics": "Диагностика",
    "Days left": "Осталось дней", "Remaining": "Остаток", "Voltage": "Напряжение", "Charging": "Заряжается", "Charged": "Заряжено", "Charged. Days left comes back in an hour.": "Заряжено. Прогноз «Осталось» вернётся через час.",
    "On the charger. Days left comes back once it is unplugged.": "На зарядке. Прогноз «Осталось дней» вернётся после снятия с зарядки.", "Last motion": "Последнее движение",
    "PIR stuck": "PIR завис", "Reset Wi-Fi": "Сброс Wi-Fi",
    "Blink LED": "Мигнуть LED", "Read": "Прочитать", "Reset": "Сбросить", "Press": "Нажать",
    "Build": "Собрать", "Run": "Запустить", "Power": "Питание",
    "No power failures": "Сбоев питания не было", "check in progress": "идёт проверка",
    "Sensor came back": "Датчик вернулся", "failures in total": "всего сбоев", "What to do": "Что сделать",
    "Power check": "Проверка питания", "Details": "Подробности", "Check the power (10 minutes)": "Проверить питание (10 минут)",
    "Power log (latest first)": "Журнал (новые сверху)",
    "Reset Wi-Fi on the sensor to the network built into its firmware?": "Сбросить Wi-Fi датчика на сеть, зашитую в прошивку?",
    "Panel sections": "Разделы панели",
    "No Move Sensor BLE sensors are set up.": "Датчики Move Sensor BLE не настроены.",
    "{title}: history and settings": "{title}: история и настройки",
    "History and settings": "История и настройки",
    "Tap a card for its history and settings. Press and hold for the standard Home Assistant dialog.": "Нажмите на карточку — история и настройки. Удерживайте — стандартное окно Home Assistant.",
    "Show more": "Показать ещё", "Show less": "Свернуть",
    "Applies on the next wake": "Применится при пробуждении",
    "Applies on the next wake · the sensor has {v} now": "Применится при пробуждении · сейчас на датчике: {v}",
    "What changes on the next wake": "Что поменяется при пробуждении",
    "Show what changes": "Показать, что поменяется", "Off": "Выключен",
    "Changes reach the sensor over Bluetooth on its next wake, or right away while Wi-Fi service mode is on.": "Изменения попадут в датчик по Bluetooth при следующем пробуждении, а в сервисном режиме Wi-Fi — сразу.",
    "For tuning and troubleshooting. The sensor works fine with the defaults.": "Для тонкой настройки и поиска неисправностей. Датчик нормально работает с настройками по умолчанию.",
    "Configure": "Настроить", "Open": "Открыть",
    "{cur} installed · {latest} available": "установлена {cur} · доступна {latest}",
    "{cur} · up to date": "{cur} · актуальная",
    "Signal {v}": "Сигнал {v}", "seen just now": "на связи только что", "seen {n} min ago": "на связи {n} мин назад",
    "Voltage factor {v}": "Коэффициент напряжения {v}", "Last reset: {v}": "Последний сброс: {v}",
    "On": "Включён",
    "On — on another network, Home Assistant can't reach it": "Включён — в другой сети, Home Assistant его не видит",
    "On — not connected to a router (only its own Wi-Fi)": "Включён — не подключён к роутеру (только своя точка доступа)",
    "Off — the sensor talks over Bluetooth": "Выключен — датчик работает по Bluetooth",
    "The Wi-Fi switch is on, but the sensor is on a network Home Assistant can't reach (for example a guest network). Join its own Wi-Fi from a phone and pick the home network in the Wi-Fi window.": "Переключатель Wi-Fi включён, но датчик в сети, которую Home Assistant не видит (например, гостевой). Подключитесь с телефона к его собственной точке доступа и выберите домашнюю сеть в окне Wi-Fi.",
    "The Wi-Fi switch is on, but the sensor is not connected to any router. Join its own Wi-Fi from a phone and pick a network in the Wi-Fi window.": "Переключатель Wi-Fi включён, но датчик не подключён ни к одному роутеру. Подключитесь с телефона к его собственной точке доступа и выберите сеть в окне Wi-Fi.",
    "Wi-Fi is off and the sensor talks over Bluetooth. Turn on the Wi-Fi switch on the sensor (service mode) to change its network or update it faster.": "Wi-Fi выключен, датчик работает по Bluetooth. Включите переключатель Wi-Fi на датчике (сервисный режим), чтобы сменить сеть или быстрее обновить прошивку.",
    "No ESPHome device found for this sensor.": "Для этого датчика не найдено устройство ESPHome.",
    "All settings are applied.": "Все настройки применены.",
    "Saved. The sensor picks the changes up on its next wake (motion wakes it).": "Сохранено. Датчик получит изменения при следующем пробуждении (движение его будит).",
    "The sensor's settings haven't been read yet.": "Настройки датчика ещё не прочитаны.",
    "The sensor didn't accept the last change. Try again.": "Датчик не принял последнее изменение. Попробуйте ещё раз.",
    " About {n} days left.": " Осталось примерно {n} дн.",
    "Battery is at {n} %. Charge it soon.{d}": "Заряд батареи {n} %. Скоро нужно зарядить.{d}",
    "No data from the sensor for {n} minutes. Check the battery and that a Bluetooth proxy is in range.": "Нет данных от датчика {n} мин. Проверьте батарею и что Bluetooth-прокси в зоне досягаемости.",
    "Motion has been “detected” for too long. The motion sensor may be stuck.": "Движение «обнаружено» слишком долго. Возможно, датчик движения завис.",
    "Firmware {v} is available.": "Доступна прошивка {v}.",
    "Open firmware": "Открыть прошивку",
    "Integration update v{v} is available": "Доступно обновление интеграции v{v}",
    "Auto-update": "Автообновление",
    "New versions are always shown. With auto-update on, they are also installed by themselves; restart Home Assistant to start using them.": "Новые версии показываются всегда. С автообновлением они ещё и устанавливаются сами; чтобы начать ими пользоваться, перезапустите Home Assistant.",
    "About": "О дополнении", "Version {v} is available.": "Доступна версия {v}.", "Open update": "Открыть обновление",
    "This is the latest version.": "Установлена последняя версия.",
    "Home Assistant integration for the Move Sensor BLE motion sensor: data and settings over Bluetooth or Wi-Fi, firmware updates over Bluetooth through ESPHome Bluetooth proxies.": "Интеграция Home Assistant для датчика движения Move Sensor BLE: данные и настройки по Bluetooth или Wi-Fi, обновление прошивки по Bluetooth через Bluetooth-прокси ESPHome.",
    "Versions": "Версии", "Integration": "Интеграция", "Sensor firmware": "Прошивка датчика", "Built with": "Собрана в",
    "ESPHome Builder": "ESPHome Builder", "{cur} (available {latest})": "{cur} (доступна {latest})", "Home Assistant": "Home Assistant",
    "Links": "Ссылки", "Documentation": "Документация", "What's new (releases)": "Что нового (релизы)", "Firmware changelog": "Изменения прошивки",
    "Source code (GitHub)": "Исходный код (GitHub)", "Integration settings": "Настройки интеграции", "Loading…": "Загрузка…",
    "What's new in v{v}": "Что нового в v{v}", "Release notes could not be loaded — see the releases page.": "Не удалось загрузить описание выпуска — смотрите страницу релизов.",
    "New ESPHome {now} is installed (new esp32 platform). The sensor runs firmware built with ESPHome {was}{idf}.": "Установлен новый ESPHome {now} (новая платформа esp32). Прошивка датчика собрана в ESPHome {was}{idf}.",
    "Update rebuilds the firmware and flashes it, settings stay.": "«Обновить» пересоберёт прошивку и прошьёт датчик, настройки сохранятся.",
    "Over Wi-Fi right away — the sensor is in service mode.": "Прошивка по Wi-Fi сразу — датчик в сервисном режиме.",
    "Over Bluetooth on the next wake (motion in front of the sensor wakes it).": "Прошивка по Bluetooth при ближайшем пробуждении (движение перед датчиком будит его).",
    "Update": "Обновить", "Tap again to confirm": "Нажмите ещё раз для подтверждения", "Building and flashing…": "Сборка и прошивка…",
    "Error: {e}": "Ошибка: {e}",
    "The sensor didn't accept the last settings change.": "Датчик не принял последнее изменение настроек.",
    "Needs attention": "Требует внимания",
    "Close": "Закрыть",
    "Home Assistant history and statistics": "История и статистика Home Assistant",
    "All settings": "Все настройки",
  },
  uk: {
    "Elapsed": "Минуло", "Left": "Лишилось", "Volts": "Напруга", "Elapsed {t}": "Минуло {t}", "Left {t}": "Залишилось {t}", "{d} d": "{d} д",
    "Time on battery since the last charge and the forecast until empty": "Час від батареї з останнього заряджання і прогноз до розряду",
    "On battery {t}": "Від батареї {t}", "On the charger {t}": "На зарядці {t}",
    "{d} d {h} h": "{d} д {h} год", "{h} h": "{h} год", "{h} h {m} min": "{h} год {m} хв", "{m} min": "{m} хв",
    "Since {when}, it was at {p} %. Used {u} %.": "З {when}, тоді було {p} %. Витрачено {u} %.",
    "Since {when}.": "З {when}.",
    "The exact charge time is unknown: counting from when the integration saw a charged battery.": "Точний час заряджання невідомий: відлік із моменту, коли інтеграція побачила заряджену батарею.",
    "The counter starts again when the sensor comes off the charger.": "Лічильник почнеться знову, коли датчик знімуть із зарядки.",
    "On the charger. Elapsed starts again when it is unplugged; Left and Remaining come back an hour later.": "На зарядці. «Минуло» почнеться знову після зняття із зарядки, «Залишилось» і «Залишок» повернуться за годину.",
    "Charged. Left comes back an hour after the charger.": "Заряджено. «Залишилось» повернеться за годину після зарядки.",
    "«Left» is an estimate for now: the exact forecast appears after 2 days on battery.": "«Залишилось» поки що оцінка: точний прогноз з'явиться після 2 діб від батареї.",
    "On battery since the last charge": "Працює від батареї з останнього заряджання",
    "Usage": "Витрата", "Now": "Зараз", "Last time": "Минулого разу", "Counted for": "Час підрахунку", "Charge": "Заряд", "Starts": "Запусків",
    "One start": "Один запуск", "Average current": "Середній струм", "{n} s": "{n} с", "{n} mA": "{n} мА",
    "New numbers come when it wakes up.": "Нові числа прийдуть, коли він прокинеться.",
    "Counted by the sensor, read {when}.": "Рахує сам датчик, прочитано {when}.",
    "It learns the exact usage after the first full discharge.": "Точну витрату він дізнається після першого повного розряду.",
    "Discharges learned from: {n}.": "Враховано розрядів: {n}.",
    "With Wi-Fi": "З Wi-Fi", "Wi-Fi takes {n} mA.": "Wi-Fi бере {n} мА.", "Left with Wi-Fi {t}": "Залишилось з Wi-Fi {t}",
    "Wi-Fi is on: «Left» is the time with it. Turn Wi-Fi off and the usual forecast comes back.": "Увімкнено Wi-Fi: «Залишилось» — час разом із ним. Вимкніть Wi-Fi, і повернеться звичайний прогноз.",
    "Overview": "Огляд", "Settings": "Налаштування", "Advanced": "Розширені",
    "Motion": "Рух", "Temperature": "Температура", "Humidity": "Вологість", "Battery": "Батарея",
    "Temperature & humidity": "Температура і вологість",
    "Waiting for the sensor…": "Чекаємо датчик…", "Blinking · {n} s": "Блимає · {n} с", "Failed, try again": "Не вийшло, ще раз",
    "Firmware": "Прошивка", "Bluetooth": "Bluetooth", "Connection": "Зв'язок", "Wi-Fi (service mode)": "Wi-Fi (сервісний режим)",
    "Calibration": "Калібрування", "Diagnostics": "Діагностика",
    "Days left": "Залишилось днів", "Remaining": "Залишок", "Voltage": "Напруга", "Charging": "Заряджається", "Charged": "Заряджено", "Charged. Days left comes back in an hour.": "Заряджено. Прогноз «Залишилось» повернеться за годину.",
    "On the charger. Days left comes back once it is unplugged.": "На зарядці. Прогноз «Залишилось днів» повернеться після зняття з зарядки.", "Last motion": "Останній рух",
    "PIR stuck": "PIR завис", "Reset Wi-Fi": "Скидання Wi-Fi",
    "Blink LED": "Блимнути LED", "Read": "Прочитати", "Reset": "Скинути", "Press": "Натиснути",
    "Build": "Зібрати", "Run": "Запустити", "Power": "Живлення",
    "No power failures": "Збоїв живлення не було", "check in progress": "триває перевірка",
    "Sensor came back": "Датчик повернувся", "failures in total": "усього збоїв", "What to do": "Що зробити",
    "Power check": "Перевірка живлення", "Details": "Подробиці", "Check the power (10 minutes)": "Перевірити живлення (10 хвилин)",
    "Power log (latest first)": "Журнал (нові зверху)",
    "Reset Wi-Fi on the sensor to the network built into its firmware?": "Скинути Wi-Fi датчика на мережу, вшиту в прошивку?",
    "Panel sections": "Розділи панелі",
    "No Move Sensor BLE sensors are set up.": "Датчики Move Sensor BLE не налаштовані.",
    "{title}: history and settings": "{title}: історія та налаштування",
    "History and settings": "Історія та налаштування",
    "Tap a card for its history and settings. Press and hold for the standard Home Assistant dialog.": "Натисніть на картку — історія та налаштування. Утримуйте — стандартне вікно Home Assistant.",
    "Show more": "Показати більше", "Show less": "Згорнути",
    "Applies on the next wake": "Застосується під час пробудження",
    "Applies on the next wake · the sensor has {v} now": "Застосується під час пробудження · зараз на датчику: {v}",
    "What changes on the next wake": "Що зміниться під час пробудження",
    "Show what changes": "Показати, що зміниться", "Off": "Вимкнено",
    "Changes reach the sensor over Bluetooth on its next wake, or right away while Wi-Fi service mode is on.": "Зміни потраплять у датчик через Bluetooth під час наступного пробудження, а в сервісному режимі Wi-Fi — одразу.",
    "For tuning and troubleshooting. The sensor works fine with the defaults.": "Для тонкого налаштування та пошуку несправностей. Датчик нормально працює з налаштуваннями за замовчуванням.",
    "Configure": "Налаштувати", "Open": "Відкрити",
    "{cur} installed · {latest} available": "встановлено {cur} · доступна {latest}",
    "{cur} · up to date": "{cur} · актуальна",
    "Signal {v}": "Сигнал {v}", "seen just now": "на зв'язку щойно", "seen {n} min ago": "на зв'язку {n} хв тому",
    "Voltage factor {v}": "Коефіцієнт напруги {v}", "Last reset: {v}": "Останнє скидання: {v}",
    "On": "Увімкнено",
    "On — on another network, Home Assistant can't reach it": "Увімкнено — в іншій мережі, Home Assistant його не бачить",
    "On — not connected to a router (only its own Wi-Fi)": "Увімкнено — не підключено до роутера (лише власна точка доступу)",
    "Off — the sensor talks over Bluetooth": "Вимкнено — датчик працює через Bluetooth",
    "The Wi-Fi switch is on, but the sensor is on a network Home Assistant can't reach (for example a guest network). Join its own Wi-Fi from a phone and pick the home network in the Wi-Fi window.": "Перемикач Wi-Fi увімкнено, але датчик у мережі, яку Home Assistant не бачить (наприклад, гостьовій). Підключіться з телефона до його власної точки доступу й виберіть домашню мережу у вікні Wi-Fi.",
    "The Wi-Fi switch is on, but the sensor is not connected to any router. Join its own Wi-Fi from a phone and pick a network in the Wi-Fi window.": "Перемикач Wi-Fi увімкнено, але датчик не підключений до жодного роутера. Підключіться з телефона до його власної точки доступу й виберіть мережу у вікні Wi-Fi.",
    "Wi-Fi is off and the sensor talks over Bluetooth. Turn on the Wi-Fi switch on the sensor (service mode) to change its network or update it faster.": "Wi-Fi вимкнено, датчик працює через Bluetooth. Увімкніть перемикач Wi-Fi на датчику (сервісний режим), щоб змінити мережу або швидше оновити прошивку.",
    "No ESPHome device found for this sensor.": "Для цього датчика не знайдено пристрій ESPHome.",
    "All settings are applied.": "Усі налаштування застосовано.",
    "Saved. The sensor picks the changes up on its next wake (motion wakes it).": "Збережено. Датчик отримає зміни під час наступного пробудження (рух його будить).",
    "The sensor's settings haven't been read yet.": "Налаштування датчика ще не прочитані.",
    "The sensor didn't accept the last change. Try again.": "Датчик не прийняв останню зміну. Спробуйте ще раз.",
    " About {n} days left.": " Залишилось приблизно {n} дн.",
    "Battery is at {n} %. Charge it soon.{d}": "Заряд батареї {n} %. Незабаром потрібно зарядити.{d}",
    "No data from the sensor for {n} minutes. Check the battery and that a Bluetooth proxy is in range.": "Немає даних від датчика {n} хв. Перевірте батарею та чи Bluetooth-проксі в зоні досяжності.",
    "Motion has been “detected” for too long. The motion sensor may be stuck.": "Рух «виявлено» занадто довго. Можливо, датчик руху завис.",
    "Firmware {v} is available.": "Доступна прошивка {v}.",
    "Open firmware": "Відкрити прошивку",
    "Integration update v{v} is available": "Доступне оновлення інтеграції v{v}",
    "Auto-update": "Автооновлення",
    "New versions are always shown. With auto-update on, they are also installed by themselves; restart Home Assistant to start using them.": "Нові версії показуються завжди. З автооновленням вони ще й встановлюються самі; щоб почати ними користуватися, перезапустіть Home Assistant.",
    "About": "Про доповнення", "Version {v} is available.": "Доступна версія {v}.", "Open update": "Відкрити оновлення",
    "This is the latest version.": "Встановлено останню версію.",
    "Home Assistant integration for the Move Sensor BLE motion sensor: data and settings over Bluetooth or Wi-Fi, firmware updates over Bluetooth through ESPHome Bluetooth proxies.": "Інтеграція Home Assistant для датчика руху Move Sensor BLE: дані й налаштування через Bluetooth або Wi-Fi, оновлення прошивки через Bluetooth за допомогою Bluetooth-проксі ESPHome.",
    "Versions": "Версії", "Integration": "Інтеграція", "Sensor firmware": "Прошивка датчика", "Built with": "Зібрано в",
    "ESPHome Builder": "ESPHome Builder", "{cur} (available {latest})": "{cur} (доступна {latest})", "Home Assistant": "Home Assistant",
    "Links": "Посилання", "Documentation": "Документація", "What's new (releases)": "Що нового (релізи)", "Firmware changelog": "Зміни прошивки",
    "Source code (GitHub)": "Вихідний код (GitHub)", "Integration settings": "Налаштування інтеграції", "Loading…": "Завантаження…",
    "What's new in v{v}": "Що нового у v{v}", "Release notes could not be loaded — see the releases page.": "Не вдалося завантажити опис випуску — дивіться сторінку релізів.",
    "New ESPHome {now} is installed (new esp32 platform). The sensor runs firmware built with ESPHome {was}{idf}.": "Встановлено новий ESPHome {now} (нова платформа esp32). Прошивку датчика зібрано в ESPHome {was}{idf}.",
    "Update rebuilds the firmware and flashes it, settings stay.": "«Оновити» перезбере прошивку й прошиє датчик, налаштування збережуться.",
    "Over Wi-Fi right away — the sensor is in service mode.": "Прошивка через Wi-Fi одразу — датчик у сервісному режимі.",
    "Over Bluetooth on the next wake (motion in front of the sensor wakes it).": "Прошивка через Bluetooth при найближчому пробудженні (рух перед датчиком будить його).",
    "Update": "Оновити", "Tap again to confirm": "Натисніть ще раз для підтвердження", "Building and flashing…": "Збирання та прошивка…",
    "Error: {e}": "Помилка: {e}",
    "The sensor didn't accept the last settings change.": "Датчик не прийняв останню зміну налаштувань.",
    "Needs attention": "Потребує уваги",
    "Close": "Закрити",
    "Home Assistant history and statistics": "Історія та статистика Home Assistant",
    "All settings": "Усі налаштування",
  },
};
let LANG = "en";
// v1.29: version of this file (from ?v= in its URL) — after an integration update an open browser tab keeps
// the old panel until a reload; the panel config carries the new version, so reload once when they differ
const SELF_VERSION = (() => { try { return new URL(import.meta.url).searchParams.get("v"); } catch (e) { return null; } })();
const langOf = (hass) => String((hass && ((hass.locale && hass.locale.language) || hass.language)) || "en").toLowerCase().split(/[-_]/)[0];
function tr(text, vars) {
  const s = (I18N[LANG] && I18N[LANG][text]) || text;
  return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : s;
}

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "settings", label: "Settings" },
  { id: "advanced", label: "Advanced" },
  { id: "about", label: "About" },
];

// keys used by the layout; anything else the integration adds lands in Advanced › Diagnostics
const SHEETS = {
  motion: { entity: "occupancy", title: "Motion", info: ["last_motion", "pir_stuck"],
            settings: ["setting_keep_time", "setting_led", "setting_detect_delay", "setting_motion_refresh"] },
  temp: { entity: "temperature", title: "Temperature", info: [],
          settings: ["setting_climate_interval", "setting_temp_offset"] },
  hum: { entity: "humidity", title: "Humidity", info: [],
         settings: ["setting_climate_interval", "setting_hum_offset"] },
  bat: { entity: "battery", title: "Battery", info: ["battery_days_left", "battery_remaining", "voltage"],
         settings: ["setting_battery_capacity", "setting_battery_low"] },
};

const GROUPS = [
  { title: "Motion", rows: ["setting_keep_time", "setting_led"], more: ["setting_detect_delay", "setting_motion_refresh"] },
  { title: "Temperature & humidity", rows: ["setting_climate_interval"], more: ["setting_temp_offset", "setting_hum_offset"] },
  { title: "Battery", rows: ["setting_battery_capacity", "setting_battery_low"], more: [] },
];

const SECTIONS = [
  { id: "firmware", title: "Firmware", icon: "mdi:chip" },
  { id: "bluetooth", title: "Connection", icon: "mdi:connection",
    keys: ["link", "signal_level", "signal", "last_seen", "tx_power", "setting_motion_window",
           "setting_climate_window", "auto_window", "identify"] },
  { id: "wifi", title: "Wi-Fi (service mode)", icon: "mdi:wifi" },
  { id: "calibration", title: "Calibration", icon: "mdi:tune-vertical",
    keys: ["setting_voltage_factor", "pir_stuck_threshold"] },
  // v1.32: power failures — tiles, then the report as text and the two actions as full-width rows
  { id: "power", title: "Power", icon: "mdi:power-plug-battery-outline",
    keys: [] },
  { id: "diagnostics", title: "Diagnostics", icon: "mdi:stethoscope",
    keys: ["device_id", "voltage", "battery_remaining", "last_reset_reason", "brownout_count", "crash_count",
           "ota_key", "settings_status", "settings_change", "settings_read", "wifi_reset"] },
];

// how each setting is changed (card feature): buttons = − value +, slider, box = text field (keyboard)
const CONTROL = {
  setting_battery_low: "slider",
  setting_battery_capacity: "box",
};
const SHORT = { battery_days_left: "Days left", battery_remaining: "Remaining", voltage: "Voltage",
                last_motion: "Last motion", pir_stuck: "PIR stuck", wifi_reset: "Reset Wi-Fi" };
const ACTION_NAMES = { identify: "Blink LED", settings_read: "Read", wifi_reset: "Reset" };
const DANGER = { wifi_reset: "Reset Wi-Fi on the sensor to the network built into its firmware?" };
const LAYOUT_KEYS = new Set([
  ...Object.values(SHEETS).flatMap((s) => [s.entity, ...s.info, ...s.settings]),
  ...GROUPS.flatMap((g) => [...g.rows, ...g.more]),
  ...SECTIONS.flatMap((s) => s.keys || []),
  "firmware", "ota_status", "ota_progress", "firmware_version", "ota_flash", "ota_build_flash", "ota_cancel",
  "integration_auto_update",
  "on_battery_since",   // v1.34: the Battery tile and sheet show it as «On battery 5 d 3 h»   // v1.29.2: on the «About» tab
  "power_report", "power_report_build", "power_test_run", "last_power_loss", "power_loss_count", "power_test",   // v1.32: in the «Power» section, not as tiles
]);

class MoveSensorBlePanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._cards = [];
    this._tab = this._tabFromHash();
    this._sheet = null;
    this._more = {};
    this._open = { bluetooth: false };
    this._onHash = () => { const t = this._tabFromHash(); if (t !== this._tab) { this._tab = t; this._render(); } };
    this._onKey = (e) => { if (e.key === "Escape" && this._sheet) this._closeSheet(); };
    // v1.35.22: like HA dialogs, the sheet has its own history entry, so Android Back closes it.
    // A dialog HA opens over the sheet (history) keeps our entry ({...state} + its own), so coming back to it keeps the sheet.
    this._onPop = (e) => {
      if (this._sheetHist && !(e.state && e.state.msbSheet)) {
        this._sheetHist = false;
        if (this._sheet) this._closeSheet(true);
        const after = this._afterPop; this._afterPop = null;
        if (after) after();
      }
    };
    this._onVV = () => this._keyboard();
    // v1.35.18: the header stays on top; once the page scrolls under it, it turns frosted (blur)
    this._onScroll = () => {
      if (!this._appbar) return;
      const y = window.scrollY;
      if (y > 6) this._appbar.classList.add("scrolled");
      else if (y <= 0) this._appbar.classList.remove("scrolled");
    };
  }

  connectedCallback() {
    this._idTick = setInterval(() => this._fillIdentify(), 1000);
    this._tick = setInterval(() => { this._fillSince(); this._fillOnBattery(); }, 15000);   // the relative time moves on without a state change
    window.addEventListener("hashchange", this._onHash);
    window.addEventListener("keydown", this._onKey);
    window.addEventListener("popstate", this._onPop);
    window.addEventListener("scroll", this._onScroll, { passive: true });
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", this._onVV);
      window.visualViewport.addEventListener("scroll", this._onVV);
    }
  }

  disconnectedCallback() {
    clearInterval(this._tick);
    clearInterval(this._idTick);
    window.removeEventListener("hashchange", this._onHash);
    window.removeEventListener("keydown", this._onKey);
    window.removeEventListener("popstate", this._onPop);
    window.removeEventListener("scroll", this._onScroll);
    if (window.visualViewport) {
      window.visualViewport.removeEventListener("resize", this._onVV);
      window.visualViewport.removeEventListener("scroll", this._onVV);
    }
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    const lang = langOf(hass);
    const langChanged = lang !== LANG;
    LANG = lang;
    if ((first || langChanged) && this._config) { this._render(); return; }
    for (const c of this._cards) c.hass = hass;
    if (this._menu) this._menu.hass = hass;
    this._refreshLive();
  }

  set panel(panel) {
    const cfg = (panel && panel.config) || {};
    if (SELF_VERSION && cfg.version && cfg.version !== SELF_VERSION) {
      const key = `msb-panel-reload-${cfg.version}`;
      let done = false;
      try { done = sessionStorage.getItem(key) === "1"; sessionStorage.setItem(key, "1"); } catch (e) { done = true; }
      if (!done) { location.reload(); return; }
    }
    const changed = JSON.stringify(cfg) !== JSON.stringify(this._config || null);
    this._config = cfg;
    if (changed && this._hass) this._render();
  }

  set narrow(v) {
    const changed = !!v !== !!this._narrow;
    this._narrow = v;
    if (this._menu) this._menu.narrow = v;
    if (changed && this._hass && this._config && !this._sheet) this._render();   // phone layout of the tiles
  }

  _tabFromHash() {
    const h = (location.hash || "").replace("#", "");
    return TABS.some((t) => t.id === h) ? h : "overview";
  }

  get _dev() {
    return ((this._config && this._config.devices) || [])[0];
  }

  _id(key) {
    const d = this._dev;
    return d && d.ids ? d.ids[key] : undefined;
  }

  _st(key) {
    const id = this._id(key);
    return id && this._hass ? this._hass.states[id] : undefined;
  }

  // charging comes from the sensor itself (firmware 1.9.0+, li_battery), as the Battery attribute
  _charging() {
    const b = this._st("battery");
    return !!(b && b.attributes && b.attributes.charging === true);
  }

  // v1.35.24: the charge ended less than an hour ago and the battery sits near 100 %
  _charged() {
    const b = this._st("battery");
    return !!(b && b.attributes && b.attributes.charged === true);
  }

  // v1.34: how long the sensor has run on battery since it came off the charger (or how long it has charged)
  _onBattery() {
    const st = this._st("on_battery_since");
    if (!st) return null;
    const a = st.attributes || {};
    const charging = this._charging();
    const t = Date.parse(charging ? a.charging_since : st.state);
    if (isNaN(t)) return null;
    return { charging, t, sec: Math.max(0, (Date.now() - t) / 1000), approx: !!a.approximate,
             start: a.start_percent, used: a.used_percent };
  }

  _dur(sec) {
    const m = Math.floor(sec / 60), h = Math.floor(m / 60), d = Math.floor(h / 24);
    // v1.35.14: days, hours and minutes together (zero parts left out): «2 д 5 ч 12 мин»
    const parts = [];
    if (d) parts.push(tr("{d} d", { d }));
    if (h % 24) parts.push(tr("{h} h", { h: h % 24 }));
    if (m % 60 || !parts.length) parts.push(tr("{m} min", { m: m % 60 }));
    return parts.join(" ");
  }

  // v1.35.27: the forecast is a guess until the percent has a trend of 2 days; v1.36: or until the sensor has
  // learned its own current from a full discharge (method «counter», firmware 1.11.0+)
  _leftIsGuess(dl) {
    const m = dl && dl.attributes && dl.attributes.method;
    if (m === "wifi") return !dl.attributes.wifi_learned;
    return !!m && !["trend", "empty", "counter", "charging", "after_charge"].includes(m);
  }

  // v1.37: Wi-Fi is on — «Left» is the time in this mode (hours, not weeks)
  _leftWithWifi(dl) {
    return !!dl && !!dl.attributes && dl.attributes.method === "wifi";
  }

  // v1.36.1: numbers older than 10 min — ask for new ones; they come when the sensor wakes up next
  _askUsage() {
    const st = this._st("on_battery_since"), c = st && st.attributes && st.attributes.counter;
    if (!c || Date.now() - new Date(c.updated) < 600000) return;
    this._usageAsked = c.updated;
    this._hass.callService("move_sensor_ble_ota", "read_counter", {}, undefined, false).catch(() => { this._usageAsked = null; });
  }

  // the open window follows the numbers: redrawn only when they were read again
  _fillUsage() {
    const st = this._st("on_battery_since"), c = st && st.attributes && st.attributes.counter;
    const sig = JSON.stringify([c || null, this._usageAsked || null]);
    if (sig === this._usageShown) return;
    this._usageShown = sig;
    this._usageBox.replaceChildren(...(this._usage() || []));
  }

  // v1.36: what the sensor has counted itself (firmware 1.11.0+): this discharge next to the last one
  _usage() {
    const st = this._st("on_battery_since"), c = st && st.attributes && st.attributes.counter;
    const cols = c ? [["Now", c.now], ["Last time", c.last]].filter(([, v]) => v) : [];
    if (!cols.length) return null;
    const lang = (this._hass.locale && this._hass.locale.language) || this._hass.language || "en";
    const num = (v, d) => v.toLocaleString(lang, { minimumFractionDigits: d, maximumFractionDigits: d });
    const day = (t) => new Date(t).toLocaleDateString(lang, { day: "numeric", month: "short" });
    const table = this._el("div", { class: "usage", style: `--cols:${cols.length}` }, [this._el("div")]);
    for (const [name, v] of cols) {
      const dates = v.since && v.end ? `${day(v.since)} – ${day(v.end)}` : "";
      table.appendChild(this._el("div", { class: "uh" }, [this._el("span", { text: tr(name) }), dates && this._el("span", { class: "attsub", text: dates })]));
    }
    const rows = [
      ["Counted for", (v) => this._dur((v.hours < 1 ? v.hours : Math.round(v.hours)) * 3600)],
      ["Charge", (v) => (v.pct >= v.start_pct ? `${v.pct} %` : `${v.start_pct} → ${v.pct} %`)],
      ["Starts", (v) => (v.starts == null ? "—" : num(v.starts, 0))],
      ["One start", (v) => (v.start_s == null ? "—" : tr("{n} s", { n: num(v.start_s, 1) }))],
      ["Average current", (v) => (v.ma == null ? "—" : tr("{n} mA", { n: num(v.ma, 2) }))],
    ];
    // v1.37 (firmware 1.12.0+): only when Wi-Fi was on in one of the discharges
    if (cols.some(([, v]) => v.wifi_s >= 60)) rows.push(["With Wi-Fi", (v) => (v.wifi_s == null ? "—" : this._dur(v.wifi_s))]);
    for (const [name, get] of rows) {
      table.appendChild(this._el("div", { class: "vk", text: tr(name) }));
      for (const [, v] of cols) table.appendChild(this._el("div", { class: "vv", text: get(v) }));
    }
    const when = new Date(c.updated).toLocaleString(lang, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
    const asked = this._usageAsked && this._usageAsked === c.updated;
    const note = `${tr("Counted by the sensor, read {when}.", { when })} ` +
      (asked ? `${tr("New numbers come when it wakes up.")} ` : "") +
      (c.learned ? tr("Discharges learned from: {n}.", { n: c.learned }) : tr("It learns the exact usage after the first full discharge.")) +
      (c.wifi_ma ? ` ${tr("Wi-Fi takes {n} mA.", { n: num(c.wifi_ma, 0) })}` : "");
    return [this._el("h3", { text: tr("Usage") }), table, this._el("p", { class: "note", text: note })];
  }

  // v1.34.1: two plain lines — how long since the charger and how long is left (Battery days left)
  _obLines(short) {
    const ob = this._onBattery();
    if (!ob || ob.charging) return [];   // v1.35.26: nothing to count on the charger — the «Charging» badge is enough
    // the full time on a phone too: there the two parts stand in two lines (v1.35.14)
    const dur = (sec) => this._dur(sec);
    // v1.35.24: on the charger «Elapsed» is 0 and «Left» is a dash; the column never disappears
    const lines = [tr("Elapsed {t}", { t: ob.charging ? dur(0) : dur(ob.sec) })];   // short; «approximate» is explained in the window
    const dl = this._st("battery_days_left"), d = dl ? parseFloat(dl.state) : NaN;
    // v1.35.27: until the trend of the percent has 2 days the forecast is an estimate from the wake statistics: «≈»
    const est = this._leftIsGuess(dl) ? "≈ " : "";
    lines.push(tr(this._leftWithWifi(dl) ? "Left with Wi-Fi {t}" : "Left {t}", { t: ob.charging || isNaN(d) ? "—" : est + dur(d * 86400) }));
    return lines;
  }

  _obText(short) {
    const ob = this._onBattery();
    if (!ob) return "";
    if (ob.charging) return tr("On the charger {t}", { t: this._dur(ob.sec) });
    return this._obLines().join(" · ");
  }

  _obNote() {
    const ob = this._onBattery();
    if (!ob) return "";
    if (ob.charging) return tr("On the charger. Elapsed starts again when it is unplugged; Left and Remaining come back an hour later.");
    const lang = (this._hass.locale && this._hass.locale.language) || this._hass.language || "en";
    const when = new Date(ob.t).toLocaleString(lang, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
    // v1.35.25: «Used 0 %» right after the charger reads as a bug: the spent part only when there is something to show
    let s = ob.start != null && ob.used != null && (ob.used >= 1 || ob.sec >= 86400)
      ? tr("Since {when}, it was at {p} %. Used {u} %.", { when, p: Math.round(ob.start), u: ob.used })
      : tr("Since {when}.", { when });
    if (this._charged()) s += " " + tr("Charged. Left comes back an hour after the charger.");
    const dl = this._st("battery_days_left");
    if (this._leftWithWifi(dl))
      s += " " + tr("Wi-Fi is on: «Left» is the time with it. Turn Wi-Fi off and the usual forecast comes back.");
    else if (this._leftIsGuess(dl))
      s += " " + tr("«Left» is an estimate for now: the exact forecast appears after 2 days on battery.");
    if (ob.approx) s += " " + tr("The exact charge time is unknown: counting from when the integration saw a charged battery.");
    return s;
  }

  // «Move Sensor BLE Keep time» -> «Keep time»
  _name(entityId) {
    const st = this._hass && this._hass.states[entityId];
    const fn = (st && st.attributes && st.attributes.friendly_name) || entityId;
    for (const p of (this._dev && this._dev.strip) || []) {
      if (p && fn.startsWith(p + " ") && fn.length > p.length + 1) return fn.slice(p.length + 1);
    }
    return fn;
  }

  _card(cfg) {
    const el = this._helpers.createCardElement(cfg);
    el.hass = this._hass;
    this._cards.push(el);
    return el;
  }

  _wide(el) {
    el.classList.add("wide");
    return el;
  }

  _el(tag, attrs = {}, children = []) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null || v === false) continue;
      if (k === "text") el.textContent = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2).toLowerCase(), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const c of [].concat(children)) if (c) el.appendChild(c);
    return el;
  }

  // ---------- card configs ----------
  _settingCard(key) {
    const id = this._id(key);
    if (!id) return null;
    const domain = id.split(".")[0];
    const name = this._name(id);
    if (domain === "switch") {
      return { type: "tile", entity: id, name, tap_action: { action: "toggle" }, icon_tap_action: { action: "toggle" },
               features: [{ type: "toggle" }], features_position: name.length <= 14 ? "inline" : "bottom" };
    }
    if (domain === "number") {
      const mode = CONTROL[key] || "buttons";
      if (mode === "box") return { type: "entities", entities: [{ entity: id, name }] };
      return { type: "tile", entity: id, name, hold_action: { action: "more-info" },
               features: [{ type: "numeric-input", style: mode }],
               // control beside the name only when the name fits; long names keep it below (no cut-off text)
               features_position: mode === "buttons" && name.length <= 14 ? "inline" : "bottom" };
    }
    return this._infoCard(key);
  }

  // a setting card + «applies on the next wake» tag under it; _fillPending() lights both up
  // while Home Assistant still waits for the sensor to take the new value (entity attribute «pending»)
  _setEl(key) {
    const c = this._settingCard(key);
    if (!c) return null;
    const tag = this._el("div", { class: "pendtag", hidden: true },
      [this._el("ha-icon", { icon: "mdi:timer-sand" }), this._el("span")]);
    const wrap = this._el("div", { class: "setwrap" }, [this._card(c), tag]);
    this._pendEls.push({ id: this._id(key), wrap, tag, key: null });
    return wrap;
  }

  // value the sensor still has (attribute applied_value), formatted like the entity state
  _fmtVal(st, v) {
    if (v === undefined || v === null || v === "") return "";
    const sw = st.entity_id.startsWith("switch.");
    if (sw) v = v === true || v === "on" || v === 1 ? "on" : "off";
    try { return this._hass.formatEntityState(st, String(v)); } catch (e) { /* older frontend */ }
    if (sw) return tr(v === "on" ? "On" : "Off");
    const u = st.attributes.unit_of_measurement;
    return u ? `${v} ${u}` : String(v);
  }

  // every setting entity of the sensor that HA has changed and the sensor hasn't confirmed yet
  _pendingList() {
    const ids = (this._dev && this._dev.ids) || {};
    const out = [];
    for (const [k, id] of Object.entries(ids)) {
      if (!k.startsWith("setting_")) continue;
      const st = this._hass && this._hass.states[id];
      if (!st || !st.attributes || st.attributes.pending !== true) continue;
      out.push({ id, name: this._name(id), was: this._fmtVal(st, st.attributes.applied_value),
                 now: this._fmtVal(st, st.state) });
    }
    return out.sort((a, b) => a.name.localeCompare(b.name));
  }

  _fillPending() {
    if (!this._hass) return;
    const list = this._pendingList();
    const byId = new Map(list.map((p) => [p.id, p]));
    this._pendEls = (this._pendEls || []).filter((p) => p.wrap.isConnected);
    for (const p of this._pendEls) {
      const it = byId.get(p.id);
      const k = it ? `1|${it.was}|${LANG}` : "0";
      if (k === p.key) continue;
      p.key = k;
      p.wrap.classList.toggle("pend", !!it);
      p.tag.hidden = !it;
      p.tag.querySelector("span").textContent = !it ? ""
        : (it.was ? tr("Applies on the next wake · the sensor has {v} now", { v: it.was }) : tr("Applies on the next wake"));
    }
    // counter on the Settings tab: visible from Overview / Advanced too
    if (this._setTab) {
      const c = this._setTab.querySelector(".cnt");
      if (c) { c.hidden = !list.length; c.textContent = list.length ? String(list.length) : ""; }
      this._setTab.title = list.length ? tr("What changes on the next wake") : "";
    }
    // ⓘ next to «Saved…»: tooltip + tap-to-open list «Keep time: 30 s → 60 s»
    if (this._syncInfo && this._syncInfo.isConnected) {
      const lines = list.map((p) => `${p.name}: ${p.was ? p.was + " → " : ""}${p.now}`);
      this._syncInfo.hidden = !list.length;
      this._syncInfo.title = list.length ? `${tr("What changes on the next wake")}:\n${lines.join("\n")}` : "";
      this._syncInfo.setAttribute("aria-label", tr("Show what changes"));
      this._syncInfo.setAttribute("aria-expanded", this._pendOpen && list.length ? "true" : "false");
      const show = !!(this._pendOpen && list.length);
      const key = show ? lines.join("|") + LANG : "";
      if (this._pendList.dataset.k !== key) {
        this._pendList.dataset.k = key;
        this._pendList.innerHTML = "";
        for (const p of list) {
          this._pendList.appendChild(this._el("li", {}, [
            this._el("span", { class: "pn", text: p.name }),
            p.was ? this._el("span", { class: "pw", text: p.was }) : null,
            p.was ? this._el("ha-icon", { icon: "mdi:arrow-right" }) : null,
            this._el("span", { class: "pv", text: p.now })]));
        }
      }
      this._pendList.hidden = !show;
    }
    return list;
  }

  _infoCard(key) {
    const id = this._id(key);
    if (!id) return null;
    const domain = id.split(".")[0];
    const name = this._name(id);
    if (domain === "button") {
      const action = { action: "perform-action", perform_action: "button.press", target: { entity_id: id } };
      if (DANGER[key]) action.confirmation = { text: tr(DANGER[key]) };
      // a button row says what happens («Blink LED») — a tile would show the last press time instead
      return { type: "entities", entities: [{ type: "button", entity: id, name: SHORT[key] ? tr(SHORT[key]) : name, action_name: tr(ACTION_NAMES[key] || "Press"),
                                              tap_action: action }] };
    }
    if (domain === "number" || domain === "switch") return this._settingCard(key);
    return { type: "tile", entity: id, name, tap_action: { action: "more-info" } };
  }

  // trend graph to the card edges: the tile keeps a 12 px padding around its features and has no
  // CSS variable for it, so add one rule inside the tile itself (only for tiles with a graph)
  _edgeToEdge(card) {
    const apply = (tries = 0) => {
      const sr = card.shadowRoot;
      if (!sr || !sr.querySelector("hui-card-features")) { if (tries < 50) setTimeout(() => apply(tries + 1), 100); return; }
      if (sr.querySelector("style[data-msb-edge]")) return;
      const st = document.createElement("style");
      st.setAttribute("data-msb-edge", "");
      // the trend graph closes its fill 3.5 of 42 units above its bottom (hui-graph-base),
      // which leaves a strip under the fill: shift the graph down 4px, ha-card clips it
      st.textContent = "hui-card-features { padding: 0 !important; transform: translateY(4px); } ha-card { overflow: hidden; }";
      sr.appendChild(st);
    };
    Promise.resolve(card.updateComplete).then(() => apply());
  }

  // ha-expansion-panel tints its header on any focus (.top.focused), so after a mouse click the header
  // stays highlighted; keep the tint for keyboard focus only. Adopted sheets win ties, so the selector is stronger
  _noClickTint(panel) {
    const apply = (tries = 0) => {
      const sr = panel.shadowRoot;
      if (!sr || !sr.querySelector(".top")) { if (tries < 50) setTimeout(() => apply(tries + 1), 100); return; }
      if (sr.querySelector("style[data-msb-tint]")) return;
      const st = document.createElement("style");
      st.setAttribute("data-msb-tint", "");
      st.textContent = ":host div.top.focused { background: none; } :host div.top.focused:has(#summary:focus-visible) { background: var(--input-fill-color); }";
      sr.appendChild(st);
    };
    Promise.resolve(panel.updateComplete).then(() => apply());
  }

  // ---------- render ----------
  async _render() {
    if (this._rendering) { this._again = true; return; }
    this._rendering = true;
    try {
      this._helpers = this._helpers || (await window.loadCardHelpers());
      this._cards = [];
      this._pendEls = [];
      const root = this.shadowRoot;
      root.innerHTML = "";
      root.appendChild(this._el("style", { text: STYLE }));
      const bar = this._el("header", { class: "appbar" });
      this._appbar = bar;
      const head = this._el("div", { class: "toolbar" });
      this._menu = document.createElement("ha-menu-button");
      this._menu.hass = this._hass;
      this._menu.narrow = this._narrow;
      head.appendChild(this._menu);
      head.appendChild(this._el("div", { class: "title", text: "Move Sensor BLE" }));
      // v1.28: версия интеграции в шапке; нажатие — вкладка «О дополнении»
      if (this._config && this._config.version) {
        this._verBtn = this._el("button", { class: "ver", title: tr("About"), onclick: () => { location.hash = "about"; } });
        head.appendChild(this._verBtn);
      }
      bar.appendChild(head);

      const tabs = this._el("div", { class: "tabs", role: "tablist", "aria-label": tr("Panel sections") });
      for (const t of TABS) {
        const b = this._el("button", {
          role: "tab", "aria-selected": t.id === this._tab ? "true" : "false", class: t.id === this._tab ? "tab on" : "tab",
          text: tr(t.label), onclick: () => { location.hash = t.id; },
        });
        if (t.id === "settings") { this._setTab = b; b.appendChild(this._el("span", { class: "cnt", hidden: true })); }
        if (t.id === "about") { this._aboutTab = b; b.appendChild(this._el("span", { class: "dot", hidden: true })); }
        tabs.appendChild(b);
      }
      bar.appendChild(tabs);
      root.appendChild(bar);
      this._onScroll();
      this._fillVer();   // after the tabs: the «About» dot lives there

      const main = this._el("div", { class: "content" });
      root.appendChild(main);
      if (this._tab === "about") { this._about(main); return; }
      if (!this._dev) {
        main.appendChild(this._el("p", { class: "note", text: tr("No Move Sensor BLE sensors are set up.") }));
        return;
      }
      if (this._tab === "overview") this._overview(main);
      else if (this._tab === "settings") this._settings(main);
      else this._advanced(main);
      if (this._sheet) this._renderSheet();
      this._refreshLive();
    } finally {
      this._rendering = false;
      if (this._again) { this._again = false; this._render(); }
    }
  }

  _overview(main) {
    const badges = ["link", "signal_level", "last_seen", "settings_status"]
      .map((k) => this._id(k)).filter(Boolean)
      .map((e) => ({ type: "entity", entity: e, show_name: true, show_state: true, show_icon: true, name: this._name(e) }));
    // v1.26.1: on the charger — a badge next to the link / signal ones («Charging 92 %»)
    if (this._charging() && this._id("battery")) badges.unshift({ type: "entity", entity: this._id("battery"),
      show_name: true, show_state: true, show_icon: true, name: tr("Charging"), icon: "mdi:battery-charging", color: "green" });
    // on a phone the name is already in the toolbar — keep the row for the badges
    main.appendChild(this._card(this._narrow ? { type: "heading", heading: "", badges }
      : { type: "heading", heading: this._dev.title, heading_style: "title", icon: "mdi:motion-sensor", badges }));
    this._attention = this._el("div", { class: "attention", role: "status", hidden: true });
    this._attKey = null;   // new box: fill it even if the items did not change
    main.appendChild(this._attention);

    const grid = this._el("div", { class: "tiles" });
    for (const [key, sh] of Object.entries(SHEETS)) {
      const id = this._id(sh.entity);
      if (!id) continue;
      const open = { action: "fire-dom-event", msb_sheet: key };
      const cfg = { type: "tile", entity: id, name: tr(sh.title), tap_action: open, icon_tap_action: open,
                    hold_action: { action: "more-info" } };
      if (this._narrow) { cfg.vertical = true; cfg.content_layout = "vertical"; }
      // "Detected · 2 hours ago" shows a stuck PIR at a glance. A half-width phone tile cuts that line
      // with an ellipsis, so there the time goes under the state, where the other tiles have their graph
      if (key === "motion") cfg.state_content = this._narrow ? "state" : ["state", "last_changed"];
      else cfg.features = [{ type: "trend-graph", hours_to_show: 24 }];
      const chg = key === "bat" && this._charging();
      const chd = key === "bat" && !chg && this._charged();
      if (chg) { cfg.icon = "mdi:battery-charging"; cfg.color = "green"; }
      if (chd) { cfg.icon = "mdi:battery-check"; cfg.color = "green"; }
      const wrap = this._el("div", { class: "tilewrap" });
      const tile = this._card(cfg);
      if (cfg.features) this._edgeToEdge(tile);
      wrap.appendChild(tile);
      if (chg || chd) {
        wrap.appendChild(this._el("div", { class: "chg" + (this._narrow ? " narrow" : ""), role: "status",
          title: tr(chg ? "On the charger. Days left comes back once it is unplugged." : "Charged. Days left comes back in an hour.") },
          [this._el("ha-icon", { icon: chg ? "mdi:lightning-bolt" : "mdi:check" }), this._narrow ? null : this._el("span", { text: tr(chg ? "Charging" : "Charged") })]));
      }
      if (key === "bat" && this._onBattery()) {
        // v1.34: how long on battery since the last charge; the text moves on in _fillSince
        this._obPill = this._el("div", { class: "obt" + (this._narrow ? " narrow" : ""), role: "status",
          title: tr("Time on battery since the last charge and the forecast until empty") },
          [this._el("div"), this._el("div")]);
        wrap.appendChild(this._obPill);
        // v1.35.15: the tile width changes (window, sidebar, rotation): re-check one line vs two
        if (this._obRO) this._obRO.disconnect();
        if (window.ResizeObserver) {
          this._obRO = new ResizeObserver(() => this._layoutOb());
          this._obRO.observe(this._obPill);
        }
        this._obTile = tile;
        this._reserveObLine(0);
      }
      if (key === "motion" && this._narrow) {
        this._since = this._el("div", { class: "since", "aria-hidden": "true" },
          [this._el("ha-icon", { icon: "mdi:clock-outline" }), this._el("span")]);
        wrap.appendChild(this._since);
      }
      wrap.appendChild(this._el("button", {
        class: "cog", "aria-label": tr("{title}: history and settings", { title: tr(sh.title) }), title: tr("History and settings"),
        onclick: () => this._openSheet(key),
      }, [this._el("ha-icon", { icon: "mdi:cog-outline" })]));
      grid.appendChild(wrap);
    }
    grid.addEventListener("ll-custom", (e) => {
      const k = e.detail && e.detail.msb_sheet;
      if (k) { e.stopPropagation(); this._openSheet(k); }
    });
    main.appendChild(grid);
    main.appendChild(this._el("p", { class: "note",
      text: tr("Tap a card for its history and settings. Press and hold for the standard Home Assistant dialog.") }));
  }

  _settings(main) {
    // «Saved…» + ⓘ: hover shows what changes (title), tap opens the list (phones have no hover)
    this._syncText = this._el("span");
    this._syncInfo = this._el("button", { class: "syncinfo", hidden: true, "aria-expanded": this._pendOpen ? "true" : "false",
      onclick: () => { this._pendOpen = !this._pendOpen; this._fillPending(); } }, [this._el("ha-icon", { icon: "mdi:information-outline" })]);
    this._pendList = this._el("ul", { class: "pendlist", hidden: true });
    this._sync = this._el("div", { class: "sync", role: "status" }, [this._syncText, this._syncInfo]);
    main.appendChild(this._sync);
    main.appendChild(this._pendList);
    const cols = this._el("div", { class: "groups" });
    for (const g of GROUPS) {
      const col = this._el("section", { class: "group", "aria-label": tr(g.title) });
      col.appendChild(this._el("h2", { text: tr(g.title) }));
      for (const k of g.rows) { const el = this._setEl(k); if (el) col.appendChild(el); }
      const more = g.more.filter((k) => this._id(k));
      if (more.length) {
        const open = !!this._more[g.title];
        col.appendChild(this._el("button", {
          class: "textbtn", "aria-expanded": open ? "true" : "false", text: open ? tr("Show less") : tr("Show more"),
          onclick: () => { this._more[g.title] = !open; this._render(); },
        }));
        if (open) for (const k of more) { const el = this._setEl(k); if (el) col.appendChild(el); }
      }
      cols.appendChild(col);
    }
    main.appendChild(cols);
    main.appendChild(this._el("p", { class: "note",
      text: tr("Changes reach the sensor over Bluetooth on its next wake, or right away while Wi-Fi service mode is on.") }));
  }

  _advanced(main) {
    main.appendChild(this._el("p", { class: "note", text: tr("For tuning and troubleshooting. The sensor works fine with the defaults.") }));
    const ids = (this._dev && this._dev.ids) || {};
    const extra = Object.keys(ids).filter((k) => !LAYOUT_KEYS.has(k)).sort();
    for (const sec of SECTIONS) {
      const panel = document.createElement("ha-expansion-panel");
      panel.outlined = true;
      panel.header = tr(sec.title);
      panel.leftChevron = false;
      panel.expanded = !!this._open[sec.id];
      panel.setAttribute("header", tr(sec.title));
      const sum = this._summary(sec.id);
      if (sum) { panel.secondary = sum; panel.setAttribute("secondary", sum); }
      panel.addEventListener("expanded-changed", (e) => { this._open[sec.id] = e.detail.expanded; });
      const icon = this._el("ha-icon", { slot: "leading-icon", icon: this._secIcon(sec) });
      panel.appendChild(icon);
      (this._secIcons = this._secIcons || {})[sec.id] = icon;
      const body = this._el("div", { class: "secgrid" });
      if (sec.id === "firmware") {
        this._fwNote = this._el("div", { class: "fwnote" });   // v1.27: новый ESPHome Builder → «Обновить»
        body.appendChild(this._fwNote);
        this._fwNoteKey = null;
        this._fillFwNote();
        const rows = (this._dev.firmware || []).map((r) => (typeof r === "string" ? { entity: r, name: tr("Firmware") } : r));
        if (rows.length) body.appendChild(this._wide(this._card({ type: "entities", entities: rows, state_color: true })));
      } else if (sec.id === "wifi") {
        this._wifiBody = body;
        this._fillWifi();
      } else {
        const keys = [...sec.keys, ...(sec.id === "diagnostics" ? extra : [])];
        for (const k of keys) {
          if (k.startsWith("setting_")) { const el = this._setEl(k); if (el) body.appendChild(el); continue; }
          const c = this._infoCard(k);
          if (c) {
            const cardEl = this._card(c);
            body.appendChild(cardEl);
            if (k === "identify") { this._idCard = cardEl; this._idCfg = c; this._idLabel = null; this._fillIdentify(); }   // the countdown lives inside the button
          }
        }
        if (sec.id === "power") {
          // v1.33: plain words first — what happened, why, what to do, then one check with its result.
          // Journal lines and numbers are folded under «Details». Jinja keeps the card live.
          const rep = this._id("power_report"), log = this._id("last_power_loss"), test = this._id("power_test"), cnt = this._id("power_loss_count");
          if (rep) {
            const md = [
              `### {{ state_attr('${rep}', 'title') or '${tr("No power failures")}' }}`,
              `{% set w = state_attr('${rep}', 'when') %}{% if w %}<small>${tr("Sensor came back")}: {{ w }}${cnt ? ` · ${tr("failures in total")}: {{ states('${cnt}') }}` : ""}</small>{% endif %}`,
              "", `{{ state_attr('${rep}', 'cause') or '' }}`, "",
              `{% set st = state_attr('${rep}', 'steps') or [] %}{% if st %}**${tr("What to do")}**\n{% for x in st %}\n{{ loop.index }}. {{ x }}{% endfor %}{% endif %}`,
            ];
            if (test) md.push("", `**${tr("Power check")}.** {{ state_attr('${test}', 'simple') or states('${test}') }}`);
            md.push("", `<details><summary>${tr("Details")}</summary>`, "",
              `{% set l = state_attr('${rep}', 'lines') or [] %}{% for x in l %}- {{ x }}\n{% endfor %}`);
            if (log) md.push("", `**${tr("Power log (latest first)")}**`, "",
              `{% set e = state_attr('${log}', 'entries') or [] %}{% if e %}{% for x in e %}{{ loop.index }}. {{ x }}\n{% endfor %}{% else %}—{% endif %}`);
            if (test) md.push("", `{% set tt = state_attr('${test}', 'text') %}{% if tt %}**${tr("Power check")}**: {{ tt }}{% endif %}`);
            md.push("", "</details>");
            const card = this._card({ type: "markdown", content: md.join("\n") });
            card.classList.add("report");
            body.appendChild(this._wide(card));
          }
          // one action, full width: the name never gets cut
          const rows = [["power_test_run", "Check the power (10 minutes)", "Run"]]
            .filter(([k]) => this._id(k))
            .map(([k, name, act]) => ({ type: "button", entity: this._id(k), name: tr(name), action_name: tr(act),
              tap_action: { action: "perform-action", perform_action: "button.press", target: { entity_id: this._id(k) } } }));
          if (rows.length) body.appendChild(this._wide(this._card({ type: "entities", entities: rows })));
        }
        if (sec.id === "diagnostics") {
          body.appendChild(this._card({ type: "entities", entities: [{
            type: "button", name: tr("Configure"), icon: "mdi:cog", action_name: tr("Open"),
            tap_action: { action: "navigate", navigation_path: this._dev.configure } }] }));
        }
      }
      panel.appendChild(body);
      this._noClickTint(panel);
      this._secPanels = this._secPanels || {};
      this._secPanels[sec.id] = panel;
      main.appendChild(panel);
    }
  }

  _summary(id) {
    const s = (k) => this._st(k);
    const val = (k) => { const x = s(k); return x && !["unknown", "unavailable"].includes(x.state) ? x : null; };
    const fmt = (k) => { const x = val(k); return x ? this._hass.formatEntityState(x) : null; };
    if (id === "firmware") {
      const fw = val("firmware");
      if (!fw) return "";
      const cur = fw.attributes.installed_version || "";
      return fw.state === "on" ? tr("{cur} installed · {latest} available", { cur, latest: fw.attributes.latest_version || "" }) : tr("{cur} · up to date", { cur });
    }
    if (id === "bluetooth") {
      const seen = val("last_seen");
      const mins = seen && !isNaN(Date.parse(seen.state)) ? Math.round((Date.now() - Date.parse(seen.state)) / 60000) : null;
      // the signal shown is the one of the current channel (Wi-Fi or Bluetooth), so name the channel
      const lnk = val("link");
      return [lnk && lnk.state === "wifi" ? "Wi-Fi" : "Bluetooth",
              fmt("signal_level") && tr("Signal {v}", { v: fmt("signal_level") }),
              mins !== null && (mins < 1 ? tr("seen just now") : tr("seen {n} min ago", { n: mins }))].filter(Boolean).join(" · ");
    }
    if (id === "wifi") return this._wifiState().title;
    if (id === "calibration") return fmt("setting_voltage_factor") ? tr("Voltage factor {v}", { v: fmt("setting_voltage_factor") }) : "";
    if (id === "power") {
      const r = val("power_report"), t = val("power_test");
      const run = t && ["pending", "running"].includes(t.state);
      return [r && r.attributes.title ? r.attributes.title : tr("No power failures"), run ? tr("check in progress") : ""].filter(Boolean).join(" · ");
    }
    if (id === "diagnostics") return [fmt("last_reset_reason") && tr("Last reset: {v}", { v: fmt("last_reset_reason") }), fmt("voltage")].filter(Boolean).join(" · ");
    return "";
  }

  // Wi-Fi (service mode): "wifi" — Home Assistant reaches it; "away" — on, on a router Home Assistant
  // can't reach (another network); "own_ap" — on, no router (only its own access point); "off".
  _wifiState() {
    const link = this._st("link");
    const svc = link && link.state === "wifi" ? "wifi" : ((link && link.attributes && link.attributes.service) || "off");
    const titles = {
      wifi: "On",
      away: "On — on another network, Home Assistant can't reach it",
      own_ap: "On — not connected to a router (only its own Wi-Fi)",
      off: "Off — the sensor talks over Bluetooth" };
    const notes = {
      away: "The Wi-Fi switch is on, but the sensor is on a network Home Assistant can't reach (for example a guest network). Join its own Wi-Fi from a phone and pick the home network in the Wi-Fi window.",
      own_ap: "The Wi-Fi switch is on, but the sensor is not connected to any router. Join its own Wi-Fi from a phone and pick a network in the Wi-Fi window.",
      off: "Wi-Fi is off and the sensor talks over Bluetooth. Turn on the Wi-Fi switch on the sensor (service mode) to change its network or update it faster." };
    return { svc, title: tr(titles[svc] || titles.off), note: tr(notes[svc] || notes.off) };
  }

  _fillWifi() {
    const body = this._wifiBody;
    if (!body) return;
    const ws = this._wifiState();
    const on = ws.svc === "wifi";
    this._wifiShown = ws.svc;
    body.innerHTML = "";
    // 2026-11-19: только сущности с живым состоянием (прошивка 1.7.0 убрала часть Wi-Fi-сущностей;
    // в реестре они остаются — в карточке было бы «Объект не найден»)
    const wifi = ((this._dev && this._dev.wifi) || []).filter((e) => {
      const s = this._hass && this._hass.states[e];
      return s && !(s.attributes && s.attributes.restored);
    });
    if (on && wifi.length) {
      body.appendChild(this._wide(this._card({ type: "entities",
        entities: wifi.map((e) => ({ entity: e, name: this._name(e) })) })));
    } else {
      body.appendChild(this._el("p", { class: "note", text: wifi.length
        ? ws.note
        : tr("No ESPHome device found for this sensor.") }));
    }
  }

  // ---------- live bits (no re-render) ----------
  // phone Motion tile: how long the current state has lasted («12 минут назад»), in the HA language
  // Identify: the sensor gets the command on its next wake (pending), then the LED blinks IDENTIFY_SECONDS (sent).
  // The button itself says what happens: «Blink LED» → «Waiting for the sensor…» → «Blinking · 7 s».
  _fillIdentify() {
    if (!this._idCard || !this._idCard.isConnected || !this._idCfg) return;
    const st = this._st("identify");
    const a = (st && st.attributes) || {};
    let label = tr(ACTION_NAMES.identify);
    if (a.state === "pending") label = tr("Waiting for the sensor…");
    else if (a.state === "sent" && a.done && !isNaN(Date.parse(a.done))) {
      const left = Math.ceil(10 - (Date.now() - Date.parse(a.done)) / 1000);   // IDENTIFY_SECONDS in const.py
      if (left > 0 && left <= 10) label = tr("Blinking · {n} s", { n: left });
    } else if (a.state === "error") label = tr("Failed, try again");
    this._idCard.classList.toggle("idblink", a.state === "sent" && label !== tr(ACTION_NAMES.identify));   // frame pulses while the LED blinks
    if (label === this._idLabel) return;
    this._idLabel = label;
    const cfg = { ...this._idCfg, entities: this._idCfg.entities.map((e) => ({ ...e, action_name: label })) };
    if (typeof this._idCard.setConfig === "function") this._idCard.setConfig(cfg); else this._idCard.config = cfg;
    this._idCard.hass = this._hass;
  }

  // the "Connection" section shows the icon of the channel in use: Wi-Fi or Bluetooth
  _secIcon(sec) {
    if (sec.id !== "bluetooth") return sec.icon;
    const lnk = this._st("link");
    return lnk && lnk.state === "wifi" ? "mdi:wifi" : "mdi:bluetooth";
  }

  _fillSince() {
    if (!this._since || !this._since.isConnected) return;
    const st = this._st("occupancy");
    const t = st ? Date.parse(st.last_changed) : NaN;
    let txt = "";
    if (!isNaN(t)) {
      const sec = Math.max(0, (Date.now() - t) / 1000);
      const lang = (this._hass.locale && this._hass.locale.language) || this._hass.language || "en";
      const rtf = new Intl.RelativeTimeFormat(lang, { numeric: "always" });
      txt = sec < 60 ? rtf.format(-Math.floor(sec), "second")
        : sec < 3600 ? rtf.format(-Math.floor(sec / 60), "minute")
        : sec < 86400 ? rtf.format(-Math.floor(sec / 3600), "hour")
        : rtf.format(-Math.floor(sec / 86400), "day");
    }
    const span = this._since.querySelector("span");
    if (span.textContent !== txt) span.textContent = txt;
  }

  // v1.34.5: the line gets its own room — the Battery graph is lower (22 px) and starts 20 px further down,
  // so the card keeps its height and the text never lies on the curve. The tile renders async: retry a bit.
  _reserveObLine(tries) {
    const tile = this._obTile;
    if (!tile || !tile.isConnected) return;
    const feat = (function find(n) {
      for (const k of [...(n.shadowRoot ? n.shadowRoot.children : []), ...n.children]) {
        if (k.tagName === "HUI-CARD-FEATURES") return k;
        const f = find(k);
        if (f) return f;
      }
      return null;
    })(tile);
    if (!feat) { if (tries < 30) setTimeout(() => this._reserveObLine(tries + 1), 100); return; }
    // v1.35.15: the graph starts below the text — one line or two (20 px for one line, as before)
    const pill = this._obPill;
    let top = "20px";
    if (pill && pill.isConnected && !pill.hidden && pill.offsetHeight) {
      const lh = parseFloat(getComputedStyle(pill).lineHeight) || 16;
      top = `${Math.round(20 + Math.max(0, pill.offsetHeight - lh))}px`;
    }
    if (feat.style.getPropertyValue("--feature-height") !== "22px" || feat.style.marginTop !== top) {
      feat.style.setProperty("--feature-height", "22px");
      feat.style.marginTop = top;
    }
  }

  // v1.35.15: «Elapsed …» and «Left …» in one line when both fit in full, else in two lines; never cut.
  // Always two on a phone. Measured with the line wrapping freely: the second part dropping lower = no room.
  _layoutOb() {
    const pill = this._obPill;
    if (!pill || !pill.isConnected) return;
    let two = this._narrow;
    if (!two && !pill.hidden && pill.clientWidth) {
      const [a, b] = pill.children;
      pill.classList.remove("two");
      two = !!(b && !b.hidden && a.textContent && b.offsetTop > a.offsetTop + 2);
    }
    if (pill.classList.contains("two") !== two) pill.classList.toggle("two", two);
    this._reserveObLine(30);
  }

  _fillOnBattery() {
    this._reserveObLine(30);
    if (this._obPill && this._obPill.isConnected) {
      const lines = this._obLines(this._narrow), rows = this._obPill.children;
      this._obPill.hidden = !lines.length;
      for (let i = 0; i < rows.length; i++) {
        const t = lines[i] || "";
        if (rows[i].textContent !== t) rows[i].textContent = t;
        rows[i].hidden = !t;
      }
      this._layoutOb();
    }
    if (this._obSheet && this._obSheet.isConnected) {
      const title = this._obSheet.querySelector(".obtitle"), sub = this._obSheet.querySelector(".attsub");
      const n = this._obNote();
      if (this._obVals) {
        // v1.35.17: the pills carry only the time: the labels above the icons say «Прошло» / «Осталось»
        const v = this._obVals, ob = this._onBattery(), dl = this._st("battery_days_left"), d = dl ? parseFloat(dl.state) : NaN;
        const el = ob && !ob.charging ? this._dur(ob.sec) : "—", lf = ob && ob.charging || isNaN(d) ? "—" : (this._leftIsGuess(dl) ? "≈ " : "") + this._dur(d * 86400);
        if (v.el.textContent !== el) v.el.textContent = el;
        if (v.lf.textContent !== lf) v.lf.textContent = lf;
        const rs = this._st("battery_remaining");
        const rt = rs && !this._charging() ? `${rs.state} ${rs.attributes.unit_of_measurement || ""}`.trim() : "—";
        if (v.rem.textContent !== rt) v.rem.textContent = rt;
      }
      if (sub.textContent !== n) sub.textContent = n;
    }
  }

  _refreshLive() {
    // charging guess flipped: rebuild the Overview so the Battery tile gets / loses its mark
    const chg = this._charging();
    if (this._chgShown === undefined) this._chgShown = chg;
    else if (chg !== this._chgShown) {
      this._chgShown = chg;
      if (this._tab === "overview" && !this._sheet) { this._render(); return; }
    }
    if (this._attention && this._attention.isConnected) this._fillAttention();
    if (this._fwNote && this._fwNote.isConnected) this._fillFwNote();
    this._fillVer();
    if (this._auSwitch && this._auSwitch.isConnected) this._fillAutoUpdate();
    this._fillSince();
    this._fillOnBattery();
    if (this._sheet === "bat" && this._usageBox && this._usageBox.isConnected) this._fillUsage();
    this._fillPending();
    if (this._sync && this._sync.isConnected) {
      const st = this._st("settings_status");
      const s = st ? st.state : "";
      const txt = { in_sync: "All settings are applied.", waiting: "Saved. The sensor picks the changes up on its next wake (motion wakes it).",
                    not_read: "The sensor's settings haven't been read yet.", error: "The sensor didn't accept the last change. Try again." }[s] || "";
      if (this._syncText) this._syncText.textContent = txt ? tr(txt) : "";
      this._sync.className = "sync " + (s || "none");
    }
    // Section headers (firmware version, Bluetooth "seen …", …) follow the entities without a re-render:
    // after a flash the header kept the old version until the page was reopened.
    for (const [id, p] of Object.entries(this._secPanels || {})) {
      if (id === "wifi" || !p.isConnected) continue;
      const sum = this._summary(id) || "";
      if (p.secondary !== sum) { p.secondary = sum; p.setAttribute("secondary", sum); }
      const ic = this._secIcons && this._secIcons[id];
      const want = ic && this._secIcon(SECTIONS.find((x) => x.id === id) || { id });
      if (ic && want && ic.getAttribute("icon") !== want) { ic.icon = want; ic.setAttribute("icon", want); }
    }
    if (this._wifiBody && this._wifiBody.isConnected) {
      const ws = this._wifiState();
      if (ws.svc !== this._wifiShown) {
        this._fillWifi();
        // заголовок раздела тоже (раньше обновлялся только при полной перерисовке)
        const p = this._secPanels && this._secPanels.wifi;
        if (p) { p.secondary = ws.title; p.setAttribute("secondary", ws.title); }
      }
    }
  }

  _fillAttention() {
    const items = [];
    const bat = this._st("battery");
    const low = this._st("setting_battery_low");
    const lowLevel = low && !isNaN(parseFloat(low.state)) ? parseFloat(low.state) : 10;
    if (bat && !isNaN(parseFloat(bat.state)) && parseFloat(bat.state) <= lowLevel && !this._charging()) {
      const days = this._st("battery_days_left");
      const d = days && !isNaN(parseFloat(days.state)) && !this._leftWithWifi(days) ? tr(" About {n} days left.", { n: Math.round(parseFloat(days.state)) }) : "";
      items.push({ icon: "mdi:battery-alert-variant-outline", text: tr("Battery is at {n} %. Charge it soon.{d}", { n: Math.round(parseFloat(bat.state)), d }) });
    }
    // same rule as the integration's Repairs notice (ota.py silent_limit_min)
    const seen = this._st("last_seen");
    const ciSt = this._st("setting_climate_interval");
    let ci = ciSt && !isNaN(parseFloat(ciSt.state)) ? parseFloat(ciSt.state) : 5;
    const ci0 = ci;
    // low battery: the firmware reports climate less often (same numbers as ota.py climate_mult)
    if (bat && !isNaN(parseFloat(bat.state)) && !this._charging()) {
      const pct = parseFloat(bat.state);
      const fwSt = this._st("firmware_version");
      const m = fwSt && /^\s*(\d+)\.(\d+)\.(\d+)/.exec(fwSt.state || "");
      const smooth = m && (+m[1] > 1 || (+m[1] === 1 && (+m[2] > 10 || (+m[2] === 10 && +m[3] >= 2))));
      if (smooth) { if (pct < lowLevel && lowLevel > 0) ci *= 1 + 3 * (1 - Math.max(pct, 0) / lowLevel); }
      else if (pct < lowLevel + 5) ci *= 4;
      ci = Math.min(ci, Math.max(ci0, 15), 240);   // cap 15 min, as in the firmware
    }
    const opt = (this._dev && this._dev.silent_after) || "auto";
    const limit = ci <= 0 ? null : (/^\d+$/.test(opt) ? Math.max(parseFloat(opt), 2 * ci) : Math.max(15, 3 * ci));
    let silent = false;
    if (limit !== null && seen && seen.state && !isNaN(Date.parse(seen.state))) {
      const mins = (Date.now() - Date.parse(seen.state)) / 60000;
      silent = mins > limit;
      if (silent) items.push({ icon: "mdi:bluetooth-off", text: tr("No data from the sensor for {n} minutes. Check the battery and that a Bluetooth proxy is in range.", { n: Math.round(mins) }) });
    }
    const stuck = this._st("pir_stuck");
    if (!silent && stuck && stuck.state === "on") items.push({ icon: "mdi:motion-sensor-off", text: tr("Motion has been “detected” for too long. The motion sensor may be stuck.") });
    const fw = this._st("firmware");
    const aupd = this._addonUpdate();   // v1.28.1: обновление самой интеграции (Marketplace)
    if (aupd) items.push({ icon: "mdi:puzzle-plus-outline", text: tr("Integration update v{v} is available", { v: aupd }) + ".",
                           action: tr("Update"), go: () => this._openAddonUpdate() });
    const tcu = this._fwUpdateInfo();
    if (tcu) {
      items.push({ icon: "mdi:chip", text: tcu.text, sub: tcu.how, btn: tcu.busy ? null : "update" });
    } else if (fw && fw.state === "on") {
      items.push({ icon: "mdi:package-up", text: tr("Firmware {v} is available.", { v: fw.attributes.latest_version || "" }).replace("  ", " "),
                   action: tr("Open firmware"), go: () => { this._open.firmware = true; location.hash = "advanced"; } });
    }
    const st = this._st("settings_status");
    if (st && st.state === "error") items.push({ icon: "mdi:cog-off-outline", text: tr("The sensor didn't accept the last settings change.") });
    const key = JSON.stringify(items.map((i) => [i.text, i.sub, i.btn]));
    if (key === this._attKey) return;
    this._attKey = key;
    const box = this._attention;
    box.innerHTML = "";
    if (!items.length) { box.hidden = true; return; }
    box.hidden = false;
    box.appendChild(this._el("div", { class: "atthead", text: tr("Needs attention") }));
    for (const it of items) {
      box.appendChild(this._el("div", { class: "attrow" }, [
        this._el("ha-icon", { icon: it.icon }),
        it.sub ? this._el("span", {}, [this._el("div", { text: it.text }), this._el("div", { class: "attsub", text: it.sub })])
               : this._el("span", { text: it.text }),
        it.btn === "update" ? this._fwUpdateButton() : null,
        it.action ? this._el("button", { class: "textbtn", text: it.action, onclick: it.go }) : null,
      ]));
    }
  }

  // ---------- v1.28: «About» — the integration itself ----------
  // Marketplace update entity of the integration (not our firmware one): its latest version, if newer
  _addonEntity() {
    const st = (this._hass && this._hass.states) || {};
    const own = new Set(Object.values((this._dev && this._dev.ids) || {}));
    const cfgId = this._config && this._config.addon_update;   // v1.29.2: from the integration (Marketplace registry)
    if (cfgId && st[cfgId]) return st[cfgId];
    if (st["update.move_sensor_ble_ota"]) return st["update.move_sensor_ble_ota"];
    return Object.values(st).find((s) => s.entity_id.startsWith("update.") && !own.has(s.entity_id)
      && /^Move Sensor BLE( OTA)?$/i.test((s.attributes && s.attributes.friendly_name) || "")) || null;
  }

  _fillVer() {
    const b = this._verBtn;
    if (!b || !this._config || !this._config.version) return;
    const upd = this._addonUpdate();
    const text = upd ? `v${this._config.version} → v${upd}` : `v${this._config.version}`;
    if (b.dataset.text !== text) {
      b.dataset.text = text;
      b.className = upd ? "ver upd" : "ver";
      b.title = upd ? tr("Integration update v{v} is available", { v: upd }) : tr("About");
      b.innerHTML = "";
      if (upd) b.appendChild(this._el("ha-icon", { icon: "mdi:arrow-up-circle" }));
      b.appendChild(this._el("span", { text }));
    }
    const dot = this._aboutTab && this._aboutTab.querySelector(".dot");
    if (dot) dot.hidden = !upd;
    if (this._updShown !== undefined && this._updShown !== !!upd && this._tab === "about" && !this._sheet) {
      this._updShown = !!upd;
      this._render();
      return;
    }
    this._updShown = !!upd;
  }

  // the Marketplace update dialog of the integration (Install button lives there)
  _openAddonUpdate() {
    const e = this._addonEntity();
    if (e) this._moreInfo(e.entity_id);
    else location.hash = "about";
  }

  _fillAutoUpdate() {
    const sw = this._auSwitch;
    if (!sw) return;
    const st = this._hass && this._auId && this._hass.states[this._auId];
    const on = !!(st && st.state === "on");
    if (sw.checked !== on) sw.checked = on;
    sw.disabled = !st || st.state === "unavailable";
  }

  _addonUpdate() {
    const e = this._addonEntity();
    if (!e || e.state !== "on") return null;
    return String(e.attributes.latest_version || "").replace(/^v/, "") || null;
  }

  _docsUrl() {
    const base = (this._config && this._config.docs) || "/move_sensor_ble_ota/docs/";
    return base + (LANG === "ru" ? "index.html" : LANG === "uk" ? "index.uk.html" : "index.en.html");
  }

  _about(main) {
    const cfg = this._config || {};
    const ver = cfg.version || "?";
    const repo = cfg.repo || "https://github.com/daimonkor/move-sensor-ble";
    const card = (children) => { const c = document.createElement("ha-card"); const b = this._el("div", { class: "aboutcard" }, children); c.appendChild(b); return c; };
    const link = (text, href, icon, internal) => this._el("a", internal ? { class: "alink", href } : { class: "alink", href, target: "_blank", rel: "noreferrer" },
      [this._el("ha-icon", { icon }), this._el("span", { text })]);

    // header: name, version, update
    const upd = this._addonUpdate();
    const ae = this._addonEntity();
    const head = card([
      this._el("div", { class: "abouthead" }, [
        this._el("ha-icon", { icon: "mdi:motion-sensor", class: "bigicon" }),
        this._el("div", {}, [
          this._el("div", { class: "aname", text: "Move Sensor BLE" }),
          this._el("div", { class: "note", text: tr("Home Assistant integration for the Move Sensor BLE motion sensor: data and settings over Bluetooth or Wi-Fi, firmware updates over Bluetooth through ESPHome Bluetooth proxies.") }),
        ]),
        this._el("span", { class: upd ? "vbadge upd" : "vbadge", text: `v${ver}` }),
      ]),
      upd ? this._el("div", { class: "attrow" }, [
        this._el("ha-icon", { icon: "mdi:arrow-up-circle" }),
        this._el("span", { text: tr("Version {v} is available.", { v: upd }) }),
        ae ? this._el("button", { class: "textbtn", text: tr("Update"), onclick: () => this._moreInfo(ae.entity_id) }) : null,
      ]) : this._el("div", { class: "note", text: tr("This is the latest version.") }),
    ]);
    // v1.29.2: auto-update — a row in this card, like the «Auto update» toggle on an add-on page
    const auId = this._id("integration_auto_update");
    if (auId) {
      const sw = document.createElement("ha-switch");
      sw.addEventListener("change", () => {
        this._hass.callService("switch", sw.checked ? "turn_on" : "turn_off", { entity_id: auId });
      });
      this._auSwitch = sw;
      this._auId = auId;
      head.querySelector(".aboutcard").appendChild(this._el("div", { class: "aurow" }, [
        this._el("ha-icon", { icon: "mdi:update" }),
        this._el("div", { class: "autext" }, [
          this._el("div", { text: tr("Auto-update") }),
          this._el("div", { class: "note", text: tr("New versions are always shown. With auto-update on, they are also installed by themselves; restart Home Assistant to start using them.") }),
        ]),
        sw,
      ]));
      this._fillAutoUpdate();
    }
    if (upd) head.classList.add("updcard");
    main.appendChild(head);


    // versions of everything involved
    const fw = this._st("firmware");
    const a = (fw && fw.attributes) || {};
    const rows = [
      [tr("Integration"), `v${ver}`],
      [tr("Sensor firmware"), a.installed_version || "—"],
      [tr("Built with"), a.esphome_flashed ? `ESPHome ${a.esphome_flashed}${a.esp_idf_flashed ? ` · ESP-IDF ${a.esp_idf_flashed}` : ""}` : "—"],
      [tr("ESPHome Builder"), a.esphome_builder ? (a.esphome_builder_latest && a.esphome_builder_latest !== a.esphome_builder
        ? tr("{cur} (available {latest})", { cur: a.esphome_builder, latest: a.esphome_builder_latest }) : a.esphome_builder) : "—"],
      [tr("Home Assistant"), (this._hass.config && this._hass.config.version) || "—"],
    ];
    main.appendChild(card([
      this._el("h2", { class: "ah2", text: tr("Versions") }),
      this._el("div", { class: "vtable" }, rows.flatMap(([k, v]) => [this._el("div", { class: "vk", text: k }), this._el("div", { class: "vv", text: v })])),
    ]));

    // links
    main.appendChild(card([
      this._el("h2", { class: "ah2", text: tr("Links") }),
      this._el("div", { class: "links" }, [
        link(tr("Documentation"), this._docsUrl(), "mdi:book-open-variant"),
        link(tr("What's new (releases)"), `${repo}/releases`, "mdi:tag-text-outline"),
        link(tr("Firmware changelog"), `${repo}/blob/main/esphome/move_sensor_ble/CHANGELOG.md`, "mdi:chip"),
        link(tr("Source code (GitHub)"), repo, "mdi:github"),
        link(tr("Integration settings"), (this._dev && this._dev.configure) || "/config/integrations/integration/move_sensor_ble_ota", "mdi:cog", true),
      ]),
    ]));

    // release notes of the installed version (GitHub API, public, CORS-friendly); offline — only the link stays
    const notes = this._el("div", { class: "note", text: tr("Loading…") });
    main.appendChild(card([this._el("h2", { class: "ah2", text: tr("What's new in v{v}", { v: ver }) }), notes]));
    // v1.34.8: through Home Assistant (cached there) — the browser's own GitHub quota ran out after a busy hour
    this._hass.callApi("GET", `move_sensor_ble_ota/release_notes?tag=v${encodeURIComponent(ver)}&lang=${encodeURIComponent(this._hass.language || "en")}`)
      .then((js) => {
        const md = document.createElement("ha-markdown");
        md.content = js.body || "";
        md.breaks = true;
        notes.replaceWith(md);
      })
      .catch(() => { notes.textContent = tr("Release notes could not be loaded — see the releases page."); });
  }

  _moreInfo(entityId) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId } }));
  }

  // ---------- v1.27: new ESPHome Builder / esp32 platform → rebuild and flash ----------
  _fwUpdateInfo() {
    const fw = this._st("firmware");
    const a = (fw && fw.attributes) || {};
    if (!a.esphome_update) return null;
    const link = this._st("link");
    const wifi = !!(link && link.state === "wifi");   // service mode: integration flashes over Wi-Fi at once
    const busy = !!a.in_progress;
    return {
      fw, wifi, busy,
      text: tr("New ESPHome {now} is installed (new esp32 platform). The sensor runs firmware built with ESPHome {was}{idf}.",
               { now: a.esphome_update, was: a.esphome_flashed || "?", idf: a.esp_idf_flashed ? ` (ESP-IDF ${a.esp_idf_flashed})` : "" }),
      how: busy ? `${tr("Building and flashing…")} ${a.ota_status || ""}`.trim()
                : `${tr(wifi ? "Over Wi-Fi right away — the sensor is in service mode." : "Over Bluetooth on the next wake (motion in front of the sensor wakes it).")} ${tr("Update rebuilds the firmware and flashes it, settings stay.")}`,
    };
  }

  // two taps (no browser dialog): first arms, second starts update.install with a backup
  _fwUpdateButton() {
    const b = this._el("button", { class: "textbtn", text: tr("Update") });
    let timer = null;
    b.onclick = () => {
      const info = this._fwUpdateInfo();
      if (!info || info.busy) return;
      if (!timer) {
        b.textContent = tr("Tap again to confirm");
        timer = setTimeout(() => { timer = null; b.textContent = tr("Update"); }, 6000);
        return;
      }
      clearTimeout(timer); timer = null;
      b.disabled = true;
      b.textContent = tr("Building and flashing…");
      this._hass.callService("update", "install", { entity_id: info.fw.entity_id, backup: true })
        .catch((e) => { b.disabled = false; b.textContent = tr("Error: {e}", { e: (e && e.message) || e }); });
    };
    return b;
  }

  _fillFwNote() {
    const box = this._fwNote;
    const info = this._fwUpdateInfo();
    const key = info ? JSON.stringify([info.text, info.how, info.busy]) : "";
    if (key === this._fwNoteKey) return;
    this._fwNoteKey = key;
    box.innerHTML = "";
    box.hidden = !info;
    if (!info) return;
    box.appendChild(this._el("div", { class: "attrow" }, [
      this._el("ha-icon", { icon: "mdi:chip" }),
      this._el("span", {}, [this._el("div", { text: info.text }), this._el("div", { class: "attsub", text: info.how })]),
      info.busy ? null : this._fwUpdateButton(),
    ]));
  }

  // ---------- sheet: our dialog (bottom sheet on phones) ----------
  _openSheet(key) {
    this._lastFocus = this.shadowRoot.activeElement || document.activeElement;
    this._sheet = key;
    if (key === "bat") this._askUsage();
    this._renderSheet();
    if (this._sheetEl && !this._sheetHist) {
      try { history.pushState({ ...(history.state || {}), msbSheet: key }, ""); this._sheetHist = true; } catch (_) { /* no history */ }
    }
  }

  // fromPop: Back already left our entry; otherwise leave it here, like HA dialogs do on close
  _closeSheet(fromPop, after) {
    if (!fromPop && this._sheetHist) {
      this._sheetHist = false;
      this._afterPop = null;
      const pop = () => { window.removeEventListener("popstate", pop); if (after) after(); };
      if (after) window.addEventListener("popstate", pop);
      history.back();
    } else if (after) after();
    this._sheet = null;
    if (this._sheetEl) this._sheetEl.remove();
    this._sheetEl = null;
    this._cards = this._cards.filter((c) => c.isConnected);
    if (this._lastFocus && this._lastFocus.focus) this._lastFocus.focus();
  }

  _moreInfo(entityId) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }

  _renderSheet() {
    if (this._sheetEl) this._sheetEl.remove();
    const sh = SHEETS[this._sheet];
    const id = sh && this._id(sh.entity);
    if (!id) { this._sheet = null; return; }
    const scrim = this._el("div", { class: "scrim", onclick: (e) => { if (e.target === scrim) this._closeSheet(); } });
    const dlg = this._el("div", { class: "sheet", role: "dialog", "aria-modal": "true", "aria-label": tr(sh.title), tabindex: "-1" });
    // v1.35.18: grip + header float over the body; the body scrolls under them and they turn frosted
    const top = this._el("div", { class: "sheettop" });
    top.appendChild(this._el("div", { class: "grip", "aria-hidden": "true" }));
    const close = this._el("button", { class: "iconbtn", "aria-label": tr("Close"), onclick: () => this._closeSheet() },
                           [this._el("ha-icon", { icon: "mdi:close" })]);
    top.appendChild(this._el("div", { class: "sheethead" }, [
      close,
      this._el("div", { class: "sheettitle", text: tr(sh.title) }),
      this._el("button", { class: "iconbtn", "aria-label": tr("Home Assistant history and statistics"), title: tr("Home Assistant history and statistics"),
                           onclick: () => this._moreInfo(id) }, [this._el("ha-icon", { icon: "mdi:chart-line" })]),
      this._el("button", { class: "textbtn", text: tr("All settings"), onclick: () => this._closeSheet(false, () => { location.hash = "settings"; }) }),
    ]));
    const body = this._el("div", { class: "sheetbody" });
    body.appendChild(this._card({ type: "tile", entity: id, name: tr(sh.title), tap_action: { action: "more-info" },
                                  state_content: ["state", "last_changed"] }));
    if (this._sheet === "bat" && this._charging()) body.appendChild(this._el("p", { class: "chgnote",
      text: tr("On the charger. Days left comes back once it is unplugged.") }));
    // v1.34.1: on the charger — how long it has charged, above the graph
    const obOn = this._sheet === "bat" && this._onBattery();
    this._obSheet = null;
    body.appendChild(this._card({ type: "history-graph", hours_to_show: 24, entities: [{ entity: id, name: tr(sh.title) }] }));
    // v1.34.4: one word per column — four columns fit a phone without «Осталось …»
    const SHEET_SHORT = { battery_days_left: "Left", voltage: "Volts" };
    // v1.35.17: on battery the full «Осталось …» line is printed under the row; the glance cell would show the sensor's whole days («0 д.»)
    const obRow = !!obOn;   // v1.35.24: the four columns stay on the charger too (Elapsed 0, Left —)
    const ents = sh.info.filter((k) => this._id(k) && !(obRow && k === "battery_days_left")).map((k) => {
      const n = SHEET_SHORT[k] || SHORT[k];
      return { entity: this._id(k), name: n ? tr(n) : this._name(this._id(k)) };
    });
    // off the charger: «Elapsed» goes first in the same row as «Days left» (total time, not «… ago»)
    if (obOn && !this._charging()) ents.unshift({ entity: this._id("on_battery_since"), name: tr("Elapsed"), time_format: "total" });
    if (obRow) {
      // v1.35.17: on battery, «Elapsed» and «Left» are pills under their icons (full time, never the sensor's whole days)
      const rem = this._st("battery_remaining"), vol = this._st("voltage");
      const pEl = this._el("span", { class: "obpill" }), pLf = this._el("span", { class: "obpill" });
      const vRem = this._el("div", { class: "obv", text: rem && !this._charging() ? `${rem.state} ${rem.attributes.unit_of_measurement || ""}`.trim() : "—" });
      const vVol = this._el("div", { class: "obv", text: vol ? `${vol.state} ${vol.attributes.unit_of_measurement || ""}`.trim() : "—" });
      this._obVals = { el: pEl, lf: pLf, rem: vRem, vol: vVol };
      const cell = (icon, label, val) => this._el("div", { class: "obcell" }, [this._el("div", { class: "obcl", text: label }), this._el("ha-icon", { icon }), val]);
      body.appendChild(this._el("div", { class: "obgrid" }, [
        cell("mdi:battery-clock", tr("Elapsed"), pEl),
        cell("mdi:battery-clock-outline", tr("Left"), pLf),
        cell("mdi:battery-heart-variant", tr("Remaining"), vRem),
        cell("mdi:sine-wave", tr("Voltage"), vVol),
      ]));
      this._obSheet = this._el("p", { class: "note obnote", role: "status" }, [this._el("span", { class: "attsub" })]);
      body.appendChild(this._obSheet);
    } else {
      if (ents.length) body.appendChild(this._card({ type: "glance", show_name: true, show_state: true, entities: ents }));
      if (obOn && !this._charging()) {
        this._obSheet = this._el("p", { class: "note obnote", role: "status" }, [this._el("span", { class: "attsub" })]);
        body.appendChild(this._obSheet);
      }
    }
    if (this._sheet === "bat") {
      body.appendChild(this._usageBox = this._el("div"));
      this._usageShown = null;
      this._fillUsage();
    }
    body.appendChild(this._el("h3", { text: tr("Settings") }));
    for (const k of sh.settings) { const el = this._setEl(k); if (el) body.appendChild(el); }
    this._sheetBody = body;
    dlg.appendChild(body);
    dlg.appendChild(top);
    // v1.35.20: hysteresis — the frost turns on after 6 px and off only at the very top, so the header does not
    // flicker when the scroll position hovers around 0 (overscroll, momentum).
    body.addEventListener("scroll", () => {
      const y = body.scrollTop;
      if (y > 6) top.classList.add("scrolled");
      else if (y <= 0) top.classList.remove("scrolled");
    }, { passive: true });
    const fitTop = () => dlg.style.setProperty("--toph", `${top.offsetHeight}px`);
    if (window.ResizeObserver) new ResizeObserver(fitTop).observe(top);
    scrim.appendChild(dlg);
    this.shadowRoot.appendChild(scrim);
    this._sheetEl = scrim;
    fitTop();
    this._keyboard();
    this._fillPending();
    this._fillOnBattery();
    // v1.35.22: focus the sheet itself, not «✕» (HA sheets focus only an [autofocus] field) — a focused «✕»
    // drew the keyboard ring after a tap on Android. Tab still starts inside the sheet.
    setTimeout(() => dlg.focus({ preventScroll: true }), 0);
    this._swipeClose(dlg, top);
    // keep a focused field above the on-screen keyboard
    body.addEventListener("focusin", (e) => {
      const t = e.composedPath()[0];
      setTimeout(() => { try { t.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (_) { /* old browsers */ } }, 300);
    });
  }

  // v1.35.22: drag the grip/header down to close, like HA's bottom sheet (phones only, where the grip shows)
  _swipeClose(dlg, handle) {
    let y0 = null, t0 = 0, dy = 0;
    const end = () => {
      if (y0 === null) return;
      const v = dy / Math.max(1, performance.now() - t0);
      y0 = null;
      dlg.style.transition = "transform 0.2s ease-out";
      if (dy > dlg.offsetHeight * 0.25 || (dy > 24 && v > 0.5)) {
        dlg.style.transform = "translateY(100%)";
        setTimeout(() => { if (dlg.isConnected) this._closeSheet(); }, 180);
      } else dlg.style.transform = "";
    };
    handle.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" || !window.matchMedia("(max-width: 600px)").matches) return;
      if (e.composedPath().some((n) => n.tagName === "BUTTON")) return;
      y0 = e.clientY; t0 = performance.now(); dy = 0;
      dlg.style.transition = "none";
      try { handle.setPointerCapture(e.pointerId); } catch (_) { /* old browsers */ }
    });
    handle.addEventListener("pointermove", (e) => {
      if (y0 === null) return;
      dy = Math.max(0, e.clientY - y0);
      dlg.style.transform = dy ? `translateY(${dy}px)` : "";
    });
    handle.addEventListener("pointerup", end);
    handle.addEventListener("pointercancel", end);
  }

  _keyboard() {
    if (!this._sheetEl || !window.visualViewport) return;
    const vv = window.visualViewport;
    const kb = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
    this._sheetEl.style.paddingBottom = kb > 80 ? `${kb}px` : "";
  }
}

const STYLE = `
  :host { display: block; background: var(--primary-background-color); min-height: 100vh; color: var(--primary-text-color);
          font-family: var(--ha-font-family-body, Roboto, sans-serif); }
  .toolbar { display: flex; align-items: center; gap: var(--ha-space-3, 12px); height: var(--header-height, 56px); padding: 0 var(--ha-space-3, 12px);
             background: var(--app-header-background-color); color: var(--app-header-text-color, var(--primary-text-color));
             border-bottom: var(--app-header-border-bottom, none); font-size: 20px; }
  .tabs { display: flex; gap: var(--ha-space-1, 4px); padding: 0 var(--ha-space-4, 16px);
          background: var(--app-header-background-color); border-bottom: 1px solid var(--divider-color); }
  /* v1.35.18: header + tabs stay on top; scrolled content shows through them blurred */
  .appbar { position: sticky; top: 0; z-index: 5; background: var(--app-header-background-color);
            transition: background-color 0.2s, box-shadow 0.2s; }
  .appbar .toolbar, .appbar .tabs { background: transparent; }
  @supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
    .appbar.scrolled { background: color-mix(in srgb, var(--app-header-background-color, var(--primary-background-color)) 55%, transparent);
                       -webkit-backdrop-filter: blur(10px) saturate(1.6); backdrop-filter: blur(10px) saturate(1.6);
                       box-shadow: 0 1px 8px rgba(0, 0, 0, 0.25); }
  }
  .tab { background: none; border: 0; border-bottom: 2px solid transparent; color: var(--secondary-text-color); font: inherit;
         font-size: 14px; font-weight: 500; padding: 0 var(--ha-space-4, 16px); min-height: 48px; cursor: pointer; }
  .tab.on { color: var(--primary-color); border-bottom-color: var(--primary-color); }
  .ver { margin-inline-start: auto; flex: none; display: inline-flex; align-items: center; gap: 4px; background: none;
         border: 1px solid var(--divider-color); border-radius: 14px; color: var(--secondary-text-color);
         font: inherit; font-size: 12px; font-weight: 500; padding: 3px 10px; cursor: pointer; white-space: nowrap; }
  .ver ha-icon { --mdc-icon-size: 16px; }
  .ver.upd { color: rgba(0, 0, 0, 0.87); font-weight: 500; background: var(--warning-color);   /* dark on orange: white was ~2:1 */ border-color: var(--warning-color); }
  .vbadge.upd { color: var(--warning-color); border-color: var(--warning-color); }
  .tab { position: relative; }
  .tab .dot { position: absolute; top: 12px; inset-inline-end: 6px; width: 8px; height: 8px; border-radius: 50%; background: var(--warning-color); }
  .tab .dot[hidden] { display: none; }
  .tab .cnt { display: inline-flex; align-items: center; justify-content: center; min-width: 18px; height: 18px; padding: 0 5px;
              margin-inline-start: 6px; border-radius: 9px; font-size: 11px; font-weight: 600; box-sizing: border-box;
              color: var(--text-primary-color, #fff); background: var(--info-color, var(--primary-color)); }
  .tab .cnt[hidden] { display: none; }
  ha-card.updcard { border: 1px solid var(--warning-color); }
  ha-card.updcard .attrow ha-icon { color: var(--warning-color); }
  .aboutcard { padding: var(--ha-space-4, 16px); display: flex; flex-direction: column; gap: var(--ha-space-3, 12px); }
  .abouthead { display: flex; align-items: flex-start; gap: var(--ha-space-3, 12px); }
  .abouthead > div { flex: 1; display: flex; flex-direction: column; gap: 4px; }
  .bigicon { --mdc-icon-size: 40px; color: var(--primary-color); }
  .aname { font-size: 20px; font-weight: 500; }
  .vbadge { border: 1px solid var(--divider-color); border-radius: 12px; padding: 2px 10px; font-size: 13px; font-weight: 500; white-space: nowrap; }
  .aurow { display: flex; align-items: center; gap: var(--ha-space-3, 12px); padding-top: var(--ha-space-3, 12px);
           border-top: 1px solid var(--divider-color); }
  .aurow ha-icon { color: var(--secondary-text-color); flex: none; }
  .autext { flex: 1; display: flex; flex-direction: column; gap: 2px; }
  .aurow ha-switch { flex: none; }
  .ah2 { font-size: 16px; font-weight: 500; margin: 0; }
  .vtable { display: grid; grid-template-columns: max-content 1fr; gap: 6px var(--ha-space-4, 16px); font-size: 14px; }
  .vk { color: var(--secondary-text-color); }
  .usage { display: grid; grid-template-columns: minmax(0, 1.2fr) repeat(var(--cols), minmax(0, 1fr)); gap: 8px var(--ha-space-3, 12px); font-size: 14px; }
  .usage + .note { margin-top: var(--ha-space-3, 12px); }
  .uh { display: flex; flex-direction: column; font-weight: 500; }
  .uh .attsub { font-weight: 400; }
  .vv { font-variant-numeric: tabular-nums; word-break: break-word; }
  .links { display: grid; gap: var(--ha-space-1, 4px); grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }
  .alink { display: flex; align-items: center; gap: var(--ha-space-2, 8px); color: var(--primary-color); text-decoration: none;
           min-height: 40px; padding: 0 var(--ha-space-2, 8px); border-radius: 8px; }
  .alink:hover { background: var(--secondary-background-color); }
  .alink ha-icon { color: var(--secondary-text-color); }
  .tab:focus-visible, button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
  .content { max-width: 1180px; margin: 0 auto; padding: var(--ha-space-4, 16px); display: flex; flex-direction: column; gap: var(--ha-space-4, 16px); }
  .note { color: var(--secondary-text-color); font-size: 13px; margin: 0; }
  @keyframes idpulse { 0%, 100% { box-shadow: 0 0 0 0 transparent; } 50% { box-shadow: 0 0 0 2px var(--primary-color), 0 0 14px 0 var(--primary-color); } }
  .idblink { border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px)); animation: idpulse 0.8s ease-in-out infinite; }
  .tiles { display: grid; gap: var(--ha-space-3, 12px); grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }
  .tilewrap { position: relative; }
  .tiles .tilewrap > :first-child { height: 100%; }   /* the Motion tile has no graph: same height as its row */
  .since { position: absolute; inset-inline: 0; bottom: 16px; display: flex; align-items: center; justify-content: center;
           gap: 4px; color: var(--secondary-text-color); font-size: 12px; line-height: 16px; pointer-events: none; }
  .since ha-icon { --mdc-icon-size: 16px; }
  .cog { position: absolute; top: 8px; inset-inline-end: 8px; width: 40px; height: 40px; border-radius: 20px; border: 0;
         background: transparent; color: var(--secondary-text-color); cursor: pointer; display: flex; align-items: center; justify-content: center; }
  .cog:hover { background: var(--secondary-background-color); color: var(--primary-color); }
  .chg { position: absolute; top: 12px; inset-inline-end: 52px; display: flex; align-items: center; gap: 2px;
         height: 24px; padding: 0 8px 0 4px; border-radius: 12px; font-size: 12px; font-weight: 500; pointer-events: none;
         color: var(--success-color, #43a047); background: rgba(var(--rgb-success-color, 67, 160, 71), 0.15); }
  .chg.narrow { padding: 0 4px; inset-inline-end: 48px; }
  .chg ha-icon { --mdc-icon-size: 16px; }
  /* v1.34.3: one quiet line under the card name, over the empty top of the graph — never over the name */
  /* v1.34.3: one quiet line between the card name and its graph — never over the name */
  .obt { position: absolute; bottom: 24px; inset-inline: 16px 16px; display: flex; flex-wrap: wrap; gap: 0 6px; font-size: 12px; line-height: 16px;
         pointer-events: none; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; }
  .obt > div { overflow: hidden; text-overflow: ellipsis; }
  .obt > div + div::before { content: "· "; }
  .obt > div { flex: none; max-width: 100%; }   /* v1.35.15: a part wraps to the next line whole, never shrinks */
  .obt > div { color: var(--primary-text-color); font-weight: 500; }   /* both parts alike (v1.34.6) */
  .obt [hidden], .obt[hidden] { display: none; }
  .obt.narrow { inset-inline: 4px 4px; justify-content: center; gap: 4px; font-size: 11px; line-height: 14px; }
  /* v1.35.14: «Elapsed …» and «Left …» in two centred lines, each in full — always on a phone,
     on a wide screen only when one line does not fit the tile */
  .obt.two { flex-direction: column; flex-wrap: nowrap; align-items: flex-start; gap: 0; bottom: 22px; }
  .obt.narrow.two { align-items: center; }
  .obt.two > div { max-width: 100%; }
  .obt.two > div + div::before { content: none; }
  .obt ha-icon { --mdc-icon-size: 16px; }
  .obsheet { display: flex; gap: var(--ha-space-3, 12px); align-items: flex-start; font-size: 14px; }
  .obsheet ha-icon { color: var(--secondary-text-color); flex: none; }
  .obtitle { font-weight: 500; display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; }
  .obgrid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; text-align: center; padding: 12px 6px; margin: 12px 0 4px; border: 1px solid var(--divider-color, #3333); border-radius: 12px; }
  .obcell { display: flex; flex-direction: column; align-items: center; gap: 6px; min-width: 0; }
  .obcl { color: var(--secondary-text-color); font-size: 13px; }
  .obcell ha-icon { color: var(--state-icon-color, var(--paper-item-icon-color, #3d7bd9)); }
  .obv { font-size: 14px; }
  .obgrid .obpill { font-size: 12px; padding: 0; background: none; white-space: normal; }
  .obpill { display: inline-block; padding: 2px 8px; border-radius: 999px; background: var(--secondary-background-color, rgba(127,127,127,.18)); font-size: 13px; line-height: 1.35; }
  .obnote { margin-top: calc(-1 * var(--ha-space-2, 8px)); text-align: center; }
  .chgnote { margin: 0; color: var(--success-color, #43a047); font-size: 13px; }
  .attention[hidden] { display: none; }
  .attention { border-radius: var(--ha-card-border-radius, 12px); padding: var(--ha-space-3, 12px) var(--ha-space-4, 16px);
               background: rgba(var(--rgb-warning-color, 255, 166, 0), 0.12); border: 1px solid rgba(var(--rgb-warning-color, 255, 166, 0), 0.4);
               display: flex; flex-direction: column; gap: var(--ha-space-2, 8px); }
  .atthead { font-weight: 500; color: var(--warning-color); }
  .attrow { display: flex; align-items: center; gap: var(--ha-space-3, 12px); flex-wrap: wrap; }
  .attrow ha-icon { color: var(--warning-color); flex: none; }
  .attrow span { flex: 1 1 240px; }
  .attsub { color: var(--secondary-text-color); font-size: 0.9em; margin-top: 2px; }
  .fwnote { grid-column: 1 / -1; padding: var(--ha-space-3, 12px); border-radius: var(--ha-card-border-radius, 12px);
            background: rgba(var(--rgb-warning-color, 255, 166, 0), 0.1); }
  .fwnote[hidden] { display: none; }
  .groups { display: grid; gap: var(--ha-space-6, 24px) var(--ha-space-4, 16px); grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); align-items: start; }
  .group { display: flex; flex-direction: column; gap: var(--ha-space-2, 8px); }
  .group h2, .sheetbody h3 { font-size: 18px; font-weight: 500; margin: var(--ha-space-1, 4px) var(--ha-space-1, 4px) 0; }
  .textbtn { align-self: flex-start; background: none; border: 0; color: var(--primary-color); font: inherit; font-weight: 500;
             min-height: 48px; padding: 0 var(--ha-space-2, 8px); cursor: pointer; border-radius: 24px; }
  .sync { color: var(--secondary-text-color); }
  .sync.waiting { color: var(--info-color, var(--primary-color)); }
  .sync.error { color: var(--error-color); }
  .sync { display: flex; align-items: center; gap: var(--ha-space-1, 4px); flex-wrap: wrap; }
  .syncinfo { width: 32px; height: 32px; border-radius: 16px; border: 0; background: none; color: inherit; cursor: pointer;
              display: inline-flex; align-items: center; justify-content: center; flex: none; }
  .syncinfo:hover { background: var(--secondary-background-color); }
  .syncinfo[hidden], .pendlist[hidden], .pendtag[hidden] { display: none; }
  .syncinfo ha-icon { --mdc-icon-size: 20px; }
  .pendlist { margin: 0; padding: var(--ha-space-2, 8px) var(--ha-space-3, 12px); list-style: none; display: flex; flex-direction: column; gap: 6px;
              border-radius: var(--ha-card-border-radius, 12px); border: 1px solid var(--info-color, var(--primary-color));
              background: rgba(var(--rgb-info-color, 3, 155, 229), 0.08); font-size: 14px; }
  .pendlist li { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
  .pendlist .pn { font-weight: 500; margin-inline-end: 4px; }
  .pendlist .pw { color: var(--secondary-text-color); text-decoration: line-through; }
  .pendlist .pv { color: var(--info-color, var(--primary-color)); font-weight: 500; }
  .pendlist ha-icon { --mdc-icon-size: 16px; color: var(--secondary-text-color); }
  .setwrap { display: flex; flex-direction: column; gap: 4px; }
  .setwrap.pend > :first-child { --ha-card-border-color: var(--info-color, var(--primary-color)); --ha-card-border-width: 2px; }
  .pendtag { display: flex; align-items: center; gap: 4px; padding: 0 var(--ha-space-1, 4px); font-size: 12px; line-height: 16px;
             color: var(--info-color, var(--primary-color)); }
  .pendtag ha-icon { --mdc-icon-size: 16px; flex: none; }
  /* content padding lives on our grid: on the panel itself it stays visible (an empty 16 px strip) while collapsed */
  ha-expansion-panel { --expansion-panel-summary-padding: var(--ha-space-2, 8px) var(--ha-space-4, 16px); --expansion-panel-content-padding: 0;
                       background: var(--card-background-color); border-radius: var(--ha-card-border-radius, 12px); }
  ha-expansion-panel ha-icon[slot="leading-icon"] { color: var(--secondary-text-color); margin-inline-end: var(--ha-space-2, 8px); }
  .secgrid { padding: var(--ha-space-1, 4px) var(--ha-space-4, 16px) var(--ha-space-4, 16px); display: grid; gap: var(--ha-space-2, 8px); grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); align-items: start; }
  .secgrid > .wide, .secgrid > p { grid-column: 1 / -1; }
  /* a full-width list (firmware, Wi-Fi) is the section's own content, not a card inside a card: no border or
     background, and its 16 px padding replaces ours so the row icons line up with the section icon */
  .secgrid > .wide { --ha-card-border-width: 0; --ha-card-background: transparent; --ha-card-box-shadow: none;
                     margin: 0 calc(-1 * var(--ha-space-4, 16px)); }
  /* v1.32: the power report is plain text — keep lines readable on a wide screen, compact on a phone */
  .secgrid > .report { max-width: 760px; margin-inline: 0; --ha-card-border-radius: var(--ha-border-radius-lg, 12px);
                       line-height: 1.45; overflow-wrap: anywhere; }
  /* a note in a section lines up with the section title (icon 24 px + its 8 px gap), not with the icon */
  .secgrid > p.note { padding-inline-start: calc(24px + var(--ha-space-2, 8px)); }
  .scrim { position: fixed; inset: 0; z-index: 10; background: rgba(0, 0, 0, 0.5); display: flex; align-items: center; justify-content: center;
           padding: var(--ha-space-6, 24px); box-sizing: border-box; animation: fade var(--ha-animation-base-duration, 350ms) ease-out; }
  /* v1.35.6: only the body scrolls (thin bar under the header), so the bar never runs over the rounded corners */
  .sheet { position: relative; width: 100%; max-width: 560px; max-height: calc(100% - 48px); overflow: hidden; display: flex; flex-direction: column; background: var(--card-background-color);
           border-radius: var(--ha-dialog-border-radius, 28px); box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
           animation: up var(--ha-animation-base-duration, 350ms) ease-out; }
  /* v1.35.18: grip + header float over the body, which scrolls under them (padding-top = their height) */
  .sheettop { position: absolute; top: 0; inset-inline: 0; z-index: 2; background: var(--card-background-color);
              border-bottom: 1px solid transparent; transition: background-color 0.2s, border-color 0.2s; }
  @supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
    .sheettop.scrolled { background: color-mix(in srgb, var(--card-background-color) 55%, transparent);
                         -webkit-backdrop-filter: blur(10px) saturate(1.6); backdrop-filter: blur(10px) saturate(1.6);
                         border-bottom-color: var(--divider-color); }
  }
  .grip, .sheethead { flex: none; }
  .grip { display: none; width: 36px; height: 4px; border-radius: 2px; background: var(--divider-color); margin: 10px auto 0; }
  .sheethead { display: flex; align-items: center; gap: var(--ha-space-1, 4px); padding: var(--ha-space-3, 12px) var(--ha-space-3, 12px) var(--ha-space-2, 8px); }
  .sheettitle { flex: 1 1 auto; font-size: 22px; }
  .iconbtn { width: 48px; height: 48px; border-radius: 24px; border: 0; background: none; color: var(--primary-text-color); cursor: pointer;
             display: flex; align-items: center; justify-content: center; flex: none; }
  .iconbtn:hover { background: var(--secondary-background-color); }
  /* v1.35.22: like ha-icon-button — no Android tap flash, a soft circle while pressed, keyboard ring drawn inside the circle */
  .iconbtn, .textbtn { -webkit-tap-highlight-color: transparent; }
  .iconbtn:active { background: color-mix(in srgb, currentColor 12%, transparent); }
  .iconbtn:focus-visible { outline-offset: -4px; }
  .sheet:focus { outline: none; }
  .sheettop { touch-action: none; }
  /* v1.35.21: the body is its own stacking context, so chart tooltips (z-index) stay under the sheet header */
  .sheetbody { position: relative; isolation: isolate; padding: var(--toph, 72px) var(--ha-space-4, 16px) var(--ha-space-6, 24px);
               scroll-padding-top: var(--toph, 72px); display: flex; flex-direction: column; gap: var(--ha-space-3, 12px);
               flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain;
               scrollbar-color: auto; scrollbar-width: auto; }
  @supports not selector(::-webkit-scrollbar) {
    .sheetbody { scrollbar-width: thin; scrollbar-color: var(--scrollbar-thumb-color, rgba(127, 127, 127, 0.5)) transparent; }
  }
  .sheetbody::-webkit-scrollbar { width: 6px; }
  .sheetbody::-webkit-scrollbar-track { margin-top: var(--toph, 72px); }
  .sheetbody::-webkit-scrollbar-thumb { border-radius: 3px; background: var(--scrollbar-thumb-color, rgba(127, 127, 127, 0.5)); }
  @keyframes up { from { transform: translateY(48px); opacity: 0; } to { transform: none; opacity: 1; } }
  @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  @media (max-width: 600px) {
    .secgrid { grid-template-columns: minmax(0, 1fr); padding-inline: var(--ha-space-2, 8px); }
    .secgrid > .wide { margin: 0 calc(-1 * var(--ha-space-2, 8px)); }
    .secgrid > .report { font-size: 14px; }
    .tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--ha-space-2, 8px); }
    /* v1.35.14: each tab keeps its label on one line («О дополнении» wrapped); swipe if they still don't fit */
    .tab { flex: 1 0 auto; padding: 0 var(--ha-space-2, 8px); white-space: nowrap; }
    .tabs { padding: 0; gap: 0; overflow-x: auto; scrollbar-width: none; }
    .tabs::-webkit-scrollbar { display: none; }
    .content { padding: var(--ha-space-3, 12px); }
    .scrim { align-items: flex-end; padding: 0; }
    .sheet { max-width: none; max-height: 90%; border-radius: var(--ha-dialog-border-radius, 28px) var(--ha-dialog-border-radius, 28px) 0 0; }
    .grip { display: block; }
  }
  @media (prefers-reduced-motion: reduce) { .scrim, .sheet { animation: none; } }
`;

if (!customElements.get("move-sensor-ble-panel")) {
  customElements.define("move-sensor-ble-panel", MoveSensorBlePanel);
}
