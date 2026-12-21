import {createNotes, savedView} from '../notebook.js';
import { startPractice } from '../practice.js';
import {createLibrary} from "../reader.js";
import { n as e } from "./rolldown-runtime-Dl_DZoUm.js";
import {
  A as t,
  E as n,
  G as r,
  I as i,
  J as a,
  P as o,
  Q as s,
  T as c,
  V as l,
  _ as u,
  a as d,
  c as f,
  f as p,
  i as m,
  j as h,
  m as g,
  n as _,
  o as ee,
  q as v,
  rt as y,
  t as b,
  tt as te,
  u as x,
  ut as S,
  v as ne,
  x as re,
  z as ie,
} from "./preload-helper-CvOTXBP5.js";
import { n as ae, r as oe, t as se } from "./react-DQoMacgq.js";
import { r as C } from "./curriculum-Ck0OGzuJ.js";
var ce = e(oe(), 1),
  le = ae(),
  w = se();
function ue() {
  (0, ce.useSyncExternalStore)(l, ie);
  let e = t.data.polar,
    n = e ? s(e) : 0,
    r = e && te(e);
  return (0, w.jsxs)(`a`, {
    className: `polarBanner`,
    href: `./classic.html#desktop`,
    children: [
      (0, w.jsx)(ee, { banner: !0 }),
      (0, w.jsxs)(`span`, {
        className: `polarIntro`,
        children: [
          (0, w.jsx)(`small`, {
            children: `Сюжетная кампания · Виртуальная ОС`,
          }),
          (0, w.jsx)(`strong`, { children: `Станция «Полярис»` }),
          (0, w.jsx)(`span`, {
            children: r
              ? `Кампания завершена`
              : `Смена ` + y(n) + ` из 05 · ` + S[n],
          }),
        ],
      }),
      (0, w.jsxs)(`span`, {
        className: `launchOS`,
        children: [
          (0, w.jsx)(f, { size: 18 }),
          e ? (r ? `На станцию` : `Продолжить смену`) : `Начать кампанию`,
        ],
      }),
    ],
  });
}
var T;
function de() {
  (T?.unmount(), (T = null));
}
function fe(e) {
  let t = document.querySelector(`#extras`);
  if (t) {
    if (((T = (0, le.createRoot)(t)), e)) {
      let t = m(e);
      T.render(
        (0, w.jsxs)(`details`, {
          className: `shortGuide`,
          children: [
            (0, w.jsxs)(`summary`, {
              children: [
                (0, w.jsx)(x, { size: 19 }),
                ` `,
                (0, w.jsx)(`b`, { children: `TL;DR` }),
                ` `,
                (0, w.jsx)(`span`, { children: t.slice(0, 3).join(` · `) }),
              ],
            }),
            (0, w.jsx)(_, { focus: t }),
          ],
        }),
      );
    } else {
      let e =
        new URLSearchParams(location.hash.split(`?`)[1]).get(`term`) || ``;
      T.render(
        t.dataset.view === `guide`
          ? (0, w.jsx)(`section`, {
              className: `fullGuide`,
              children: (0, w.jsx)(_, { initialQuery: e }),
            })
          : (0, w.jsx)(ue, {}),
      );
    }
  }
}
var me = [
    [
      0,
      `OWASP Top 10 • Риски веб-приложений`,
      `https://top10.owasp.org/2025/`,
      `Выбери один риск из списка и запиши, какую функцию своего сервиса ты бы защитил первой.`,
    ],
    [
      0,
      `OWASP • Контроль доступа`,
      `https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html`,
      `Разбери принцип запрета по умолчанию и составь таблицу прав для гостя и владельца заметки.`,
    ],
    [
      0,
      `OWASP • Управление сессиями`,
      `https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html`,
      `Сравни свойства Secure, HttpOnly и SameSite и объясни, за что отвечает каждое из них.`,
    ],
    [
      0,
      `NIST • Управление рисками`,
      `https://www.nist.gov/cyberframework`,
      `Найди шесть функций CSF 2.0 и подбери к каждой одно действие команды при сбое сервиса.`,
    ],
    [
      1,
      `MDN • Как работает DNS`,
      `https://developer.mozilla.org/en-US/docs/Glossary/DNS`,
      `Нарисуй путь запроса от браузера до авторитетного DNS-сервера и отметь, где помогает кеш.`,
    ],
    [
      1,
      `RFC 9293 • Соединение TCP`,
      `https://www.rfc-editor.org/rfc/rfc9293.html#section-3.5`,
      `В разделе 3.5 проследи три сообщения при установке соединения и найди момент подтверждения.`,
    ],
    [
      1,
      `MDN • Основы HTTP`,
      `https://developer.mozilla.org/ru/docs/Web/HTTP/Guides/Overview`,
      `Разбери показанный запрос на метод, путь и заголовки, а в ответе найди код состояния.`,
    ],
    [
      1,
      `MDN • Защита соединения TLS`,
      `https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security`,
      `Объясни, как браузер подтверждает подлинность сервера и что защищает шифрование.`,
    ],
    [
      2,
      `Python • Условия и циклы`,
      `https://docs.python.org/3/tutorial/controlflow.html`,
      `Напиши функцию, которая перебирает список чисел и возвращает первое положительное.`,
    ],
    [
      2,
      `Python • Ошибки и исключения`,
      `https://docs.python.org/3/tutorial/errors.html`,
      `Сравни синтаксическую ошибку и исключение, затем обработай ValueError при вводе числа.`,
    ],
    [
      2,
      `Pro Git • Первые коммиты`,
      `https://git-scm.com/book/ru/v2`,
      `В главе 2 найди команды для просмотра изменений до и после подготовки файлов к коммиту.`,
    ],
    [
      2,
      `MDN • Функции JavaScript`,
      `https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Functions`,
      `Разбери пример с локальной переменной и предскажи, где она доступна.`,
    ],
    [
      3,
      `Microsoft • Команды Windows`,
      `https://learn.microsoft.com/ru-ru/windows-server/administration/windows-commands/windows-commands`,
      `Найди cd, dir и mkdir и запиши порядок действий для создания пустой учебной папки.`,
    ],
    [
      3,
      `Microsoft • Начало работы с PowerShell`,
      `https://learn.microsoft.com/ru-ru/powershell/scripting/learn/ps101/01-getting-started`,
      `Определи версию своей оболочки и выясни, как открыть PowerShell без повышения прав.`,
    ],
    [
      3,
      `Ubuntu • Командная строка Linux`,
      `https://ubuntu.com/tutorials/command-line-for-beginners`,
      `В учебной папке проверь, как меняется вывод pwd и ls после перехода в подкаталог.`,
    ],
    [
      3,
      `Debian • Права на файлы`,
      `https://www.debian.org/doc/manuals/debian-reference/ch01.en.html`,
      `Разбери строку вывода ls -l и укажи, что разрешено владельцу, группе и остальным.`,
    ],
    [
      4,
      `Python • SQLite и параметры`,
      `https://docs.python.org/3/library/sqlite3.html`,
      `Найди пример с подстановкой значений через знак вопроса и сохрани в памяти имя с апострофом.`,
    ],
    [
      4,
      `PostgreSQL • Транзакции`,
      `https://www.postgresql.org/docs/current/tutorial-transactions.html`,
      `Проследи пример перевода и сравни, как COMMIT и ROLLBACK влияют на итоговый баланс.`,
    ],
    [
      4,
      `FastAPI • Первый маршрут`,
      `https://fastapi.tiangolo.com/ru/tutorial/first-steps/`,
      `Проследи связь между GET, путём запроса, функцией Python и ответом JSON.`,
    ],
    [
      4,
      `Python • Тесты с unittest`,
      `https://docs.python.org/3/library/unittest.html`,
      `Составь два теста одной функции и проверь, как выглядит отчёт при несовпадении результата.`,
    ],
    [
      5,
      `Docker • Устройство контейнера`,
      `https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/`,
      `Объясни, что изолировано внутри контейнера и какое ядро используют запущенные процессы.`,
    ],
    [
      5,
      `GitHub Actions • Первый workflow`,
      `https://docs.github.com/ru/actions/get-started/quickstart`,
      `Найди в примере событие запуска, задание и шаги, затем открой журнал выполнения.`,
    ],
    [
      5,
      `Docker • Журналы контейнеров`,
      `https://docs.docker.com/engine/logging/`,
      `Выясни, почему вывод приложения в файл может отсутствовать в docker logs.`,
    ],
    [
      5,
      `PostgreSQL • Резервные копии`,
      `https://www.postgresql.org/docs/current/backup-dump.html`,
      `Найди, как получить SQL-дамп и восстановить его в отдельной учебной базе.`,
    ],
  ],
  he = [
    `Десять категорий веб-рисков помогают выбрать, что проверить в приложении. Начни с разграничения доступа.`,
    `Сервер проверяет право пользователя на каждый объект и каждое действие. Если разрешение не задано, в доступе отказывают.`,
    `После входа браузер хранит идентификатор сессии. При выходе сервер должен прекратить принимать его.`,
    `Риск зависит от вероятности события и его последствий. Сначала разбери, какие данные или услуги можно потерять.`,
    `DNS сопоставляет имя с записями. Запись A содержит IPv4-адрес, AAAA — IPv6. Срок хранения ответа задаёт TTL.`,
    `TCP передаёт упорядоченный поток байтов. Нумерация помогает собрать данные по порядку и обнаружить пропуски.`,
    `Клиент отправляет метод, адрес и заголовки. В ответе есть код результата, заголовки и иногда содержимое.`,
    `TLS шифрует обмен, защищает целостность данных и помогает проверить подлинность сервера по сертификату.`,
    `if выбирает ветку по условию. for перебирает элементы. while повторяет блок, пока условие истинно.`,
    `try выполняет операцию, except обрабатывает ожидаемое исключение. Указывай конкретный тип ошибки.`,
    `Git хранит историю снимков проекта. add выбирает изменения для следующего снимка, commit сохраняет его.`,
    `Функция получает аргументы и может вернуть результат через return. Локальные переменные доступны внутри функции.`,
    `Команда состоит из имени, параметров и аргументов. dir показывает содержимое папки, cd меняет текущую папку.`,
    `PowerShell передаёт между командами объекты. В конвейере можно отобрать записи по свойству, например имени.`,
    `pwd показывает текущий каталог, ls — его содержимое, cd меняет каталог. Путь .. означает родительский каталог.`,
    `Права r, w и x означают чтение, запись и выполнение. Для каталога x разрешает проход по пути.`,
    `В SQLite значения передают отдельно от текста запроса. Знак вопроса в шаблоне обозначает место для параметра.`,
    `Транзакция объединяет операции. COMMIT подтверждает изменения, ROLLBACK отменяет их до подтверждения.`,
    `Маршрут связывает HTTP-метод и путь с функцией обработки. Для GET /status она может вернуть состояние сервиса.`,
    `Тест задаёт исходные данные, выполняет действие и проверяет результат. Для каждой границы проверь значения по обе стороны.`,
    `Образ задаёт набор файлов и настройки запуска. Контейнер — запущенный из образа изолированный процесс.`,
    `Workflow описывает автоматическую работу по событию. Задачи выполняются на исполнителях и состоят из шагов.`,
    `Сервис может писать события в стандартные потоки вывода и ошибок. Docker собирает их через драйвер журналирования.`,
    `Резервная копия нужна для восстановления. Проверяй её, разворачивая данные в отдельной тестовой базе.`,
  ],
  E = [
    [
      `Computer Security`,
      `UC Berkeley · CS 161`,
      `EN`,
      `#6ef3c7`,
      `https://textbook.cs161.org/`,
      [
        [
          `Как устроен веб`,
          `web/intro.html`,
          `Нарисуй стрелки от браузера к серверу и обратно. Подпиши, кто формирует запрос и где должны проверяться права.`,
          `Можно ли доверять роли, присланной браузером?`,
          `Нет. Роль необходимо получить из доверенного источника на сервере.`,
        ],
        [
          `Сетевые уровни`,
          `network/intro.html`,
          `Раздели путь сообщения на прикладной, транспортный и сетевой уровни. Отметь, где используются порты.`,
          `Какому уровню принадлежит TCP?`,
          `Транспортному. TCP предоставляет приложению упорядоченный поток байтов.`,
        ],
      ],
    ],
    [
      `Beej’s Guide to Network Programming`,
      `Brian Hall`,
      `EN`,
      `#84cfff`,
      `https://beej.us/guide/bgnet/html/`,
      [
        [
          `Что такое сокет?`,
          `#what-is-a-socket`,
          `Представь два приложения на одном ПК. Запиши локальный адрес, придумай для каждого собственный порт.`,
          `Почему одного IP мало?`,
          `Один адрес может обслуживать несколько приложений. В пределах протокола порт помогает различать их.`,
        ],
        [
          `Клиент и сервер`,
          `#client-server-background`,
          `Найди отличия ожидания соединений и открытия нового соединения. Сделай схему из трёх шагов.`,
          `Кто вызывает accept?`,
          `Сторона, у которой есть слушающий сокет. Обычно это сервер.`,
        ],
      ],
    ],
    [
      `Think Python`,
      `Allen B. Downey · 2e`,
      `EN`,
      `#ffd172`,
      `https://greenteapress.com/thinkpython2/html/`,
      [
        [
          `Первая программа`,
          `thinkpython2002.html`,
          `В CMD введи py. Когда увидишь >>>, введи print(15 + 25). Повтори с print("15" + "25").`,
          `Почему получились 40 и 1525?`,
          `В первом случае складываются числа, во втором соединяются строки. Кавычки меняют тип значения.`,
        ],
        [
          `Переменные и выражения`,
          `thinkpython2003.html`,
          `В Python выполни x = 3, затем y = x, потом x = 7. Выведи print(y).`,
          `Что осталось в y?`,
          `3. Новая привязка имени x не меняет прежнее значение y.`,
        ],
      ],
    ],
    [
      `Язык программирования Rust`,
      `Стив Клабник и Кэрол Николс`,
      `RU`,
      `#ff9873`,
      `https://doc.rust-lang.ru/book/`,
      [
        [
          `Привет, Мир!`,
          `ch01-02-hello-world.html`,
          `Найди в программе точку входа, вызов макроса и литерал строки. Сравни с Python.`,
          `Как называется точка входа в примере?`,
          `main. Компилятор превращает исходный код в исполняемый файл.`,
        ],
        [
          `Hello, Cargo!`,
          `ch01-03-hello-cargo.html`,
          `Нарисуй папку нового проекта и подпиши назначение Cargo.toml и src/main.rs.`,
          `Как проверить код без создания исполняемого файла?`,
          `cargo check проверяет код, пропуская финальное создание исполняемого файла.`,
        ],
      ],
    ],
    [
      `Eloquent JavaScript`,
      `Marijn Haverbeke · 4e`,
      `EN`,
      `#d1abff`,
      `https://eloquentjavascript.net/`,
      [
        [
          `Типы и операторы`,
          `01_values.html`,
          `Предскажи результат выражений 2 + 3, "2" + 3 и "2" === 2. Проверь их в консоли браузера.`,
          `Чему равно последнее выражение?`,
          `false. Строгое сравнение не приводит строку к числу.`,
        ],
        [
          `Структура программы`,
          `02_program_structure.html`,
          `Напиши на бумаге цикл, который начинает с 1 и удваивает число, пока оно меньше 10.`,
          `Какое число останется после выхода?`,
          `16. После 1, 2, 4 и 8 следующее значение уже не проходит проверку.`,
        ],
      ],
    ],
    [
      `Pro Git`,
      `Скотт Чакон и Бен Штрауб`,
      `RU`,
      `#ff889f`,
      `https://git-scm.com/book/ru/v2/`,
      [
        [
          `Контроль версий`,
          `Введение-О-системе-контроля-версий`,
          `Сравни папки «проект_1» и «проект_2» с двумя коммитами. Запиши, что можно выяснить по истории.`,
          `Чем полезно сообщение коммита?`,
          `Оно объясняет намерение автора. Из списка изменённых строк причина не всегда понятна.`,
        ],
        [
          `Что такое Git?`,
          `Введение-Что-такое-Git%3F`,
          `Нарисуй рабочую папку, индекс и историю. Обозначь путь одной правки через add и commit.`,
          `Попадёт ли в обычный git commit правка после последнего git add?`,
          `Нет, без повторного добавления в коммит попадёт подготовленная версия файла.`,
        ],
      ],
    ],
  ],
  D = [
    [0, 4],
    [1, 0],
    [2, 4, 3],
    [3, 5],
    [4, 2],
    [5, 3],
  ],
  ge = [
    [
      `Сессия активна, но запись принадлежит другому человеку. Что должен сделать сервер?`,
      [`Выдать запись`, `Отказать в доступе`, `Скрыть кнопку`],
      1,
      `Проверка прав нужна на сервере при каждом обращении к записи.`,
    ],
    [
      `Сколько адресов в IPv4-подсети /27, если считать и служебные?`,
      [`30`, `32`, `64`],
      1,
      `Остаётся 5 бит. Всего 2⁵ = 32 адреса.`,
    ],
    [
      `Что выведет Python при print("1" + "2")?`,
      [`12`, `3`, `Ошибка`],
      0,
      `В кавычках находятся строки. Оператор + соединяет их.`,
    ],
    [
      `Какое минимальное право нужно для чтения обычного файла при доступном пути?`,
      [`Запись`, `Исполнение`, `Чтение`],
      2,
      `Достаточно права чтения файла. Для прохода по каталогам нужно право поиска.`,
    ],
    [
      `Сервер создал новый ресурс. Какой код наиболее точно это сообщает?`,
      [`204`, `201`, `301`],
      1,
      `201 Created сообщает об успешном создании ресурса.`,
    ],
    [
      `Как проверить, что резервная копия действительно пригодна?`,
      [`Восстановить в изоляции`, `Посмотреть размер`, `Проверить дату`],
      0,
      `Тестовое восстановление и проверка данных позволяют обнаружить проблемы с копией.`,
    ],
  ],
  _e = [
    [
      `Браузер отправляет HTTP-запрос. Сервер устанавливает личность пользователя, проверяет права на ресурс и возвращает ответ. Скрытая кнопка сама по себе доступ не ограничивает.`,
      `Уровни делят работу по доставке. HTTP задаёт смысл сообщения, TCP передаёт поток байтов, IP доставляет пакеты по адресам. Каждый уровень добавляет собственную служебную информацию.`,
    ],
    [
      `Сокет — точка обмена данными для программы. IP-адрес помогает найти узел, номер порта позволяет системе передать данные нужному приложению. Два сервиса могут работать на одном адресе с разными портами.`,
      `Сервер ожидает подключения. Клиент начинает обмен. Приняв соединение TCP, сервер получает отдельный сокет и продолжает ждать других клиентов на исходном.`,
    ],
    [
      `Интерпретатор выполняет инструкции Python. Операция 2 + 3 вычисляет число 5. Команда print(2 + 3) выводит это число на экран. Кавычки превращают содержимое в текст.`,
      `Присваивание связывает имя со значением. При x = 3 выражение x * 2 даёт 6. Если затем присвоить x другое значение, результат уже выполненного вычисления сохранится.`,
    ],
    [
      `Программа Rust начинает выполнение с функции main. Макрос println! печатает строку и добавляет перенос. Компилятор проверяет код и создаёт исполняемый файл.`,
      `Cargo управляет проектом и зависимостями. Cargo.toml описывает пакет, src/main.rs содержит точку входа. cargo check проверяет код, cargo run собирает и запускает программу.`,
    ],
    [
      `Значения бывают разных типов. В JavaScript 2 + 3 даёт 5, а "2" + 3 даёт строку "23". Оператор === сравнивает без автоматического приведения типов.`,
      `Условие выбирает ветку выполнения. Цикл повторяет действия, пока условие истинно. Если счётчик стартует с 0 и каждый раз растёт на 1, проверка i < 3 пропустит значения 0, 1 и 2.`,
    ],
    [
      `Контроль версий хранит связанные снимки проекта. Для каждого коммита можно увидеть, что изменилось и зачем. Ветки позволяют вести несколько линий работы от общей точки.`,
      `Рабочая папка содержит текущие файлы. Индекс хранит выбранные изменения. Коммит сохраняет снимок индекса в локальной истории. Для публикации нужна отдельная отправка в удалённый репозиторий.`,
    ],
  ],
  O = (e) => document.querySelector(e);
