function selectPracticeWords(words, { difficulty, count, language, grade = "any" }) {
  if (!Number.isInteger(count) || count < 1 || !["en", "ar", "mixed"].includes(language)) return [];

  const shuffled = values => {
    const result = [...values];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  };
  const matchingWords = (wordLanguage, selectedDifficulty) => words.filter(word =>
    (word.language === "ar" ? "ar" : "en") === wordLanguage &&
    (grade === "any" || String(word.grade) === String(grade)) &&
    (selectedDifficulty === "any" || word.difficulty === selectedDifficulty)
  );
  const chooseWords = (wordLanguage, targetCount) => {
    const preferred = shuffled(matchingWords(wordLanguage, difficulty));
    const fallback = difficulty === "any"
      ? []
      : shuffled(matchingWords(wordLanguage, "any").filter(word => word.difficulty !== difficulty));
    return [...preferred, ...fallback].slice(0, targetCount);
  };

  if (language !== "mixed") return chooseWords(language, count);

  const languageCounts = { en: Math.floor(count / 2), ar: Math.floor(count / 2) };
  const extraLanguage = Math.random() < 0.5 ? "en" : "ar";
  if (count % 2) languageCounts[extraLanguage]++;
  const pools = {
    en: chooseWords("en", languageCounts.en),
    ar: chooseWords("ar", languageCounts.ar)
  };
  const result = [];
  let nextLanguage = extraLanguage;
  while (pools.en.length || pools.ar.length) {
    if (pools[nextLanguage].length) result.push(pools[nextLanguage].pop());
    const otherLanguage = nextLanguage === "en" ? "ar" : "en";
    if (pools[otherLanguage].length) result.push(pools[otherLanguage].pop());
    nextLanguage = extraLanguage;
  }
  return result;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { selectPracticeWords };
}
