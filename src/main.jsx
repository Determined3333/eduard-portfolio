import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import {
  ArrowUpRight,
  Code2,
  Layers3,
  Smartphone,
  Wrench,
  Menu,
  X,
  ShieldCheck,
  ArrowDownRight,
  ArrowUp,
  Asterisk,
  ArrowRight,
} from "lucide-react";
import "./style.css";
const TG = "https://t.me/determined3",
  KWORK = "https://kwork.ru/user/determined3";
const op = {
  name: "ИП Шахсенов Эдуард Шахсенович",
  inn: "344107877589",
  ogrnip: "326344300133811",
  date: "28.10.2026",
  okved: "62.01 — Разработка компьютерного программного обеспечения",
};
const services = [
  [
    "Сайты под ключ",
    "Сайты под ключ: от прототипа и дизайна до разработки, наполнения, запуска и поддержки.",
  ],
  [
    "React-разработка",
    "Современные интерфейсы, SPA и интерактивные веб-приложения.",
  ],
  [
    "WordPress и WooCommerce",
    "Разработка и настройка сайтов, тем, магазинов и интеграций на WordPress и WooCommerce.",
  ],
  [
    "Backend и интеграции",
    "Laravel, PHP, API, формы, уведомления, админ-панели и интеграции с сервисами.",
  ],
  [
    "Tilda и 1С-Битрикс",
    "Создание и настройка сайтов на Tilda и 1С-Битрикс под задачи бизнеса.",
  ],
  [
    "Поддержка и доработка",
    "Исправление ошибок, оптимизация и развитие сайтов.",
  ],
];
const projects = [
  [
    "Econutex",
    "Многоязычный корпоративный сайт",
    "Корпоративный сайт с версиями на нескольких языках.",
    "https://econutex.com",
  ],
  [
    "Quanta Laser",
    "Корпоративный сайт",
    "Сайт компании с акцентом на презентацию услуг.",
    "https://quantalaser.ru",
    "/videos/clubnika.mp4",
    "video",
  ],
  [
    "Quiziks",
    "Веб-проект",
    "Разработка и доработка пользовательского интерфейса.",
    "https://quiziks.com",
  ],
  [
    "DeLonghi Service",
    "Сервисный сайт",
    "Представление сервисных услуг и сценариев обращения.",
    "https://delonghi.support-services.ru",
  ],
  [
    "Lekmos",
    "Корпоративный сайт",
    "Сайт компании с адаптивной подачей информации.",
    "https://lekmos.ru",
  ],
  [
    "PlayVolgograd",
    "Laravel / веб-приложение",
    "Проект аренды игровых консолей PS4, PS5 и Xbox.",
    "",
  ],
  [
    "WordPress / WooCommerce",
    "Интернет-магазины",
    "Темы, каталоги, карточки товаров и адаптивные интерфейсы.",
    "",
  ],
];
function scrollToSection(id) {
  return (event) => {
    event?.preventDefault();

    const target = document.getElementById(id);
    if (target) {
      window.history.pushState(null, "", `#${id}`);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    window.location.href = `${import.meta.env.BASE_URL}#${id}`;
  };
}
function Header() {
  const [open, setOpen] = React.useState(false);
  return (
    <header className="header">
      <div className="container nav">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>
          ED<span>.</span>
          <img
            className="logo-christmas"
            src={`${import.meta.env.BASE_URL}images/christmas-tree.png`}
            alt=""
            aria-hidden="true"
          />
        </Link>
        <button
          className="menu"
          onClick={() => setOpen(!open)}
          aria-label="Меню"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "links show" : "links"}>
          <a href="#services" onClick={(event) => { setOpen(false); scrollToSection("services")(event); }}>
            Услуги
          </a>
          <a href="#projects" onClick={(event) => { setOpen(false); scrollToSection("projects")(event); }}>
            Проекты
          </a>
          <a href="#about" onClick={(event) => { setOpen(false); scrollToSection("about")(event); }}>
            Обо мне
          </a>
          <a href="#contact" onClick={(event) => { setOpen(false); scrollToSection("contact")(event); }}>
            Контакты
          </a>
          <a className="navbtn" href={TG} target="_blank" rel="noreferrer">
            Написать в Telegram <ArrowUpRight size={15} />
          </a>
        </nav>
      </div>
      <div className="header-garland" aria-hidden="true">
        <svg viewBox="0 0 1200 44" preserveAspectRatio="none">
          <path
            className="garland-wire"
            d="M0 10 C160 10 180 29 330 29 C500 29 510 8 660 8 C820 8 840 27 1000 27 C1080 27 1140 12 1200 12"
          />
          {[
            [90, 17, "#d7ff62"],
            [175, 23, "#ff6b68"],
            [260, 29, "#69a9ff"],
            [345, 29, "#ffd166"],
            [430, 23, "#bd79ff"],
            [515, 14, "#70e1a1"],
            [600, 8, "#ff7ab8"],
            [685, 9, "#ffd166"],
            [770, 16, "#69a9ff"],
            [855, 24, "#d7ff62"],
            [940, 28, "#ff6b68"],
            [1025, 21, "#bd79ff"],
            [1110, 14, "#70e1a1"],
          ].map(([x, y, color], index) => (
            <g
              className="garland-bulb"
              style={{ "--bulb-delay": `${index * -0.13}s` }}
              key={x}
            >
              <line className="bulb-cap" x1={x} y1={y - 7} x2={x} y2={y} />
              <circle className="bulb-glow" cx={x} cy={y + 4} r="12" fill={color} />
              <circle className="bulb-core" cx={x} cy={y + 4} r="6" fill={color} />
            </g>
          ))}
        </svg>
      </div>
    </header>
  );
}
function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="foot-top">
          <Link to="/" className="logo">
            ED<span>.</span>
            <img
              className="logo-christmas"
              src={`${import.meta.env.BASE_URL}images/christmas-tree.png`}
              alt=""
              aria-hidden="true"
            />
          </Link>
          <p>
            Разрабатываю цифровые решения
            <br />
            для бизнеса и людей.
          </p>
          <a href="#top" onClick={scrollToSection("top")}>
            <span>Наверх</span>
            <span className="backtop-arrow" aria-hidden="true">
              <ArrowUp size={16} strokeWidth={2} />
            </span>
          </a>
        </div>
        <div className="foot-bottom">
          <span>
            © {new Date().getFullYear()} {op.name}
          </span>
          <div>
            <Link to="/privacy">Политика конфиденциальности</Link>
            <Link to="/consent">Информация об обработке данных</Link>
            <Link to="/cookies">Cookie</Link>
          </div>
        </div>
        <small>
          ИНН {op.inn} · ОГРНИП {op.ogrnip}
        </small>
      </div>
    </footer>
  );
}
function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">
                <i /> OPEN TO PROJECTS
              </div>
              <h1>
                Сайты <em>под ключ</em>
                <br />
                для вашего
                <br />
                бизнеса<span>.</span>
              </h1>
              <p className="lead">
                Эдуард Шахсенов — Fullstack-разработчик. Создаю сайты под ключ:
                от структуры и дизайна до разработки, наполнения, запуска и
                дальнейшей поддержки.
              </p>
              <div className="actions">
                <a
                  className="btn lime"
                  href={TG}
                  target="_blank"
                  rel="noreferrer"
                >
                  Обсудить проект <ArrowUpRight size={18} />
                </a>
                <a className="plain" href="#projects" onClick={scrollToSection("projects")}>
                  Смотреть работы <ArrowDownRight size={17} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
              <div className="meta">
                <span>5+ лет в разработке</span>
                <span>100+ выполненных заказов</span>
                <span>Frontend + Backend</span>
              </div>
            </div>
            <div className="art">
              <div className="gridbg" />
              <div className="code">
                <div className="codehead">
                  <b className="window-dots" aria-label="Окно редактора">
                    <i />
                    <i />
                    <i />
                  </b>
                  <small>developer.js</small>
                </div>
                <pre>
                  <strong>const</strong> developer = {"{"}
                  {"\n"} name: <i>'Eduard'</i>,{"\n"} role: <i>'Fullstack'</i>,
                  {"\n"} stack: [{"\n"} <i>'React'</i>, <i>'PHP'</i>,{"\n"}{" "}
                  <i>'Laravel'</i>, <i>'WordPress'</i>
                  {"\n"} ],{"\n"} focus: <i>'Your project'</i>
                  {"\n"}
                  {"}"};
                </pre>
                <div className="status">
                  <span className="status-dot" aria-hidden="true" /> ready_to_build<span>_</span>
                </div>
              </div>
              <label className="tag t1">React / Laravel</label>
              <label className="tag t2">Pixel perfect <Asterisk size={12} aria-hidden="true" /></label>
            </div>
          </div>
        </section>
        <div className="ticker" aria-label="Технологии">
          <div className="ticker-track">
            {[0, 1].map((copy) => (
              <span key={copy} aria-hidden={copy === 1 ? "true" : undefined}>
                {["ЛЕНДИНГИ", "САЙТ-ВИЗИТКИ", "КОРПОРАТИВНЫЕ САЙТЫ", "ИНТЕРНЕТ-МАГАЗИНЫ", "WORDPRESS САЙТЫ", "TILDA САЙТЫ"].map(
                  (item) => (
                    <span className="ticker-item" key={item}>
                      {item}
                      <Asterisk className="ticker-star" size={11} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                  ),
                )}
              </span>
            ))}
          </div>
        </div>
        <section className="section" id="services">
          <div className="container">
            <div className="sectionhead">
              <div>
                <div className="eyebrow">01 / ЧТО Я ДЕЛАЮ</div>
                <h2>
                  Разработка <em>под задачу</em>
                </h2>
              </div>
              <p>Подбираю технологии под цели, бюджет и масштаб проекта.</p>
            </div>
            <div className="services">
              {services.map(([t, d], i) => (
                <article key={t}>
                  <small>0{i + 1}</small>
                  <div className="ico">
                    {
                      [
                        <Code2 />,
                        <Layers3 />,
                        <Smartphone />,
                        <Wrench />,
                        <Code2 />,
                        <ShieldCheck />,
                      ][i]
                    }
                  </div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </article>
              ))}
            </div>
            <div className="platforms">
              <span>ПЛАТФОРМЫ И ТЕХНОЛОГИИ</span>
              <b> Tilda </b>
              <b>1С-Битрикс</b>
              <b>WordPress</b>
              <b>WooCommerce</b>
              <b>React</b>
              <b>Laravel</b>
              <b>PHP</b>
            </div>
          </div>
        </section>
        <section className="section projects" id="projects">
          <div className="container">
            <div className="sectionhead">
              <div>
                <div className="eyebrow">02 / ИЗБРАННЫЕ РАБОТЫ</div>
                <h2>
                  Проекты<span>.</span>
                </h2>
              </div>
              <p>
                Примеры клиентских работ и собственных технических проектов.
              </p>
            </div>
            <div className="projectgrid">
              {projects.map(([n, t, d, u], i) => (
                <article key={n}>
                  <div className={"preview p" + i}>
                    {projects[i][4] ? (
                      projects[i][5] === "video" ? (
                        <video
                          className="project-media"
                          src={projects[i][4]}
                          muted
                          loop
                          playsInline
                          preload="none"
                          aria-label={n}
                          onMouseEnter={(e) =>
                            e.currentTarget.play().catch(() => {})
                          }
                          onMouseLeave={(e) => {
                            e.currentTarget.pause();
                            e.currentTarget.currentTime = 0;
                          }}
                          onFocus={(e) =>
                            e.currentTarget.play().catch(() => {})
                          }
                          onBlur={(e) => {
                            e.currentTarget.pause();
                            e.currentTarget.currentTime = 0;
                          }}
                          onClick={(e) => {
                            const v = e.currentTarget;
                            if (v.paused) v.play().catch(() => {});
                            else v.pause();
                          }}
                        />
                      ) : (
                        <img
                          className="project-media"
                          src={projects[i][4]}
                          alt={n}
                          loading="lazy"
                          decoding="async"
                        />
                      )
                    ) : (
                      <>
                        <small>
                          PROJECT / 0{i + 1}
                          <span>{t}</span>
                        </small>
                        <b>
                          {
                            [
                              "ECONUTEX",
                              "QUANTA",
                              "QUIZIKS",
                              "SERVICE",
                              "LEKMOS",
                              "PLAY / VG",
                              "WP / SHOP",
                            ][i]
                          }
                        </b>
                        <small>
                          WEB DEVELOPMENT <ArrowUpRight size={12} aria-hidden="true" />
                        </small>
                      </>
                    )}
                  </div>
                  <div className="projectinfo">
                    <div>
                      <h3>{n}</h3>
                      <p>{d}</p>
                    </div>
                    {u ? (
                      <a
                        href={u}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={"Открыть " + n}
                      >
                        <ArrowUpRight />
                      </a>
                    ) : (
                      <small>CASE STUDY</small>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section" id="about">
          <div className="container about">
            <div>
              <div className="eyebrow">03 / ОБО МНЕ</div>
              <h2>
                Технологии —<br />
                <em>инструмент.</em>
                <br />
                Результат — цель.
              </h2>
            </div>
            <div>
              <p className="big">
                Я Fullstack-разработчик, который помогает превращать идеи в
                удобные и функциональные цифровые продукты.
              </p>
              <p>
                Работаю с frontend и backend, а также с CMS и конструкторами:
                WordPress, WooCommerce, Tilda и 1С-Битрикс. Подбираю инструмент
                под задачу, уделяю внимание адаптивности, скорости загрузки и
                удобству управления сайтом после запуска.
              </p>
              <div className="stats">
                <div>
                  <b>5+</b>
                  <small>лет опыта</small>
                </div>
                <div>
                  <b>100+</b>
                  <small>заказов</small>
                </div>
                <div>
                  <b className="stat-arrow">0 <ArrowRight size={24} strokeWidth={2} aria-hidden="true" /> 1</b>
                  <small>от идеи до запуска</small>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="contact" id="contact">
          <div className="container contactgrid">
            <div>
              <div className="eyebrow">04 / ЕСТЬ ИДЕЯ?</div>
              <h2>
                Давайте
                <br />
                <em>обсудим</em>
                <br />
                ваш проект<span>.</span>
              </h2>
              <p>
                Напишите мне в удобном формате. Обсудим задачу, сроки и
                подходящее решение.
              </p>
            </div>
            <div className="contactcards">
              <a href={TG} target="_blank" rel="noreferrer">
                <div>
                  <small>TELEGRAM</small>
                  <h3>@determined3</h3>
                  <p>Быстро связаться и обсудить проект</p>
                </div>
                <ArrowUpRight />
              </a>
              <a href={KWORK} target="_blank" rel="noreferrer">
                <div>
                  <small>KWORK</small>
                  <h3>Профиль на Kwork</h3>
                  <p>Посмотреть услуги, отзывы и оформить заказ</p>
                </div>
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
function Legal({ title, children }) {
  return (
    <>
      <Header />
      <main className="legal">
        <div className="container legalinner">
          <Link to="/" className="back">
            ← На главную
          </Link>
          <div className="eyebrow">ЮРИДИЧЕСКАЯ ИНФОРМАЦИЯ</div>
          <h1>{title}</h1>
          <small>Редакция от 24.12.2026</small>
          <div className="legaltext">{children}</div>
        </div>
      </main>
      <Footer />
    </>
  );
}
function Requisites() {
  return (
    <div className="requisites">
      <b>Оператор:</b>
      <br />
      {op.name}
      <br />
      ИНН: {op.inn}
      <br />
      ОГРНИП: {op.ogrnip}
      <br />
      Дата регистрации: {op.date}
      <br />
      Основной ОКВЭД: {op.okved}
      <br />
      Для обращений по вопросам персональных данных: Telegram{" "}
      <a href={TG}>@determined3</a>.
    </div>
  );
}
function Privacy() {
  return (
    <Legal title="Политика в отношении обработки персональных данных">
      <p>
        Настоящая политика описывает порядок обработки персональных данных
        индивидуальным предпринимателем Шахсеновым Эдуардом Шахсеновичем (далее
        — Оператор) при использовании сайта-портфолио.
      </p>
      <Requisites />
      <h2>1. Общие положения</h2>
      <p>
        Политика разработана с учетом Федерального закона от 27.07.2006 № 152-ФЗ
        «О персональных данных». Оператор обеспечивает соблюдение прав субъектов
        персональных данных.
      </p>
      <p>
        На Сайте отсутствуют формы сбора персональных данных, регистрация
        пользователей и личный кабинет. Сайт не отправляет введённые
        пользователем сведения Оператору и не сохраняет их в собственной базе
        данных.
      </p>
      <h2>2. Какие данные обрабатываются</h2>
      <p>
        При обычном просмотре Сайта Оператор намеренно не запрашивает имя,
        телефон, электронную почту или иные контактные данные. Технические
        сведения (IP-адрес, дата и время запроса, сведения о браузере и
        устройстве) могут обрабатываться GitHub Pages или иной используемой
        инфраструктурой в объёме и на условиях соответствующего сервиса.
      </p>
      <h2>3. Цели и основания</h2>
      <p>
        Сайт используется для предоставления информации о видах разработки,
        проектах и способах связи с Оператором. Техническая обработка данных
        может осуществляться для обеспечения доставки, работы и безопасности
        Сайта. Если обработка производится Оператором, она осуществляется на
        применимых правовых основаниях и в объёме, необходимом для указанных целей.
      </p>
      <p>
        При самостоятельном обращении пользователя через Telegram или Kwork данные
        могут обрабатываться Оператором в объёме, необходимом для ответа на
        обращение и взаимодействия с пользователем. Обработка осуществляется на
        применимых законных основаниях. Указанные платформы также осуществляют
        самостоятельную обработку данных в соответствии со своими документами и
        правилами.
      </p>
      <h2>4. Передача третьим лицам</h2>
      <p>
        Сайт содержит ссылки на Telegram и Kwork. При переходе по ним
        пользователь взаимодействует непосредственно с третьими лицами. Их
        обработка персональных данных регулируется их собственными политиками.
        Оператор не контролирует обработку данных этими платформами.
      </p>
      <h2>5. Локализация и инфраструктура</h2>
      <p>
        Сайт размещён с использованием инфраструктуры GitHub Pages. Сервис может
        самостоятельно обрабатывать технические данные посетителей в соответствии
        с собственными условиями и политиками. При обработке персональных данных
        граждан РФ применяются требования законодательства Российской Федерации,
        включая положения Федерального закона № 152-ФЗ.
      </p>
      <h2>6. Сроки хранения</h2>
      <p>
        Сайт не ведёт собственную базу заявок. Сроки хранения технических
        журналов определяются настройками и условиями соответствующей
        инфраструктуры. Сведения, полученные Оператором при взаимодействии с
        пользователями через внешние платформы, хранятся в течение срока,
        необходимого для достижения целей обработки, либо в течение сроков,
        установленных законодательством Российской Федерации.
      </p>
      <h2>7. Права субъекта</h2>
      <p>
        Субъект вправе обратиться к Оператору с запросом о наличии и порядке
        обработки его персональных данных, потребовать уточнения, блокирования
        или уничтожения данных при наличии законных оснований, а также отозвать
        согласие, если обработка основана на согласии.
      </p>
      <h2>8. Обращения</h2>
      <p>
        По вопросам обработки персональных данных можно написать Оператору в
        Telegram: <a href={TG}>@determined3</a>.
      </p>
      <h2>9. Изменение политики</h2>
      <p>
        Актуальная редакция размещается на Сайте. Оператор вправе обновлять
        Политику при изменении Сайта или порядка обработки данных.
      </p>
    </Legal>
  );
}
function Consent() {
  return (
    <Legal title="Информация об обработке персональных данных">
      <p>
        На Сайте отсутствуют формы сбора персональных данных, а кнопки связи
        ведут на внешние платформы Telegram и Kwork. Поэтому отправка данных
        Оператору через формы Сайта не осуществляется, и отдельное согласие
        посредством веб-формы на этом Сайте не запрашивается.
      </p>
      <p>
        При самостоятельном обращении к Оператору через Telegram или Kwork
        пользователь может сообщить сведения, необходимые для ответа на обращение
        или обсуждения заказа.
      </p>
      <p>
        Если для отдельной цели потребуется согласие, не покрываемое иным
        основанием, Оператор запросит его отдельно — конкретным, информированным
        и сознательным действием, с указанием цели, перечня данных, действий и
        срока обработки.
      </p>
      <Requisites />
    </Legal>
  );
}
function Cookies() {
  return (
    <Legal title="Информация о файлах cookie">
      <p>
        Сайт-портфолио не использует встроенные формы заявок, рекламные пиксели
        и собственные системы веб-аналитики в описанном на Сайте составе. GitHub
        Pages или другие подключённые инфраструктурные сервисы могут применять
        необходимые технические механизмы и вести серверные журналы.
      </p>
      <h2>Сторонние сервисы</h2>
      <p>
        Ссылки на Telegram и Kwork открывают внешние сайты или приложения. После
        перехода эти сервисы могут использовать собственные cookie и иные
        технологии в соответствии со своими правилами.
      </p>
      <h2>Управление</h2>
      <p>
        Пользователь может управлять cookie через настройки своего браузера.
        Если в будущем на Сайт будут добавлены необязательные аналитические или
        рекламные технологии, эту страницу и механизм получения согласий
        необходимо обновить до их включения.
      </p>
      <Requisites />
    </Legal>
  );
}
function Snowfall() {
  const canvasRef = React.useRef(null);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let frameId = 0;
    let flakes = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = width < 650 ? 28 : 52;
      flakes = Array.from({ length: count }, (_, index) => ({
        x: (index * 97 + Math.random() * width) % width,
        y: Math.random() * height,
        radius: 1.2 + Math.random() * 2.8,
        speed: 0.35 + Math.random() * 0.9,
        drift: 0.25 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.35 + Math.random() * 0.55,
      }));
    };

    const draw = (time) => {
      context.clearRect(0, 0, width, height);
      flakes.forEach((flake) => {
        flake.y += flake.speed;
        flake.x += Math.sin(time * 0.001 + flake.phase) * flake.drift * 0.18;

        if (flake.y > height + 8) {
          flake.y = -8;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 8) flake.x = -8;
        if (flake.x < -8) flake.x = width + 8;

        context.beginPath();
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
        context.fill();
      });
      frameId = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    frameId = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  return <canvas className="snowfall" ref={canvasRef} aria-hidden="true" />;
}
function RevealEffects() {
  React.useEffect(() => {
    const nodes = [
      ...document.querySelectorAll(
        ".section, .hero, .contact, .ticker, .contactcards>a, .projectgrid article, .services article",
      ),
    ];
    nodes.forEach((el) => el.classList.add("will-reveal"));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" },
    );
    nodes.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Snowfall />
      <RevealEffects />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/consent" element={<Consent />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route
          path="*"
          element={
            <>
              <Header />
              <main className="notfound">
                <h1>404</h1>
                <Link to="/">На главную</Link>
              </main>
              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