function ve({ active: e, head: i, openModal: a, render: s, toast: c }) {
  const [completed,l]=library.counts();
  (a(
    i(`Личный кабинет`) +
      `<div class="profileCounts">
 <span><b>${g()} / ${C.length}</b>Уроки</span>
 <span><b>${v()} XP</b>Уровень ${n()}</span>
 <span><b>${t.data.polar?.choices.length || 0} / 5</b>Смены</span>
 <span><b>${completed} / ${l}</b>Главы</span>
 </div>
 <div class="group"><a href="#saved/${e}" class="btn">Закладки</a><a class="btn" href="./classic.html#stats">Статистика</a><a class="btn" href="./classic.html#desktop">Полярис</a></div>
 <p>Профиль этого браузера</p><small id="cacheState">${r.offline ? `Доступно офлайн` : `Подготовка к работе без сети`}</small>
 <p class="hint">Гостевой прогресс и кампания остаются в этом браузере. Экспорт включает локальный профиль и старые заметки. Места чтения книг хранятся отдельно.</p>
 <section id="transfer">
 <div class="group"><button id="export" class="main">Скачать профиль</button><button id="import" class="btn">Загрузить копию</button></div>
 <input hidden type="file" accept=".json,application/json" id="inputProfile">
 <div role="status" id="transferMessage"></div>
 <button class="btn" hidden id="applyProfile">Заменить профиль</button></section>
 <a class="quiet" href="./classic.html#home">Классическая версия</a>
 `,
  ),
    (O(`#export`).onclick = () => ne(JSON.stringify(t), `nullpoint.json`)));
  let u = O(`#inputProfile`),
    d = O(`#transferMessage`),
    f = O(`#applyProfile`);
  ((O(`#import`).onclick = () => {
    ((u.value = ``), (f.hidden = !0), u.click());
  }),
    (u.onchange = async () => {
      let e = u.files[0];
      if (e)
        try {
          if (e.size > 6e6) throw Error();
          let t = await e.text(),
            n = h(t);
          ((d.textContent =
            `В копии пройдено уроков — ` +
            Object.keys(n.earned).filter((e) => e.startsWith(`lesson`)).length +
            `. Текущий профиль будет заменён. Предыдущую версию можно вернуть в классических настройках.`),
            (f.hidden = !1),
            (f.onclick = () => {
              try {
                (o(t, !1), s(), c(r.error || `Профиль восстановлен`));
              } catch {
                d.textContent = `Не удалось создать резервную копию.`;
              }
            }));
        } catch {
          ((d.textContent = `Этот файл не подходит. Выбери экспорт профиля NULLPOINT.`),
            (f.hidden = !0));
        }
    }));
}
function ye(e, t, n) {
  let r = e.getContext(`2d`),
    i = Math.PI * 2,
    a = Math.cos,
    o = Math.sin,
    s = 8,
    c = () => (s = (s * 16807) % 0x7fffffff) / 0x7fffffff,
    l = Array.from({ length: 165 }, () => [
      c() * 680 - 340,
      c() * 320 - 160,
      c(),
    ]),
    u = (e, t = !0) => {
      let n = new Path2D();
      return (
        e.forEach(([e, t], r) => (r ? n.lineTo(e, t) : n.moveTo(e, t))),
        t && n.closePath(),
        n
      );
    },
    d = new Path2D(
      [
        `M0 -113 Q44 -85 95 -79 Q99 58 0 112 Q-99 58 -95 -79 Q-44 -85 0 -113 Z`,
        `M0 -98 A98 98 0 1 1 -.1 -98 Z`,
        `M-50 -67 L-119 -2 -50 63 -32 44 -78 -2 -32 -48Z M50 -67 L119 -2 50 63 32 44 78 -2 32 -48Z M11 -86 L37 -86 -11 86 -37 86Z`,
        `M-106 -75 H106 V75 H-106 Z`,
        `M-84 -70 C-84 -110 84 -110 84 -70 L84 70 C84 110 -84 110 -84 70 Z`,
        `M0 -108 L94 -54 94 54 0 108 -94 54 -94 -54Z`,
      ][t],
    ),
    f = new Path2D(
      [
        `M-9 -4 A22 22 0 1 1 9 -4 L16 35 H-16Z`,
        ``,
        ``,
        `M-106 -45 H106 M-62 -15 L-36 10 -62 35 M-14 35 H46`,
        `M-84 -70 C-84 -31 84 -31 84 -70 M-84 -22 C-84 17 84 17 84 -22 M-84 25 C-84 64 84 64 84 25`,
        `M-94 -54 L0 0 94 -54 M0 0 V108 M-47 -81 L47 -27 47 80 M-47 81 L-47 -27 47 -81`,
      ][t],
    );
  function p(e, t = 0.5, i = 1) {
    ((r.strokeStyle = n), (r.globalAlpha = t), (r.lineWidth = i), r.stroke(e));
  }
  function m(e, t, a, o) {
    ((r.globalAlpha = o),
      (r.fillStyle = n),
      r.beginPath(),
      r.arc(e, t, a, 0, i),
      r.fill());
  }
  let h = 0,
    g,
    _ = !0,
    ee = matchMedia(`(prefers-reduced-motion: reduce)`);
  function v(s) {
    if (
      !e.isConnected ||
      !_ ||
      (ee.matches || (g = requestAnimationFrame(v)), s - h < 40 && h)
    )
      return;
    h = s;
    let c = e.clientWidth,
      y = e.clientHeight,
      b = Math.min(2, devicePixelRatio),
      te = Math.min(c / 389, y / 322);
    if (!c || !y) return;
    ((e.width !== Math.round(c * b) || e.height !== Math.round(y * b)) &&
      ((e.width = Math.round(c * b)), (e.height = Math.round(y * b))),
      r.setTransform(1, 0, 0, 1, 0, 0),
      r.clearRect(0, 0, e.width, e.height),
      r.setTransform(b * te, 0, 0, b * te, c * b * 0.5, y * b * 0.5));
    let x = s / 1e3;
    for (let [e, t, n] of l)
      m(e, t, n * 1.4, 0.4 + n * 0.36 * o(2 * n * x + e));
    for (let e = 0; e < 4; e++) {
      (r.save(), r.rotate(-0.24 + e * 0.13));
      let t = 150 + e * 29,
        s = new Path2D();
      (s.ellipse(0, 0, t, t * 0.54, 0, 0, i),
        e % 2 && r.setLineDash([2, 7]),
        p(s, 0.21),
        r.setLineDash([]));
      let c = x * (0.22 + e * 0.05) + e * 4;
      ((r.shadowColor = n),
        (r.shadowBlur = 11),
        m(t * a(c), t * 0.54 * o(c), 3, 1),
        r.restore());
    }
    for (let e = 0; e < 3; e++) {
      let t = new Path2D();
      (t.ellipse(0, 125, 85 - e * 23 + 5 * o(x), 13 - e * 4, 0, 0, i),
        p(t, 0.18 + 0.13 * e));
    }
    (r.save(),
      r.translate(1, 5 * o(x * 1.35) - 5),
      r.transform(0.95 + 0.04 * a(x * 0.7), 0.045 * o(x), 0, 1, 0, 0));
    for (let e = 14; e > 0; e--)
      (r.save(),
        r.translate(-e, e * 0.45),
        p(d, e === 14 ? 0.7 : 0.22, 1),
        r.restore());
    let S = r.createLinearGradient(-85, -110, 85, 110);
    (S.addColorStop(0, n + `aa`),
      S.addColorStop(0.46, `#11232ef0`),
      S.addColorStop(0.97, n + `58`),
      (r.globalAlpha = 1),
      (r.fillStyle = S),
      r.fill(d),
      r.save(),
      r.clip(d));
    for (let e = -29; e <= 29; e++) {
      let t = e * 5,
        n = ((x * 18 + 150) % 300) - 150,
        r = new Path2D();
      (r.moveTo(t, -145),
        r.lineTo(t, 145),
        r.moveTo(-145, t),
        r.lineTo(145, t),
        p(r, 0.12, 0.7));
      for (let r = -20; r <= 20; r++) {
        let i = r * 5;
        m(
          t,
          i,
          0.7 + 0.37 * o(e + r),
          0.24 + 0.58 * Math.exp(-Math.abs(i - n) / 16),
        );
      }
    }
    if (t === 1) {
      for (let e = -3; e <= 3; e++) {
        let t = new Path2D();
        (t.ellipse(
          0,
          0,
          Math.max(0.1, 98 * Math.abs(o(e * 0.44 + x * 0.21))),
          98,
          0,
          0,
          i,
        ),
          t.moveTo(98 * a(e * 0.4), 98 * o(e * 0.4)),
          t.ellipse(0, 98 * o(e * 0.4), 98 * a(e * 0.4), 6, 0, 0, i),
          p(t, 0.69));
      }
      p(
        u(
          [
            [-81, -15],
            [-35, -58],
            [53, -22],
            [20, 61],
            [-81, -15],
            [53, -22],
          ],
          !1,
        ),
        0.88,
        1.6,
      );
      for (let [e, t] of [
        [-81, -15],
        [-35, -58],
        [53, -22],
        [20, 61],
      ])
        m(e, t, 5, 1);
    }
    (r.restore(),
      (r.shadowColor = n),
      (r.shadowBlur = 15),
      p(d, 1, 2.5),
      t === 0 &&
        (r.save(),
        r.scale(0.88, 0.88),
        p(d, 0.9, 1.5),
        r.restore(),
        (r.fillStyle = `#08151e`),
        (r.globalAlpha = 1),
        r.fill(f)),
      p(f, 0.98, t === 3 ? 5 : 2.4),
      r.restore());
  }
  let y = new IntersectionObserver((e) => {
    ((_ = e[0].isIntersecting),
      cancelAnimationFrame(g),
      _ && ((h = 0), v(performance.now())));
  });
  y.observe(e);
  let b = new ResizeObserver(() => {
    (cancelAnimationFrame(g), (h = 0), v(performance.now()));
  });
  return (
    b.observe(e),
    () => {
      (y.disconnect(), b.disconnect(), cancelAnimationFrame(g));
    }
  );
}
var k = [
    [
      `Защита`,
      `Кибербезопасность`,
      `#6af3c5`,
      `Узнай, как возникают уязвимости, научись проверять права доступа и разбирать события безопасности.`,
      [
        20, 2, 3, 0, 1, 34, 72, 21, 22, 23, 24, 25, 26, 76, 77, 78, 79, 80, 29,
        31, 32, 94, 95, 97, 98, 33,
      ],
      5,
    ],
    [
      `Сети`,
      `Сетевая инженерия`,
      `#6bcaff`,
      `Проследи путь пакета от устройства до сервера. Разбери адресацию, DNS, сегменты сети и TLS.`,
      [10, 11, 12, 13, 46, 47, 48, 49, 50, 51, 52, 96],
      2,
    ],
    [
      `Код`,
      `Программирование`,
      `#be9bff`,
      `Пиши скрипты на Python, читай код на JavaScript и собери интерфейс из HTML, CSS и событий.`,
      [81, 82, 83, 84, 27, 28, 85, 86, 17, 58, 59, 60, 61, 62, 63, 64, 65],
      4,
    ],
    [
      `Системы`,
      `Администрирование`,
      `#ffbf71`,
      `Разберись в правах Linux, процессах и командной строке. Научись читать журналы служб и понимать ошибки.`,
      [4, 5, 6, 7, 8, 9, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 88],
      0,
    ],
    [
      `Backend`,
      `Серверная разработка`,
      `#ff8ca7`,
      `Пойми, как сервер обрабатывает HTTP, проверяет данные и сохраняет их в SQL. Собери контракт для своего API.`,
      [
        14, 15, 16, 100, 101, 53, 54, 55, 56, 57, 18, 19, 66, 67, 68, 69, 70,
        71, 73, 74, 75,
      ],
      3,
    ],
    [
      `DevOps`,
      `DevOps и надёжность`,
      `#68dfed`,
      `Разберись в контейнерах, доставке обновлений и наблюдении за сервисами. Потренируйся планировать восстановление.`,
      [90, 91, 30, 87, 89, 92, 93, 99],
      1,
    ],
  ],
  be = [
    [
      `Проверка прав`,
      `Сопоставь пользователя и владельца записи.`,
      `Запрос на чтение разрешён только владельцу с активной сессией.`,
      [
        [`Кто читает`, `Гость`, `Ира`, `Игорь`],
        [`Владелец`, `Ира`, `Игорь`],
        [`Сессия`, `Активна`, `Истекла`],
      ],
      ([e, t, n]) =>
        !e || n
          ? `401 · Подтверди личность. У запроса нет активной сессии.`
          : e === t + 1
            ? `200 · Разрешено. Владелец совпадает с читателем.`
            : `403 · Отказ. Сессия действительна, но запись принадлежит другому человеку.`,
    ],
    [
      `Калькулятор подсети`,
      `Найди границы блока IPv4.`,
      `Для обычной подсети возьми 2 в степени (32 − префикс). Два адреса отведены под сеть и широковещание.`,
      [
        [`Адрес 192.0.2.X, значение X`, 0, 255, 74],
        [`Префикс сети`, 24, 30, 26],
      ],
      ([e, t]) => {
        let n = 2 ** (32 - t),
          r = Math.floor(e / n) * n;
        return (
          `Сеть 192.0.2.` +
          r +
          `/` +
          t +
          ` · ` +
          n +
          ` адресов. Узлам доступны .` +
          (r + 1) +
          ` – .` +
          (r + n - 2) +
          ` (` +
          (n - 2) +
          ` шт.). Широковещательный адрес .` +
          (r + n - 1) +
          `.`
        );
      },
    ],
    [
      `Ветвление Python`,
      `Проследи выбор ветки if, elif или else.`,
      `if value < 0: return "отрицательное"
elif value == 0: return "ноль"
else: return "положительное"`,
      [[`Значение value`, -10, 10, 0]],
      ([e]) =>
        e < 0
          ? `if → отрицательное. Первая проверка истинна, следующие пропускаются.`
          : e === 0
            ? `elif → ноль. Первая проверка ложна, вторая истинна.`
            : `else → положительное. Оба сравнения ложны.`,
    ],
    [
      `Права Linux`,
      `Переведи режим доступа в rwx.`,
      `Для обычного файла r = 4, w = 2, x = 1. В модели учитываются только классические биты прав.`,
      [
        [`Владелец`, 0, 7, 6],
        [`Группа`, 0, 7, 4],
        [`Остальные`, 0, 7, 0],
      ],
      (e) =>
        e.join(``) +
        ` → ` +
        e
          .map(
            (e) =>
              (e & 4 ? `r` : `-`) + (e & 2 ? `w` : `-`) + (e & 1 ? `x` : `-`),
          )
          .join(` `) +
        ` · ` +
        (e[2] & 2
          ? `Любой локальный пользователь из категории «остальные» может писать в файл.`
          : `Остальным запись запрещена.`),
    ],
    [
      `Валидатор API`,
      `Проверь границу допустимой длины.`,
      `POST /notes принимает строку от 1 до 80 букв. Сначала сервер проверяет формат JSON и тип поля.`,
      [
        [`Тело запроса`, `Строка`, `Число`, `Ошибка JSON`],
        [`Количество букв`, 0, 85, 80],
      ],
      ([e, t]) =>
        e === 2
          ? `400 · Невозможно разобрать JSON.`
          : e
            ? `422 · Поле должно быть строкой.`
            : t < 1 || t > 80
              ? `422 · Длина за пределами диапазона 1–80.`
              : `201 · Запись создана. Проверка пройдена.`,
    ],
    [
      `Бюджет ошибок`,
      `Оцени доступность за 30 дней.`,
      `Цель — доступность по времени. В месяце модели 43 200 минут. Переключи цель и проверь, сколько простоя ещё допустимо.`,
      [
        [`Цель`, `99%`, `99,9%`, `99,99%`],
        [`Простой, мин`, 0, 500, 23],
      ],
      ([e, t]) => {
        let n = [432, 43.2, 4.32][e];
        return (
          `Доступность ` +
          (100 - t / 432).toFixed(3) +
          `% · ` +
          (n < t ? `Превышение на ` : `Остаётся `) +
          Math.abs(n - t).toFixed(2) +
          ` мин из ` +
          n +
          `.`
        );
      },
    ],
  ],
  xe = [
    `Терминал`,
    `HTTP Playground`,
    `Сетевая схема`,
    `SQL Studio`,
    `Ревью кода`,
    `SOC Simulator`,
    `Криптография`,
  ],
  A = (e) => document.querySelector(e),
  j = A(`main`),
  M = A(`dialog`),
  N = A(`#modal`),
  P = `./classic.html#`,
  F = (e) =>
    String(e ?? ``)
      .replaceAll(`&`, `&amp;`)
      .replaceAll(`<`, `&lt;`)
      .replaceAll(`>`, `&gt;`)
      .replaceAll(`"`, `&quot;`),
  Se = [
    `M12 2 3 6v6q0 6 9 10 9-4 9-10V6z M8 12l3 3 5-6`,
    `M9 3h6v5H9z M2 16h7v5H2z M15 16h7v5h-7z M12 8v4M5 16v-4h14v4`,
    `M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18`,
    `M3 4h18v16H3zM7 9l3 3-3 3m6 0h4`,
    `M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0`,
    `M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M8 5l9 5`,
    `M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z`,
    `M8 2h8M10 2v7L3 20q0 2 2 2h14q2 0 2-2L14 9V2M7 14h10`,
    `M12 6q-4-3-10-2v15q5-1 10 2 5-3 10-2V4q-6-1-10 2v15`,
    `M5 3h14v19l-7-5-7 5z`,
    `M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6`,
    `M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3`,
    `M5 3l15 9-15 9z`,
    `M3 12l6 6L21 5`,
    `M5 5l14 14M5 19 19 5`,
    `M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20M12 6v6l4 2`,
    `M3 7h18M3 17h18M6 4v6M17 14v6`,
    `M4 4h16v16H4zM8 9h8M8 13h6M8 17h4`,
    `M12 12a5 5 0 1 0 0-10 5 5 0 1 0 0 10M3 22a9 8 0 0 1 18 0`,
  ],
  I = (e) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${Se[e]}"/></svg>`,
  Ce = (e) => {
    try {
      return JSON.parse(localStorage.getItem(e)) || {};
    } catch {
      return {};
    }
  };
