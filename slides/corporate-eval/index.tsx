import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import { useSlidePageNumber } from '@open-slide/core';
import type { ReactNode } from 'react';
import bgWhite from '../../backgrounds/page white.svg';
import bgCover from '../../backgrounds/face.svg';
import bgClosing from '../../backgrounds/last page 1.svg';
import montserrat from './assets/montserrat-variable.ttf';
import qrTelegram from './assets/qr-telegram-reference.png';
import qrThanks from './assets/qr-thanks.svg';

// Register the local font once, including after hot reloads.
const FONT_STYLE_ID = 'osd-font-corporate-eval';
if (typeof document !== 'undefined') {
  let style = document.getElementById(FONT_STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = FONT_STYLE_ID;
    document.head.appendChild(style);
  }
  style.textContent = `@font-face { font-family: 'Eval Montserrat'; src: url('${montserrat}') format('truetype'); font-weight: 100 900; font-style: normal; font-display: swap; }`;
}

export const design: DesignSystem = {
  palette: { bg: '#ffffff', text: '#000000', accent: '#00b0ff' },
  fonts: { display: '"Eval Montserrat", Arial, sans-serif', body: '"Eval Montserrat", Arial, sans-serif' },
  typeScale: { hero: 128, body: 48 },
  radius: 0,
};

const styles = `
.eval-page {
  width: 100%; height: 100%; box-sizing: border-box; position: relative;
  padding: 64px 166px 80px 64px;
  font-family: var(--osd-font-body); font-size: var(--osd-size-body); line-height: 1.4;
  background: var(--osd-bg); color: var(--osd-text);
  --muted: #656565; --line: #d5d5d5; --highlight: #0079ad;
}
.eval-page .theme-background { position: absolute; inset: 0; width: 1920px; height: 1080px; pointer-events: none; }
.eval-page > :not(.theme-background):not(style) { position: relative; }
.eval-page h2 {
  color: inherit; font-family: var(--osd-font-display); font-size: 96px;
  font-weight: 700; line-height: 1.1; letter-spacing: -2.6px; margin: 0 0 48px;
}
.eval-page p { margin: 0 0 32px; }
.eval-page .lead { font-size: 56px; line-height: 1.35; }
.eval-page .takeaway { color: var(--highlight); font-size: 52px; font-weight: 700; line-height: 1.3; margin-top: 40px; }
.eval-page .small { color: var(--muted); font-size: 48px; margin-top: 40px; }
.eval-page ul, .eval-page ol { padding-left: 56px; margin: 0; }
.eval-page ul { list-style-type: disc; }
.eval-page ol { list-style-type: decimal; }
.eval-page li { padding-left: 8px; }
.eval-page li::marker { color: var(--highlight); }
.eval-page .spaced li { margin-bottom: 28px; }
.eval-page .formula { font-size: 72px; line-height: 1.2; font-weight: 700; color: var(--highlight); margin: 48px 0 40px; }
.eval-page .eyebrow { font-size: 36px; line-height: 1.4; font-weight: 500; text-transform: none; letter-spacing: 0; margin-bottom: 72px; }
.eval-page.cover, .eval-page.divider, .eval-page.closing { background: #000; color: #fff; --highlight: #00b0ff; --muted: #d5d5d5; }
.eval-page.cover h2 { font-size: var(--osd-size-hero); line-height: 1.04; letter-spacing: -3px; margin-bottom: 48px; max-width: 1300px; }
.eval-page.cover .subtitle { font-size: 56px; max-width: 1150px; line-height: 1.3; }
.eval-page.cover .speaker { margin-top: 100px; font-size: 48px; line-height: 1.35; }
.eval-page.cover .speaker strong { display: block; font-weight: 700; }
.eval-page.divider h2 { max-width: 1260px; margin-top: 290px; }
.eval-page.divider p { max-width: 1180px; font-size: 48px; margin-top: 48px; }
.eval-page dl { margin: 0; }
.eval-page dl > div { display: grid; grid-template-columns: 550px 1fr; gap: 48px; padding: 24px 0; border-top: 2px solid var(--line); }
.eval-page dt { color: var(--highlight); font-weight: 700; }
.eval-page dd { margin: 0; }
.eval-page .levels, .eval-page .compact { font-size: 48px; }
.eval-page .compact > div { grid-template-columns: 520px 1fr; }
.eval-page table { width: 100%; border-collapse: collapse; font-size: 48px; line-height: 1.35; margin: 0; }
.eval-page th, .eval-page td { padding: 24px 28px 24px 0; border-bottom: 2px solid var(--line); text-align: left; vertical-align: top; }
.eval-page th { color: var(--highlight); font-weight: 700; }
.eval-page .audience-table { line-height: 1.25; }
.eval-page .audience-table th, .eval-page .audience-table td { padding-top: 8px; padding-bottom: 8px; }
.eval-page .metrics { margin-top: 40px; }
.eval-page .metrics th { width: 460px; }
.eval-page .example { font-size: 64px; line-height: 1.3; color: var(--highlight); margin-bottom: 40px; }
.eval-page .hero-number { font-size: 152px; line-height: 1; font-weight: 700; color: var(--highlight); letter-spacing: -5px; margin: 40px 0 32px; }
.eval-page .page-number { position: absolute !important; left: 1812.25px; top: 43.68px; width: 78.2px; height: 78.2px; display: flex; align-items: center; justify-content: center; font-size: 36px; line-height: 1; font-weight: 500; color: #838383; }
.eval-page.cover .page-number, .eval-page.divider .page-number, .eval-page.closing .page-number { display: none; }
.eval-page.closing h2 { font-size: 112px; max-width: 1170px; margin: 0; }
.eval-page.closing .closing-speaker { position: absolute; left: 64px; top: 258px; font-size: 48px; line-height: 1.4; }
.eval-page.closing .closing-speaker strong { font-weight: 700; }
.eval-page.closing .qr-link { position: absolute; display: block; color: white; text-decoration: none; }
.eval-page.closing .qr-link img { display: block; width: 100%; height: 100%; }
.eval-page.closing .telegram-qr { left: 64px; top: 532px; width: 380px; height: 442.343px; }
.eval-page.closing .thanks-qr { left: 1340px; top: 64px; width: 480px; height: 480px; }
.eval-page.closing .telegram-label { position: absolute; left: 492px; top: 700px; font-size: 48px; line-height: 1.45; }
.eval-page.closing .thanks-label { position: absolute; left: 1260px; top: 576px; width: 640px; text-align: center; font-size: 48px; font-weight: 700; }
.eval-page.closing .qr-label-accent { color: #00b0ff; }
`;

