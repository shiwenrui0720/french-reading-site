// Common expressions that are worth revisiting even in articles where they are not bold.
const recurring = [
  ['avoir lieu', /(?:a|ont|avait|avaient|aura|auront|eu|avoir) lieu/giu],
  ['à la maison', /à la maison/giu],
  ['à l’exception de', /à l['’]exception d(?:es|e|u|['’])/giu],
  ['à la fois', /à la fois/giu],
  ['à l’âge de', /à l['’]âge de/giu],
  ['à l’aide de', /à l['’]aide d(?:e|['’])/giu],
  ['à la suite de', /à la suite d(?:es|e|u|['’])/giu],
  ['à partir de', /à partir d(?:es|e|u|['’])/giu],
  ['à l’occasion de', /à l['’]occasion d(?:es|e|u|['’])/giu],
  ['ainsi que', /ainsi qu(?:e|['’])/giu],
  ['au début de', /au début d(?:es|e|u|['’])/giu],
  ['au cours de', /au cours d(?:es|e|u|['’])/giu],
  ['bien sûr', /bien sûr/giu],
  ['composé de', /composé(?:e?s?) d(?:es|e|u|['’])/giu],
  ['c’est pourquoi', /c['’]est pourquoi/giu],
  ['en effet', /en effet/giu],
  ['en fait', /en fait/giu],
  ['grâce à', /grâce (?:à|au|aux)/giu],
  ['il faut', /il faut/giu],
  ['jusqu’à récemment', /jusqu['’]à récemment/giu],
  ['ne pas cesser de', /(?:n['’]a|n['’]ont) pas cessé d(?:e|['’])/giu],
  ['plus particulièrement', /plus particulièrement/giu],
  ['même si', /même si/giu],
  ['pour la première fois', /pour la première fois/giu],
  ['quant à', /quant (?:à|au|aux)/giu],
  ['toutes sortes de', /toutes sortes d(?:e|['’])/giu],
];

const wordCharacter = /[\p{L}\p{M}\p{N}]/u;
const wholeExpression = (sentence, start, end) =>
  !wordCharacter.test(sentence[start - 1] || '') &&
  (/['’]$/.test(sentence.slice(start, end)) || !wordCharacter.test(sentence[end] || ''));

export function addRelatedExpressions(articles) {
  const occurrences = new Map();
  for (const article of articles) {
    article.sentenceTerms = article.groups.flat().map((sentence, index) => {
      const bold = (article.highlights || []).flatMap(term => {
        const ranges = [];
        for (let start = sentence.indexOf(term); start !== -1; start = sentence.indexOf(term, start + term.length)) {
          ranges.push({ start, end: start + term.length, bold: true });
        }
        return ranges;
      });
      const candidates = bold.map(({ start, end }) => ({
        start, end, key: sentence.slice(start, end).toLowerCase().replaceAll("'", '’'),
      })).filter(({ start, end }) => wholeExpression(sentence, start, end));
      for (const [key, pattern] of recurring) {
        for (const match of sentence.matchAll(pattern)) {
          const start = match.index;
          const end = start + match[0].length;
          if (wholeExpression(sentence, start, end)) candidates.unshift({ start, end, key });
        }
      }
      const ranges = bold.sort((a, b) => a.start - b.start || b.end - a.end);
      const registered = new Set();
      for (const candidate of candidates) {
        const { start, end, key } = candidate;
        const overlap = ranges.find(range => range.start < end && start < range.end);
        // Give the learner a single clickable term when a recurring expression falls inside a bold phrase.
        if (overlap && (start < overlap.start || end > overlap.end)) continue;
        const range = overlap || { start, end, bold: false };
        if (registered.has(range)) continue;
        registered.add(range);
        if (!overlap) ranges.push(range);
        if (!occurrences.has(key)) occurrences.set(key, []);
        occurrences.get(key).push({ id: article.id, title: article.title, index, range });
      }
      return ranges.sort((a, b) => a.start - b.start);
    });
  }
  for (const matches of occurrences.values()) {
    const firstByArticle = new Map();
    for (const match of matches) {
      if (!firstByArticle.has(match.id)) firstByArticle.set(match.id, match);
    }
    const first = [...firstByArticle.values()];
    if (first.length < 2) continue;
    const targets = new Map(first.map((match, index) => [match.id, first[(index + 1) % first.length]]));
    for (const match of matches) {
      const { id, index, title } = targets.get(match.id);
      match.range.target = { id, index, title };
    }
  }
  for (const article of articles) {
    article.sentenceTerms = article.sentenceTerms.map(ranges => ranges.filter(range => range.bold || range.target));
  }
}
