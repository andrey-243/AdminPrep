// AdminPrep coach grounding: checked material sent to the AI coach with a question.
// Shared by the page (window.AdminPrepGrounding) and the coach bench (Node: require).
// For the question on screen: its topic sheet in full and the glossary terms it uses; always: the checked facts.
(function (root) {
  const SKIP = new Set(['scenario', 'layers']);

  function topicOf(data, q) {
    for (const lesson of data.lessons || []) {
      const topic = (lesson.topics || []).find(t => t.id === q.topicId);
      if (topic) return topic;
    }
    return null;
  }

  function topicSheet(data, q, lang) {
    const topic = q && q.topicId ? topicOf(data, q) : null;
    if (!topic) return '';
    const content = (topic.content && (topic.content[lang] || topic.content.en)) || {};
    const body = Object.entries(content)
      .filter(([key, value]) => !SKIP.has(key) && (typeof value === 'string' || Array.isArray(value)))
      .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(' ') : value}`)
      .join('\n');
    return `Topic sheet of this question, "${topic.title}" (checked):\n${body}`;
  }

  function glossaryTerms(data, q, lang, max = 12) {
    if (!q) return '';
    const text = ` ${[q.question, ...(q.options || [])].map(x => `${x.en || ''} ${x.fr || ''}`).join(' ')} `.toLowerCase();
    const has = name => {
      const n = String(name || '').trim().toLowerCase();
      if (n.length < 3) return false;
      const escaped = n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(text);
    };
    const found = (data.glossary || []).filter(g => [g.term, g.full, ...(g.aliases || [])].some(has)).slice(0, max);
    if (!found.length) return '';
    return `Glossary terms used in this question:\n${found.map(g => `- ${g.term}${g.full ? ` (${g.full})` : ''}: ${g[lang] || g.en}`).join('\n')}`;
  }

  function checkedFacts(data) {
    const facts = data.coachFacts || [];
    return facts.length ? `Checked facts (trust them before memory or a web search):\n${facts.map(f => `- ${f}`).join('\n')}` : '';
  }

  /** q: the question on screen (or null), lang: 'fr' | 'en'. */
  function grounding(data, q, lang) {
    return [topicSheet(data, q, lang), glossaryTerms(data, q, lang), checkedFacts(data)].filter(Boolean).join('\n\n');
  }

  root.AdminPrepGrounding = grounding;
  if (typeof module !== 'undefined') module.exports = grounding;
})(typeof window !== 'undefined' ? window : globalThis);