function Slide({ children, variant = '', sourceId }: { children: ReactNode; variant?: string; sourceId: string }) {
  const { current, total } = useSlidePageNumber();
  return (
    <section className={`eval-page ${variant}`} data-source-id={sourceId}>
      <style>{styles}</style>
      <img className="theme-background" src={variant === 'closing' ? bgClosing : variant ? bgCover : bgWhite} alt="" aria-hidden="true" />
      {children}
      <span className="page-number" aria-label={`Слайд ${current} из ${total}`}>{current}</span>
    </section>
  );
}

const Cover: Page = () => (
  <Slide sourceId="cover" variant="cover">
    <p className="eyebrow">Кодовые агенты в разработке</p>
    <h2>Корпоративный<br />эвал</h2>
    <p className="subtitle">Зачем он нужен и с чего начать</p>
    <p className="speaker"><strong>Иван Поддубный</strong>CTO Вебпрактик</p>
  </Slide>
);

const Decision: Page = () => (
  <Slide sourceId="decision">
    <h2>Агент обновился.<br />Можно давать ему больше задач?</h2>
    <p className="lead">На демо всё получилось.<br />В рейтинге новая модель выше.</p>
    <p className="takeaway">Что из этого говорит о работе<br />с нашей кодовой базой?</p>
  </Slide>
);

const ThreeLevels: Page = () => (
  <Slide sourceId="three-levels">
    <h2>Три уровня оценки</h2>
    <dl className="levels">
    <div><dt>Публичный бенчмарк</dt><dd>Насколько хорошо AI умеет программировать?</dd></div>
    <div><dt>Корпоративный eval</dt><dd>Насколько хорошо он работает<br />в условиях нашей компании?</dd></div>
    <div><dt>Проектный eval</dt><dd>Насколько хорошо он работает<br />с конкретной системой?</dd></div>
    </dl>
  </Slide>
);

const Unit: Page = () => (
  <Slide sourceId="unit">
    <h2>Что именно проверяем</h2>
    <p className="formula">Модель + харнес + окружение</p>
    <p>Промпты, инструменты и доступный контекст.<br />Инструкции репозитория и навыки.<br />Тесты, зависимости и бюджет выполнения.</p>
    <p className="takeaway">Одна модель в разных условиях<br />может давать разные результаты</p>
  </Slide>
);

