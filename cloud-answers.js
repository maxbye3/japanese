(() => {
  const key = 'japanese-cloud-answer-outbox-v1';
  let memory = {};
  let storageError = false;
  function pending() {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch { storageError = true; }
    for (const [id, record] of Object.entries(saved)) {
      if (!memory[id] || record.updatedAt > memory[id].updatedAt) memory[id] = record;
    }
    return Object.values(memory);
  }
  function persist() {
    try { localStorage.setItem(key, JSON.stringify(memory)); storageError = false; } catch { storageError = true; }
    window.dispatchEvent(new Event('japanese:cloud-answers'));
  }
  window.JapaneseCloud = {
    pending,
    get storageError() { return storageError; },
    record(category, item, answer, correct) {
      if (!item || !answer || (!correct && !answer.cloudAttemptId)) return;
      pending();
      answer.cloudAttemptId ||= Date.now().toString(36) + Math.random().toString(36).slice(2);
      const updatedAt = new Date().toISOString();
      const record = {
        category, id: String(item.id), attemptId: answer.cloudAttemptId,
        japanese: item.kana || item.japanese || item.text,
        meaning: item.english || item.meaning,
        reading: item.reading || item.kana || '',
        givenAnswer: answer.givenAnswer ?? answer.translation ?? '',
        correct: Boolean(correct), assisted: Boolean(answer.assisted),
        answeredAt: answer.cloudAnsweredAt ||= updatedAt, updatedAt,
        revision: Date.now().toString(36) + Math.random().toString(36).slice(2),
      };
      memory[category + ':' + record.id] = record;
      persist();
    },
    acknowledge(record) {
      pending();
      const id = record.category + ':' + record.id;
      if (memory[id]?.revision === record.revision) delete memory[id];
      persist();
    },
  };
  window.addEventListener('storage', event => {
    if (event.key === key) {
      // The outbox is shared by tabs; acknowledged records should disappear here too.
      memory = {};
      pending();
      window.dispatchEvent(new Event('japanese:cloud-answers'));
    }
  });
})();
