export function escapeHtml(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value).replace(/[&<>"']/g, character => entities[character]);
}

export function renderTranslation(text) {
  return escapeHtml(text).replace(/\*\*(.+?)\*\*/g, '<strong class="term">$1</strong>');
}

export function translationButton(id, label) {
  return `<button type="button" class="translation-button" data-show-translation aria-controls="${id}" aria-expanded="false" aria-label="显示${label}译文" data-label="${label}" title="显示${label}译文"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5h11M7.5 3v2M4 8c1 3 4 6 7 8M11 5c-1 5-4 8-8 11M12 21l4.5-11L21 21m-7.4-4h5.8"/></svg></button>`;
}

export function toggleTranslation(button) {
  const translation = document.getElementById(button.getAttribute('aria-controls'));
  translation.hidden = !translation.hidden;
  button.setAttribute('aria-expanded', String(!translation.hidden));
  const label = (translation.hidden ? '显示' : '收起') + button.dataset.label + '译文';
  button.setAttribute('aria-label', label);
  button.title = label;
}

export function renderSentence({ article, sentence, index, base, playing = false, current = false }) {
  const ranges = article.sentenceTerms[index];
  let french = '';
  let cursor = 0;
  for (const { start, end, bold, target } of ranges) {
    french += escapeHtml(sentence.slice(cursor, start));
    let term = escapeHtml(sentence.slice(start, end));
    if (bold) term = `<strong class="term">${term}</strong>`;
    if (target) {
      const title = escapeHtml(target.title);
      term = `<a class="related-term" href="${base}/article/${target.id}/#sentence-${target.index + 1}" title="再读一次 · ${title}">${term}<span class="sr-only">（再读一次 · ${title}）</span></a>`;
    }
    french += term;
    cursor = end;
  }
  french += escapeHtml(sentence.slice(cursor));
  const number = index + 1;
  const translationId = 'translation-' + number;
  return `<div class="sentence${current ? ' current' : ''}" id="sentence-${number}" tabindex="-1">
    <button type="button" class="sentence-play" data-sentence="${index}" aria-label="播放或暂停第 ${number} 句" aria-pressed="${playing && current}">▶</button>
    <span class="sentence-fr" lang="fr">${french}</span>
    ${translationButton(translationId, '第 ' + number + ' 句')}
    <div class="sentence-zh" id="${translationId}" hidden>${renderTranslation(article.sentenceTranslations[index])}</div>
  </div>`;
}

export const readerScript = [
  escapeHtml, renderTranslation, translationButton, toggleTranslation, renderSentence,
].map(fn => fn.toString()).join('\n');

export function renderCoverPhoto(article, base) {
  const { cover } = article;
  if (!cover) return '';

  const license = cover.licenseUrl
    ? `<a href="${escapeHtml(cover.licenseUrl)}">${escapeHtml(cover.license)}</a>`
    : escapeHtml(cover.license);
  return `<figure class="cover-photo">
    <img src="${base}/images/${escapeHtml(article.id)}-hero.webp" alt="${escapeHtml(cover.alt)}" width="${cover.width}" height="${cover.height}" fetchpriority="high">
    <figcaption><a href="${escapeHtml(cover.source)}" title="${escapeHtml(cover.title)}">${escapeHtml(cover.author)}</a> · ${license} · 缩放与格式转换</figcaption>
  </figure>`;
}

export function renderStudyMaterials(article) {
  const french = text => `<span lang="fr">${escapeHtml(text)}</span>`;
  const vocabulary = (article.vocabulary || []).map(item =>
    `<li><strong>${french(item.fr)}</strong> · ${escapeHtml(item.pos)} · ${french(item.definition)} · ${escapeHtml(item.zh)}</li>`);
  const expressions = (article.expressions || []).map(item =>
    `<li><strong>${french(item.fr)}</strong> · ${escapeHtml(item.zh)}<br>${french(item.example)}</li>`);
  const grammar = (article.grammar || []).map(item => {
    const examples = item.examples.map(example =>
      `<li>${french(example.fr)} · ${escapeHtml(example.zh)}</li>`).join('');
    return `<li><strong>${escapeHtml(item.title)}</strong><br>${escapeHtml(item.detail)}<ul>${examples}</ul></li>`;
  });
  const questions = (article.readingQuestions || []).map(question => `<li>${french(question)}</li>`);
  const notes = (article.sourceNotes || []).map(note => `<li>${escapeHtml(note)}</li>`);
  const sources = (article.sources || []).filter(({ url }) => /^https?:\/\//i.test(url)).map(source =>
    `<li><a href="${escapeHtml(source.url)}">${escapeHtml(source.label)}</a></li>`);
  const sections = [
    ['核心词汇', vocabulary], ['重点搭配', expressions], ['语法观察', grammar],
    ['阅读理解', questions], ['原书注释与时代补充', notes], ['延伸资料', sources],
  ];
  const contents = sections.filter(([, items]) => items.length).map(([heading, items]) =>
    `<article class="culture-item"><h3>${heading}</h3><ul>${items.join('')}</ul></article>`).join('');
  return contents ? `<section class="culture study-materials"><h2>阅读练习与资料</h2>${contents}</section>` : '';
}