function we(e, t) {
  try {
    localStorage.setItem(e, JSON.stringify(t));
  } catch {
    U(`Браузер не сохранил изменения`);
  }
}
var L = 0,
  R = ``,
  z = {},
  B = 0,
  V,
  Te,
  H = Ce(`np.font`);
function U(e) {
  ((A(`output`).textContent = e),
    clearTimeout(Te),
    (Te = setTimeout(() => (A(`output`).textContent = ``), 3200)));
}
function Ee(e) {
  ((H = Math.min(24, Math.max(16, Number(e) || 18))),
    document.documentElement.style.setProperty(`--font`, H + `px`),
    we(`np.font`, H));
}
Ee(H);
var W = (e) => (Z?.write ? z : p().entries)[e] || {},
  De = (e) => k.findIndex((t) => t[4].includes(e)),
  Oe = (e = L) => k[e][4].map((e) => C[e]),
  G = (e) => (Z?.write ? W(e).done : u(e)),
  ke = (e) => Oe(e).filter((e) => G(e.id)).length,
  Ae = () =>
    `<div class="switch">${k.map(([e, t, n], r) => `<a href="#track/${r}" class="${L === r ? `active` : ``}" style="--tone:${n}" aria-label="${t}" ${L === r ? `aria-current="page"` : ``}>${I(r)}${e}</a>`).join(``)}</div>`,
  K = (e) => {
    ((N.innerHTML = e), M.open || M.showModal());
  },
  q = (e) =>
    `<div class="row"><h2>${e}</h2><button class="icon" data-do="close" aria-label="Закрыть">${I(14)}</button></div>`,
  je = (e) =>
    `<button class="mark" data-save="${e}" aria-label="Закладка для урока ${F(C[e].title)}" aria-pressed="${!!W(e).saved}">${I(9)}</button>`;