const Why: Page = () => (
  <Slide sourceId="why">
    <h2>За каким решением идём в eval</h2>
    <ul className="spaced">
    <li>Какой агент подходит нашим задачам?</li>
    <li>Помогли новые инструкции и инструменты?</li>
    <li>Какие задачи уже можно делегировать?</li>
    <li>Где человек всё ещё тратит много времени?</li>
    </ul>
  </Slide>
);

const Transfer: Page = () => (
  <Slide sourceId="transfer">
    <h2>Что рейтинг не знает о нас</h2>
    <p className="lead">Legacy, внутренние библиотеки,<br />правила ревью, неявные требования.</p>
    <p>Агент может пройти тесты и оставить код,<br />который команда долго доводит до мержа.</p>
    <p className="takeaway">Свой eval проверяет этот разрыв</p>
  </Slide>
);

const Who: Page = () => (
  <Slide sourceId="who">
    <h2>Где свой eval полезнее</h2>
    <table className="audience-table">
    <thead><tr><th>Контекст</th><th>С чего начать</th></tr></thead>
    <tbody>
    <tr><td>Короткий типовой проект</td><td>Общие наборы и выборочные проверки</td></tr>
    <tr><td>Крупный долгосрочный проект</td><td>Свой набор повторяющихся задач</td></tr>
    <tr><td>Legacy или уникальный стек</td><td>Проверки особенностей системы</td></tr>
    <tr><td>Критичная бизнес-система</td><td>Проверки существенных рисков</td></tr>
    <tr><td>Тиражируемый продукт</td><td>Регулярные прогоны перед обновлением</td></tr>
    </tbody>
    </table>
  </Slide>
);

const Practices: Page = () => (
  <Slide sourceId="practices" variant="divider">
    <h2>Публичные бенчмарки<br />как инженерные практики</h2>
    <p>Какие проблемы измерения они помогают увидеть?</p>
  </Slide>
);

const Contract: Page = () => (
  <Slide sourceId="contract">
    <h2>Тест требует то,<br />чего нет в задаче</h2>
    <p>В задании просят добавить функциональность.<br />В проверке зашито конкретное имя класса.</p>
    <p className="takeaway">Проверяем наблюдаемое поведение<br />или явно задаём контракт</p>
  </Slide>
);

const History: Page = () => (
  <Slide sourceId="history">
    <h2>Историческая задача<br />нуждается в восстановлении</h2>
    <ul className="spaced">
    <li>Снимок кода до решения, без готового патча</li>
    <li>Контекст, доступный исполнителю в тот момент</li>
    <li>Рабочее окружение с фиксированными зависимостями</li>
    <li>Проверка, допускающая другие корректные решения</li>
    </ul>
  </Slide>
);

const Task: Page = () => (
  <Slide sourceId="task">
    <h2>Что входит в одну eval-задачу</h2>
    <dl className="compact">
    <div><dt>Запрос</dt><dd>Что должен получить пользователь</dd></div>
    <div><dt>Исходное состояние</dt><dd>Код, данные и воспроизводимая среда</dd></div>
    <div><dt>Условия</dt><dd>Доступные инструменты, диалог и лимиты</dd></div>
    <div><dt>Критерии приёмки</dt><dd>Как отличить пригодное решение от ошибки</dd></div>
    </dl>
  </Slide>
);

const Example: Page = () => (
  <Slide sourceId="example">
    <h2>Пример задачи для eval</h2>
    <p className="example">«Выгрузка заказов должна учитывать<br />часовой пояс клиента»</p>
    <ul>
    <li>Проверяем границы дат и обратную совместимость</li>
    <li>Смотрим, какие требования агент уточнил</li>
    <li>Оцениваем изменения вне нужного участка</li>
    </ul>
    <p className="small">Условный пример. Реальную задачу берём из своей системы.</p>
  </Slide>
);

const Acceptance: Page = () => (
  <Slide sourceId="acceptance">
    <h2>Что нужно, чтобы принять код</h2>
    <ol className="spaced">
    <li>Нужная функциональность работает</li>
    <li>Существующее поведение не сломалось</li>
    <li>Архитектура и стиль подходят проекту</li>
    <li>Изменения укладываются в границы задачи</li>
    </ol>
  </Slide>
);

