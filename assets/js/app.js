// AdminPrep: rendering, navigation, quizzes, mock exams and local progress.
// Loaded after data/*.js and assets/js/i18n.js. No framework, no build step.
(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // Constants and small helpers
  // ---------------------------------------------------------------------------

  const DATA = window.ADMINPREP_DATA;
  const words = window.ADMINPREP_I18N;
  const STORAGE_KEY = 'adminprep_state_v1';
  // Question flagged "to review" by default for first-time users (seeded once).
  const SCREENSHOT_REVIEW_QUESTION_ID = 'c9-q10';
  const LETTERS = 'ABCDE';
  const MOCK_SIZE = 60;
  const MOCK_MINUTES = 105;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  /** Escapes a value for safe insertion into HTML. */
  const safe = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));

  /** Answer index (or list of indexes) as an array. */
  const asList = value => (Array.isArray(value) ? value : [value]);

  /** Selected answer as an array (empty when nothing was chosen). */
  const selectedList = value => (Array.isArray(value) ? value : value === undefined ? [] : [value]);

  const pad2 = n => String(n).padStart(2, '0');
  const formatClock = seconds => `${pad2(Math.floor(seconds / 60))}:${pad2(seconds % 60)}`;

  // ---------------------------------------------------------------------------
  // Persistent state (localStorage)
  // ---------------------------------------------------------------------------

  const defaults = {
    lang: 'fr',
    theme: 'light',
    topicStatus: {},
    flashStatus: {}, // kept so older backups still import (flashcards were removed in V1.6.3)
    quizAttempts: [],
    wrongQuestionIds: [],
    flaggedQuestionIds: [SCREENSHOT_REVIEW_QUESTION_ID],
    flaggedQuestionSeedMigrationDone: true,
    revisionItems: [],
    lastLessonId: 'lesson-02',
    lastTopicId: 'profiles-permissions',
    lastPage: 'dashboard',
  };

  function migrateState(value) {
    const migrated = { ...defaults, ...value };
    if (!migrated.flaggedQuestionSeedMigrationDone) {
      migrated.flaggedQuestionIds = [...new Set([...(migrated.flaggedQuestionIds || []), SCREENSHOT_REVIEW_QUESTION_ID])];
      migrated.flaggedQuestionSeedMigrationDone = true;
    }
    return migrated;
  }

  function loadState() {
    try {
      return migrateState(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'));
    } catch {
      return migrateState({});
    }
  }

  let state = loadState();

  // Optional automatic sync through a secret GitHub Gist (see "Automatic sync" below).
  // The token and gist id live under their own key: never in the state or in backups.
  const SYNC_KEY = 'adminprep_sync_v1';
  let syncConf = (() => {
    try { return JSON.parse(localStorage.getItem(SYNC_KEY) || 'null'); } catch { return null; }
  })();
  let syncStatus = syncConf ? 'idle' : 'off'; // off | idle | busy | ok | error
  let syncError = '';
  let syncTimer = null;
  let syncRunning = false;
  let syncAgain = false;

  // In-memory UI state (not persisted)
  let page = 'dashboard';
  let lessonId = state.lastLessonId;
  let topicId = state.lastTopicId;
  let quiz = null;
  let mockTimer = null;
  let searchValue = '';
  let knowledgeDomain = 'config';
  let glossaryQuery = '';
  let practiceTab = 'practice';
  let resultTab = 'errors';
  const OLD_CHECK_SIZE = 15; // Hard questions in the "old topics" check quiz
  // Scenario practice: drafts typed by the user and scenarios already revealed (this session only).
  const scenarioDrafts = {};
  const revealedScenarios = new Set();

  /** Translates an interface key. */
  const t = key => words[state.lang]?.[key] || words.en[key] || key;

  /** Picks the current language from a bilingual { en, fr } value. */
  const loc = value => (typeof value === 'string' ? value : (value?.[state.lang] || value?.en || value?.fr || ''));

  /** Progress fields only: navigation, language and theme are not progress. */
  const progressKey = s => JSON.stringify([s.quizAttempts, s.wrongQuestionIds, s.flaggedQuestionIds, s.revisionItems, s.topicStatus, s.resetAt]);
  let lastProgressKey = progressKey(state);

  function save() {
    // updatedAt tells the sync which device changed its progress last.
    const key = progressKey(state);
    const progressChanged = key !== lastProgressKey;
    if (progressChanged) {
      state.updatedAt = new Date().toISOString();
      lastProgressKey = key;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      toast(t('saveFailed'));
    }
    if (progressChanged) scheduleSync();
  }

  // ---------------------------------------------------------------------------
  // Data access
  // ---------------------------------------------------------------------------

  const lessons = DATA.lessons;
  const domains = DATA.domains;

  /** All topics, flattened with their lesson info. */
  const topics = () => lessons.flatMap(l => l.topics.map(x => ({
    ...x, lessonId: l.id, lessonTitle: l.title, lessonNumber: l.number,
  })));

  function getLesson(id = lessonId) {
    return lessons.find(l => l.id === id);
  }

  function getTopic(lid = lessonId, tid = topicId) {
    return getLesson(lid)?.topics.find(x => x.id === tid);
  }

  function nextTopic(lid, tid) {
    const lessonIndex = lessons.findIndex(l => l.id === lid);
    const lesson = lessons[lessonIndex];
    if (!lesson) return null;
    const index = lesson.topics.findIndex(x => x.id === tid);
    if (index + 1 < lesson.topics.length) return { lessonId: lid, topicId: lesson.topics[index + 1].id };
    const following = lessons.slice(lessonIndex + 1).find(x => x.topics.length);
    return following ? { lessonId: following.id, topicId: following.topics[0].id } : null;
  }

  /** Practice bank + all mock exam questions. */
  function allQuestionBank() {
    return [...(DATA.questions || []), ...(DATA.mockQuestions || []), ...(DATA.hardMockQuestions || []), ...(DATA.toolDrill || [])];
  }

  function wrongQuestions() {
    const ids = new Set(state.wrongQuestionIds || []);
    return allQuestionBank().filter(q => ids.has(q.id));
  }

  function flaggedQuestions() {
    const ids = new Set(state.flaggedQuestionIds || []);
    return allQuestionBank().filter(q => ids.has(q.id));
  }

  // ---------------------------------------------------------------------------
  // Topic progress
  // ---------------------------------------------------------------------------

  const STATUSES = ['confident', 'in-progress', 'needs-review', 'not-started'];

  function status(id) {
    const value = state.topicStatus[id];
    return STATUSES.includes(value) ? value : 'not-started';
  }

  function statusLabel(value) {
    return ({
      confident: t('confident'),
      'in-progress': t('inProgress'),
      'needs-review': t('needsReview'),
      'not-started': t('notStarted'),
    })[value];
  }

  function statusChip(id) {
    return `<span class="status-chip ${status(id)}">${safe(statusLabel(status(id)))}</span>`;
  }

  function setStatus(id, value) {
    state.topicStatus[id] = value;
    save();
  }

  const confidentTopics = () => topics().filter(x => status(x.id) === 'confident');

  function lessonProgress(lesson) {
    const all = lesson.topics;
    const done = all.filter(x => status(x.id) === 'confident').length;
    return all.length ? Math.round(done / all.length * 100) : 0;
  }

  function overall() {
    const all = topics();
    return all.length ? Math.round(confidentTopics().length / all.length * 100) : 0;
  }

  // ---------------------------------------------------------------------------
  // Shared UI pieces
  // ---------------------------------------------------------------------------

  function toast(message) {
    const box = $('#toastRegion');
    const node = document.createElement('div');
    node.className = 'toast';
    node.textContent = message;
    box.append(node);
    setTimeout(() => node.remove(), 2600);
  }

  function heading(eyebrow, title, desc = '') {
    return `<div class="page-heading"><div>
      <div class="eyebrow">${safe(eyebrow)}</div>
      <h1>${safe(title)}</h1>
      ${desc ? `<p>${safe(desc)}</p>` : ''}
    </div></div>`;
  }

  function stat(icon, label, value, note, cls = '') {
    return `<article class="stat-card"><span class="stat-icon ${cls}">${icon}</span><div>
      <div class="stat-label">${safe(label)}</div>
      <div class="stat-value">${safe(value)}</div>
      <div class="stat-note">${safe(note)}</div>
    </div></article>`;
  }

  function progressBar(percent) {
    return `<div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div>`;
  }

  /** Renders lesson content: strings, bullet arrays, bilingual objects or label/description pairs. */
  function renderRich(value) {
    if (value === null || value === undefined || value === '') return '';

    if (Array.isArray(value)) {
      const items = value.map(item => {
        if (item && typeof item === 'object') {
          const label = item.label || item.title || item.name || item.key;
          const desc = item.desc || item.description || item.text || item.answer;
          return `<li>${label ? `<strong>${safe(loc(label))}</strong>` : ''}${label && desc ? ': ' : ''}${desc ? safe(loc(desc)) : ''}</li>`;
        }
        return `<li>${safe(loc(item))}</li>`;
      });
      return `<ul class="study-list">${items.join('')}</ul>`;
    }

    if (typeof value === 'object') {
      const localized = value[state.lang] || value.en || value.fr;
      if (localized !== undefined) return renderRich(localized);
      return Object.entries(value)
        .map(([key, item]) => `<p><strong>${safe(key)}:</strong> ${renderRich(item)}</p>`)
        .join('');
    }

    const paragraphs = String(value)
      .split('\n')
      .map(line => line.trim().replace(/^•\s*/, ''))
      .filter(Boolean)
      .map(line => `<p>${safe(line)}</p>`)
      .join('');
    return paragraphs || `<p>${t('empty')}</p>`;
  }

  /** "A. option · C. option" for a list of option indexes. */
  function lettered(options, indexes) {
    return indexes.map(i => `${LETTERS[i]}. ${safe(loc(options[i]))}`).join(' · ');
  }

  // ---------------------------------------------------------------------------
  // Glossary hover help in quizzes and mock exams
  // ---------------------------------------------------------------------------
  // Each glossary entry matches its term and its aliases. Single words and acronyms
  // match case-sensitively ("Role", not "role"); multi-word names match in any case.

  const GLOSSARY = DATA.glossary || [];
  const termPatterns = new Map(); // lowercased pattern -> [{ pattern, index, caseSensitive }]
  GLOSSARY.forEach((entry, index) => {
    for (const pattern of [entry.term, ...(entry.aliases || [])]) {
      const caseSensitive = !/[\s-]/.test(pattern);
      const key = pattern.toLowerCase();
      if (!termPatterns.has(key)) termPatterns.set(key, []);
      termPatterns.get(key).push({ pattern, index, caseSensitive });
    }
  });
  const escapeRegex = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Longest patterns first, so "Permission Set Group" wins over "Permission Set".
  const termRegex = termPatterns.size
    ? new RegExp(`(?<![\\p{L}\\p{N}])(${[...termPatterns.keys()].sort((a, b) => b.length - a.length).map(escapeRegex).join('|')})(?![\\p{L}\\p{N}])`, 'giu')
    : null;

  /** Wraps glossary terms found in already-escaped text. Each term is marked once per text. */
  function highlightTerms(escapedText) {
    if (!termRegex) return escapedText;
    const used = new Set();
    return escapedText.replace(termRegex, match => {
      const candidates = termPatterns.get(match.toLowerCase()) || [];
      const hit = candidates.find(c => !c.caseSensitive || c.pattern === match);
      if (!hit || used.has(hit.index)) return match;
      used.add(hit.index);
      return `<span class="term" tabindex="0" data-term="${hit.index}">${match}</span>`;
    });
  }

  /** Question or option text, escaped, with glossary terms marked. */
  const helpText = value => highlightTerms(safe(loc(value)));

  /**
   * Question stem laid out for reading: numbered items ("1) ... 2) ...") on their own lines,
   * and the final question ("What should the admin do? Choose 2.") on a separate line.
   */
  function questionHtml(value) {
    let html = helpText(value).replace(/([:;])\s+(?=\d\)\s)/g, '$1<br>');
    // After a numbered list, the next sentence starts on a new line.
    html = html.replace(/(<br>\d\)\s(?:(?!<br>)[\s\S])*?\.)\s+(?=[A-ZÀ-Ý«"“])(?![\s\S]*<br>\d\))/, '$1<br>');
    const ask = html.match(/^([\s\S]*?[.:!])\s+([A-ZÀ-Ý«"“][^.!?]*\?(?:\s+(?:Choose|Choisis(?:sez)?)\s+\d[^.]*\.)?)\s*$/);
    return ask ? `${ask[1]}<span class="q-ask">${ask[2]}</span>` : html;
  }

  function showTermTip(el) {
    const entry = GLOSSARY[Number(el.dataset.term)];
    if (!entry) return;
    const tip = $('#termTip');
    const full = entry.full && entry.full !== entry.term ? `<small>${safe(entry.full)}</small>` : '';
    tip.innerHTML = `<strong>${safe(entry.term)}</strong>${full}<p>${safe(entry[state.lang] || entry.en)}</p>`;
    tip.classList.remove('hidden');
    // Below the term, kept inside the viewport.
    const rect = el.getBoundingClientRect();
    const width = tip.offsetWidth;
    const height = tip.offsetHeight;
    const left = Math.min(Math.max(8, rect.left), window.innerWidth - width - 8);
    const below = rect.bottom + 8;
    const top = below + height > window.innerHeight ? rect.top - height - 8 : below;
    tip.style.left = `${left}px`;
    tip.style.top = `${Math.max(8, top)}px`;
  }

  function hideTermTip() {
    $('#termTip')?.classList.add('hidden');
  }

  // ---------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------

  function setPage(next) {
    page = next;
    state.lastPage = next;
    save();
    $$('.nav-item[data-page]').forEach(b => b.classList.toggle('active', b.dataset.page === next));
    $('#sidebar').classList.remove('open');
    render();
  }

  function openLesson(lid, tid) {
    lessonId = lid;
    const lesson = getLesson(lid);
    topicId = tid || lesson?.topics[0]?.id || '';
    state.lastLessonId = lessonId;
    state.lastTopicId = topicId;
    state.lastPage = 'lesson';
    page = 'lesson';
    save();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function quizTitle(q = quiz) {
    if (!q || q.mode === 'mock') return t('mock');
    return ({
      topic: t('topicQuiz'),
      flagged: t('flaggedTitle'),
      diagnostic: t('diagnosticTitle'),
      tools: t('toolsTitle'),
      wrong: t('wrong'),
      wrongFlow: t('wrong'),
      flow: t('flowTitle'),
      coach: t('coachSession'),
      oldTopics: t('oldOnlyQuiz'),
    })[q.mode] || t('chapterQuiz');
  }

  function title() {
    return ({
      dashboard: t('dashboard'),
      practice: t('practice'),
      lesson: getLesson()?.title || t('chapters'),
      quiz: quizTitle(),
      knowledge: t('knowledge'),
      revision: t('revision'),
      progress: t('progress'),
      settings: t('settings'),
    })[page] || t('dashboard');
  }

  // ---------------------------------------------------------------------------
  // Page: dashboard
  // ---------------------------------------------------------------------------

  function renderDashboard() {
    const last = realAttempts().at(-1);
    const lesson = getLesson(state.lastLessonId);
    const topic = getTopic(state.lastLessonId, state.lastTopicId);

    const stats = [
      stat('◉', t('chapters'), '10', t('allChapters')),
      stat('▤', t('topics'), String(topics().length), t('allChapters'), 'purple'),
      stat('✓', t('mastered'), String(confidentTopics().length), `${overall()}%`, 'green'),
      stat('↗', t('lastScore'), last ? `${last.score}%` : '-', last ? `${last.correct}/${last.total}` : t('practiceTitle'), 'amber'),
    ].join('');

    const lessonRows = lessons.map(l => `
      <div class="lesson-row" data-action="open-lesson" data-lesson="${l.id}">
        <div class="lesson-number">${l.number}</div>
        <div class="lesson-row-info">
          <div class="lesson-row-title">${safe(l.title)}</div>
          <div class="lesson-row-meta">${l.topics.length} ${t('topics').toLowerCase()}</div>
        </div>
        <div class="lesson-row-progress">
          ${progressBar(lessonProgress(l))}
          <div class="lesson-row-percent">${lessonProgress(l)}%</div>
        </div>
        <span class="row-arrow">›</span>
      </div>`).join('');

    return `${heading(t('welcome'), t('welcomeTitle'), t('welcomeDesc'))}
      <div class="grid stats-grid">${stats}</div>
      <div class="grid dashboard-grid">
        <section class="panel">
          <div class="panel-header"><div>
            <h2>${t('allChapters')}</h2>
            <div class="panel-subtitle">${overall()}% · ${t('mastered')}</div>
          </div></div>
          <div class="lesson-list">${lessonRows}</div>
        </section>
        <section>
          <article class="continue-card">
            <div class="eyebrow">${t('continue')}</div>
            <h2>${safe(topic?.title || lesson?.title || t('dashboard'))}</h2>
            <p>${safe(lesson?.title || '')}</p>
            <button class="btn btn-primary" data-action="continue-topic">${t('open')}</button>
          </article>
          <article class="panel">
            <h2>${t('practiceTitle')}</h2>
            <p class="panel-subtitle">${t('practiceDesc')}</p>
            <button class="btn" data-page="practice">${t('start')}</button>
          </article>
        </section>
      </div>`;
  }

  // ---------------------------------------------------------------------------
  // Page: lesson and topic sheet
  // ---------------------------------------------------------------------------

  const SECTION_KEYS = ['overview', 'how', 'use', 'comparisons', 'limitations', 'exam'];

  function renderTopicSection(topic, key, sectionTitle, content) {
    const value = content[key];
    if (!value) return '';
    return `<section class="content-section">
      <h3><span class="section-number">•</span>${safe(sectionTitle)} <button class="revision-add-btn btn btn-sm" data-action="add-revision" data-lid="${lessonId}" data-tid="${topic.id}" data-section="${key}" title="${t('add')}">＋</button></h3>
      ${renderRich(value)}
    </section>`;
  }

  /** Scenario card: the user writes an answer first, then reveals the analysis. */
  function renderScenario(content, topicKey) {
    const raw = content.scenario;
    if (!raw) return '';
    const data = raw && typeof raw === 'object'
      ? (raw[state.lang] || raw.en || raw.fr || raw)
      : { answer: raw };
    if (!data) return '';
    const analysis = data.answer ? `<div class="scenario-part"><b>${t('reasoning')}</b>${renderRich(data.answer)}</div>` : '';
    // Without a prompt there is nothing to answer: show the analysis directly.
    if (!data.prompt) {
      return `<article class="study-extra scenario-card"><strong>${safe(loc(data.title) || t('scenario'))}</strong>${analysis}</article>`;
    }
    const revealed = revealedScenarios.has(topicKey);
    const draft = scenarioDrafts[topicKey] || '';
    const answerPart = revealed
      ? `${analysis}<button class="btn btn-sm" data-action="hide-scenario" data-scenario="${safe(topicKey)}">${t('hideAnalysis')}</button>`
      : (data.answer ? `<button class="btn btn-primary btn-sm" data-action="reveal-scenario" data-scenario="${safe(topicKey)}">${t('revealAnalysis')}</button>` : '');
    return `<article class="study-extra scenario-card">
      <strong>${safe(loc(data.title) || t('scenario'))}</strong>
      <div class="scenario-part"><b>${t('prompt')}</b>${renderRich(data.prompt)}</div>
      <div class="scenario-part">
        <b>${t('scenarioYourAnswer')}</b>
        <textarea class="scenario-input" data-scenario="${safe(topicKey)}" rows="3" placeholder="${safe(t('scenarioPlaceholder'))}">${safe(draft)}</textarea>
      </div>
      ${answerPart}
    </article>`;
  }

  function renderPriority(priority) {
    const label = priority === 'master' ? t('priorityMaster')
      : priority === 'deep-dive' ? t('priorityDeep')
        : t('priorityUnderstand');
    return `<div class="priority-legend"><span class="priority-chip ${priority}">${label}</span></div>`;
  }

  function renderStatusSelect(topic) {
    const options = [
      ['not-started', t('notStarted')],
      ['in-progress', t('inProgress')],
      ['confident', t('confident')],
      ['needs-review', t('needsReview')],
    ].map(([value, label]) => `<option value="${value}" ${status(topic.id) === value ? 'selected' : ''}>${label}</option>`).join('');
    return `<select class="select-status" data-status-for="${topic.id}">${options}</select>`;
  }

  function renderTopic(topic) {
    const content = topic.content?.[state.lang] || topic.content?.en || {};
    const labels = {
      overview: t('overview'), how: t('how'), use: t('use'),
      comparisons: t('comparisons'), limitations: t('limitations'), exam: t('exam'),
    };
    const standard = new Set([...SECTION_KEYS, 'scenario', 'keyPoints']);

    const standardCards = SECTION_KEYS.map(key => renderTopicSection(topic, key, labels[key], content)).join('');
    // Extra, topic-specific sections (e.g. "layers") are shown after the standard ones.
    const extraCards = Object.keys(content)
      .filter(key => !standard.has(key))
      .map(key => renderTopicSection(topic, key, key === 'layers' ? t('layers') : key, content))
      .join('');

    const keyPoints = content.keyPoints
      ? `<article class="study-extra takeaways"><h3>${t('keyPoints')}</h3>${renderRich(content.keyPoints)}</article>`
      : '';
    const questionCount = DATA.questions.filter(q => q.topicId === topic.id).length;
    const sources = topic.sources?.length
      ? `<div class="panel-subtitle" style="margin-top:14px">${topic.sources.map(s => `<a href="${safe(s.url)}" target="_blank" rel="noreferrer">${safe(s.title)}</a>`).join(' · ')}</div>`
      : '';

    return `<div class="topic-detail-header">
        <div>
          <h2>${safe(topic.title)}</h2>
          <p>${safe(loc(topic.summary))}</p>
          <button class="btn btn-sm" style="margin-top:9px" data-action="add-revision" data-lid="${lessonId}" data-tid="${topic.id}" data-section="recap">＋ ${t('recap')}</button>
        </div>
        ${statusChip(topic.id)}
      </div>
      ${renderPriority(topic.priority)}
      ${standardCards}${extraCards}${keyPoints}${renderScenario(content, `${lessonId}:${topic.id}`)}
      <div class="topic-actions">
        ${renderStatusSelect(topic)}
        <button class="btn btn-primary" data-action="start-topic-quiz" data-topic="${topic.id}">${t('topicQuiz')} · ${questionCount}</button>
      </div>
      ${sources}`;
  }

  function renderLesson() {
    const lesson = getLesson();
    const topic = getTopic();
    if (!lesson || !topic) return heading(t('chapters'), t('allChapters'));

    const topicNav = lesson.topics.map((x, i) => `
      <button class="lesson-topic-nav ${x.id === topic.id ? 'active' : ''}" data-action="select-topic" data-topic="${x.id}"><span class="topic-index">${pad2(i + 1)}</span>${safe(x.title)}</button>`).join('');

    return `${heading(`${t('chapters')} · ${lesson.number}`, lesson.title, lesson.description ? loc(lesson.description) : '')}
      <div class="lesson-detail-grid">
        <aside class="panel lesson-sidebar">
          <div class="panel-header"><h2>${t('topics')}</h2></div>
          <div class="lesson-nav-list">${topicNav}</div>
        </aside>
        <article class="panel topic-detail">${renderTopic(topic)}</article>
      </div>`;
  }

  // ---------------------------------------------------------------------------
  // Quiz logic (topic / chapter / missed / flagged quizzes and mock exams)
  // ---------------------------------------------------------------------------

  // ---------------------------------------------------------------------------
  // Quiz in progress: saved on this device after every change, so a closed tab can be resumed.
  // Kept apart from STORAGE_KEY: not part of backups, removed once the quiz is finished.
  // ---------------------------------------------------------------------------

  const QUIZ_KEY = 'adminprep_quiz_in_progress_v1';

  function saveQuizProgress() {
    if (!quiz || quiz.finished) return;
    const snapshot = { ...quiz };
    // Mock clock: the remaining time is kept, so time does not run while the app is closed.
    if (quiz.mode === 'mock') snapshot.remainingMs = Math.max(0, quiz.deadline - Date.now());
    try {
      localStorage.setItem(QUIZ_KEY, JSON.stringify(snapshot));
    } catch {
      toast(t('saveFailed'));
    }
  }

  function savedQuiz() {
    try {
      const saved = JSON.parse(localStorage.getItem(QUIZ_KEY));
      return saved && Array.isArray(saved.questions) && !saved.finished ? saved : null;
    } catch {
      return null;
    }
  }

  const clearQuizProgress = () => localStorage.removeItem(QUIZ_KEY);

  /** Starting another quiz replaces the one in progress: ask first. */
  const canReplaceQuiz = () => {
    const prev = savedQuiz();
    if (prev && !confirm(t('replaceQuizConfirm'))) return false;
    if (prev?.flow) flushFlow(prev); // first answers of an open flow still count
    return true;
  };

  function resumeQuiz() {
    // Same quiz still open in this tab: keep it as it is (its clock is still running).
    if (!quiz || quiz.finished) {
      const saved = savedQuiz();
      if (!saved) return;
      clearInterval(mockTimer);
      quiz = saved;
      if (quiz.mode === 'mock') {
        quiz.deadline = Date.now() + (saved.remainingMs || 0);
        delete quiz.remainingMs;
        startMockTimer();
      }
    }
    page = 'quiz';
    render();
  }

  /** "Resume" card on the dashboard and practice center. */
  function resumeCard() {
    const saved = quiz && !quiz.finished ? quiz : savedQuiz();
    if (!saved) return '';
    const answered = Object.values(saved.answers || {}).filter(a => selectedList(a).length).length;
    const label = saved.mode === 'mock' ? `${t('mock')} · ${seriesLabel(saved.seriesNo)}` : quizTitle(saved);
    const left = saved.mode === 'mock'
      ? ` · ${formatClock(Math.ceil((saved === quiz ? Math.max(0, quiz.deadline - Date.now()) : saved.remainingMs || 0) / 1000))} ${t('resumeTimeLeft')}` : '';
    return `<section class="panel resume-card">
        <div><strong>${t('resumeTitle')}</strong><span class="muted">${safe(label)} · ${answered}/${saved.questions.length} ${t('resumeAnswered')}${left}</span></div>
        <div class="resume-actions"><button class="btn btn-primary" data-action="resume-quiz">${t('resume')}</button><button class="btn" data-action="discard-quiz">${t('discardQuiz')}</button></div>
      </section>`;
  }

  function startQuiz(mode, questions, tid = null) {
    if (!canReplaceQuiz()) return;
    clearInterval(mockTimer);
    // Options are shuffled for every quiz (mock exams already did): the answer position in the data files never shows.
    quiz = { mode, questions: questions.map(shuffleQ), index: 0, answers: {}, finished: false, topicId: tid };
    page = 'quiz';
    render();
  }

  /** Shuffles a question's options, remapping the answer and distractor explanations. */
  function shuffleQ(q) {
    const order = q.options.map((_, i) => i).sort(() => Math.random() - 0.5);
    const answer = Array.isArray(q.answer) ? q.answer.map(i => order.indexOf(i)) : order.indexOf(q.answer);
    return {
      ...q,
      options: order.map(i => q.options[i]),
      answer,
      distractorExplanations: {
        en: order.map(i => q.distractorExplanations?.en?.[i] || ''),
        fr: order.map(i => q.distractorExplanations?.fr?.[i] || ''),
      },
    };
  }

  /** Fisher-Yates shuffle (returns a new array). */
  function shuffleList(list) {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function answerIsComplete(q, value) {
    return q.type === 'multiple' ? Array.isArray(value) && value.length === q.answer.length : value !== undefined;
  }

  function answerIsCorrect(q, value) {
    if (Array.isArray(q.answer)) {
      return Array.isArray(value) && value.length === q.answer.length && q.answer.every(i => value.includes(i));
    }
    return value === q.answer;
  }

  /** Share of the right options picked when the answer is not fully right ("Choose 2" with one right = 0.5). */
  function answerCredit(q, value) {
    if (answerIsCorrect(q, value)) return 1;
    if (!Array.isArray(q.answer) || !Array.isArray(value)) return 0;
    return value.filter(i => q.answer.includes(i)).length / q.answer.length;
  }

  function countCorrect() {
    return quiz.questions.filter((q, i) => answerIsCorrect(q, quiz.answers[i])).length;
  }

  function setAnswer(i) {
    const q = quiz.questions[quiz.index];

    // Mock exams and multi-select questions: answers can be changed until submission.
    if (quiz.mode === 'mock' || q?.type === 'multiple') {
      if (q.type === 'multiple') {
        const picked = Array.isArray(quiz.answers[quiz.index]) ? [...quiz.answers[quiz.index]] : [];
        const at = picked.indexOf(i);
        if (at >= 0) picked.splice(at, 1);
        else if (picked.length < q.answer.length) picked.push(i);
        else {
          toast(t('selectLimit'));
          return;
        }
        quiz.answers[quiz.index] = picked;
      } else {
        quiz.answers[quiz.index] = i;
      }
      render();
      flowAfterAnswer();
      autoWhy();
      return;
    }

    // Practice quizzes, single answer: locked once chosen, missed list updated immediately.
    if (quiz.answers[quiz.index] !== undefined) return;
    quiz.answers[quiz.index] = i;
    const ids = new Set(state.wrongQuestionIds || []);
    if (i === q.answer) ids.delete(q.id);
    else ids.add(q.id);
    state.wrongQuestionIds = [...ids];
    save();
    render();
    flowAfterAnswer();
    autoWhy();
  }

  function recordAttempt() {
    const total = quiz.questions.length;
    const correct = countCorrect();
    const score = Math.round(correct / total * 100);
    if (quiz.mode === 'topic' && quiz.topicId && score === 100) setStatus(quiz.topicId, 'confident');

    // questionIds and missedIds keep a per-question history: the diagnostic favours unseen
    // questions and the exam projection scores each question from all its answers.
    const attempt = {
      date: new Date().toISOString(), score, mode: quiz.mode, correct, total,
      questionIds: quiz.questions.map(q => q.id),
      missedIds: quiz.questions.filter((q, i) => !answerIsCorrect(q, quiz.answers[i])).map(q => q.id),
      // Half-right "Choose N" answers: still missed, but worth their share in the partial projection.
      partialCredits: Object.fromEntries(quiz.questions
        .map((q, i) => [q.id, answerCredit(q, quiz.answers[i])]).filter(([, c]) => c > 0 && c < 1)),
    };
    if (quiz.mode === 'mock') {
      attempt.seriesNo = quiz.seriesNo;
      attempt.reviewItems = quiz.questions.flatMap((q, i) => (answerIsCorrect(q, quiz.answers[i]) ? [] : [{
        id: q.id,
        question: q.question,
        domain: q.domain,
        options: q.options,
        selected: quiz.answers[i],
        correct: q.answer,
        explanation: q.explanation,
        distractorExplanations: q.distractorExplanations,
      }]));
    }
    state.quizAttempts.push(attempt);
    save();
  }

  function finishRegular() {
    quiz.finished = true;
    clearQuizProgress();
    const ids = new Set(state.wrongQuestionIds || []);
    quiz.questions.forEach((q, i) => {
      if (answerIsCorrect(q, quiz.answers[i])) ids.delete(q.id);
      else ids.add(q.id);
    });
    state.wrongQuestionIds = [...ids];
    if (quiz.mode === 'diagnostic') markDiagnosticTopics();
    recordAttempt();
    render();
    if (quiz.mode === 'coach') askSummary();
  }

  // ---------------------------------------------------------------------------
  // Session with the coach: 10 missed questions in the normal quiz (the app grades),
  // the coach explains each mistake, then sums up the session. Counts like any quiz.
  // ---------------------------------------------------------------------------

  const COACH_SESSION_SIZE = 10;

  /** The missed list, most missed first (misses counted over every attempt), ties in random order. */
  function coachSessionQuestions() {
    const misses = new Map();
    (state.quizAttempts || []).forEach(a => (a.missedIds || (a.reviewItems || []).map(x => x.id))
      .forEach(id => misses.set(id, (misses.get(id) || 0) + 1)));
    return shuffleList(wrongQuestions()).sort((a, b) => (misses.get(b.id) || 0) - (misses.get(a.id) || 0)).slice(0, COACH_SESSION_SIZE);
  }

  function startCoachSession() {
    const questions = coachSessionQuestions();
    if (questions.length) startQuiz('coach', questions);
    else toast(t('coachSessionEmpty'));
  }

  // ---------------------------------------------------------------------------
  // "Questions to review" as a flow (the endless flow of V1.18.0 was replaced by unique series in V1.19.0;
  // its code stays so that an open one can still be resumed): one question at a time; a missed
  // question comes back FLOW_GAP questions later until answered right. Only the first
  // answer to each question in a session counts in the projection: those are recorded
  // as a quiz attempt every FLOW_PACK answers (the open flow itself is saved like any quiz).
  // ---------------------------------------------------------------------------

  const FLOW_GAP = 3;
  const FLOW_PACK = 10;
  const FLOW_MODES = new Set(['flow', 'wrongFlow']);

  /** Endless flow: lessons, Medium and Hard series, tool drill (Easy series left out). Review flow: the missed list. */
  function flowPool(mode) {
    return mode === 'wrongFlow' ? wrongQuestions()
      : [...(DATA.questions || []), ...(DATA.hardMockQuestions || []), ...(DATA.toolDrill || [])];
  }

  function startFlow(mode) {
    const pool = shuffleList(flowPool(mode).map(q => q.id));
    if (!pool.length) { toast(t(mode === 'wrongFlow' ? 'wrongFlowCleared' : 'noQuestions')); return; }
    if (!canReplaceQuiz()) return;
    clearInterval(mockTimer);
    quiz = {
      mode, questions: [], index: -1, answers: {}, finished: false,
      // Plain JSON only: the open flow is saved and resumed like any quiz.
      flow: { pool, pending: [], buffer: [], done: {}, repeats: {}, answered: 0, right: 0, fixed: 0, recorded: 0 },
    };
    flowNext();
    page = 'quiz';
    render();
  }

  /** Next question: a missed one whose turn has come, else a new one; comebacks only once the pool is empty. */
  function flowNext() {
    const f = quiz.flow;
    const pos = quiz.questions.length;
    let id = null;
    let repeat = true;
    const due = f.pending.findIndex(x => x.due <= pos);
    if (due >= 0) id = f.pending.splice(due, 1)[0].id;
    else if (f.pool.length) { id = f.pool.shift(); repeat = false; }
    else if (f.pending.length) id = f.pending.shift().id;
    const q = id && allQuestionBank().find(b => b.id === id);
    if (!q) { finishFlow(); return; }
    quiz.questions.push(shuffleQ(q));
    quiz.index = pos;
    if (repeat) f.repeats[pos] = true;
  }

  function flowAfterAnswer() {
    const f = quiz?.flow;
    if (!f) return;
    const i = quiz.index;
    const q = quiz.questions[i];
    const a = quiz.answers[i];
    if (!answerIsComplete(q, a) || f.done[i]) return;
    f.done[i] = true;
    const ok = answerIsCorrect(q, a);
    const ids = new Set(state.wrongQuestionIds || []);
    if (ok) ids.delete(q.id);
    else ids.add(q.id);
    state.wrongQuestionIds = [...ids];
    if (f.repeats[i]) {
      if (ok) f.fixed++;
    } else {
      f.buffer.push({ id: q.id, ok, credit: answerCredit(q, a) });
      f.answered++;
      if (ok) f.right++;
    }
    if (!ok) f.pending.push({ id: q.id, due: i + 1 + FLOW_GAP });
    if (f.buffer.length >= FLOW_PACK) flushFlow();
    save();
    render();
  }

  /** Records the first answers not yet recorded as one quiz attempt (same shape as recordAttempt). */
  function flushFlow(q = quiz) {
    const buffer = q?.flow?.buffer || [];
    if (!buffer.length) return;
    const missedIds = buffer.filter(x => !x.ok).map(x => x.id);
    const correct = buffer.length - missedIds.length;
    state.quizAttempts.push({
      date: new Date().toISOString(), score: Math.round(correct / buffer.length * 100), mode: q.mode, correct, total: buffer.length,
      questionIds: buffer.map(x => x.id), missedIds,
      partialCredits: Object.fromEntries(buffer.filter(x => x.credit > 0 && x.credit < 1).map(x => [x.id, x.credit])),
    });
    q.flow.recorded += buffer.length;
    q.flow.buffer = [];
    save();
  }

  function finishFlow() {
    flushFlow();
    quiz.finished = true;
    clearQuizProgress();
    render();
  }

  function renderFlowResults() {
    const f = quiz.flow;
    const score = f.answered ? Math.round(f.right / f.answered * 100) : 0;
    const cleared = quiz.mode === 'wrongFlow' && !(state.wrongQuestionIds || []).length;
    return `${heading(t('results'), quizTitle())}
      <div class="practice-workspace">
        <div class="quiz-card" style="text-align:center">
          <h2 style="font-size:36px">${score}%</h2>
          <p>${f.right} / ${f.answered} ${t('flowFirstRight')}</p>
          ${f.fixed ? `<p class="muted">${t('flowFixed').replace('{n}', f.fixed)}</p>` : ''}
          ${cleared ? `<p><b>${t('wrongFlowCleared')}</b></p>` : ''}
          <p class="muted">${t('flowCounted')}</p>
          <div class="quiz-result-actions"><button class="btn btn-primary" data-action="retry">${t('retry')}</button><button class="btn" data-page="practice">${t('back')}</button></div>
        </div>
      </div>`;
  }

  /** In a coach session, a wrong answer asks the coach "Why?" once per question. */
  function autoWhy() {
    if (quiz?.mode !== 'coach') return;
    const q = quiz.questions[quiz.index];
    const a = quiz.answers[quiz.index];
    if (!answerIsComplete(q, a) || answerIsCorrect(q, a) || quiz.whyAsked?.[quiz.index]) return;
    (quiz.whyAsked ||= {})[quiz.index] = true;
    askWhy(q, a);
  }

  /** "Why?": the coach gets this question as answered and corrected, whatever page is open. */
  function askWhy(q, picked) {
    openChat();
    sendChat(t('whyMessage'), {
      label: t('askWhyTitle'),
      text: `Question Andrey has already answered; the app has corrected it:\n${describeQuestion(q, picked)}`,
      question: q,
    });
  }

  /** End of a coach session: every question with its sheet title, so the coach can name what to reread. */
  function askSummary() {
    const lines = quiz.questions.map((q, i) => {
      const a = quiz.answers[i];
      const sheet = loc(getTopic(q.lessonId, q.topicId)?.title) || q.topicId || '?';
      return `${i + 1}. ${answerIsCorrect(q, a) ? 'RIGHT' : 'WRONG'} | sheet "${sheet}"\n${loc(q.question)}\n`
        + `${q.options.map((o, j) => `${LETTERS[j]}) ${loc(o)}`).join('\n')}\nCorrect: ${letterList(q.answer)} | Andrey: ${letterList(a) || 'none'}`;
    });
    openChat();
    sendChat(t('summaryMessage'), {
      label: t('coachSession'),
      text: `Coach session finished: ${countCorrect()}/${quiz.questions.length} right. Every question of the session:\n\n${lines.join('\n\n')}`.slice(0, 9000),
    });
  }

  // ---------------------------------------------------------------------------
  // Comeback diagnostic and "Which tool?" drill
  // ---------------------------------------------------------------------------

  const DIAGNOSTIC_PER_DOMAIN = 2;
  const TOOL_DRILL_SIZE = 10;

  /** Hard series questions (7 to 9) plus the "Which tool?" drill. Easy and Medium are left out: too easy to measure readiness. */
  function diagnosticPool() {
    const hardIds = new Set((DATA.mockQuestionSets || []).filter(s => s.difficulty === 'hard').flatMap(s => s.questionIds));
    return [...(DATA.hardMockQuestions || []).filter(q => hardIds.has(q.id)), ...(DATA.toolDrill || [])];
  }

  /**
   * Two questions per official domain, in domain order.
   * Priority: never seen, then missed last time, then the rest, so the result reflects understanding, not memory.
   */
  function startDiagnostic() {
    const seen = new Set(realAttempts().flatMap(a => a.questionIds || []));
    const wrong = new Set(state.wrongQuestionIds || []);
    const rank = q => (!seen.has(q.id) ? 0 : wrong.has(q.id) ? 1 : 2);
    const pool = diagnosticPool();
    const picked = domains.flatMap(d => shuffleList(pool.filter(q => q.domain === d.id))
      .sort((a, b) => rank(a) - rank(b))
      .slice(0, DIAGNOSTIC_PER_DOMAIN));
    startQuiz('diagnostic', picked);
  }

  /** Every topic with a missed question is marked "Needs review". */
  function markDiagnosticTopics() {
    const missed = quiz.questions.filter((q, i) => !answerIsCorrect(q, quiz.answers[i]));
    const seen = new Set();
    quiz.diagnosticTopics = missed.filter(q => q.topicId && !seen.has(q.topicId) && seen.add(q.topicId))
      .map(q => ({ lessonId: q.lessonId, topicId: q.topicId }));
    quiz.diagnosticTopics.forEach(x => { state.topicStatus[x.topicId] = 'needs-review'; });
    save();
  }

  function startToolDrill() {
    startQuiz('tools', shuffleList(DATA.toolDrill || []).slice(0, TOOL_DRILL_SIZE));
  }

  function renderDiagnosticDetails() {
    const counts = {};
    quiz.questions.forEach((q, i) => {
      const x = counts[q.domain] || (counts[q.domain] = { c: 0, n: 0 });
      x.n++;
      if (answerIsCorrect(q, quiz.answers[i])) x.c++;
    });
    const domainRows = Object.entries(counts)
      .map(([id, x]) => `<div class="domain-row"><span>${domainName(id)}</span><strong>${x.c}/${x.n}</strong></div>`)
      .join('');
    const marked = quiz.diagnosticTopics || [];
    const topicRows = marked.length
      ? marked.map(x => {
        const topic = getTopic(x.lessonId, x.topicId);
        return topic ? `<div class="domain-row"><span>${safe(topic.title)}</span><button class="btn btn-sm" data-action="open-topic" data-lesson="${safe(x.lessonId)}" data-topic="${safe(x.topicId)}">${t('open')}</button></div>` : '';
      }).join('')
      : `<p class="muted">${t('diagnosticNone')}</p>`;
    return `<div class="mock-domain-results"><h3>${t('domains')}</h3>${domainRows}</div>
      <div class="mock-domain-results"><h3>${t('diagnosticMarked')}</h3>${topicRows}</div>`;
  }

  // ---------------------------------------------------------------------------
  // Mock exams: series, history, timer
  // ---------------------------------------------------------------------------

  const easyMockIds = () => (DATA.mockQuestions || []).map(q => q.id);
  const isSeriesOne = ids => {
    const dedicated = easyMockIds();
    return ids.length === dedicated.length && ids.every(id => dedicated.includes(id));
  };

  /** Adds seriesNo / reviewItems to the latest mock attempt saved by older app versions. */
  function migrateLegacyMockAttempt() {
    const attempt = (state.quizAttempts || []).filter(a => a.mode === 'mock').at(-1);
    if (!attempt) return;
    const missingSeries = !Number.isInteger(attempt.seriesNo);
    const missingReview = !Array.isArray(attempt.reviewItems);
    if (!missingSeries && !missingReview) return;

    if (missingSeries) {
      attempt.legacy = !Array.isArray(attempt.questionIds);
      attempt.seriesNo = attempt.legacy ? 1 : (isSeriesOne(attempt.questionIds) ? 1 : 2);
    }
    if (missingReview) {
      const bank = allQuestionBank();
      const missed = Math.max(0, (attempt.total || 0) - (attempt.correct || 0));
      const stored = new Set(state.wrongQuestionIds || []);
      const ids = Array.isArray(attempt.questionIds) ? [...stored].filter(id => attempt.questionIds.includes(id)) : [...stored];
      attempt.reviewItems = ids.length === missed
        ? ids.map(id => bank.find(q => q.id === id)).filter(Boolean).map(q => ({
          id: q.id,
          question: q.question,
          options: q.options,
          selected: undefined,
          correct: q.answer,
          explanation: q.explanation,
          distractorExplanations: q.distractorExplanations,
          legacy: !!attempt.legacy,
        }))
        : [];
    }
    save();
  }

  /** All mock attempts, each with a series number (older attempts are numbered on the fly). */
  function getMockHistory() {
    const raw = realAttempts().filter(a => a.mode === 'mock');
    let next = Math.max(
      raw.some(a => !Number.isInteger(a.seriesNo) && !Array.isArray(a.questionIds)) ? 2 : 1,
      ...raw.filter(a => Number.isInteger(a.seriesNo)).map(a => a.seriesNo + 1),
    );
    return raw.map(a => {
      if (Number.isInteger(a.seriesNo)) return { ...a, legacy: !!a.legacy };
      if (!Array.isArray(a.questionIds)) return { ...a, seriesNo: 1, legacy: true };
      const known = allQuestionBank().map(q => q.id);
      let seriesNo;
      if (isSeriesOne(a.questionIds)) {
        seriesNo = 1;
        next = Math.max(next, 2);
      } else {
        seriesNo = next++;
      }
      return { ...a, seriesNo, legacy: false, questionIds: a.questionIds.filter(id => known.includes(id)) };
    });
  }

  function getMockSeriesQuestions(seriesNo) {
    if (seriesNo === 1) return DATA.mockQuestions || [];
    const manifest = (DATA.mockQuestionSets || []).find(x => x.seriesNo === seriesNo);
    const byId = new Map(allQuestionBank().map(q => [q.id, q]));
    return manifest ? manifest.questionIds.map(id => byId.get(id)).filter(Boolean) : [];
  }

  // Series 1 is the built-in Easy set; others carry `difficulty` in their manifest.
  const SERIES_LEVEL_KEYS = { easy: 'mockEasy', medium: 'mockMedium', hard: 'mockHard' };

  // Unique series: 60 questions drawn at random from the Medium and Hard series at each start.
  // Recorded as mock attempts with series number 0, so they count like a real series.
  const UNIQUE_SERIES = 0;
  const seriesLabel = no => (no === UNIQUE_SERIES ? t('uniqueSeries') : `${t('mockSet')} ${no}`);

  /** Exam split per domain (weight % of 60: 9/9/6/6/6/10/9/5), about 25 % "Choose 2" in each domain. */
  function uniqueSeriesQuestions() {
    const ids = new Set((DATA.mockQuestionSets || []).filter(s => s.difficulty === 'medium' || s.difficulty === 'hard').flatMap(s => s.questionIds));
    const pool = (DATA.hardMockQuestions || []).filter(q => ids.has(q.id));
    return domains.flatMap(d => {
      const n = Math.round(d.weight * MOCK_SIZE / 100);
      const inDomain = pool.filter(q => q.domain === d.id);
      const multi = shuffleList(inDomain.filter(q => q.type === 'multiple')).slice(0, Math.round(n / 4));
      const single = shuffleList(inDomain.filter(q => q.type !== 'multiple')).slice(0, n - multi.length);
      return [...multi, ...single];
    });
  }
  function seriesDifficulty(seriesNo) {
    const difficulty = (DATA.mockQuestionSets || []).find(x => x.seriesNo === seriesNo)?.difficulty;
    return SERIES_LEVEL_KEYS[difficulty] ? difficulty : 'easy';
  }

  function startMock(seriesNo) {
    const selected = Number.isInteger(Number(seriesNo)) ? Number(seriesNo) : 1;
    const seriesAttempts = getMockHistory().filter(a => !a.legacy && a.seriesNo === selected);
    const last = [...seriesAttempts].reverse().find(a => Array.isArray(a.questionIds));
    const byId = new Map(allQuestionBank().map(q => [q.id, q]));
    // A unique series is a new draw every time (also on "Retry").
    const qs = selected === UNIQUE_SERIES ? uniqueSeriesQuestions()
      : last ? last.questionIds.map(id => byId.get(id)).filter(Boolean) : getMockSeriesQuestions(selected);
    if (qs.length !== MOCK_SIZE) {
      toast(t('bankIncomplete'));
      return;
    }
    if (!canReplaceQuiz()) return;
    clearInterval(mockTimer);

    const questions = shuffleList(qs).map(shuffleQ);
    const savedFlags = new Set(state.flaggedQuestionIds || []);
    quiz = {
      mode: 'mock',
      seriesNo: selected,
      questions,
      index: 0,
      answers: {},
      flagged: questions.flatMap((q, i) => (savedFlags.has(q.id) ? [i] : [])),
      finished: false,
      deadline: Date.now() + MOCK_MINUTES * 60 * 1000,
    };
    page = 'quiz';
    render();
    startMockTimer();
  }

  function startMockTimer() {
    clearInterval(mockTimer);
    mockTimer = setInterval(() => {
      if (!quiz || quiz.finished || quiz.mode !== 'mock') {
        clearInterval(mockTimer);
        return;
      }
      if (Date.now() >= quiz.deadline) {
        finishMock();
        return;
      }
      const clock = $('.mock-clock');
      if (clock) clock.textContent = formatClock(remainingSeconds());
      if (remainingSeconds() % 15 === 0) saveQuizProgress();
    }, 1000);
  }

  const remainingSeconds = () => Math.max(0, Math.ceil((quiz.deadline - Date.now()) / 1000));

  /** A mock attempt where no answer was given (app closed by mistake, timer expired): ignored everywhere. */
  function isEmptyAttempt(a) {
    const blank = x => x.selected === undefined || x.selected === null || (Array.isArray(x.selected) && !x.selected.length);
    return a.mode === 'mock' && !a.correct && Array.isArray(a.reviewItems) && a.reviewItems.length === a.total && a.reviewItems.every(blank);
  }

  function realAttempts() {
    return (state.quizAttempts || []).filter(a => !isEmptyAttempt(a));
  }

  function finishMock() {
    if (!quiz || quiz.finished) return;
    clearInterval(mockTimer);
    quiz.finished = true;
    clearQuizProgress();
    // Nothing answered: not a real attempt, so nothing is recorded.
    if (!quiz.questions.some((q, i) => selectedList(quiz.answers[i]).length)) {
      quiz = null;
      toast(t('emptyMockDiscarded'));
      setPage('practice');
      return;
    }
    resultTab = 'errors';
    const all = new Set(quiz.questions.map(q => q.id));
    const missed = new Set(quiz.questions.filter((q, i) => !answerIsCorrect(q, quiz.answers[i])).map(q => q.id));
    state.wrongQuestionIds = [...(state.wrongQuestionIds || []).filter(x => !all.has(x)), ...missed];
    recordAttempt();
    render();
  }

  // ---------------------------------------------------------------------------
  // Page: quiz and mock exam screens
  // ---------------------------------------------------------------------------

  const domainName = id => safe(loc(domains.find(d => d.id === id)?.name || id));

  /**
   * One corrected question as a card: your answer (red when wrong), the right answer
   * with its explanation (green), and why the other options are wrong (collapsed).
   * Used after a mock exam and for saved mock errors.
   */
  function resultCard(q, selected, number, open = true, extra = {}) {
    const correctIndexes = asList(q.answer);
    const picked = selectedList(selected);
    const ok = !extra.flagged && answerIsCorrect(q, selected);
    const credit = extra.flagged || ok ? 0 : answerCredit(q, selected);
    const partialBadge = credit > 0
      ? `<span class="result-badge partial">${t('partialBadge')} · ${Math.round(credit * q.answer.length)}/${q.answer.length}</span>` : '';
    const tone = extra.flagged ? 'flag' : ok ? 'good' : 'bad';
    const dist = q.distractorExplanations?.[state.lang] || [];
    // Why the chosen wrong options are wrong: shown in the red block, not repeated in the list below.
    const wrongPicks = picked.filter(j => !correctIndexes.includes(j) && dist[j]);
    const whyYours = wrongPicks.map(j => `<p class="result-why">${wrongPicks.length > 1 ? `<b>${LETTERS[j]}.</b> ` : ''}${safe(dist[j])}</p>`).join('');
    // "Choose 2" with a correct but incomplete pick: say which right option was missing.
    const missing = correctIndexes.filter(j => !picked.includes(j));
    const missingNote = picked.length && !wrongPicks.length && missing.length
      ? `<p class="result-why">${t('missingOptions')} ${missing.map(j => LETTERS[j]).join(', ')}</p>` : '';
    const others = q.options.map((o, j) => (correctIndexes.includes(j) || wrongPicks.includes(j) || !dist[j] ? ''
      : `<li><b>${LETTERS[j]}. ${safe(loc(o))}</b><span>${safe(dist[j])}</span></li>`)).join('');
    const yours = picked.length
      ? `<div class="result-answer ${ok ? 'good' : 'bad'}"><small>${t('yourAnswerLabel')}</small>${lettered(q.options, picked)}${ok ? '' : whyYours + missingNote}</div>`
      : `<div class="result-answer bad"><small>${t('yourAnswerLabel')}</small>${t('unansweredReview')}</div>`;
    const isAdded = (state.revisionItems || []).includes(`question:${q.id}`);
    const action = extra.action || `<button class="btn btn-sm" data-action="add-question-revision" data-id="${safe(q.id)}" ${isAdded ? 'disabled' : ''}>${t(isAdded ? 'addedToSheet' : 'add')}</button>`;
    const why = extra.why ? `<button class="btn btn-sm" data-action="ask-why-item" data-id="${safe(q.id)}" title="${safe(t('askWhyTitle'))}">${t('askWhy')}</button>` : '';
    const body = `${ok || extra.flagged ? '' : yours}
      <div class="result-answer good"><small>${t('rightAnswer')}</small>${lettered(q.options, correctIndexes)}<p>${safe(loc(q.explanation))}</p></div>
      ${others ? `<details class="result-others"><summary>${t('otherOptions')}</summary><ul>${others}</ul></details>` : ''}
      <div class="result-card-actions">${why}${action}</div>`;
    const mark = extra.flagged ? '⚑' : ok ? '✓' : '✗';
    const head = `<div class="result-card-meta"><span class="result-mark ${tone}">${mark}</span>${number ? `Q${number} · ` : ''}${q.domain ? domainName(q.domain) : ''}${partialBadge}${extra.badge ? `<span class="result-badge">${extra.badge}</span>` : ''}</div>
      <div class="result-question">${questionHtml(q.question)}</div>${extra.note || ''}`;
    return open
      ? `<article class="result-card ${tone}">${head}${body}</article>`
      : `<details class="result-card compact ${tone}"><summary>${head}</summary>${body}</details>`;
  }

  function renderMockResults() {
    const total = quiz.questions.length;
    const correct = countCorrect();
    const score = Math.round(correct / total * 100);
    const counts = {};
    quiz.questions.forEach((q, i) => {
      const x = counts[q.domain] || (counts[q.domain] = { c: 0, n: 0 });
      x.n++;
      if (answerIsCorrect(q, quiz.answers[i])) x.c++;
    });
    const domainRows = Object.entries(counts)
      .sort((a, b) => a[1].c / a[1].n - b[1].c / b[1].n)
      .map(([id, x]) => {
        const pct = Math.round(x.c / x.n * 100);
        return `<div class="result-domain ${pct < PASS_MARK ? 'weak' : ''}"><span>${domainName(id)}</span><b>${x.c}/${x.n}</b>${progressBar(pct)}</div>`;
      }).join('');
    const items = quiz.questions.map((q, i) => ({ q, i, a: quiz.answers[i], ok: answerIsCorrect(q, quiz.answers[i]) }));
    const errors = items.filter(x => !x.ok);
    const passed = score >= PASS_MARK;
    const partials = items.filter(x => !x.ok).map(x => answerCredit(x.q, x.a)).filter(c => c > 0);
    const points = correct + partials.reduce((n, c) => n + c, 0);
    const partialLine = partials.length
      ? `<span class="result-partial">${t('partialSummary').replace('{n}', partials.length).replace('{pts}', String(Math.round(points * 10) / 10).replace('.', state.lang === 'fr' ? ',' : '.')).replace('{total}', total)}</span>` : '';
    const list = resultTab === 'all'
      ? items.map(x => resultCard(x.q, x.a, x.i + 1, false)).join('')
      : errors.length ? errors.map(x => resultCard(x.q, x.a, x.i + 1)).join('') : `<p class="panel-subtitle">${t('seriesAllCorrect')}</p>`;

    return `${heading(t('results'), `${t('mock')} · ${seriesLabel(quiz.seriesNo)}`, `${correct} / ${total} ${t('correct')}`)}
      <div class="results-page">
        <section class="result-summary">
          <div class="result-score">
            <strong>${score}%</strong>
            <span>${correct} / ${total} ${t('correct')}</span>${partialLine}
            <span class="verdict-chip ${passed ? 'ready' : 'notReady'}">${t(passed ? 'resultAbove' : 'resultBelow')} (${t('passMark')} ${PASS_MARK} %)</span>
            <div class="result-actions"><button class="btn btn-primary" data-action="retry">${t('retry')}</button><button class="btn" data-page="practice">${t('back')}</button></div>
          </div>
          <div class="result-domains">${domainRows}</div>
        </section>
        <div class="tab-bar">
          <button class="tab ${resultTab === 'errors' ? 'active' : ''}" data-action="result-tab" data-tab="errors">${t('resultErrors')} <span class="tab-count">${errors.length}</span></button>
          <button class="tab ${resultTab === 'all' ? 'active' : ''}" data-action="result-tab" data-tab="all">${t('resultAll')} <span class="tab-count">${total}</span></button>
        </div>
        <section class="result-list">${list}</section>
      </div>`;
  }

  function renderQuizResults() {
    const total = quiz.questions.length;
    const correct = countCorrect();
    const score = Math.round(correct / total * 100);
    const isTopic = quiz.mode === 'topic';
    const topic = isTopic && getTopic(quiz.questions[0].lessonId, quiz.topicId);
    const next = isTopic ? nextTopic(quiz.questions[0].lessonId, quiz.topicId) : null;

    return `${heading(t('results'), t('results'))}
      <div class="practice-workspace">
        <div class="quiz-card" style="text-align:center">
          <h2 style="font-size:36px">${score}%</h2>
          <p>${correct} / ${total} ${t('correct')}</p>
          ${isTopic && score === 100 ? `<b>${t('confident')}</b>` : ''}
          ${quiz.mode === 'diagnostic' ? renderDiagnosticDetails() : ''}
          ${quiz.mode === 'coach' ? `<p class="muted">${t('coachSummaryReady')}</p><button class="btn btn-primary" data-action="chat-open">${t('coachSummaryOpen')}</button>` : ''}
          <div class="quiz-result-actions">${next ? `<button class="btn btn-primary" data-action="next-topic">${t('nextTopic')}</button>` : ''}${topic ? `<button class="btn" data-action="return-topic">${t('backTopic')}</button>` : ''}<button class="btn" data-action="retry">${t('retry')}</button><button class="btn" data-page="practice">${t('back')}</button></div>
        </div>
      </div>`;
  }

  function selectionHint(q) {
    return q.type === 'multiple' ? `<p class="mock-select-hint">${t('selectExactly')} ${q.answer.length} ${t('answers')}</p>` : '';
  }

  function renderMockQuestion() {
    const i = quiz.index;
    const q = quiz.questions[i];
    const remain = remainingSeconds();
    const answered = quiz.questions.filter((x, n) => answerIsComplete(x, quiz.answers[n])).length;
    const picked = Array.isArray(quiz.answers[i]) ? quiz.answers[i] : [];

    const options = q.options.map((o, j) => {
      const selected = q.type === 'multiple' ? picked.includes(j) : quiz.answers[i] === j;
      return `<button class="answer-option ${selected ? 'selected' : ''}" aria-pressed="${selected}" data-action="answer" data-index="${j}"><span class="option-letter">${LETTERS[j]}</span><span>${helpText(o)}</span></button>`;
    }).join('');

    const questionNav = quiz.questions.map((x, n) => {
      const classes = [
        n === i ? 'active' : '',
        answerIsComplete(x, quiz.answers[n]) ? 'answered' : '',
        quiz.flagged.includes(n) ? 'flagged' : '',
      ].join(' ');
      return `<button class="mock-nav-button ${classes}" data-action="mock-goto" data-index="${n}">${n + 1}</button>`;
    }).join('');

    return `${heading(t('mock'), `${t('mock')} · ${seriesLabel(quiz.seriesNo)}`, t('timed'))}
      <div class="practice-workspace">
        <div class="quiz-meta"><span>${t('time')} <b class="mock-clock">${formatClock(remain)}</b></span><span>${answered}/60</span></div>
        <div class="mock-question-nav">${questionNav}</div>
        <article class="quiz-card">
          <div class="quiz-meta"><span>${i + 1}/60 · ${domainName(q.domain)}</span><button class="btn" data-action="mock-flag">${quiz.flagged.includes(i) ? '✓ ' : ''}${t('flag')}</button></div>
          <h2>${questionHtml(q.question)}</h2>
          ${selectionHint(q)}
          <div class="answer-list">${options}</div>
          <div class="quiz-footer"><button class="btn" data-action="mock-prev" ${i === 0 ? 'disabled' : ''}>${t('previous')}</button><button class="btn" data-action="mock-next" ${i === MOCK_SIZE - 1 ? 'disabled' : ''}>${t('next')}</button></div>
          <div class="quiz-result-actions"><button class="btn btn-primary" data-action="submit-mock">${t('submit')}</button></div>
        </article>
      </div>`;
  }

  function renderPracticeQuestion() {
    const total = quiz.questions.length;
    const i = quiz.index;
    const q = quiz.questions[i];
    const a = quiz.answers[i];
    const has = answerIsComplete(q, a);
    const correctAnswer = answerIsCorrect(q, a);
    const selectedIndexes = selectedList(a);
    const correctIndexes = asList(q.answer);

    const options = q.options.map((o, j) => {
      const selected = selectedIndexes.includes(j);
      const classes = `${selected ? 'selected' : ''} ${has && correctIndexes.includes(j) ? 'correct' : ''} ${has && selected && !correctAnswer ? 'incorrect' : ''}`;
      return `<button class="answer-option ${classes}" aria-pressed="${selected}" data-action="answer" data-index="${j}" ${has ? 'disabled' : ''}><span class="option-letter">${LETTERS[j]}</span><span>${helpText(o)}</span></button>`;
    }).join('');

    const feedback = has
      ? `<div class="answer-feedback ${correctAnswer ? 'correct' : 'incorrect'}"><b>${correctAnswer ? t('rightAnswer') : t('needsReview')}</b><br>${safe(loc(q.explanation))}${correctAnswer || quiz.mode === 'coach' ? '' : `<div class="answer-why"><button class="btn btn-sm" data-action="ask-why" title="${safe(t('askWhyTitle'))}">${t('askWhy')}</button></div>`}</div>
        <details>
          <summary>${t('why')}</summary>
          <ul>${q.options.map((o, j) => (correctIndexes.includes(j) ? '' : `<li><b>${LETTERS[j]}. ${safe(loc(o))}</b>: ${safe(q.distractorExplanations?.[state.lang]?.[j] || '')}</li>`)).join('')}</ul>
        </details>`
      : '';

    const backButton = `<button class="btn" data-page="${quiz.mode === 'topic' ? 'lesson' : 'practice'}">${quiz.mode === 'topic' ? t('backTopic') : t('back')}</button>`;
    const f = quiz.flow;
    const nextButton = has ? `<button class="btn btn-primary" data-action="next-question">${!f && i === total - 1 ? t('results') : t('next')}</button>` : '';
    const finishButton = f ? `<button class="btn" data-action="flow-finish">${t('flowFinish')}</button>` : '';
    // Flow: running counts instead of "n of total"; a missed question that comes back is tagged.
    const meta = f
      ? `<span>${f.answered} ${t('flowAnswered')} · ${f.right} ${t('flowRight')}${f.pending.length ? ` · ${f.pending.length} ${t('flowComingBack')}` : ''}${quiz.mode === 'wrongFlow' ? ` · ${f.pool.length} ${t('flowLeft')}` : ''}${f.repeats[i] ? ` <b class="flow-repeat">${t('flowRepeat')}</b>` : ''}</span>`
      : `<span>${i + 1} ${t('of') || '/'} ${total}</span>`;

    return `${heading(quizTitle(), quizTitle())}
      <div class="practice-workspace">
        <article class="quiz-card">
          <div class="quiz-meta">${meta}<span>${safe(getLesson(q.lessonId)?.shortTitle || '')}</span></div>
          ${f ? '' : progressBar((i + 1) / total * 100)}
          <h2>${questionHtml(q.question)}</h2>
          ${selectionHint(q)}
          <div class="answer-list">${options}</div>
          ${feedback}
          <div class="quiz-footer">${backButton}<span class="quiz-footer-right">${finishButton}${nextButton}</span></div>
        </article>
      </div>`;
  }

  function renderQuiz() {
    if (!quiz?.questions.length) return heading(t('practiceTitle'), t('noQuestions'));
    const isMock = quiz.mode === 'mock';
    if (quiz.finished) return isMock ? renderMockResults() : quiz.flow ? renderFlowResults() : renderQuizResults();
    return isMock ? renderMockQuestion() : renderPracticeQuestion();
  }

  // ---------------------------------------------------------------------------
  // Page: practice center (series picker, history, missed and flagged lists)
  // ---------------------------------------------------------------------------

  /** One missed question, with the saved answer and why the other options are wrong. */
  function missedReviewItem(q, saved, repeatInfo = null, errorNo = null) {
    const answer = saved?.correct ?? q.answer;
    const options = saved?.options || q.options;
    const why = saved?.distractorExplanations || q.distractorExplanations || {};
    const answerIndexes = asList(answer);
    const selectedIndexes = selectedList(saved?.selected);
    const selectedText = selectedIndexes.map(i => safe(loc(options[i]))).join(' · ');
    const answerText = answerIndexes.map(i => safe(loc(options[i]))).join(' · ');

    const badge = repeatInfo ? `<b class="review-count">${repeatInfo.count} ${t('errorCount')}</b>`
      : errorNo ? `<b class="review-status">${t('missedTag')} ${errorNo}</b>`
        : `<b class="review-status">${t('missedTag')}</b>`;
    const occurrences = repeatInfo
      ? `<p class="panel-subtitle">${t('missedInAttempts')}: ${safe(repeatInfo.occurrences.join(' · '))}</p>${repeatInfo.oldCount ? `<p class="old-miss-note">${t('oldMissNote').replace('{n}', repeatInfo.oldCount)}</p>` : ''}`
      : '';
    const yourAnswer = selectedIndexes.length
      ? `<p><b>${t('missedSaved')}:</b> ${selectedText}</p>`
      : `<p class="panel-subtitle">${saved?.legacy ? t('answerNotSaved') : saved ? t('unansweredReview') : t('answerNotSaved')}</p>`;
    const distractors = options.length
      ? `<ul>${options.map((o, j) => (answerIndexes.includes(j) ? '' : `<li><b>${safe(loc(o))}</b>: ${safe(loc(why[state.lang]?.[j] || ''))}</li>`)).join('')}</ul>`
      : '';
    const isAdded = (state.revisionItems || []).includes(`question:${q.id}`);

    return `<div class="mock-review-row">
      <details class="mock-review-item frequent-error-item">
        <summary><span>${safe(loc(saved?.question || q.question))}</span>${badge}</summary>
        ${yourAnswer}
        ${occurrences}
        <p><b>${t('rightAnswer')}:</b> ${answerText}<br>${safe(loc(saved?.explanation || q.explanation))}</p>
        ${distractors}
      </details>
      <button class="btn btn-sm revision-question-add" data-action="add-question-revision" data-id="${safe(q.id)}" ${isAdded ? 'disabled' : ''}>${t(isAdded ? 'addedToSheet' : 'add')}</button>
    </div>`;
  }

  /** Converts a saved review item back into question shape. */
  const reviewItemToQuestion = item => ({
    id: item.id,
    domain: item.domain,
    question: item.question,
    options: item.options,
    answer: item.correct,
    explanation: item.explanation,
    distractorExplanations: item.distractorExplanations,
  });

  function renderMockSeriesDetails(seriesNo, history = getMockHistory()) {
    const attempts = history.filter(a => a.seriesNo === seriesNo);
    if (!attempts.length) {
      return `<div class="mock-series-details empty-state"><strong>${t('seriesResult')} · ${seriesLabel(seriesNo)}</strong><p>${t('seriesNoResult')}</p></div>`;
    }

    const tries = attempts.map((attempt, index) => {
      const date = attempt.date ? new Date(attempt.date).toLocaleDateString(state.lang === 'fr' ? 'fr-FR' : 'en-US') : '';
      let corrections;
      if (Array.isArray(attempt.reviewItems)) {
        corrections = attempt.reviewItems.length
          ? attempt.reviewItems.map(item => (attempt.legacy ? missedReviewItem(reviewItemToQuestion(item), { ...item, legacy: true }) : resultCard(reviewItemToQuestion(item), item.selected, (attempt.questionIds || []).indexOf(item.id) + 1 || null))).join('')
          : `<p class="series-no-errors">${t('seriesAllCorrect')}</p>`;
      } else {
        corrections = `<p class="panel-subtitle">${t('seriesCorrectionUnavailable')}</p>`;
      }
      return `<section class="mock-series-try">
        <div class="mock-series-result-header">
          <div><strong>${t('tryLabel')} ${index + 1}${attempt.legacy ? ` · ${t('legacyAttempt')}` : ''}</strong>${date ? `<small>${safe(date)}</small>` : ''}</div>
          <b>${attempt.score}% <small>${attempt.correct}/${attempt.total}</small></b>
        </div>
        <div class="mock-series-errors">
          <h4>${t('missedReview')} ${Array.isArray(attempt.reviewItems) ? `(${attempt.reviewItems.length})` : ''}</h4>
          ${corrections}
        </div>
      </section>`;
    }).join('');

    return `<div class="mock-series-details"><h3>${t('seriesResult')} · ${seriesLabel(seriesNo)}</h3>${tries}</div>`;
  }

  /** IDs of Hard-level questions: Hard mock series and the "Which tool?" drill. */
  function hardQuestionIds() {
    const ids = (DATA.mockQuestionSets || []).filter(x => x.difficulty === 'hard').flatMap(x => x.questionIds);
    return new Set([...ids, ...(DATA.toolDrill || []).map(q => q.id)]);
  }

  /**
   * Old (Easy / Medium) misses grouped by topic: misses in older mock series
   * plus wrong practice questions. Returns Map topicKey -> { lessonId, topicId, count }.
   */
  function oldMissesByTopic(history, hardIds) {
    const byId = new Map(allQuestionBank().map(q => [q.id, q]));
    const topics = new Map();
    const add = id => {
      const q = byId.get(id);
      if (!q?.topicId || hardIds.has(id)) return;
      const key = `${q.lessonId}/${q.topicId}`;
      const row = topics.get(key) || { lessonId: q.lessonId, topicId: q.topicId, count: 0 };
      row.count++;
      topics.set(key, row);
    };
    const seen = new Set();
    history.forEach(attempt => (attempt.reviewItems || []).forEach(item => { seen.add(item.id); add(item.id); }));
    (state.wrongQuestionIds || []).forEach(id => { if (!seen.has(id)) add(id); });
    return topics;
  }

  /** Hard questions on the topics missed only in older series. */
  function oldTopicHardQuestions() {
    const hardIds = hardQuestionIds();
    const keys = new Set(oldOnlyTopics(getMockHistory(), hardIds).map(x => `${x.lessonId}/${x.topicId}`));
    return allQuestionBank().filter(q => hardIds.has(q.id) && keys.has(`${q.lessonId}/${q.topicId}`));
  }

  function hardMissRows(history, hardIds) {
    const byId = new Map();
    history.forEach(attempt => {
      if (!Array.isArray(attempt.reviewItems)) return;
      attempt.reviewItems.forEach(item => {
        if (!hardIds.has(item.id)) return;
        const row = byId.get(item.id) || { item, count: 0, occurrences: [] };
        row.item = item;
        row.count++;
        const tryNo = history.filter(a => a.seriesNo === attempt.seriesNo).indexOf(attempt) + 1;
        row.occurrences.push(`${seriesLabel(attempt.seriesNo)} · ${t('tryLabel')} ${tryNo}`);
        byId.set(item.id, row);
      });
    });
    return byId;
  }

  /** Topics with old misses but no Hard miss yet (only topics that Hard questions cover). */
  function oldOnlyTopics(history, hardIds) {
    const byQ = new Map(allQuestionBank().map(q => [q.id, q]));
    const hardTopics = new Set([...hardMissRows(history, hardIds).keys()].map(id => byQ.get(id)).filter(Boolean).map(q => `${q.lessonId}/${q.topicId}`));
    const hardTopicPool = new Set(allQuestionBank().filter(q => hardIds.has(q.id)).map(q => `${q.lessonId}/${q.topicId}`));
    return [...oldMissesByTopic(history, hardIds).entries()].filter(([key]) => !hardTopics.has(key) && hardTopicPool.has(key)).map(([, row]) => row)
      .sort((a, b) => b.count - a.count);
  }

  /** Most-missed list: Hard misses only, each tagged with old misses on the same topic. */
  function renderFrequentMockErrors(history) {
    const hardIds = hardQuestionIds();
    const byQ = new Map(allQuestionBank().map(q => [q.id, q]));
    const old = oldMissesByTopic(history, hardIds);
    const ranked = [...hardMissRows(history, hardIds).values()].map(row => {
      const q = byQ.get(row.item.id);
      const oldCount = q ? old.get(`${q.lessonId}/${q.topicId}`)?.count || 0 : 0;
      return { ...row, oldCount };
    }).sort((a, b) => b.count - a.count || b.oldCount - a.oldCount
      || String(a.item.question?.en || '').localeCompare(String(b.item.question?.en || '')));
    const list = ranked.length
      ? ranked.map(({ item, count, occurrences, oldCount }) => resultCard(reviewItemToQuestion(item), item.selected, null, true, {
        badge: `${count} ${t('errorCount')}`,
        why: true,
        note: `<p class="result-note">${t('missedInAttempts')}: ${safe(occurrences.join(' · '))}</p>${oldCount ? `<p class="old-miss-note">${t('oldMissNote').replace('{n}', oldCount)}</p>` : ''}`,
      })).join('')
      : `<p class="muted">${t('noMockErrors')}</p>`;

    const oldOnly = oldOnlyTopics(history, hardIds);
    const checkable = oldTopicHardQuestions().length;
    const oldLine = oldOnly.length ? `<div class="old-topics">
        <p><b>${t('oldOnlyTitle')}</b> ${oldOnly.map(x => `${safe(loc(getTopic(x.lessonId, x.topicId)?.title || x.topicId))} (${x.count})`).join(' · ')}</p>
        ${checkable ? `<button class="btn btn-sm" data-action="old-topics-start">${t('oldOnlyCheck').replace('{n}', Math.min(checkable, OLD_CHECK_SIZE))}</button>` : ''}
      </div>` : '';

    return `<section class="panel review-section">
      <div class="panel-header"><div><h2>${t('frequentMockErrors')} <span class="review-count">${ranked.length}</span></h2><p>${t('frequentMockErrorsHint')}</p></div></div>
      <div class="result-list">${list}</div>
      ${oldLine}
    </section>`;
  }

  function renderFlaggedReviewItem(q) {
    return resultCard(q, undefined, null, false, {
      flagged: true,
      action: `<button class="btn btn-sm" data-action="remove-flagged" data-id="${safe(q.id)}">${t('flaggedRemove')}</button>`,
    });
  }

  function renderFlaggedList(questions) {
    const list = questions.length ? questions.map(renderFlaggedReviewItem).join('') : `<p class="muted">${t('flaggedEmpty')}</p>`;
    return `<section class="panel review-section flagged-review-list">
      <div class="panel-header"><div><h2>${t('flaggedTitle')} <span class="review-count">${questions.length}</span></h2><p>${t('flaggedDesc')}</p></div></div>
      <div class="result-list">${list}</div>
    </section>`;
  }

  function practiceCard(icon, cardTitle, body, button) {
    return `<article class="practice-card"><div class="practice-card-icon">${icon}</div><h3>${cardTitle}</h3>${body}${button}</article>`;
  }

  // Practice center: two tabs (mock exams + training, review).
  function renderPractice() {
    migrateLegacyMockAttempt();
    const wrong = wrongQuestions();
    const flagged = flaggedQuestions();
    const history = getMockHistory();
    const seriesNos = [1, ...(DATA.mockQuestionSets || []).map(x => x.seriesNo)].sort((a, b) => a - b);
    const seriesAttempts = seriesNos.map(n => ({ seriesNo: n, attempts: history.filter(a => a.seriesNo === n) }));
    // Pre-select the last series that has attempts.
    const defaultSeries = [...seriesAttempts].reverse().find(x => x.attempts.length)?.seriesNo || 1;

    const choiceCard = ({ seriesNo, attempts }) => {
      const latest = attempts.at(-1);
      const checked = seriesNo === defaultSeries;
      return `<label class="mock-series-choice ${checked ? 'is-selected' : ''}"><input type="radio" name="mockSeries" value="${seriesNo}" ${checked ? 'checked' : ''}><span class="mock-series-copy"><strong>${t('mockSet')} ${seriesNo}</strong><small>${latest ? `${t('seriesLatest')}: ${latest.score}% · ${latest.correct}/${latest.total}` : t('seriesNew')}</small></span><span class="mock-series-mark">${latest ? '✓' : '○'}</span></label>`;
    };
    // One row per level: Easy, Medium, Hard.
    const levelRows = Object.keys(SERIES_LEVEL_KEYS).map(level => {
      const items = seriesAttempts.filter(x => seriesDifficulty(x.seriesNo) === level);
      return items.length ? `<div class="series-level"><div class="series-level-label ${level}">${t(SERIES_LEVEL_KEYS[level])}</div><div class="mock-series-grid">${items.map(choiceCard).join('')}</div></div>` : '';
    }).join('');
    const uniqueTries = history.filter(a => a.seriesNo === UNIQUE_SERIES);
    const uniqueLast = uniqueTries.at(-1);
    const uniqueRow = `<div class="series-level"><div class="series-level-label unique">${t('mockUnique')}</div><div class="mock-series-grid">
        <label class="mock-series-choice"><input type="radio" name="mockSeries" value="${UNIQUE_SERIES}"><span class="mock-series-copy"><strong>${t('uniqueNew')}</strong><small>${uniqueLast ? `${uniqueTries.length} ${t('uniqueDone')} · ${t('seriesLatest')}: ${uniqueLast.score}%` : t('uniqueHint')}</small></span><span class="mock-series-mark">+</span></label>
      </div></div>`;

    const mockTab = `<section class="panel mock-series-panel">
        <div class="panel-header"><div><h2>${t('mock')}</h2><p>${t('timed')} · ${t('seriesInstruction')}</p></div>
          <button class="btn btn-primary" data-action="start-mock">${t('startMockSet')}</button></div>
        <div role="radiogroup" aria-label="${t('chooseMockSet')}">${levelRows}${uniqueRow}</div>
        <details class="series-history"><summary>${t('seriesHistory')}</summary><div id="mockSeriesDetails">${renderMockSeriesDetails(defaultSeries, history)}</div></details>
      </section>`;

    const trainingTab = `<section class="training-section"><h2>${t('trainingTab')}</h2><div class="grid practice-grid">${[
      practiceCard('◇', t('diagnosticTitle'),
        `<p>${t('diagnosticDesc')}</p>`,
        `<button class="btn btn-primary" data-action="diagnostic-start">${t('start')}</button>`),
      practiceCard('⇄', t('toolsTitle'),
        `<p>${t('toolsDesc')}</p><div class="panel-subtitle">${(DATA.toolDrill || []).length} ${t('toolsBank')}</div>`,
        `<button class="btn btn-primary" data-action="tools-start" ${(DATA.toolDrill || []).length ? '' : 'disabled'}>${t('start')}</button>`),
      practiceCard('◉', t('chapterQuiz'),
        `<p>${t('chapterQuizDesc')}</p><div class="panel-subtitle">${DATA.questions.length} ${t('practiceBank')}</div>`,
        `<button class="btn" data-action="start-quiz">${t('start')}</button>`),
    ].join('')}</div></section>`;

    const reviewTab = `<div class="grid practice-grid review-actions">${[
      practiceCard('↻', t('wrong'),
        `<p>${wrong.length} · ${t('wrongFlowDesc')}</p>`,
        `<button class="btn ${wrong.length ? 'btn-primary' : ''}" data-action="wrong-start" ${wrong.length ? '' : 'disabled'}>${t('review')}</button>`),
      practiceCard('◎', t('coachSession'),
        `<p>${t('coachSessionDesc')}</p>`,
        `<button class="btn ${wrong.length ? 'btn-primary' : ''}" data-action="coach-start" ${wrong.length ? '' : 'disabled'}>${t('coachSessionStart')}</button>`),
      practiceCard('⚑', t('flaggedTitle'),
        `<p>${flagged.length} · ${t('flaggedDesc')}</p>`,
        `<button class="btn ${flagged.length ? 'btn-primary' : ''}" data-action="flagged-start" ${flagged.length ? '' : 'disabled'}>${t('flaggedStart')}</button>`),
    ].join('')}</div>
      ${renderFrequentMockErrors(history)}
      ${renderFlaggedList(flagged)}`;

    const tabs = [
      ['practice', t('practiceTabLabel'), ''],
      ['review', t('reviewTab'), wrong.length + flagged.length],
    ];
    const tabBar = `<div class="tab-bar" role="tablist">${tabs.map(([id, label, count]) => `<button class="tab ${practiceTab === id ? 'active' : ''}" role="tab" aria-selected="${practiceTab === id}" data-action="practice-tab" data-tab="${id}">${label}${count ? ` <span class="tab-count">${count}</span>` : ''}</button>`).join('')}</div>`;
    const body = { practice: mockTab + trainingTab, review: reviewTab }[practiceTab] || mockTab + trainingTab;

    return `${heading(t('practiceEyebrow'), t('practiceTitle'), t('practiceDesc'))}
      ${tabBar}
      ${body}`;
  }

  // ---------------------------------------------------------------------------
  // Page: knowledge base (comparisons + glossary)
  // ---------------------------------------------------------------------------

  // Comparisons and glossary terms carry a free-text category; this maps it to an official exam domain.
  const CATEGORY_DOMAIN = {
    Security: 'config', Licensing: 'config', 'User management': 'config', 'Login security': 'config',
    Environments: 'config', 'Security & auditing': 'config',
    'Data model': 'objects', 'Object model': 'objects', Objects: 'objects', 'Object configuration': 'objects', 'Mobile & UI': 'objects',
    Sales: 'sales', Marketing: 'sales',
    Service: 'service',
    Productivity: 'productivity', Collaboration: 'productivity', AppExchange: 'productivity',
    Data: 'data-analytics', 'Data management': 'data-analytics', 'Data Management': 'data-analytics', 'Data Quality': 'data-analytics',
    'Backup & Export': 'data-analytics', 'Reporting & Analytics': 'data-analytics', Analytics: 'data-analytics',
    Automation: 'automation',
    Agentforce: 'agentforce', 'Agentforce / Security': 'agentforce',
    'Exam preparation': 'exam',
  };
  const itemDomain = x => CATEGORY_DOMAIN[x.category] || 'exam';

  function renderComparison(c, open) {
    const cols = Array.isArray(c.columns) ? c.columns : (c.columns[state.lang] || c.columns.en);
    const rows = c.rows?.[state.lang] || c.rows?.en || c.rows || [];
    return `<details class="comparison-item" ${open ? 'open' : ''}>
        <summary>${safe(loc(c.title))}</summary>
        <div class="table-scroll"><table class="comparison-table">
          <thead><tr>${cols.map(x => `<th>${safe(x)}</th>`).join('')}</tr></thead>
          <tbody>${rows.map(r => `<tr>${r.map(x => `<td>${safe(x)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>
      </details>`;
  }

  function renderTerms(terms) {
    return `<div class="term-grid">${terms.map(x => `<div class="term-card"><b>${safe(x.term)}</b>${x.full !== x.term ? `<small>${safe(x.full)}</small>` : ''}<p>${safe(x[state.lang] || x.en)}</p></div>`).join('')}</div>`;
  }

  /** "Which tool?" situations of a domain, collapsed because they contain the drill answers. */
  function renderToolRules(items) {
    if (!items.length) return '';
    return `<details class="tool-rules"><summary>${t('toolRulesTitle')} (${items.length})</summary><p class="muted">${t('toolRulesNote')}</p>
      <ul>${items.map(q => `<li><span>${safe(loc(q.question))}</span><b>${asList(q.answer).map(i => safe(loc(q.options[i]))).join(' + ')}</b></li>`).join('')}</ul></details>`;
  }

  function renderKnowledge() {
    const groups = [...domains.map(d => ({ id: d.id, name: loc(d.name), weight: d.weight })), { id: 'exam', name: t('examMethod') }];
    const current = groups.some(g => g.id === knowledgeDomain) ? knowledgeDomain : groups[0].id;
    const query = glossaryQuery.trim().toLowerCase();
    const matches = text => text.toLowerCase().includes(query);
    const comparisonText = c => `${loc(c.title)} ${JSON.stringify(c.rows?.[state.lang] || c.rows?.en || c.rows)}`;

    const counts = Object.fromEntries(groups.map(g => [g.id, DATA.comparisons.filter(c => itemDomain(c) === g.id).length + DATA.glossary.filter(x => itemDomain(x) === g.id).length]));
    const nav = groups.filter(g => counts[g.id]).map(g => `<button class="kb-domain ${!query && g.id === current ? 'active' : ''}" data-action="kb-domain" data-domain="${g.id}">
        <span>${safe(g.name)}</span><small>${g.weight ? `${g.weight}%` : ''}</small></button>`).join('');

    let body;
    if (query) {
      // Search runs across every domain.
      const comps = DATA.comparisons.filter(c => matches(comparisonText(c)));
      const terms = DATA.glossary.filter(x => matches(`${x.term} ${x.full} ${x.en} ${x.fr} ${(x.aliases || []).join(' ')}`));
      body = `<h2>${t('searchResults')} (${comps.length + terms.length})</h2>
        ${terms.length ? `<h3>${t('glossary')}</h3>${renderTerms(terms)}` : ''}
        ${comps.length ? `<h3>${t('comparisonsTitle')}</h3>${comps.map((c, i) => renderComparison(c, i === 0)).join('')}` : ''}
        ${comps.length + terms.length ? '' : `<p class="muted">${t('noResults')}</p>`}`;
    } else {
      const group = groups.find(g => g.id === current);
      const comps = DATA.comparisons.filter(c => itemDomain(c) === current);
      const terms = DATA.glossary.filter(x => itemDomain(x) === current).sort((a, b) => a.term.localeCompare(b.term));
      const tools = (DATA.toolDrill || []).filter(q => q.domain === current);
      body = `<div class="kb-title"><h2>${safe(group.name)}</h2>${group.weight ? `<span class="muted">${t('examWeight')} ${group.weight}%</span>` : ''}</div>
        ${comps.length ? `<h3>${t('comparisonsTitle')} (${comps.length})</h3>${comps.map((c, i) => renderComparison(c, i === 0)).join('')}` : ''}
        ${terms.length ? `<h3>${t('glossary')} (${terms.length})</h3>${renderTerms(terms)}` : ''}
        ${renderToolRules(tools)}`;
    }

    return `${heading(t('knowledgeEyebrow'), t('knowledge'))}
      <div class="kb-layout">
        <nav class="kb-nav" aria-label="${t('domains')}">
          <input class="knowledge-search" id="glossarySearch" value="${safe(glossaryQuery)}" placeholder="${t('kbSearch')}">
          ${nav}
        </nav>
        <section class="panel kb-content">${body}</section>
      </div>`;
  }

  // ---------------------------------------------------------------------------
  // Page: personal revision sheet
  // ---------------------------------------------------------------------------
  // Items are stored as "lessonId:topicId:section" or "question:<id>".
  // parseRevisionRef also accepts object refs saved by older versions.

  function parseRevisionRef(value) {
    const object = value && typeof value === 'object' ? value : {};
    const raw = typeof value === 'string' ? value : (object.id || object.ref || object.value || object.key || '');
    const parts = String(raw).split(':');
    return {
      lessonId: object.lessonId || object.lid || object.lesson?.id || parts[0] || '',
      topicId: object.topicId || object.tid || object.topic?.id || parts[1] || '',
      section: object.sectionKey || object.sectionId || object.sectionName
        || (typeof object.section === 'string' ? object.section : '')
        || (parts.length > 2 ? parts.slice(2).join(':') : (typeof object.key === 'string' ? object.key : 'recap')),
    };
  }

  function revisionRefKey(value) {
    const ref = parseRevisionRef(value);
    return `${ref.lessonId}:${ref.topicId}:${ref.section}`;
  }

  const isQuestionRef = x => typeof x === 'string' && x.startsWith('question:');

  function addRevisionItem(id) {
    const refs = new Set(state.revisionItems || []);
    refs.add(id);
    state.revisionItems = [...refs];
    save();
    render();
    toast(t('add'));
  }

  function renderRevision() {
    const refs = Array.isArray(state.revisionItems) ? state.revisionItems : [];
    if (!refs.length) return `${heading(t('revisionEyebrow'), t('revision'))}<section class="panel">${t('emptySheet')}</section>`;

    // Group saved sections by lesson, then by topic.
    const grouped = new Map();
    for (const saved of refs) {
      if (isQuestionRef(saved)) continue;
      const { lessonId: lid, topicId: tid, section } = parseRevisionRef(saved);
      const topic = getTopic(lid, tid);
      const lesson = getLesson(lid);
      if (!topic || !lesson) continue;
      if (!grouped.has(lid)) grouped.set(lid, { l: lesson, topics: new Map() });
      const group = grouped.get(lid);
      if (!group.topics.has(tid)) group.topics.set(tid, { topic, sections: [] });
      const sections = group.topics.get(tid).sections;
      if (!sections.includes(section)) sections.push(section);
    }

    const topicBody = [...grouped.values()].map(g => `<h2>${safe(g.l.title)}</h2>${[...g.topics.values()].map(x => {
      const content = x.topic.content?.[state.lang] || x.topic.content?.en || {};
      const entries = x.sections.map(key => `<article class="revision-entry">
          <div class="revision-entry-header"><b>${safe(key === 'recap' ? t('recap') : t(key) || key)}</b><button class="btn btn-sm" data-action="remove-revision" data-id="${safe(`${g.l.id}:${x.topic.id}:${key}`)}">${t('remove')}</button></div>
          <div class="revision-entry-content">${key === 'recap' ? `${renderRich(content.overview)}${renderRich(content.keyPoints)}` : renderRich(content[key])}</div>
        </article>`).join('');
      return `<div class="revision-topic-group"><h3>${safe(x.topic.title)}</h3>${entries}</div>`;
    }).join('')}`).join('');

    const allQuestions = allQuestionBank();
    const savedQuestions = refs.filter(isQuestionRef)
      .map(x => x.slice('question:'.length))
      .map(id => allQuestions.find(q => q.id === id))
      .filter(Boolean);
    const questionsBody = savedQuestions.length
      ? `<h2>${t('savedQuestions')}</h2>${savedQuestions.map(q => `<article class="revision-entry">
          <div class="revision-entry-header"><b>${safe(loc(q.question))}</b><button class="btn btn-sm" data-action="remove-revision" data-id="question:${safe(q.id)}">${t('remove')}</button></div>
          <div class="revision-entry-content">
            <p><b>${t('rightAnswer')}:</b> ${asList(q.answer).map(i => safe(loc(q.options[i]))).join(' · ')}</p>
            <p>${safe(loc(q.explanation))}</p>
          </div>
        </article>`).join('')}`
      : '';

    const body = topicBody + questionsBody;
    return `${heading(t('revisionEyebrow'), t('revision'))}<section class="panel">${body || `<div class="empty-state">${t('emptySheet')}</div>`}</section>`;
  }

  // ---------------------------------------------------------------------------
  // Exam projection
  // ---------------------------------------------------------------------------
  // Every answered question gets a credit = share of correct answers over all its attempts:
  // right first time = 1, wrong then right = 0.5, wrong then right twice = 0.67, and so on.
  // A first failure is never erased, but the credit grows as the topic is learned.
  // Credits are weighted by difficulty (Hard counts fully, easier questions less), averaged
  // per official domain, then combined with the official domain weights.

  const PASS_MARK = 68; // 2025-12 exam refresh, per secondary sources (older guides said 65).
  const LEVEL_WEIGHT = { hard: 1, medium: 0.6, easy: 0.3 };
  const PRIOR_WEIGHT = 2; // pulls a domain with few answers toward the overall average
  // Easier questions fill the gaps only: their weight fades as Hard answers come in for that domain.
  const HARD_ENOUGH_PER_DOMAIN = 10;
  const HARD_ENOUGH_TOTAL = 60; // one full Hard series before any "Ready" verdict

  /** Difficulty of each question id: series manifests, the tool drill (hard), everything else easy. */
  function questionLevels() {
    const levels = new Map();
    (DATA.mockQuestionSets || []).forEach(set => {
      if (set.difficulty) set.questionIds.forEach(id => levels.set(id, set.difficulty));
    });
    (DATA.toolDrill || []).forEach(q => levels.set(q.id, 'hard'));
    return levels;
  }

  /** Per-question results of an attempt, or null when older versions did not keep them. */
  function attemptResults(attempt) {
    if (!Array.isArray(attempt.questionIds)) return null;
    let missed = attempt.missedIds;
    // Older mock attempts: missed questions are the review items, when their count is consistent.
    if (!Array.isArray(missed) && attempt.mode === 'mock' && Array.isArray(attempt.reviewItems)
      && attempt.questionIds.length - attempt.reviewItems.length === attempt.correct) {
      missed = attempt.reviewItems.map(x => x.id);
    }
    if (!Array.isArray(missed)) return null;
    const set = new Set(missed);
    // Partial credit: saved since V1.10.0, rebuilt from the saved answers of older mock attempts.
    const partial = { ...(attempt.partialCredits || {}) };
    if (!attempt.partialCredits) {
      (attempt.reviewItems || []).forEach(item => {
        if (!Array.isArray(item.correct)) return;
        const c = answerCredit({ answer: item.correct }, item.selected);
        if (c > 0 && c < 1) partial[item.id] = c;
      });
    }
    return attempt.questionIds.map(id => ({ id, ok: !set.has(id), credit: set.has(id) ? partial[id] || 0 : 1 }));
  }

  /** withPartial: half-right "Choose N" answers count for their share instead of 0. */
  function examProjection(withPartial = false) {
    const levels = questionLevels();
    const byId = new Map(allQuestionBank().map(q => [q.id, q]));
    const answers = new Map(); // question id -> [credit 0 to 1, ...] in chronological order
    let otherCorrect = 0; // attempts without per-question detail: overall evidence only
    let otherWeight = 0;

    realAttempts().forEach(a => {
      const results = attemptResults(a);
      if (results) {
        results.forEach(r => answers.set(r.id, [...(answers.get(r.id) || []), withPartial ? r.credit : Number(r.ok)]));
      } else if (a.total) {
        const level = a.mode === 'mock' && Number.isInteger(a.seriesNo) ? seriesDifficulty(a.seriesNo) : 'easy';
        otherCorrect += (a.correct || 0) * LEVEL_WEIGHT[level];
        otherWeight += a.total * LEVEL_WEIGHT[level];
      }
    });

    const perDomain = Object.fromEntries(domains.map(d => [d.id, { hardCredit: 0, otherCredit: 0, otherWeight: 0, hard: 0, other: 0 }]));
    answers.forEach((oks, id) => {
      const q = byId.get(id);
      const row = q && perDomain[q.domain];
      if (!row) return;
      const level = levels.get(id) || 'easy';
      const credit = oks.reduce((n, c) => n + c, 0) / oks.length;
      if (level === 'hard') {
        row.hard++;
        row.hardCredit += credit;
      } else {
        row.other++;
        row.otherCredit += LEVEL_WEIGHT[level] * credit;
        row.otherWeight += LEVEL_WEIGHT[level];
      }
    });

    // Effective evidence of each domain: Hard answers at full weight, easier ones faded.
    const rows = Object.values(perDomain).map(r => {
      const fade = Math.max(0, 1 - r.hard / HARD_ENOUGH_PER_DOMAIN);
      return { ...r, credit: r.hardCredit + fade * r.otherCredit, weight: r.hard + fade * r.otherWeight };
    });
    otherCorrect *= Math.max(0, 1 - rows.reduce((n, r) => n + r.hard, 0) / HARD_ENOUGH_TOTAL);
    otherWeight *= Math.max(0, 1 - rows.reduce((n, r) => n + r.hard, 0) / HARD_ENOUGH_TOTAL);
    const evidence = rows.reduce((n, r) => n + r.weight, 0) + otherWeight;
    if (!evidence) return null;
    const prior = (rows.reduce((n, r) => n + r.credit, 0) + otherCorrect) / evidence;

    const totalWeight = domains.reduce((n, d) => n + d.weight, 0);
    const domainResults = domains.map(d => {
      const r = rows[domains.indexOf(d)];
      const accuracy = (r.credit + PRIOR_WEIGHT * prior) / (r.weight + PRIOR_WEIGHT);
      return { ...d, accuracy, hard: r.hard, other: r.other, lost: d.weight * (1 - accuracy) / totalWeight * 100 };
    });
    const score = domainResults.reduce((n, d) => n + d.weight * d.accuracy, 0) / totalWeight;
    // 95% range from the amount of weighted evidence: wide with few answers, narrower with more.
    const margin = Math.min(30, 196 * Math.sqrt(Math.max(score * (1 - score), 0.04) / evidence));
    const projected = Math.round(score * 100);
    const low = Math.max(0, Math.round(projected - margin));
    const high = Math.min(100, Math.round(projected + margin));
    const hardSeen = rows.reduce((n, r) => n + r.hard, 0);
    let verdict = low >= PASS_MARK ? 'ready' : high < PASS_MARK ? 'notReady' : 'borderline';
    if (verdict === 'ready' && hardSeen < HARD_ENOUGH_TOTAL) verdict = 'needHard';
    const otherSeen = rows.reduce((n, r) => n + r.other, 0);
    return { projected, low, high, verdict, domains: domainResults, hardSeen, otherSeen, undetailed: Math.round(otherWeight) };
  }

  // ---------------------------------------------------------------------------
  // Page: progress
  // ---------------------------------------------------------------------------

  function renderProjection(p, pp) {
    if (!p) return `<section class="panel projection-card"><h2>${t('projectionTitle')}</h2><p class="muted">${t('projectionEmpty')}</p></section>`;
    const extra = Math.max(0, pp.projected - p.projected);
    const flowAnswers = realAttempts().filter(a => FLOW_MODES.has(a.mode)).reduce((n, a) => n + (a.total || 0), 0);
    const verdictText = { ready: t('verdictReady'), borderline: t('verdictBorderline'), notReady: t('verdictNotReady'), needHard: t('verdictNeedHard') }[p.verdict];
    return `<section class="panel projection-card">
        <div class="projection-head">
          <div>
            <h2>${t('projectionTitle')}</h2>
            <p class="muted">${t('projectionBasis').replace('{hard}', p.hardSeen).replace('{other}', p.otherSeen)}${flowAnswers ? ` ${t('projectionFlow').replace('{n}', flowAnswers)}` : ''}</p>
          </div>
          <span class="verdict-chip ${p.verdict}">${verdictText}</span>
        </div>
        <div class="projection-score"><strong>${p.projected}%</strong><span>${t('projectionRange').replace('{low}', p.low).replace('{high}', p.high)}</span></div>
        <div class="projection-scale" aria-hidden="true">
          <div class="projection-band" style="left:${p.low}%;width:${p.high - p.low}%"></div>
          ${extra > 0 ? `<div class="projection-partial" style="left:${p.projected}%;width:${extra}%"></div>` : ''}
          <div class="projection-fill" style="width:${p.projected}%"></div>
          <div class="projection-pass" style="left:${PASS_MARK}%"><span>${t('passMark')} ${PASS_MARK}%</span></div>
        </div>
        <div class="projection-legend"><span><i class="full"></i>${t('projectionFull')} : ${p.projected} %</span><span><i class="partial"></i>${t('projectionWithPartial')} : ${pp.projected} %</span></div>
        <details class="projection-method"><summary>${t('projectionHow')}</summary>
          <ul>${['projectionRule1', 'projectionRule5', 'projectionRule2', 'projectionRule3', 'projectionRule4'].map(k => `<li>${t(k).replace('{pass}', PASS_MARK)}</li>`).join('')}</ul>
        </details>
      </section>`;
  }

  function renderDomainResults(p) {
    if (!p) return '';
    const rows = [...p.domains].sort((a, b) => b.lost - a.lost).map(d => {
      const pct = Math.round(d.accuracy * 100);
      return `<div class="domain-result">
          <div class="domain-result-name"><strong>${safe(loc(d.name))}</strong><small>${t('examWeight')} ${d.weight}% · ${d.hard} Hard · ${d.other} ${t('otherQuestions')}</small></div>
          <div class="domain-result-bar">${progressBar(pct)}<span class="${pct >= PASS_MARK ? 'ok' : 'low'}">${pct}%</span></div>
          <div class="domain-result-lost">-${d.lost.toFixed(1)} pts</div>
          <button class="btn btn-sm" data-action="open-domain" data-domain="${safe(d.id)}">${t('reviewDomain')}</button>
        </div>`;
    }).join('');
    return `<section class="panel domain-results-panel"><h2>${t('domainResultsTitle')}</h2><p class="muted">${t('domainResultsDesc')}</p><div class="domain-results">${rows}</div></section>`;
  }

  function renderProgress() {
    const p = examProjection();
    const mocks = getMockHistory();
    const lastMock = mocks.at(-1);
    const stats = [
      stat('◎', t('projectionTitle'), p ? `${p.projected}%` : '-', p ? `${p.low}-${p.high}%` : t('noData'), 'purple'),
      stat('◆', t('hardSeen'), p ? String(p.hardSeen) : '0', t('hardSeenNote')),
      stat('↗', t('lastMock'), lastMock ? `${lastMock.score}%` : '-', lastMock ? seriesLabel(lastMock.seriesNo) : t('noData'), 'amber'),
      stat('✓', t('mastered'), String(confidentTopics().length), `${overall()}% ${t('topics')}`, 'green'),
    ].join('');

    const chapters = lessons.map(l => `<div class="domain-progress-item">
        <div><strong>${safe(l.title)}</strong>${progressBar(lessonProgress(l))}</div>
        <span class="percent">${lessonProgress(l)}%</span>
      </div>`).join('');

    return `${heading(t('progressEyebrow'), t('progress'))}
      <div class="grid stats-grid">${stats}</div>
      ${renderProjection(p, examProjection(true))}
      ${renderDomainResults(p)}
      <details class="panel chapter-progress"><summary><h2>${t('progressByChapter')}</h2></summary><div class="domain-progress-card">${chapters}</div></details>`;
  }

  // ---------------------------------------------------------------------------
  // Page: settings, backup and restore
  // ---------------------------------------------------------------------------

  function exportBackup() {
    const json = JSON.stringify(state, null, 2);
    const name = `adminprep-backup-${new Date().toISOString().slice(0, 10)}.json`;
    // Installed app on a phone: the share sheet saves the file (Files, Drive, mail).
    // Elsewhere, or if sharing fails, a regular download.
    const file = typeof File === 'function' ? new File([json], name, { type: 'application/json' }) : null;
    const installed = window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone;
    if (installed && file && navigator.canShare?.({ files: [file] })) {
      navigator.share({ files: [file], title: name })
        .then(() => toast(t('backupExported')))
        .catch(err => { if (err?.name !== 'AbortError') downloadBackup(json, name); });
      return;
    }
    downloadBackup(json, name);
  }

  function downloadBackup(json, name) {
    const blob = new Blob([json], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    toast(t('backupExported'));
  }

  /**
   * Merges a backup from another device into the current state, so progress made on
   * the computer and on the phone adds up instead of overwriting each other.
   * Quiz attempts: union (same date + mode + total = same attempt), sorted by date.
   * Wrong, flagged and revision lists: union. Topic status: the imported value wins.
   * Language, theme and last page stay those of this device.
   */
  function mergeStates(local, incoming) {
    const merged = { ...incoming, ...local };
    const attemptKey = a => `${a.date}|${a.mode}|${a.total}`;
    const attempts = new Map();
    [...(local.quizAttempts || []), ...(incoming.quizAttempts || [])].forEach(a => {
      if (a && !attempts.has(attemptKey(a))) attempts.set(attemptKey(a), a);
    });
    merged.quizAttempts = [...attempts.values()].sort((a, b) => String(a.date).localeCompare(String(b.date)));
    const union = key => [...new Set([...(local[key] || []), ...(incoming[key] || [])])];
    merged.wrongQuestionIds = union('wrongQuestionIds');
    merged.flaggedQuestionIds = union('flaggedQuestionIds');
    // Revision items can be objects: compare them by reference key, not by identity.
    const revisionKey = x => (isQuestionRef(x) ? x : revisionRefKey(x));
    const revision = new Map();
    [...(local.revisionItems || []), ...(incoming.revisionItems || [])].forEach(x => {
      if (x && !revision.has(revisionKey(x))) revision.set(revisionKey(x), x);
    });
    merged.revisionItems = [...revision.values()];
    merged.topicStatus = { ...(local.topicStatus || {}), ...(incoming.topicStatus || {}) };
    return merged;
  }

  function importBackup(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!data || typeof data !== 'object' || Array.isArray(data)) throw Error();
        state = migrateState(mergeStates(state, migrateState(data)));
        save();
        render();
        toast(t('backupRestored'));
      } catch {
        toast(t('backupInvalid'));
      }
    };
    reader.readAsText(file);
  }

  // ---------------------------------------------------------------------------
  // Automatic sync (secret GitHub Gist)
  // ---------------------------------------------------------------------------
  // Each device pulls the gist, merges it with its own progress and pushes the result:
  // on start, when the app comes back to the foreground, and a few seconds after a save.
  // Merge rules (syncMerge): quiz attempts add up from every device; wrong, flagged and
  // revision lists and topic status come from the device that changed last, so a question
  // fixed on one device does not come back from another. Language and theme stay local.
  // The first sync of a device is a union instead (like an import), so joining loses nothing.

  const SYNC_FILE = 'adminprep-state.json';
  const SYNC_DESCRIPTION = 'AdminPrep sync (progress, do not edit)';
  const GITHUB_API = 'https://api.github.com';
  const SYNC_DELAY_MS = 4000;

  function saveSyncConf() {
    if (syncConf) localStorage.setItem(SYNC_KEY, JSON.stringify(syncConf));
    else localStorage.removeItem(SYNC_KEY);
  }

  async function github(path, options = {}) {
    const headers = { Accept: 'application/vnd.github+json', Authorization: `Bearer ${syncConf.token}` };
    if (options.body) headers['Content-Type'] = 'application/json';
    const response = await fetch(GITHUB_API + path, { ...options, headers, cache: 'no-store' });
    if (response.status === 401 || response.status === 403) throw Error('token');
    if (!response.ok) throw Error(`HTTP ${response.status}`);
    return response.json();
  }

  /** Finds the sync gist of this GitHub account, or creates it with the current progress. */
  async function findOrCreateGist() {
    for (let pageNo = 1; pageNo <= 10; pageNo++) {
      const gists = await github(`/gists?per_page=100&page=${pageNo}`);
      const found = gists.find(g => g.files?.[SYNC_FILE]);
      if (found) return found.id;
      if (gists.length < 100) break;
    }
    const created = await github('/gists', {
      method: 'POST',
      body: JSON.stringify({ description: SYNC_DESCRIPTION, public: false, files: { [SYNC_FILE]: { content: JSON.stringify(state) } } }),
    });
    return created.id;
  }

  async function readGist() {
    const gist = await github(`/gists/${syncConf.gistId}`);
    const file = gist.files?.[SYNC_FILE];
    if (!file) return null;
    // Large files are truncated in the API answer: the full text is at raw_url.
    const text = file.truncated ? await (await fetch(file.raw_url, { cache: 'no-store' })).text() : file.content;
    const data = JSON.parse(text);
    return data && typeof data === 'object' && !Array.isArray(data) ? data : null;
  }

  function writeGist(data) {
    return github(`/gists/${syncConf.gistId}`, {
      method: 'PATCH',
      body: JSON.stringify({ files: { [SYNC_FILE]: { content: JSON.stringify(data) } } }),
    });
  }

  function syncMerge(local, remote, firstSync = false) {
    // First sync of a device: union, like a backup import, so nothing on either side is lost.
    if (firstSync || !local.updatedAt || !remote.updatedAt) {
      return { ...mergeStates(local, remote), updatedAt: new Date().toISOString() };
    }
    const newer = String(remote.updatedAt || '') > String(local.updatedAt || '') ? remote : local;
    const merged = { ...local, ...newer, lang: local.lang, theme: local.theme };
    // A reset on any device wipes the attempts made before it, everywhere.
    const resetAt = [local.resetAt, remote.resetAt].filter(Boolean).sort().pop();
    if (resetAt) merged.resetAt = resetAt;
    merged.quizAttempts = mergeStates(local, remote).quizAttempts
      .filter(a => !resetAt || String(a.date) >= resetAt);
    return merged;
  }

  function scheduleSync() {
    if (!syncConf) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(runSync, SYNC_DELAY_MS);
  }

  async function runSync() {
    if (!syncConf || !navigator.onLine) return;
    clearTimeout(syncTimer);
    if (syncRunning) { syncAgain = true; return; }
    syncRunning = true;
    syncStatus = 'busy';
    refreshSyncStatus();
    try {
      if (!syncConf.gistId) {
        syncConf.gistId = await findOrCreateGist();
        saveSyncConf();
      }
      const remote = await readGist();
      const merged = remote ? migrateState(syncMerge(state, migrateState(remote), !syncConf.lastSync)) : state;
      if (JSON.stringify(merged) !== JSON.stringify(state)) {
        state = merged;
        lastProgressKey = progressKey(state);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); // not save(): keeps updatedAt
        if (page !== 'quiz') render(); // never redraw a quiz in progress
      }
      if (!remote || JSON.stringify(merged) !== JSON.stringify(remote)) await writeGist(merged);
      syncConf.lastSync = new Date().toISOString();
      saveSyncConf();
      syncStatus = 'ok';
      syncError = '';
    } catch (error) {
      syncStatus = 'error';
      syncError = error?.message || '';
    } finally {
      syncRunning = false;
      refreshSyncStatus();
      if (syncAgain) { syncAgain = false; scheduleSync(); }
    }
  }

  async function connectSync() {
    const token = ($('#syncToken')?.value || '').trim();
    if (!token) return;
    syncConf = { token };
    await runSync();
    if (syncStatus === 'error' && syncError === 'token') {
      syncConf = null;
      syncStatus = 'off';
      toast(t('syncTokenInvalid'));
    } else {
      saveSyncConf();
      toast(t(syncStatus === 'ok' ? 'syncConnected' : 'syncFailed'));
    }
    render();
  }

  function syncStatusText() {
    if (syncStatus === 'busy') return t('syncBusy');
    if (syncStatus === 'error') return syncError === 'token' ? t('syncTokenInvalid') : `${t('syncFailed')} (${syncError})`;
    if (syncConf?.lastSync) return `${t('syncLast')} ${new Date(syncConf.lastSync).toLocaleString(state.lang === 'fr' ? 'fr-FR' : 'en-US')}`;
    return t('syncWaiting');
  }

  /** Updates the status line of the settings card without redrawing the page. */
  function refreshSyncStatus() {
    const line = $('#syncStatus');
    if (line) line.textContent = syncStatusText();
  }

  function renderSyncCard() {
    if (!syncConf) {
      return `<section class="settings-card">
          <h3>${t('syncTitle')}</h3>
          <p>${t('syncHint')}</p>
          <div class="setting-row"><input class="setting-select" id="syncToken" type="password" autocomplete="off" spellcheck="false" placeholder="${safe(t('syncTokenLabel'))}" aria-label="${safe(t('syncTokenLabel'))}"></div>
          <div class="backup-actions"><button class="btn" data-action="sync-connect">${t('syncConnect')}</button></div>
        </section>`;
    }
    return `<section class="settings-card">
          <h3>${t('syncTitle')}</h3>
          <p>${t('syncOn')}</p>
          <p id="syncStatus" role="status">${safe(syncStatusText())}</p>
          <div class="backup-actions"><button class="btn" data-action="sync-now">${t('syncNow')}</button><button class="btn" data-action="sync-disconnect">${t('syncDisconnect')}</button></div>
        </section>`;
  }

  // ---------------------------------------------------------------------------
  // AI coach (chat panel)
  // ---------------------------------------------------------------------------
  // Sees what is on screen (current question with its answer and explanations, or the open topic sheet)
  // and the closest extracts of the AdminPrep data. Local first: on the PC, the adminprep-coach service
  // (gemma + web check, http://127.0.0.1:8004). Elsewhere (phone, PC off): Gemini called from the page
  // with the user's own key (stored on the device only). No web check there: Google Search grounding
  // has no free quota (429 on every key, 2026-12-21), so Gemini must flag what it is not sure of.

  const COACH_URL = 'http://127.0.0.1:8004';
  const GEMINI_KEY_STORE = 'adminprep_gemini_key_v1';
  const GEMINI_MODEL = 'gemini-flash-lite-latest';
  const IS_MOBILE = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const GEMINI_SYSTEM = `You are Andrey's Salesforce Platform Administrator certification coach, inside his study app AdminPrep.
- The "On screen" block is what he is looking at (question, options, correct answer, explanations). The "AdminPrep notes" block holds extracts from the app, checked against official Salesforce documentation: trust them first.
- You can see the correct answer, but NEVER reveal it unless Andrey explicitly asks for it ("donne-moi la réponse", "c'est laquelle ?", "give me the answer"). Do not hint it either: no eliminating options until only one is left, no "B is right" or "B is wrong".
- Until he asks, guide him: name the concept being tested, point to the constraint in the question that matters, ask him a question back. If he asks "explique B", explain what that feature does in Salesforce and how it relates to the scenario, without saying whether it is the correct option here.
- Once he has answered and the app has corrected it, you may say why his answer was right or wrong.
- Unless he asked for the answer: never write that an option is right, wrong, adapted or not, and never name the feature of the correct option as the thing to use. A hint points to the constraint in the question, not to the tool.
- When you explain an option, describe the feature in general, then send him back to the question. Never conclude whether it can or cannot meet this scenario's need ("it will not be able to...", "this lets you meet the request").
- "Choose 2" questions: a hint must not describe either correct option, even without naming it. Point to the two needs of the scenario in plain words.
- The "Topic sheet", "Glossary terms" and "Checked facts" parts of the notes are checked: use them before your memory and never contradict them.
- Never invent Salesforce features, limits, editions, licences or defaults. You cannot browse the web. If the answer is not in the context and you are not fully certain (a number, a limit, an edition or licence, a default, a recent feature), do not guess: start that part with the label "À vérifier :" when you answer in French, or "To check:" when you answer in English (one label only), give your best lead, and tell him to check help.salesforce.com.
- Answer in the language of his message (French by default), keep Salesforce feature names in English. Be short: 3 to 8 sentences or bullets.`;

  // pending: screenshots to send; queue: automatic questions (Why?, summary) waiting for the current answer
  const chat = { messages: [], busy: false, provider: '', index: null, lang: '', pending: [], queue: [] };

  const ICON_CHAT = `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>`;
  const ICON_CLOSE = `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
  const ICON_CLIP = `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>`;
  const ICON_THUMB_DOWN = `<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/></svg>`;
  const ICON_SEND = `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`;

  // --- What is on screen -----------------------------------------------------

  const letterList = value => selectedList(value).map(i => LETTERS[i]).join(', ');

  function describeQuestion(q, picked) {
    const lines = [loc(q.question)];
    q.options.forEach((o, i) => lines.push(`${LETTERS[i]}) ${loc(o)}`));
    lines.push(`Correct answer: ${letterList(q.answer)}`);
    if (picked !== undefined) lines.push(`Andrey's answer: ${letterList(picked) || 'none'}`);
    if (q.explanation) lines.push(`Explanation: ${loc(q.explanation)}`);
    const why = q.distractorExplanations?.[state.lang] || q.distractorExplanations?.en || [];
    why.forEach((text, i) => { if (text) lines.push(`Why ${LETTERS[i]} is wrong: ${text}`); });
    return lines.join('\n');
  }

  /** Short label of what the coach sees, and the full text sent to it. */
  function chatScreen() {
    if (page === 'quiz' && quiz) {
      if (!quiz.finished) {
        const q = quiz.questions[quiz.index];
        return {
          label: `${t('chatSeesQuestion')} ${quiz.index + 1}/${quiz.questions.length}`,
          text: `Quiz in progress (${quiz.mode}), question ${quiz.index + 1} of ${quiz.questions.length}:\n${describeQuestion(q, quiz.answers[quiz.index])}`,
          question: q,
        };
      }
      const missed = quiz.questions.map((q, i) => [q, quiz.answers[i]]).filter(([q, a]) => !answerIsCorrect(q, a));
      return {
        label: `${t('chatSeesResults')} (${missed.length})`,
        text: `Finished quiz results. Missed questions:\n\n${missed.slice(0, 8).map(([q, a], i) => `${i + 1}. ${describeQuestion(q, a)}`).join('\n\n')}`,
      };
    }
    if (page === 'lesson') {
      const topic = getTopic();
      if (topic) {
        const content = topic.content?.[state.lang] || topic.content?.en || {};
        const body = Object.entries(content).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(' ') : value}`).join('\n');
        return { label: `${t('chatSeesTopic')} ${topic.title}`, text: `Topic sheet "${topic.title}":\n${body}`.slice(0, 4000) };
      }
    }
    if (page === 'progress') return { label: t('progress'), text: studyProfile() };
    if (page === 'revision') {
      const items = (state.revisionItems || []).map(x => {
        if (isQuestionRef(x)) {
          const q = allQuestionBank().find(b => `question:${b.id}` === x);
          return q ? `Saved question: ${loc(q.question)}\nCorrect: ${selectedList(q.answer).map(i => loc(q.options[i])).join(' + ')}` : '';
        }
        const ref = parseRevisionRef(x);
        const topic = getTopic(ref.lessonId, ref.topicId);
        return topic ? `Saved sheet section: ${topic.title} (${ref.section})` : '';
      }).filter(Boolean);
      const flagged = flaggedQuestions().map(q => `Flagged "to review": ${loc(q.question)}`);
      return { label: t('revision'), text: [`Andrey's revision sheet (${items.length} items) and flagged questions:`, ...items, ...flagged].join('\n').slice(0, 6000) };
    }
    if (page === 'knowledge') {
      const domain = domains.find(d => d.id === knowledgeDomain);
      const name = domain ? loc(domain.name) : t('examMethod');
      const comps = DATA.comparisons.filter(c => itemDomain(c) === knowledgeDomain).map(c => `Comparison: ${loc(c.title)}`);
      const terms = DATA.glossary.filter(g => itemDomain(g) === knowledgeDomain).map(g => g.term);
      const search = glossaryQuery.trim() ? `Search typed: "${glossaryQuery.trim()}"\n` : '';
      return { label: `${t('knowledge')} | ${name}`, text: `${search}Knowledge base, domain "${name}":\n${comps.join('\n')}\nGlossary terms: ${terms.join(', ')}`.slice(0, 5000) };
    }
    return { label: t('chatSeesNothing'), text: studyProfile() };
  }

  /** Where Andrey stands: projection, weakest domains, most-missed Hard questions (sent on pages without a question). */
  function studyProfile() {
    const lines = [];
    const p = examProjection();
    if (p) {
      lines.push(`Exam projection: ${p.projected}% (range ${p.low}-${p.high}%, pass mark ${PASS_MARK}%). Hard questions seen: ${p.hardSeen}.`);
      lines.push('Domains, weakest first (accuracy, exam weight):');
      [...p.domains].sort((a, b) => a.accuracy - b.accuracy)
        .forEach(d => lines.push(`- ${loc(d.name)}: ${Math.round(d.accuracy * 100)}% (weight ${d.weight}%)`));
    }
    const hardIds = hardQuestionIds();
    const byQ = new Map(allQuestionBank().map(q => [q.id, q]));
    const missed = [...hardMissRows(getMockHistory(), hardIds).values()].sort((a, b) => b.count - a.count).slice(0, 8);
    if (missed.length) {
      lines.push('Most-missed Hard questions:');
      missed.forEach(({ item, count }) => {
        const q = byQ.get(item.id);
        if (q) lines.push(`- missed ${count}x | topic ${getTopic(q.lessonId, q.topicId)?.title || q.topicId} | ${loc(q.question)} | correct: ${selectedList(q.answer).map(i => loc(q.options[i])).join(' + ')}`);
      });
    }
    const wrong = (state.wrongQuestionIds || []).length;
    if (wrong) lines.push(`Questions currently in the "missed" list: ${wrong}. Revision sheet items: ${(state.revisionItems || []).length}. Flagged: ${(state.flaggedQuestionIds || []).length}.`);
    return lines.join('\n').slice(0, 6000);
  }

  // --- Search in the AdminPrep data ------------------------------------------

  const STOP_WORDS = new Set('the and for are but not you your with that this what which when how why can does est les des une que qui quoi pour pas sur dans par avec son ses aux mais plus est-ce comment pourquoi quel quelle quels quelles admin salesforce'.split(' '));
  const tokens = text => String(text || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9]+/).filter(w => w.length > 2 && !STOP_WORDS.has(w));

  /** Builds the search index once: glossary, comparisons, topic sheets and every question. */
  function chatIndex() {
    if (chat.index) return chat.index;
    const docs = [];
    const add = (search, show) => docs.push({ words: new Set(tokens(search)), show });
    (DATA.glossary || []).forEach(g => add(`${g.term} ${g.full || ''} ${(g.aliases || []).join(' ')} ${g.en} ${g.fr}`,
      () => `Glossary: ${g.term}${g.full ? ` (${g.full})` : ''}: ${g[state.lang] || g.en}`));
    (DATA.comparisons || []).forEach(c => add(`${c.title} ${JSON.stringify(c.rows?.en || [])}`,
      () => `Comparison "${c.title}": ${(c.columns?.en || []).join(' | ')}\n${(c.rows?.[state.lang] || c.rows?.en || []).map(r => r.join(' | ')).join('\n')}`));
    lessons.forEach(l => (l.topics || []).forEach(tp => add(`${tp.title} ${JSON.stringify(tp.content || {})}`,
      () => `Topic "${tp.title}": ${Object.values(tp.content?.[state.lang] || tp.content?.en || {}).flat().join(' ')}`)));
    [DATA.questions, DATA.mockQuestions, DATA.hardMockQuestions, DATA.toolDrill].forEach(list => (list || []).forEach(q => add(
      `${q.question?.en} ${q.question?.fr} ${JSON.stringify(q.explanation || '')}`,
      () => `Practice question: ${loc(q.question)}\nCorrect: ${selectedList(q.answer).map(i => loc(q.options[i])).join(' + ')}\nWhy: ${loc(q.explanation)}`)));
    const df = new Map();
    docs.forEach(d => d.words.forEach(w => df.set(w, (df.get(w) || 0) + 1)));
    chat.index = { docs, df };
    return chat.index;
  }

  function chatSources(query, max = 5, maxChars = 4000) {
    const { docs, df } = chatIndex();
    const words = [...new Set(tokens(query))];
    if (!words.length) return '';
    const scored = docs.map(d => ({ d, score: words.reduce((s, w) => s + (d.words.has(w) ? Math.log(docs.length / df.get(w)) : 0), 0) }))
      .filter(x => x.score > 2).sort((a, b) => b.score - a.score).slice(0, max);
    let out = '';
    for (const { d } of scored) {
      const text = d.show().slice(0, 900);
      if (out.length + text.length > maxChars) break;
      out += `${text}\n\n`;
    }
    return out.trim();
  }

  // --- Calling the models ----------------------------------------------------

  async function localCoachUp() {
    if (IS_MOBILE) return false; // 127.0.0.1 is the phone itself
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 1500);
      const res = await fetch(`${COACH_URL}/health`, { signal: controller.signal, cache: 'no-store' });
      clearTimeout(timer);
      return res.ok;
    } catch {
      return false;
    }
  }

  async function askLocal(payload) {
    const res = await fetch(`${COACH_URL}/chat`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Error(data.error || `HTTP ${res.status}`);
    const model = data.model === 'local-salesforce' ? 'gemma' : data.model;
    return { id: data.id, text: data.answer, links: (data.web || []).map(url => ({ url, title: url })), meta: `${model} | ${data.seconds} s` };
  }

  async function askGemini(payload) {
    const key = localStorage.getItem(GEMINI_KEY_STORE);
    const system = `${GEMINI_SYSTEM}\n\n--- On screen ---\n${payload.context || '(nothing specific)'}\n\n--- AdminPrep notes ---\n${payload.sources || '(none found)'}`;
    const contents = payload.messages.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }));
    (payload.images || []).forEach(url => {
      const [head, data] = url.split(',');
      contents.at(-1).parts.push({ inline_data: { mime_type: head.slice(5, head.indexOf(';')), data } });
    });
    const started = Date.now();
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ system_instruction: { parts: [{ text: system }] }, contents }),
    });
    if (!res.ok) throw Error(`Gemini HTTP ${res.status}`);
    const data = await res.json();
    const candidate = data.candidates?.[0];
    const text = (candidate?.content?.parts || []).map(p => p.text || '').join('').trim();
    if (!text) throw Error('Gemini: empty answer');
    return { text, links: [], meta: `Gemini | ${Math.round((Date.now() - started) / 100) / 10} s | ${t('chatNotWebChecked')}` };
  }

  /** screenOverride: what the coach sees instead of the open page (a "Why?" from a list, the session summary). */
  async function sendChat(question, screenOverride = null) {
    if (chat.busy && screenOverride) {
      chat.queue.push([question, screenOverride]);
      return;
    }
    const images = chat.pending;
    const text = String(question || '').trim() || (images.length ? t('chatImageOnly') : '');
    if (!text || chat.busy) return;
    chat.pending = [];
    renderChatPending();
    chat.messages.push({ role: 'user', content: text, images });
    chat.busy = true;
    renderChatMessages();
    const screen = screenOverride || chatScreen();
    const payload = {
      lang: state.lang,
      screen: screen.label,
      images,
      messages: chat.messages.filter(m => m.role !== 'error').slice(-8).map(({ role, content }) => ({ role, content })),
      context: screen.text,
      // Checked material first (topic sheet, glossary terms, facts), then the keyword extracts.
      sources: [window.AdminPrepGrounding ? window.AdminPrepGrounding(DATA, screen.question || null, state.lang) : '',
        chatSources(`${text} ${screen.text.slice(0, 600)}`)].filter(Boolean).join('\n\n'),
    };
    try {
      let reply;
      if (await localCoachUp()) {
        chat.provider = 'local';
        renderChatMessages();
        reply = await askLocal(payload);
      } else if (localStorage.getItem(GEMINI_KEY_STORE)) {
        chat.provider = 'gemini';
        renderChatMessages();
        reply = await askGemini(payload);
      } else {
        chat.provider = '';
        throw Error(t('chatNone'));
      }
      chat.messages.push({ role: 'assistant', id: reply.id, content: reply.text, links: reply.links, meta: reply.meta });
    } catch (error) {
      chat.messages.push({ role: 'error', content: `${t('chatError')} ${error?.message || ''}` });
    } finally {
      chat.busy = false;
      renderChatMessages();
      const next = chat.queue.shift();
      if (next) sendChat(...next);
    }
  }

  // --- Panel -----------------------------------------------------------------

  /** Small Markdown subset (bold, code, bullets, links, [n] citations) on escaped text. */
  function chatMarkdown(text, links = []) {
    const inline = line => line
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/(https?:\/\/[^\s<)]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
      .replace(/\[(\d+)\]/g, (m, n) => (links[n - 1] ? `<a href="${safe(links[n - 1].url)}" target="_blank" rel="noopener">[${n}]</a>` : m));
    let html = '';
    let inList = false;
    safe(text).split('\n').forEach(raw => {
      const bullet = raw.match(/^\s*(?:[-*•]|\d+\.)\s+(.*)$/);
      if (bullet) {
        if (!inList) { html += '<ul>'; inList = true; }
        html += `<li>${inline(bullet[1])}</li>`;
        return;
      }
      if (inList) { html += '</ul>'; inList = false; }
      if (raw.trim()) html += `<p>${inline(raw)}</p>`;
    });
    return html + (inList ? '</ul>' : '');
  }

  function renderChatMessages() {
    const box = $('#chatMessages');
    if (!box) return;
    const providerName = chat.provider === 'gemini' ? 'Gemini' : 'gemma';
    const items = chat.messages.map((m, i) => {
      if (m.role === 'user') return `<div class="chat-msg chat-user">${(m.images || []).map(u => `<img class="chat-thumb" src="${u}" alt="">`).join('')}${safe(m.content)}</div>`;
      if (m.role === 'error') return `<div class="chat-msg chat-error">${safe(m.content)}</div>`;
      const links = m.links?.length
        ? `<ol class="chat-links">${m.links.map(l => `<li><a href="${safe(l.url)}" target="_blank" rel="noopener">${safe(l.title)}</a></li>`).join('')}</ol>` : '';
      const web = m.links?.length ? ` | ${t('chatWebChecked')}` : '';
      // Thumbs down: only for answers of the local coach (logged on the PC for the weekly review).
      const flag = m.id ? (m.flagged ? ` | ${t('chatFlagged')}` : ` <button class="chat-flag" data-action="chat-flag" data-index="${i}" title="${safe(t('chatFlag'))}" aria-label="${safe(t('chatFlag'))}">${ICON_THUMB_DOWN}</button>`) : '';
      return `<div class="chat-msg chat-bot">${chatMarkdown(m.content, m.links)}${links}<small>${safe(m.meta || '')}${web}${flag}</small></div>`;
    }).join('');
    const empty = !chat.messages.length
      ? `<div class="chat-empty"><p>${t('chatIntro')}</p>${['chatSuggest1', 'chatSuggest2', 'chatSuggest3'].map(k => `<button class="btn btn-sm" data-action="chat-suggest" data-text="${safe(t(k))}">${t(k)}</button>`).join('')}</div>` : '';
    const busy = chat.busy ? `<div class="chat-msg chat-bot chat-busy">${t('chatThinking')}${chat.provider ? ` (${providerName})` : ''}</div>` : '';
    box.innerHTML = empty + items + busy;
    box.scrollTop = box.scrollHeight;
    const send = $('#chatSend');
    if (send) send.disabled = chat.busy;
  }

  /** Keeps the "Sees: ..." line in step with the page (called after every render). */
  function updateChatScreenLine() {
    const line = $('#chatScreen');
    if (line) line.textContent = `${t('chatSees')} ${chatScreen().label}`;
  }

  function renderChatShell() {
    let fab = $('#chatFab');
    if (!fab) {
      fab = document.createElement('button');
      fab.id = 'chatFab';
      fab.className = 'chat-fab';
      fab.dataset.action = 'chat-toggle';
      document.body.append(fab);
      const panel = document.createElement('aside');
      panel.id = 'chatPanel';
      panel.className = 'chat-panel hidden';
      document.body.append(panel);
    }
    fab.innerHTML = ICON_CHAT;
    fab.setAttribute('aria-label', t('chatOpen'));
    fab.title = t('chatOpen');
    const panel = $('#chatPanel');
    panel.setAttribute('aria-label', t('chatTitle'));
    panel.innerHTML = `
      <header class="chat-head">
        <div><strong>${t('chatTitle')}</strong><small id="chatScreen"></small></div>
        <button class="chat-icon-btn" data-action="chat-clear" title="${safe(t('chatClear'))}">${safe(t('chatClear'))}</button>
        <button class="chat-icon-btn" data-action="chat-toggle" aria-label="${safe(t('chatClose'))}">${ICON_CLOSE}</button>
      </header>
      <div class="chat-messages" id="chatMessages" aria-live="polite"></div>
      <div class="chat-pending" id="chatPending"></div>
      <form class="chat-form" id="chatForm">
        <label class="chat-icon-btn chat-attach" title="${safe(t('chatAttach'))}">${ICON_CLIP}<input type="file" id="chatFile" accept="image/*" multiple hidden></label>
        <textarea id="chatInput" rows="2" placeholder="${safe(t('chatPlaceholder'))}" aria-label="${safe(t('chatPlaceholder'))}"></textarea>
        <button class="btn btn-primary" id="chatSend" type="submit" aria-label="${safe(t('chatSend'))}">${ICON_SEND}</button>
      </form>`;
    renderChatMessages();
    renderChatPending();
    updateChatScreenLine();
  }

  /** Screenshot shrunk to 1600 px max (JPEG): enough to read, small enough to send. */
  function shrinkImage(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        const scale = Math.min(1, 1600 / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = reject;
      img.src = url;
    });
  }

  async function addChatImages(files) {
    for (const file of [...files].filter(f => f.type.startsWith('image/'))) {
      if (chat.pending.length >= 3) { toast(t('chatImageMax')); break; }
      try { chat.pending.push(await shrinkImage(file)); } catch { toast(t('chatImageError')); }
    }
    renderChatPending();
  }

  function renderChatPending() {
    const box = $('#chatPending');
    if (!box) return;
    box.innerHTML = chat.pending.map((u, i) => `<span class="chat-pending-item"><img src="${u}" alt=""><button type="button" data-action="chat-unattach" data-index="${i}" aria-label="${safe(t('chatRemoveImage'))}">${ICON_CLOSE}</button></span>`).join('');
    box.classList.toggle('hidden', !chat.pending.length);
  }

  async function flagChatAnswer(index) {
    const m = chat.messages[index];
    if (!m?.id || m.flagged) return;
    try {
      await fetch(`${COACH_URL}/feedback`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: m.id }) });
      m.flagged = true;
      renderChatMessages();
      toast(t('chatFlagThanks'));
    } catch {
      toast(t('chatError'));
    }
  }

  function openChat() {
    if ($('#chatPanel')?.classList.contains('hidden')) toggleChat();
  }

  function toggleChat() {
    const panel = $('#chatPanel');
    panel.classList.toggle('hidden');
    document.body.classList.toggle('chat-open', !panel.classList.contains('hidden'));
    if (!panel.classList.contains('hidden')) {
      updateChatScreenLine();
      $('#chatInput')?.focus();
    }
  }

  function renderAiCard() {
    const hasKey = !!localStorage.getItem(GEMINI_KEY_STORE);
    return `<section class="settings-card">
          <h3>${t('aiTitle')}</h3>
          <p>${t('aiHint')}</p>
          <p id="aiLocalStatus">${t('aiLocalChecking')}</p>
          ${hasKey
    ? `<p>${t('aiGeminiSet')}</p><div class="backup-actions"><button class="btn" data-action="ai-key-clear">${t('aiGeminiClear')}</button></div>`
    : `<div class="setting-row"><input class="setting-select" id="aiGeminiKey" type="password" autocomplete="off" spellcheck="false" placeholder="${safe(t('aiGeminiLabel'))}" aria-label="${safe(t('aiGeminiLabel'))}"></div>
          <div class="backup-actions"><button class="btn" data-action="ai-key-save">${t('aiGeminiSave')}</button></div>`}
        </section>`;
  }

  /** Fills the local-coach status line of the settings card. */
  async function refreshAiStatus() {
    const line = $('#aiLocalStatus');
    if (!line) return;
    const up = await localCoachUp();
    if ($('#aiLocalStatus')) $('#aiLocalStatus').textContent = t(up ? 'aiLocalOn' : 'aiLocalOff');
  }

  function renderSettings() {
    const option = (value, label, current) => `<option value="${value}" ${current === value ? 'selected' : ''}>${label}</option>`;
    return `${heading(t('settingsEyebrow'), t('settings'))}
      <div class="grid settings-grid">
        <section class="settings-card">
          <h3>${t('lang')}</h3>
          <div class="setting-row"><strong>${t('lang')}</strong><select class="setting-select" id="settingsLanguage">${option('fr', 'Français', state.lang)}${option('en', 'English', state.lang)}</select></div>
          <div class="setting-row"><strong>${t('theme')}</strong><select class="setting-select" id="settingsTheme">${option('light', t('light'), state.theme)}${option('dark', t('dark'), state.theme)}</select></div>
        </section>
        <section class="settings-card">
          <h3>${t('backupTitle')}</h3>
          <p>${t('local')}</p>
          <p>${t('backupSyncHint')}</p>
          <div class="backup-actions"><button class="btn" data-action="export">${t('export')}</button><button class="btn" data-action="import">${t('import')}</button><button class="btn" data-action="reset">${t('reset')}</button></div>
        </section>
        ${renderSyncCard()}
        ${renderAiCard()}
      </div>`;
  }

  // ---------------------------------------------------------------------------
  // Events
  // ---------------------------------------------------------------------------

  /** Click handlers, keyed by data-action. */
  const actions = {
    'open-lesson': el => openLesson(el.dataset.lesson),
    'continue-topic': () => openLesson(state.lastLessonId, state.lastTopicId),
    'select-topic': el => openLesson(lessonId, el.dataset.topic),

    'start-quiz': () => startQuiz('lesson', DATA.questions),
    'start-topic-quiz': el => {
      const qs = DATA.questions.filter(q => q.topicId === el.dataset.topic);
      if (qs.length) startQuiz('topic', qs, el.dataset.topic);
      else toast(t('noQuestions'));
    },
    'old-topics-start': () => {
      const pool = oldTopicHardQuestions();
      if (pool.length) startQuiz('oldTopics', shuffleList(pool).slice(0, OLD_CHECK_SIZE));
    },
    'wrong-start': () => startFlow('wrongFlow'),
    'flow-finish': finishFlow,
    'coach-start': startCoachSession,
    'ask-why': () => askWhy(quiz.questions[quiz.index], quiz.answers[quiz.index]),
    'ask-why-item': el => {
      const row = hardMissRows(getMockHistory(), hardQuestionIds()).get(el.dataset.id);
      // The saved copy has no sheet link: take it from the bank, so the coach gets the topic sheet.
      const bank = allQuestionBank().find(q => q.id === el.dataset.id);
      if (row) askWhy({ ...reviewItemToQuestion(row.item), lessonId: bank?.lessonId, topicId: bank?.topicId }, row.item.selected);
    },
    'flagged-start': () => {
      if (flaggedQuestions().length) startQuiz('flagged', flaggedQuestions());
    },
    'remove-flagged': el => {
      state.flaggedQuestionIds = (state.flaggedQuestionIds || []).filter(id => id !== el.dataset.id);
      save();
      render();
    },

    answer: el => setAnswer(Number(el.dataset.index)),
    'next-question': () => {
      if (quiz.flow) {
        flowNext();
        if (!quiz.finished) render();
      } else if (quiz.index < quiz.questions.length - 1) {
        quiz.index++;
        render();
      } else {
        finishRegular();
      }
    },
    retry: () => {
      if (quiz.flow) startFlow(quiz.mode);
      else if (quiz.mode === 'mock') startMock(quiz.seriesNo);
      else if (quiz.mode === 'diagnostic') startDiagnostic();
      else if (quiz.mode === 'tools') startToolDrill();
      else if (quiz.mode === 'coach') startCoachSession();
      else startQuiz(quiz.mode, quiz.questions, quiz.topicId);
    },
    'diagnostic-start': startDiagnostic,
    'resume-quiz': resumeQuiz,
    'discard-quiz': () => {
      if (!confirm(t('discardQuizConfirm'))) return;
      const open = quiz && !quiz.finished ? quiz : savedQuiz();
      if (open?.flow) flushFlow(open); // answers already given in a flow still count
      clearQuizProgress();
      if (quiz && !quiz.finished) {
        clearInterval(mockTimer);
        quiz = null;
      }
      render();
    },
    'tools-start': startToolDrill,
    'open-topic': el => openLesson(el.dataset.lesson, el.dataset.topic),
    'return-topic': () => openLesson(quiz.questions[0].lessonId, quiz.topicId),
    'next-topic': () => {
      const next = nextTopic(quiz.questions[0].lessonId, quiz.topicId);
      if (next) openLesson(next.lessonId, next.topicId);
    },

    'start-mock': () => startMock(Number($('input[name=mockSeries]:checked')?.value)),
    'kb-domain': el => {
      knowledgeDomain = el.dataset.domain;
      glossaryQuery = '';
      render();
    },
    'open-domain': el => {
      knowledgeDomain = el.dataset.domain;
      glossaryQuery = '';
      setPage('knowledge');
    },
    'result-tab': el => {
      resultTab = el.dataset.tab;
      render();
    },
    'practice-tab': el => {
      practiceTab = el.dataset.tab;
      render();
    },
    'mock-goto': el => {
      quiz.index = Number(el.dataset.index);
      render();
    },
    'mock-next': () => {
      quiz.index = Math.min(MOCK_SIZE - 1, quiz.index + 1);
      render();
    },
    'mock-prev': () => {
      quiz.index = Math.max(0, quiz.index - 1);
      render();
    },
    'mock-flag': () => {
      const i = quiz.index;
      const ids = new Set(state.flaggedQuestionIds || []);
      if (quiz.flagged.includes(i)) {
        quiz.flagged = quiz.flagged.filter(x => x !== i);
        ids.delete(quiz.questions[i].id);
      } else {
        quiz.flagged = [...quiz.flagged, i];
        ids.add(quiz.questions[i].id);
      }
      state.flaggedQuestionIds = [...ids];
      save();
      render();
    },
    'submit-mock': () => {
      const unanswered = quiz.questions.filter((q, i) => !answerIsComplete(q, quiz.answers[i])).length;
      const message = state.lang === 'fr' ? `Il reste ${unanswered} questions sans réponse. Terminer ?` : `${unanswered} unanswered. Submit?`;
      if (unanswered && !confirm(message)) return;
      finishMock();
    },

    'add-revision': el => addRevisionItem(`${el.dataset.lid}:${el.dataset.tid}:${el.dataset.section}`),
    'add-question-revision': el => addRevisionItem(`question:${el.dataset.id}`),
    'remove-revision': el => {
      const id = el.dataset.id;
      state.revisionItems = (state.revisionItems || []).filter(x => (isQuestionRef(x) ? x !== id : revisionRefKey(x) !== id));
      save();
      render();
    },

    'reveal-scenario': el => {
      revealedScenarios.add(el.dataset.scenario);
      render();
    },
    'hide-scenario': el => {
      revealedScenarios.delete(el.dataset.scenario);
      render();
    },

    export: exportBackup,
    import: () => $('#importFile').click(),
    'chat-toggle': toggleChat,
    'chat-open': openChat,
    'chat-suggest': el => sendChat(el.dataset.text),
    'chat-flag': el => flagChatAnswer(Number(el.dataset.index)),
    'chat-unattach': el => {
      chat.pending.splice(Number(el.dataset.index), 1);
      renderChatPending();
    },
    'chat-clear': () => {
      chat.messages = [];
      chat.queue = [];
      renderChatMessages();
    },
    'ai-key-save': () => {
      const key = ($('#aiGeminiKey')?.value || '').trim();
      if (!key) return;
      localStorage.setItem(GEMINI_KEY_STORE, key);
      toast(t('aiGeminiSaved'));
      render();
    },
    'ai-key-clear': () => {
      localStorage.removeItem(GEMINI_KEY_STORE);
      render();
    },
    'sync-connect': connectSync,
    'sync-now': () => runSync(),
    'sync-disconnect': () => {
      if (!confirm(t('syncDisconnectConfirm'))) return;
      syncConf = null;
      syncStatus = 'off';
      saveSyncConf();
      render();
    },
    reset: () => {
      if (confirm(t('resetConfirm'))) {
        // resetAt: the sync then drops older attempts on the other devices too.
        state = { ...defaults, resetAt: new Date().toISOString() };
        save();
        render();
      }
    },

    'search-topic': el => {
      $('#searchResults').classList.add('hidden');
      $('#globalSearch').value = '';
      openLesson(el.dataset.lesson, el.dataset.topic);
    },
  };

  document.addEventListener('click', e => {
    const actionEl = e.target.closest('[data-action]');
    const navEl = e.target.closest('[data-page]');
    if (navEl && !actionEl) {
      setPage(navEl.dataset.page);
      return;
    }
    if (!actionEl) return;
    actions[actionEl.dataset.action]?.(actionEl);
  });

  document.addEventListener('change', e => {
    const el = e.target;
    if (el.matches('[data-status-for]')) {
      setStatus(el.dataset.statusFor, el.value);
      render();
    }
    if (el.id === 'settingsLanguage') {
      state.lang = el.value;
      save();
      render();
    }
    if (el.id === 'settingsTheme') {
      state.theme = el.value;
      save();
      render();
    }
    if (el.name === 'mockSeries') {
      // Update the series details without a full re-render.
      $$('.mock-series-choice').forEach(label => label.classList.toggle('is-selected', $('input', label).checked));
      const panel = $('#mockSeriesDetails');
      if (panel) panel.innerHTML = renderMockSeriesDetails(Number(el.value));
    }
  });

  function renderSearchResults() {
    const results = $('#searchResults');
    if (!searchValue.trim()) {
      results.classList.add('hidden');
      return;
    }
    const query = searchValue.toLowerCase();
    const found = topics().filter(x => `${x.title} ${loc(x.summary)}`.toLowerCase().includes(query)).slice(0, 8);
    results.innerHTML = found.map(x => `<div class="search-result" data-action="search-topic" data-lesson="${x.lessonId}" data-topic="${x.id}"><div class="search-result-icon">⌕</div><div><strong>${safe(x.title)}</strong><small>${safe(x.lessonTitle)}</small></div></div>`).join('')
      || `<div class="search-result">${t('empty')}</div>`;
    results.classList.remove('hidden');
  }

  document.addEventListener('input', e => {
    if (e.target.id === 'glossarySearch') {
      // Re-render, then restore focus and caret in the new input.
      const pos = e.target.selectionStart;
      glossaryQuery = e.target.value;
      render();
      const input = $('#glossarySearch');
      input.focus();
      input.setSelectionRange(pos, pos);
    }
    if (e.target.matches('.scenario-input')) {
      scenarioDrafts[e.target.dataset.scenario] = e.target.value;
    }
    if (e.target.id === 'globalSearch') {
      searchValue = e.target.value;
      renderSearchResults();
    }
  });

  $('#languageToggle').addEventListener('click', () => {
    state.lang = state.lang === 'fr' ? 'en' : 'fr';
    save();
    render();
  });
  $('#themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    save();
    render();
  });
  $('#mobileMenu').addEventListener('click', () => $('#sidebar').classList.toggle('open'));
  $('#importFile').addEventListener('change', e => {
    if (e.target.files?.[0]) importBackup(e.target.files[0]);
    e.target.value = '';
  });

  // Glossary bubble: mouse hover and keyboard focus.
  document.addEventListener('mouseover', e => {
    const term = e.target.closest?.('.term');
    if (term) showTermTip(term);
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest?.('.term')) hideTermTip();
  });
  document.addEventListener('focusin', e => {
    if (e.target.matches?.('.term')) showTermTip(e.target);
  });
  document.addEventListener('focusout', e => {
    if (e.target.matches?.('.term')) hideTermTip();
  });
  window.addEventListener('scroll', hideTermTip, true);

  // Chat: screenshots pasted in the message box or picked with the paperclip.
  document.addEventListener('paste', e => {
    if (e.target.id !== 'chatInput') return;
    const files = [...(e.clipboardData?.items || [])].filter(x => x.type.startsWith('image/')).map(x => x.getAsFile()).filter(Boolean);
    if (!files.length) return;
    e.preventDefault();
    addChatImages(files);
  });
  document.addEventListener('change', e => {
    if (e.target.id !== 'chatFile') return;
    addChatImages(e.target.files);
    e.target.value = '';
  });

  // Chat: Enter sends, Shift+Enter adds a line.
  document.addEventListener('submit', e => {
    if (e.target.id !== 'chatForm') return;
    e.preventDefault();
    const input = $('#chatInput');
    sendChat(input.value);
    input.value = '';
  });

  document.addEventListener('keydown', e => {
    if (e.target.id === 'chatInput' && e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      $('#chatForm').requestSubmit();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      $('#globalSearch').focus();
    }
  });

  // ---------------------------------------------------------------------------
  // Render loop and boot
  // ---------------------------------------------------------------------------

  const PAGES = {
    dashboard: renderDashboard,
    lesson: renderLesson,
    practice: renderPractice,
    quiz: renderQuiz,
    knowledge: renderKnowledge,
    revision: renderRevision,
    progress: renderProgress,
    settings: renderSettings,
  };

  /** Updates static shell labels (sidebar, topbar, footer) for the current language. */
  const SVG_ATTRS = 'aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const ICON_MOON = `<svg ${SVG_ATTRS} class="lucide lucide-moon"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>`;
  const ICON_SUN = `<svg ${SVG_ATTRS} class="lucide lucide-sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
  const IS_MAC = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  function renderShell() {
    document.body.dataset.theme = state.theme;
    // Shows the theme the button switches to: sun in dark mode, moon in light mode.
    $('#themeToggle').innerHTML = state.theme === 'dark' ? ICON_SUN : ICON_MOON;
    $('.global-search kbd').textContent = IS_MAC ? '⌘ K' : 'Ctrl K';
    $('#languageLabel').textContent = state.lang === 'fr' ? 'EN' : 'FR';
    $('#breadcrumbCurrent').textContent = title();
    for (const route of ['dashboard', 'practice', 'knowledge', 'revision', 'progress', 'settings']) {
      const label = $(`[data-page="${route}"] span`);
      if (label) label.textContent = t(route);
    }
    $$('[data-i18n="workspace"]').forEach(el => { el.textContent = t('workspace'); });
    const tip = $('[data-i18n="studyTipTitle"]');
    const tipBody = $('[data-i18n="studyTip"]');
    if (tip) tip.textContent = t('studyTipTitle');
    if (tipBody) tipBody.textContent = t('studyTip');
    const search = $('#globalSearch');
    if (search) search.placeholder = t('search');
    const footer = $('[data-i18n="footerLocal"]');
    if (footer) footer.textContent = t('local');
    if (chat.lang !== state.lang) {
      chat.lang = state.lang;
      renderChatShell();
    }
  }

  function render() {
    hideTermTip();
    renderShell();
    const html = (PAGES[page] || renderSettings)();
    $('#pageContent').innerHTML = (page === 'dashboard' || page === 'practice' ? resumeCard() : '') + html;
    if (page === 'quiz') saveQuizProgress();
    const count = $('#revisionSheetCount');
    if (count) {
      count.textContent = (state.revisionItems || []).length;
      count.classList.toggle('hidden', !state.revisionItems?.length);
    }
    updateChatScreenLine();
    if (page === 'settings') refreshAiStatus();
  }

  // Installed app (PWA): offline cache. Skipped when the app is opened as a local file.
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  // Last save of the quiz in progress (and of the mock clock) when the tab is hidden or closed.
  // Sync: pull again when the app comes back to the foreground, push pending changes when it leaves.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      saveQuizProgress();
      if (syncTimer) runSync();
    } else {
      runSync();
    }
  });
  window.addEventListener('online', () => runSync());
  window.addEventListener('pagehide', saveQuizProgress);

  const START_PAGES = ['dashboard', 'practice', 'knowledge', 'revision', 'progress', 'settings'];
  setPage(START_PAGES.includes(state.lastPage) ? state.lastPage : 'dashboard');
  runSync();
})();