function Me(e, t) {
  return `<div class="lesson"><a href="#read/${e.id}"><span class="num ${G(e.id) ? `ok` : ``}">${G(e.id) ? I(13) : String(t + 1).padStart(2, `0`)}</span><div><b>${F(e.title)}</b><div class="meta">${I(15)}${e.min} мин · ${e.extra ? `Разбор` : e.tasks.length + ` задания`}</div></div></a>${je(e.id)}</div>`;
}
var Ne = (e) =>
  `<div class="lessons">${e.map(Me).join(``) || `<div class="empty">Здесь пока пусто. <a class="main" href="#track/` + L + `">Выбрать урок</a></div>`}</div>`;
function Pe() {
  ((A(`nav`).innerHTML = [
    `Обучение`,
    `Практика`,
    `Справочник`,
    `Закладки`,
    `Книги`,
  ]
    .map(
      (e, t) =>
        `<a href="#${[`track`, `labs`, `docs`, `saved`, `books`][t]}/${L}" class="${R === t ? `on` : ``}" ${R===t?'aria-current="page"':''}>${I(t === 4 ? 8 : t === 2 ? 16 : 6 + t)}${e}</a>`,
    )
    .join(``)),
    (A(`#find`).innerHTML = I(10)),
    (A(`#access`).innerHTML = I(18) + (Z?.uid ? `Профиль` : Z?.login ? `Войти` : `Профиль`)));
}
let library,lessonStop;
const X=(i,j)=>library.bookLink(i,j),Re=(i,j)=>library.book(i,j),Le=()=>library.shelf();
function ze() {
  let [e, t, n, r] = ge[L];
  (K(
    q(`Быстрая проверка`) +
      `<p>${e}</p>${t.map((e, t) => `<button class="choice" data-quick="${t}">${e}</button>`).join(``)}<p id="feedback" role="status"></p><a class="btn" href="#sim/${L}">Открыть тренажёр</a>`,
  ),
    N.querySelectorAll(`[data-quick]`).forEach(
      (e) =>
        (e.onclick = () => {
          (N.querySelector(`.selected`)?.classList.remove(`selected`),
            e.classList.add(`selected`),
            (A(`#feedback`).textContent =
              (+e.dataset.quick === n ? `Верно. ` : `Попробуй ещё раз. `) + r));
        }),
    ));
}
const Be=(i,j)=>library.readingStep(i,j);
function Ve(e, t, n) {
  if (B) return Ne(e);
  let privateLessons=t.filter(x=>x.extra);
  t=t.filter(x=>!x.extra);
  let r = [
      [
        `Доступ и риски`,
        `Веб и данные`,
        `Криптография`,
        `Управление доступом`,
        `Работа аналитика`,
        `Расследование`,
      ],
      [`Путь пакета`, `Адресация и локальная сеть`, `Диагностика`],
      [`Основы Python`, `Код и данные`, `Веб-разработка`, `Интерфейсы`],
      [
        `Основы системы`,
        `Ресурсы и службы`,
        `Права и окружение`,
        `Автоматизация`,
      ],
      [
        `Веб и HTTP`,
        `Ответы и кэш`,
        `Запросы SQL`,
        `Транзакции и защита`,
        `Защита API и данных`,
      ],
      [`Инфраструктура`, `Надёжность`],
    ][L],
    i = [
      [7, 10, 15, 19, 23, 26],
      [4, 8, 12],
      [4, 8, 12, 17],
      [3, 11, 14, 18],
      [5, 10, 14, 18, 21],
      [4, 8],
    ][L];
  return (privateLessons.length?'<details class="module" '+(privateLessons.includes(n)?'open':'')+'><summary><span class="step">'+I(11)+'</span><b>Закрытые разборы</b><small>'+privateLessons.filter(x=>G(x.id)).length+'/4</small></summary>'+Ne(privateLessons)+'</details>':'')+r
    .map((e, r) => {
      let a = t.slice(i[r - 1] || 0, i[r]),
        o = a.includes(n),
        s = D[L][r % D[L].length];
      return a.length
        ? `<details class="module" ${o ? `open` : ``}><summary><span class="step">${String(r + 1).padStart(2, `0`)}</span><b>${e}</b><small>${a.filter((e) => G(e.id)).length}/${a.length}</small></summary>${Ne(a)}${r < 2 * D[L].length ? Be(s, Math.floor(r / D[L].length)) : ``}</details>`
        : ``;
    })
    .join(``);
}
function addPlanner(lessons){
 const bar=A('.split .titlebar')
 const b=document.createElement('button')
 b.className="pill plan";b.innerHTML=I(15)+'<span>По времени</span>';b.setAttribute("aria-label","Подобрать занятие по времени")
 bar.insertBefore(b,bar.lastElementChild)
 b.onclick=()=>{
  K(q('Сколько есть времени?')+'<div class="group minutes">'+[5,10,15,30].map(m=>'<button class="pill" data-time="'+m+'">'+m+' мин</button>').join('')+'</div><section id="plan" aria-live="polite"></section>')
  const draw=budget=>{
   N.querySelectorAll('[data-time]').forEach(el=>{
    el.classList.toggle('on',+el.dataset.time===budget)
    el.setAttribute('aria-pressed',+el.dataset.time===budget)
    el.onclick=()=>draw(+el.dataset.time)
   })
   const selected=[]
   let remaining=budget
   const available=lessons.filter(x=>!G(x.id))
   for(const x of (available.length?available:lessons)){
     if(x.min<=remaining){selected.push(x);remaining-=x.min}
     if(selected.length===4)break
   }
   A('#plan').innerHTML=selected.length?'<p>'+(available.length?'Уроки по порядку':'Повторение')+' · около '+(budget-remaining)+' мин</p>'+selected.map(x=>'<a class="choice" href="#read/'+x.id+'">'+F(x.title)+' <small>'+x.min+' мин</small></a>').join(''):'<p>Целый урок не поместится. Проверь себя по теме курса.</p><button class="main" data-do="quick">Пройти мини-тест</button>'
  }
  draw(10)
 }
}
function He() {
  let [e, r, i, a, o, s] = k[L],
    c = Oe(),
    l = ke(L),
    u = c
      .filter((e) => W(e.id).touched && !G(e.id))
      .sort((e, t) => W(t.id).touched - W(e.id).touched)[0],
    d = u || c.find((e) => !G(e.id)) || c[0],
    f = c.filter(
      (e) =>
        B === 0 ||
        (B === 1 && !G(e.id)) ||
        (B === 2 && G(e.id)) ||
        (B === 3 && e.extra),
    );
  ((j.innerHTML = `<div class="campus"><div class="rail"><h3>Направления</h3>${Ae()}<a class="bookshelf" href="#books/${L}">${I(8)}Книжная полка</a></div><div class="desk">${library.historyCard(true)}<section class="hero"><canvas aria-hidden="true"></canvas><div class="copy"><div class="eyebrow">${I(L)} ${o.length} уроков · ${Math.round((c.reduce((e, t) => e + t.min, 0) / 60) * 10) / 10} ч</div><h1>${r}</h1><p>${a}</p><div class="actions"><a class="main" href="#read/${d.id}">${I(12)}${l === o.length ? `Повторить` : l || u ? `Продолжить` : `Начать курс`}</a><a class="btn" href="#sim/${L}">${I(7)}Тренажёр</a></div></div></section>
<div class="pulse"><button data-do="quick">${I(12)}<span><b>Мини-тест</b><small>5 вопросов по теме</small></span></button><a href="#labs/${L}">${I(7)}<span><b>Лаборатории</b><small>Практика в браузере</small></span></a><a href="${X(D[L][0])}">${I(8)}<span><b>Читать по теме</b><small>${E[D[L][0]][0]}</small></span></a></div><div id="extras"></div><div class="split"><section><div class="titlebar"><h2>Мой маршрут<span class="counter">${f.length}</span></h2><button class="pill" data-do="filter">${I(16)}${[`Все уроки`, `Осталось`, `Пройдено`, `Разборы`][B]}</button></div>${Ve(f, c, d)}</section>
<aside><div class="panel"><div class="row"><h3>Мой прогресс</h3><b class="accent big">${Math.floor((100 * l) / o.length)}%</b></div><div class="progress"><div style="width:${(100 * l) / o.length}%"></div></div><small>Пройдено ${l} из ${o.length} уроков</small></div>
<div class="panel readnow"><h3>Книга курса</h3>${Be(D[L][0])}<a class="btn" href="#books/${L}">Все книги</a></div><div class="panel"><h3>По теме курса</h3><a href="#labs/${L}">${I(7)}Практические задания</a><a href="#docs/${L}">${I(8)}TL;DR · Термины</a><a href="#docs/${L}?sources">${I(16)}Документация</a><a href="${P}lab/${s}">${I(3)}${xe[s]}</a></div>
<div class="panel"><h3>Личный кабинет</h3><p class="hint">${Z?.write ? `Записи привязаны к аккаунту.` : v() + ` XP · Уровень ` + n() + ` · ` + (t.data.polar?.choices.length || 0) + `/5 смен`}</p><button class="main" data-do="account">Мой профиль</button><a class="quiet" href="${P}home">Классическая версия</a></div>
</aside></div></div></div>`),
    addPlanner(c), (V = ye(A(`.hero canvas`), L, i)),
    fe());
}
var Ue = (e, t) =>
  `<div class="group">${k.map(([n], r) => `<a class="pill ${t === r ? `on` : ``}" href="#${e}/${r}">${n}</a>`).join(``)}</div>`;