const Judge: Page = () => (
  <Slide sourceId="judge">
    <h2>Кто проверяет результат</h2>
    <dl className="compact">
    <div><dt>Тесты и анализаторы</dt><dd>Поведение, регрессии и формальные правила</dd></div>
    <div><dt>LLM-оценка</dt><dd>Критерии, которые сложно выразить тестом</dd></div>
    <div><dt>Человек</dt><dd>Калибровка оценок и разбор спорных случаев</dd></div>
    </dl>
    <p className="takeaway">Проверяющего тоже нужно проверять</p>
  </Slide>
);

const SmallSet: Page = () => (
  <Slide sourceId="small-set">
    <h2>Начать можно с небольшого набора</h2>
    <p className="hero-number">10–20 задач</p>
    <p>Предлагаемый первый пилот:<br />типовые работы и несколько дорогих ошибок.</p>
    <p className="takeaway">По каждой неудаче должно быть понятно,<br />что менять дальше</p>
  </Slide>
);

const Comparison: Page = () => (
  <Slide sourceId="comparison">
    <h2>Как сравнивать конфигурации</h2>
    <p>Одинаковые задачи, среда и лимиты.<br />Повторные прогоны при нестабильном результате.</p>
    <table className="metrics">
    <tbody>
    <tr><th>Результат</th><td>Сколько задач прошли приёмку</td></tr>
    <tr><th>Затраты</th><td>Цена, время агента и работа проверяющего</td></tr>
    <tr><th>Причины ошибок</th><td>Агент, среда или дефект самой задачи</td></tr>
    </tbody>
    </table>
  </Slide>
);

const Spec: Page = () => (
  <Slide sourceId="spec">
    <h2>Eval и спецификация</h2>
    <p className="lead">Спецификация описывает,<br />какого результата мы ждём.</p>
    <p className="lead">Eval проверяет,<br />может ли агент его получить.</p>
    <p className="small">Если проверяем проектирование, оставляем пространство для решений.</p>
  </Slide>
);

const Pilot: Page = () => (
  <Slide sourceId="pilot">
    <h2>Первый пилот в компании</h2>
    <ol className="spaced">
    <li>Выбираем одно решение, которое хотим принять</li>
    <li>Собираем задачи и проверяем окружение</li>
    <li>Сравниваем текущую конфигурацию с кандидатом</li>
    <li>Разбираем ошибки и фиксируем следующий шаг</li>
    </ol>
  </Slide>
);

const Closing: Page = () => (
  <Slide sourceId="closing" variant="closing">
    <h2>Спасибо!</h2>
    <p className="closing-speaker"><strong>Иван Поддубный</strong><br />CTO Вебпрактик</p>
    <a className="qr-link telegram-qr" href="https://t.me/techlead_stream" target="_blank" rel="noreferrer" aria-label="Telegram-канал techlead_stream">
      <img src={qrTelegram} alt="QR-код Telegram-канала techlead_stream" />
    </a>
    <p className="telegram-label">Мой Telegram<br /><strong className="qr-label-accent">@techlead_stream</strong></p>
    <a className="qr-link thanks-qr" href="https://t.me/tlconf_bot?start=vote11230516" target="_blank" rel="noreferrer" aria-label="Сказать спасибо за доклад">
      <img src={qrThanks} alt="QR-код с красным сердечком: сказать спасибо за доклад" />
    </a>
    <p className="thanks-label">Сказать спасибо</p>
  </Slide>
);

export const meta: SlideMeta = {
  title: 'Корпоративный эвал: зачем он нужен и с чего начать',
  createdAt: '2026-12-01T14:34:53.989Z',
};

