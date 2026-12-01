import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import { useSlidePageNumber } from '@open-slide/core';
import type { ReactNode } from 'react';

export const design: DesignSystem = {
  palette: { bg: '#f6f5ef', text: '#172420', accent: '#1a7454' },
  fonts: { display: 'Arial, sans-serif', body: 'Arial, sans-serif' },
  typeScale: { hero: 158, body: 46 },
  radius: 0,
};

const styles = `
.eval-page { width: 100%; height: 100%; box-sizing: border-box; position: relative; font-family: var(--osd-font-body); color: var(--osd-text); --ink: var(--osd-text); --muted: #586960; --accent: var(--osd-accent); --paper: var(--osd-bg); }
.eval-page h2, .eval-page p, .eval-page dl, .eval-page ul, .eval-page ol { padding-top: 0; }
.eval-page h2 { margin-top: 0; }
.eval-page .page-number { position: absolute; right: 80px; bottom: 40px; font-size: 30px; color: var(--muted); }
.eval-page.cover .page-number, .eval-page.divider .page-number, .eval-page.closing .page-number { color: #c9dfd3; }
.eval-page { background: var(--paper); padding: 109.714px 130.286px 82.286px; font-size: 46.286px; line-height: 1.4; }
.eval-page h2 { color: var(--ink); font: 700 82.286px/1.12 Arial, sans-serif; letter-spacing: -2.914px; margin: 0 0 58.286px; }
.eval-page p { margin: 0 0 42.857px; }

.eval-page .lead { font-size: 56.571px; line-height: 1.4; }
.eval-page .takeaway { color: var(--accent); font-size: 51.429px; font-weight: 700; margin-top: 60.000px; }
.eval-page .small { color: var(--muted); font-size: 32.571px; margin-top: 51.429px; }
.eval-page ul, .eval-page ol { padding-left: 51.429px; margin: 0; }
.eval-page ul { list-style-type: disc; }
.eval-page ol { list-style-type: decimal; }
.eval-page .spaced li { margin-bottom: 37.714px; }

.eval-page .formula { font-size: 66.857px; font-weight: 700; color: var(--accent); margin: 77.143px 0 51.429px; }
.eval-page .eyebrow { font-size: 37.714px; color: #bfd8ca; margin-bottom: 82.286px; }
.eval-page.cover, .eval-page.divider, .eval-page.closing { background: #173d30; color: #f6f5ef; }
.eval-page.cover h2 { font-size: 157.714px; line-height: .98; color: #f6f5ef; letter-spacing: -6.857px; margin-bottom: 60.000px; }
.eval-page.cover .subtitle { font-size: 51.429px; color: #c9dfd3; }
.eval-page.divider h2 { color: #f6f5ef; font-size: 92.571px; margin-top: 128.571px; }
.eval-page.divider p { color: #c9dfd3; margin-top: 75.429px; }
.eval-page.closing h2 { color: #f6f5ef; font-size: 99.429px; margin-top: 42.857px; }
.eval-page.closing .lead { color: #c2e5cc; margin-top: 68.571px; }

.eval-page dl { margin: 0; }
.eval-page dl > div { display: grid; grid-template-columns: 565.714px 1fr; gap: 42.857px; padding: 29.143px 0; border-top: 1.714px solid #cbd5cc; }
.eval-page dt { color: var(--accent); font-weight: 700; }
.eval-page dd { margin: 0; }
.eval-page .levels { font-size: 42.857px; }
.eval-page .compact { font-size: 42.857px; }
.eval-page .compact > div { grid-template-columns: 514.286px 1fr; padding: 27.429px 0; }
.eval-page table { width: 100%; border-collapse: collapse; font-size: 39.429px; line-height: 1.35; margin: 0; }
.eval-page th, .eval-page td { padding: 25.714px 20.571px 25.714px 0; border-bottom: 1.714px solid #cbd5cc; text-align: left; }
.eval-page th { color: var(--accent); font-weight: 700; }
.eval-page .metrics { font-size: 42.857px; margin-top: 60.000px; }
.eval-page .metrics th { width: 411.429px; }
.eval-page .example { font-size: 63.429px; color: var(--accent); margin-bottom: 60.000px; }
.eval-page .hero-number { font-size: 145.714px; line-height: 1; font-weight: 700; color: var(--accent); letter-spacing: -6.857px; margin: 65.143px 0 51.429px; }

`;

function Slide({ children, variant = '', sourceId }: { children: ReactNode; variant?: string; sourceId: string }) {
  const { current, total } = useSlidePageNumber();
  return (
    <section className={`eval-page ${variant}`} data-source-id={sourceId}>
      <style>{styles}</style>
      {children}
      <span className="page-number">{String(current).padStart(2, '0')} / {total}</span>
    </section>
  );
}

const Cover: Page = () => (
  <Slide sourceId="cover" variant="cover">
    <p className="eyebrow">Кодовые агенты в разработке</p>
    <h2>Корпоративный<br />эвал</h2>
    <p className="subtitle">Зачем он нужен и с чего начать</p>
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
    <table>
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
    <h2>Какие задачи вы готовы<br />отдать агенту завтра?</h2>
    <p className="lead">Из них и начнётся ваш eval.</p>
    <p>Его польза видна в решениях:<br />что делегировать и что улучшать дальше.</p>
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
  "Вернуть аудиторию к исходному вопросу. Собственный eval ценен настолько, насколько помогает принять конкретное решение о работе агента в условиях компании. Материал основан на заметке Obsidian 00 Inbox/Eval.md. Детали пилота и условный пример добавлены как предложения для обсуждения."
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