function We() {
  j.innerHTML = `<h1>Справочник</h1>${Ue(`docs`, L)}<div class="group"><button class="pill on" id="dictionary">Словарь · ${d.length}</button><button class="pill" id="reference">Документация</button></div><div id="extras" data-view="guide"></div><section id="references" hidden><div class="grid">${me
    .map((e, t) => [...e, he[t]])
    .filter((e) => e[0] === L)
    .map(
      ([, e, t, n, r]) =>
        `<a class="ref" target="_blank" rel="noopener noreferrer" href="${F(t)}"><small>${F(new URL(t).host)}</small><h3>${F(e)}</h3><p>${F(r)}</p><small>Задание</small><p>${F(n)}</p></a>`,
    )
    .join(``)}</div></section>`;
  let e = (e) => {
    ((A(`#references`).hidden = !e),
      (A(`#extras`).hidden = e),
      A(`#dictionary`).classList.toggle(`on`, !e),
      A(`#reference`).classList.toggle(`on`, e),
      A(`#dictionary`).setAttribute(`aria-pressed`, String(!e)),
      A(`#reference`).setAttribute(`aria-pressed`, String(e)));
  };
  ((A(`#dictionary`).onclick = () => e(!1)),
    (A(`#reference`).onclick = () => e(!0)),
    e(location.hash.endsWith(`?sources`)));
}
function Ge() {
  j.innerHTML = `<h1>Практика</h1><div id="extras"></div><p class="pad">Меняй условия и наблюдай результат. Все модели работают в браузере.</p><div class="grid">${be.map(([e, t], n) => `<a class="lab" href="#sim/${n}"><span class="tile" style="color:${k[n][2]}">${I(n)}</span><h3>${e}</h3><p>${t}</p></a>`).join(``)}</div><div class="titlebar" style="margin-top:32px"><h2>Лаборатории NULLPOINT</h2></div><div class="group">${xe.map((e, t) => `<a class="btn" href="${P}lab/${t}">${e}</a>`).join(``)}<a class="btn" href="${P}project">Итоговый проект</a></div>`;
}
function Ke() {
  let [e, t, n, r, i] = be[L],
    a = r.map((e) => (typeof e[1] == `number` ? e[3] : 0));
  j.innerHTML = `<section class="reader"><div class="row"><a class="accent" href="#labs/${L}">Все тренажёры</a><a class="quiet" href="#track/${L}">К урокам</a></div><h1>${e}</h1><p>${t}</p><section class="panel labscreen"><div id="controls"></div><div class="block" id="result" role="status"></div><button class="btn" data-do="reset">Сбросить</button></section>${L === 2 ? `<pre>` + F(n) + `</pre>` : `<p>` + n + `</p>`}</section>`;
  let o = () => {
    A(`#result`).textContent = i(a);
  };
  ((A(`#controls`).innerHTML = r
    .map(([e, ...t], n) =>
      typeof t[0] == `number`
        ? `<label for="i${n}">${e} · <b class="accent" id="v${n}">${a[n]}</b></label><input type="range" id="i${n}" min="${t[0]}" max="${t[1]}" value="${a[n]}">`
        : `<label>${e}</label><div class="group">${t.map((e, t) => `<button class="pill ${t ? `` : `on`}" data-i="${n}" data-k="${t}">${e}</button>`).join(``)}</div>`,
    )
    .join(``)),
    (A(`#controls`).oninput = (e) => {
      let t = e.target.id.slice(1);
      ((A(`#v` + t).textContent = e.target.value),
        (a[t] = Number(e.target.value)),
        o());
    }),
    (A(`#controls`).onclick = (e) => {
      let t = e.target.closest(`[data-k]`);
      t &&
        ((a[t.dataset.i] = +t.dataset.k),
        t.parentNode.querySelector(`.on`).classList.remove(`on`),
        t.classList.add(`on`),
        o());
    }),
    o());
}
let notes
function qe() {
  savedView({main:j, courses:C, tracks:k, trackOf:De, get:W, notes, library, active:L, escape:F, icon:I, mark:je})
}
function Je() {
  K(
    q(`Поиск по академии`) +
      `<input type="search" aria-label="Поиск" placeholder="Например, Python или DNS"><div id="matches"></div>`,
  );
  let e = A(`#modal input`);
  ((e.oninput = () => {
    let t = e.value.trim().toLowerCase(),
      n = C.filter((e) =>
        [e.title, e.goal, e.tech, e.plain, e.code]
          .join(` `)
          .toLowerCase()
          .includes(t),
      ).sort(
        (e, n) =>
          Number(n.title.toLowerCase().includes(t)) -
          Number(e.title.toLowerCase().includes(t)),
      ),
      r = t
        ? d
            .filter((e) => (e.term + ` ` + e.full).toLowerCase().includes(t))
            .slice(0, 4)
            .map(
              (e) =>
                `<a href="#docs/` +
                L +
                `?term=` +
                encodeURIComponent(e.term) +
                `">TL;DR · ` +
                F(e.term) +
                `<small class="hint">` +
                F(e.meaning) +
                `</small></a>`,
            )
            .join(``)
        : ``;
    A(`#matches`).innerHTML =
      r + library.search(t) +
        n
          .map(
            (e) =>
              `<a href="#read/${e.id}">${F(e.title)}<small class="hint">${k[De(e.id)][1]}</small></a>`,
          )
          .join(``) || `<p>Совпадений нет. Попробуй другое слово.</p>`;
  }),
    e.oninput(),
    e.focus());
}
var Z = null,cloudState="";
function Ye() {
  let e = () => {
      let e = A(`#autherror`);
      e &&
        (e.textContent = `Не удалось выполнить действие. Проверь вход, сеть и разрешения.`);
    },
    t = (t, n) => {
      t &&
        (t.onclick = async () => {
          t.disabled = !0;
          try {
            await n();
          } catch {
            e();
          } finally {
            t.disabled = !1;
          }
        });
    };
  if (
    (N.insertAdjacentHTML(
      `afterbegin`,
      `<div id="autherror" role="status"></div>`,
    ),
    !Z.uid)
  ) {
    (A(`#autherror`).insertAdjacentHTML(
      `afterend`,
      `<p>Ученикам доступна синхронизация после одобрения владельцем. Для входа используется Google. Заявка отправляется отдельно.</p><button id="google" class="main">Войти через Google</button>`,
    ),
      t(A(`#google`), async()=>{try{await Z.login()}catch(error){A('#autherror').textContent=error.code==='auth/popup-blocked'?'Разреши всплывающие окна для этого сайта.':error.code==='auth/popup-closed-by-user'?'Окно входа закрыто. Можно продолжить как гость.':'Не удалось войти. Проверь сеть и повтори вход.'}}));
      A('#autherror').before(A('#autherror').nextElementSibling,A('#google'));
    return;
  }
  let n = {
    owner: `Владелец`,
    student: `Ученик`,
    pending: `Заявка на рассмотрении`,
    guest: `Гость`,
    blocked: `Доступ к синхронизации закрыт`,
    error: `Ошибка подключения к базе`,
  };
  (K(
    q(`Профиль`) +
      `<p>${F(Z.email)} · ${n[Z.role]}</p><div id="autherror" role="status"></div>${Z.apply ? `<p>Администратор увидит твою почту и статус заявки. После одобрения в Firestore будут сохраняться личные заметки, закладки и прогресс уроков.</p><button id="apply" class="main">Запросить доступ</button>` : ``}${Z.write ? `<p>Прогресс и записи синхронизируются отдельно от гостевых данных.</p>` : ``}<div class="group"><button class="btn" id="leave">Выйти</button><button class="btn" id="refresh">Обновить</button>${Z.page ? `<button class="main" id="manage">Управление доступом</button>` : ``}</div><section id="requests"></section>${Z.install?'<details><summary>Импорт закрытой программы</summary><p>Выбери файл owner-lessons.json из своего архива. Уроки будут доступны только владельцу.</p><input id="vaultFile" type="file" accept=".json"><button class="btn" id="loadVault">Импортировать</button></details>':''}<details><summary>Идентификатор аккаунта</summary><p style="overflow-wrap:anywhere">${F(Z.uid)}</p></details>`,
  ),
    t(A(`#apply`), Z.apply),
    t(A(`#leave`), Z.logout),
    t(A(`#refresh`), () => location.reload()));
  async function r(e) {
    let { rows: i, cursor: a } = await Z.page(e),
      o = A(`#requests`);
    if (o) {
      o.innerHTML = i.length ? `` : `Заявок нет`;
      for (let a of i) {
        let i = document.createElement(`div`);
        ((i.innerHTML = `<p>${F(a.email)} · ${n[a.role]}</p><div class="group"><button class="btn" data-role="student">Одобрить</button><button class="btn" data-role="blocked">Заблокировать</button></div>`),
          o.append(i),
          i.querySelectorAll(`button`).forEach((n) => {
            ((n.disabled = n.dataset.role === a.role),
              t(n, async () => {
                (await a.change(n.dataset.role), await r(e));
              }));
          }));
      }
      if (i.length === 50) {
        let e = document.createElement(`button`);
        ((e.textContent = `Ещё заявки`), o.append(e), t(e, () => r(a)));
      }
    }
  }
  t(A(`#manage`), () => r());
  t(A('#loadVault'),async()=>{const file=A('#vaultFile').files[0];if(!file||file.size>500000)throw Error();await Z.install(JSON.parse(await file.text()));location.reload()})
}
function Xe() {
  (Z?.uid || ve({ active: L, head: q, openModal: K, render: $, toast: U }),
    Z && Ye());
  if(!Z&&cloudState){
    A('#modal .profileCounts')?.insertAdjacentHTML('beforebegin','<div class="cloudNotice" role="status">'+(cloudState==='loading'?'Подключаю Google…':'Сейчас доступен локальный профиль. Для входа проверь интернет.')+'</div>')
    if(cloudState==='error')A('.cloudNotice').append(Object.assign(document.createElement('button'),{className:'btn',textContent:'Подключить снова',onclick:()=>location.reload()}))
  }
}
function Ze(e) {
  let t = C[e],
    n = k[L][4],
    i = n.indexOf(e),
    a = n[i + 1],
    o = new Set();
  j.innerHTML = `<article class="reader"><div class="row bar2"><a href="#track/${L}">${I(L)}${k[L][0]}</a><button class="icon" data-do="less" aria-label="Мельче">A−</button><button class="icon" data-do="more" aria-label="Крупнее">A+</button>${je(e)}</div>
<div class="meta">Урок ${i + 1} из ${n.length} · ${t.min} мин</div><h1>${F(t.title)}</h1><p class="lead">${F(t.goal)}</p><div id="extras"></div><p>${F(t.plain)}</p>${t.analogy ? `<div class="block"><b>Пример</b><p>` + F(t.analogy) + `</p></div>` : ``}<h2>Как это работает</h2><p>${F(t.tech)}</p>
${t.code ? `<pre>` + F(t.code) + `</pre>` : ``}<h2>Разбор по шагам</h2><ol>${t.steps.map(([e, t]) => `<li><b>` + F(e) + `</b>. ` + F(t) + `</li>`).join(``)}</ol>
<div class="panel quiz"><h3>Проверь себя</h3>${t.tasks.map((e, t) => `<form class="question" data-index="${t}"><b>${F(e.q)}</b>${e.choices.length ? e.choices.map((e) => `<button class="choice" type="submit">${F(e)}</button>`).join(``) : `<input name="answer" placeholder="Твой ответ" required aria-label="Твой ответ"><button class="btn">Проверить</button>`}<div class="result" role="status"></div></form>`).join(``)}</div>
${Z?.write?'<section class="memoEditor"></section>':'<button class="btn" data-do="account">Подключить личные заметки</button>'}
${Be(D[L][Math.floor(i / 4) % D[L].length])}<div class="actions pad"><button id="finish" class="main">${I(13)}${G(e) ? `Пройдено` : `Завершить урок`}</button><a class="btn" href="${a === void 0 ? `#track/` + L : `#read/` + a}">${a === void 0 ? `К программе` : `Следующий урок`}</a><a class="btn" href="#sim/${L}">Тренажёр</a></div>${t.extra ? `` : `<a class="quiet" href="` + P + `lesson/` + e + `">Урок в классической версии</a>`}</article>`;
  let s = (e) =>
    String(e).trim().replace(/\s+/g, ` `).toLowerCase().replaceAll(`ё`, `е`);
  (document.querySelectorAll(`form`).forEach(
    (e, n) =>
      (e.onsubmit = (r) => {
        r.preventDefault();
        let i = t.tasks[n],
          a = r.submitter,
          c = s(e.elements.answer?.value ?? a?.textContent) === s(i.answer);
        (e
          .querySelectorAll(`.choice`)
          .forEach((e) => e.classList.toggle(`selected`, e === a)),
          (e.querySelector(`.result`).textContent =
            (c ? `Верно. ` : `Попробуй ещё раз. `) + i.why),
          c ? o.add(n) : o.delete(n));
      }),
  ),
    !t.extra && fe(t),
    notes?.attach(e,A('.memoEditor')),
    (A(`#finish`).onclick = async () => {
      if (G(e)) return U(`Урок уже пройден`);
      o.size < t.tasks.length
        ? (U(`Ответь на все вопросы урока`),
          document
            .querySelectorAll(`.question`)
            [
              t.tasks.findIndex((e, t) => !o.has(t))
            ].scrollIntoView({ block: `center` }))
        : (await Q(e, `done`, !0)) &&
          (A(`#finish`) && (A(`#finish`).textContent = `Пройдено`),
          U(r.error || r.toast || `Урок завершён`));
    }),
    G(e) || Q(e, `visit`, !0));
  if(notes && location.hash.endsWith('?memo')) {
    const memo=A('.memoEditor')
    requestAnimationFrame(()=>{if(memo.isConnected)memo.scrollIntoView({block:'center'})})
  } else if(!G(e)) trackPosition(e)
  if(t.extra) j.querySelectorAll('a[href*="classic.html"]').forEach(link=>link.remove())
  for(const pre of j.querySelectorAll('pre'))addCopy(pre)

}
async function Q(e, t, n) {
  if (Z?.write)
    try {
      await Z.write(e, t, n);
    } catch {
      return (U(`Запись не сохранена. Проверь сеть и доступ.`), !1);
    }
  if (Z?.write)
    z[e] = {
      ...W(e),
      ...(t === `visit` ? {} : { [t]: n }),
      touched: Date.now(),
    };
  else {
    let o = (p().entries[e] ??= a());
    if (
      ((t === `saved` || t === `memo`) && (o[t] = n),
      (o.touched = Date.now()),
      t === `done` ? re(C[e]) : i(),
      r.error)
    )
      return (U(r.error), !1);
  }
  return !0;
}
function $() {
  notes?.detach();library.close();lessonStop?.();lessonStop=null;V?.();V=null;de();M.close();
  let [e, t] = location.hash.slice(1).split(`?`)[0].split(`/`),
    n = Number(t) || 0;
  if (
    /^(desktop|home|map|lab|lesson|project|settings|review|library|badges|notes|stats|challenges|exam)$/.test(
      e,
    )
  )
    location.replace(P + location.hash.slice(1));
  else {
    if (
      ((L = e === `read` && C[n] ? De(n) : k[n] ? n : 0),
      document.documentElement.style.setProperty(`--a`, k[L][2]),
      (B = 0),
      (R = [`books`, `book`].includes(e)
        ? 4
        : [`docs`, `tldr`].includes(e)
          ? 2
          : e === `saved`
            ? 3
            : +!![`labs`, `sim`].includes(e)),
      library.select(L),document.body.dataset.route=e||'track',document.body.dataset.track=L,
      Pe(),
      e === `read` && C[n])
    )
      Ze(n);
    else if (e === `sim`) Ke();
    else if (e === `book`) {
      let [, , e, t] = location.hash.split('?')[0].split(`/`);
      Re(Number(e), Number(t));
    } else
      R === 4
        ? Le()
        : R === 2
          ? (We(), fe())
          : R === 3
            ? qe()
            : R === 1
              ? Ge()
              : He();
    ((document.title =
      (document.querySelector(`h1`)?.textContent || `Академия`) +
      ` · NULLPOINT`),
      window.scrollTo(0, 0));
  }
}
(document.addEventListener(`click`, async (e) => {
  let t = e.target.closest(`button,a`);
  if (t) {
    if ((t.matches(`dialog a`) && M.close(), t.dataset.save !== void 0)) {
      let e = Number(t.dataset.save),
        n = !W(e).saved;
      ((t.disabled = !0),
        (await Q(e, `saved`, n)) &&
          (t.setAttribute(`aria-pressed`, String(n)),
          U(n ? `В закладках` : `Закладка удалена`),
          R === 3 && qe()),
        (t.disabled = !1));
    }
    (t.dataset.do === `quick` && startPractice({lessons:Oe(),open:K,head:q,escape:F,color:k[L][2],course:k[L][0]}),
      t.id === `find` && Je(),
      (t.id === `access` || t.dataset.do === `account`) && Xe(),
      t.dataset.do === `close` && M.close(),
      t.dataset.do === `more` && Ee(H + 1),
      t.dataset.do === `less` && Ee(H - 1),
      t.dataset.do === `reset` && Ke(),
      t.dataset.do === `filter` &&
        K(
          q(`Показывать`) +
            [`Все уроки`, `Осталось`, `Пройдено`,...(Z?.vault?["Разборы"]:[])]
              .map(
                (e, t) =>
                  `<button data-filter="` +
                  t +
                  `" class="choice">` +
                  e +
                  `</button>`,
              )
              .join(``),
        ),
      t.dataset.filter !== void 0 &&
        ((B = Number(t.dataset.filter)), M.close(), V?.(), de(), He()));
  }
}),
  (M.onclick = (e) => {
    e.target === M && M.close();
  }),
  window.addEventListener(`keydown`, (e) => {
    (e.ctrlKey || e.metaKey) && e.code === `KeyK` && (e.preventDefault(), Je());
  }));