export const notes: (string | undefined)[] = [
  "Рамка доклада: оцениваем кодового агента вместе с его харнесом. Не обсуждаем оценку качества AI-функции внутри продукта. Главные цели из заметки Eval: понять пользу и границы применимости своего eval и получить понятную тропу для старта.",
  "Предлагаемая вводная ситуация, а не реальный кейс компании. Решения о внедрении нужны уже сейчас: какую конфигурацию выбрать, какие задачи доверять, когда подключать человека. Демонстрация показывает один удачный случай, а для решения нужен повторяемый способ проверки.",
  "Это рамка из исходной заметки. Публичная оценка помогает выбирать кандидатов. Корпоративная добавляет наши повторяющиеся ограничения и практики. Проектная углубляется в особенности одной системы. Уровни дополняют друг друга.",
  "Под харнесом понимаем оболочку работы агента: как он получает задачу, вызывает инструменты, читает контекст и завершает работу. Проверяем целую рабочую конфигурацию. Для сравнения меняем выбранный фактор и фиксируем остальные. Это развитие исходной рамки заметки об eval кодового харнеса.",
  "Предлагаемые применения корпоративного eval. Сам по себе отчёт с баллами не цель. До сбора набора выбираем решение, которое хотим принять. Например, обновлять ли модель или оставлять ли новый навык в рабочем харнесе.",
  "Это возможные ограничения переноса публичного результата на конкретную организацию, а не утверждение о каждом публичном бенчмарке. На наших задачах важно отдельно смотреть стоимость доведения результата до принятого изменения.",
  "Сокращение таблицы из Eval. Проектный eval требует поддержки. Его ценность растёт там, где агент будет работать долго, ошибки дороги, а особенности системы плохо представлены в общих наборах. Это качественная рекомендация, а не расчёт окупаемости.",
  "В заметке предложено строить рассказ на проблемах и способах их решения. Далее используем эту логику без обзора всех семейств бенчмарков. Названия и точные характеристики публичных наборов лучше разбирать отдельно с первоисточниками.",
  "Проблема из первого блока заметки: тест может требовать имя, которое агенту не сообщили. Для своего набора полезно разделить проверку поведения и проверку обязательного интерфейса. Если имя файла или класса действительно часть требования, агент должен иметь возможность это узнать. Иначе фиксируем дефект задачи, а не провал агента.",
  "В заметке этот раздел оставлен вопросом. Здесь предложен способ его раскрыть. Старая задача полезна как материал, но описание и среду часто приходится восстанавливать. Если ответ доступен агенту из истории или открытых источников, это ограничивает интерпретацию результата. Тест не должен отвергать другую корректную реализацию лишь за отличие от исторического патча.",
  "Предлагаемый минимальный состав задачи. Важно заранее решить, агент получает полную инструкцию сразу или может уточнять её в диалоге. Сравнение режимов требует одинакового протокола ответов. Воспроизводимость среды проверяем до запуска агента.",
  "Полностью условный пример, не утверждение о проекте пользователя. На нём удобно обсудить неявные требования и границы изменений. Если задача допускает вопросы, ответы на них должны следовать одному заранее определённому сценарию.",
  "Вдохновлено перечнем комплексного verifier в блоке FrontierCode исходной заметки. Здесь это наши предлагаемые критерии приёмки, а не описание конкретной версии публичного бенчмарка. Начинаем с объективных проверок. Для экспертных критериев нужна понятная шкала и примеры оценок.",
  "Идея дополнительной стоимости и сложности LLM-верификации есть в заметке. Предлагаемая практика: сравнивать оценки судьи с разбором инженера на небольшом наборе примеров, хранить версию промпта и модели судьи. Учитывать стоимость проверки отдельно от стоимости исполнения.",
  "В заметке: не обесценивать пару десятков задач. Число 10–20 здесь является предложением для пилота, а не статистически обоснованным порогом и не характеристикой публичных наборов. Маленький набор позволяет быстро разбирать ошибки, но не даёт основания для тонких сравнений с близкими баллами. Разделяем задачи, по которым настраиваем харнес, и отложенные задачи для проверки улучшения.",
  "Развитие практической части заметки. Храним результаты по каждой задаче, диалоги и изменения кода. Изменения на малом наборе рассматриваем поштучно. Повторные прогоны помогают увидеть нестабильность, но сами по себе не исправляют смещённый набор задач.",
  "Раздел Eval + Open Spec в исходнике был заготовкой без содержания. Этот слайд предлагает связь на уровне принципов и не утверждает ничего об API или возможностях конкретного инструмента OpenSpec. Избыточно подробная инструкция может превратить проверку проектирования в проверку следования спецификации.",
  "Предлагаемая тропа старта для второй основной цели из заметки. Не начинаем с отдельной платформы. Для пилота достаточно воспроизводимых запусков и сохранённых результатов. MLflow, упомянутый в исходнике как вопрос, можно рассмотреть позднее, когда понятны требования к хранению и сравнению прогонов.",
  "Поблагодарить аудиторию. Слева QR-код Telegram-канала techlead_stream, справа QR-код голосования TeamLead Conf: https://t.me/tlconf_bot?start=vote11230516. Предложить оставить отзыв и задать вопросы."
];

export default [
  Cover,
  Decision,
  ThreeLevels,
  Unit,
  Why,
  Transfer,
  Who,
  Practices,
  Contract,
  History,
  Task,
  Example,
  Acceptance,
  Judge,
  SmallSet,
  Comparison,
  Spec,
  Pilot,
  Closing,
] satisfies Page[];