async function Qe() {
  c();
  function e() {
    A(`#cacheState`) &&
      r.offline &&
      (A(`#cacheState`).textContent = `Доступно офлайн`);
    let e = A(`#academyNotice`);
    r.error
      ? (e ||
          ((e = document.createElement(`div`)),
          (e.id = `academyNotice`),
          (e.className = `wrap`),
          e.setAttribute(`role`, `alert`),
          j.before(e)),
        (e.textContent = r.error))
      : e?.remove();
  }
  (e(),
    l(e),
    addEventListener(`np-profile`, () => {
      if (!library || Z?.write) return;
      if (R === 2 || R === 4 || A(`.reader`) || A(`dialog[open]`)) {
        A(`#finish`) &&
          u(+location.hash.split(`/`)[1]) &&
          (A(`#finish`).textContent = `Пройдено`);
        return;
      }
      let e = scrollY;
      ($(), window.scrollTo(0, e));
    }));
  const initLibrary=()=>{
     library?.close()
     if(Z?.write && !notes)notes=createNotes({get:W,client:Z,toast:U,onSaved(id,memo){
       z[id]={...W(id),memo,touched:Date.now()}
       if(R===3)qe()
     }})
     library=createLibrary({ic:I,read:Ce,write:we,esc:F,openModal:K,head:q,toast:U,courses:C,trackOf:De,get:W,done:G,client:Z,oldMarks:Z?.uid?{}:p().chapters,syncMark:(key,value)=>{p().chapters[key]=value;i()}})
  }
  if("scrollRestoration" in history)history.scrollRestoration="manual"
  cloudState='loading'
  let shown=false
  function show(){initLibrary();$();window.onhashchange=$;shown=true}
  const localFirst=(()=>{try{return !sessionStorage.getItem("np.signed")}catch{return true}})()
  if(localFirst)show()
  try {
    let { config: e } = await b(
      async () => {
        let { config: e } = await import(`../settings.js`);
        return { config: e };
      },
      [],
      import.meta.url,
    );
    e &&
      ((Z = await deadline((async()=>await (
        await b(
          async () => {
            let { connect: e } = await import(`../cloud.js`);
            return { connect: e };
          },
          [],
          import.meta.url,
        )
      ).connect(e))(),12000)),
      Z.lessons && (z = Z.lessons));
  } catch {
    cloudState='error'
    U(`Синхронизация недоступна. Работает гостевой режим.`);
  }
  if (Z?.vault) {
   C.push(...Z.vault)
   for(let n=0;n<6;n++)k[n][4].unshift(...Z.vault.filter(x=>x.track===n).map(x=>x.id))
  }
  if(cloudState==='loading')cloudState=''
  try{if(Z?.uid)sessionStorage.setItem("np.signed","yes");else sessionStorage.removeItem("np.signed")}catch{}
  if(!shown||Z?.uid){lessonStop?.();lessonStop=null;show()}
  else {Pe();if(A('.cloudNotice')&&M.open) Xe()}
}
function deadline(task,ms) {
 let timer
 return Promise.race([task,new Promise((_,fail)=>timer=setTimeout(()=>fail(Error('timeout')),ms))]).finally(()=>clearTimeout(timer))
}
function addCopy(pre){
 const b=document.createElement("button"); b.className="copyCode"; b.type="button"; b.textContent="Копировать код"
 b.onclick=async()=>{try{await navigator.clipboard.writeText(pre.textContent);b.textContent="Скопировано";setTimeout(()=>b.textContent="Копировать код",1600)}catch{let r=document.createRange();r.selectNodeContents(pre);let s=window.getSelection();s.removeAllRanges();s.addRange(r);U('Код выделен. Используй системное копирование.')}}
 pre.before(b)
}
function trackPosition(id){
 const article=A('article.reader')
 const targets=[...article.querySelectorAll(':scope > h1, :scope > p, :scope > .block, :scope > h2, :scope > pre, ol li, .question, .readingStep')]
 const key='np.lessonPos.'+(Z?.uid||'guest')+'.'+id
 const prev=Z?.write?W(id).paragraph:Ce(key).at
 let saved=prev||0,timer,active=false
 const flush=()=>{
   clearTimeout(timer)
   if(!active||G(id)||!article.isConnected)return
   const idx=targets.findIndex(el=>el.getBoundingClientRect().bottom>88)
   const at=window.scrollY<40?0:idx<0?targets.length-1:idx
   if(saved===at||at<0)return
   saved=at
   if(Z?.write)Q(id,'paragraph',at)
   else we(key,{at})
 }
 const move=()=>{clearTimeout(timer);timer=setTimeout(flush,Z?.write?2200:400)}
 const hidden=()=>{if(document.hidden)flush()}
 requestAnimationFrame(()=>{if(!article.isConnected)return;if(prev>0)targets[prev]?.scrollIntoView({block:'start',behavior:'instant'});active=true;window.addEventListener('scroll',move,{passive:true})})
 window.addEventListener('pagehide',flush)
 document.addEventListener('visibilitychange',hidden)
 lessonStop=()=>{flush();window.removeEventListener('scroll',move);window.removeEventListener('pagehide',flush);document.removeEventListener('visibilitychange',hidden)}
}
Qe();
