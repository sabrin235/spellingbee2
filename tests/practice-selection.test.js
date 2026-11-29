const assert = require("node:assert/strict");
const test = require("node:test");
const { selectPracticeWords } = require("../practice-selection.js");

const words = [];
for (let grade = 1; grade <= 12; grade++) {
  for (const language of ["en", "ar"]) {
    for (let index = 0; index < 8; index++) {
      words.push({
        id: `${language}-${grade}-${index}`,
        language,
        grade,
        difficulty: ["easy", "easy", "medium", "medium", "hard", "hard", "easy", "medium"][index]
      });
    }
  }
}

test("mixed practice returns the requested length with balanced languages", () => {
  for (const count of [5, 10, 15]) {
    const selected = selectPracticeWords(words, {
      difficulty: "medium",
      count,
      language: "mixed",
      grade: "7"
    });
    const englishCount = selected.filter(word => word.language === "en").length;
    const arabicCount = selected.filter(word => word.language === "ar").length;

    assert.equal(selected.length, count);
    assert.ok(Math.abs(englishCount - arabicCount) <= 1);
    assert.ok(selected.every(word => word.grade === 7));
    assert.equal(new Set(selected.map(word => word.id)).size, count);
  }
});

test("difficulty fallback fills the session without changing language or grade", () => {
  const selected = selectPracticeWords(words, {
    difficulty: "hard",
    count: 15,
    language: "mixed",
    grade: "3"
  });

  assert.equal(selected.length, 15);
  assert.ok(selected.every(word => word.grade === 3));
  assert.ok(selected.some(word => word.difficulty !== "hard"));
});

test("single-language practice also prioritizes the selected difficulty", () => {
  const selected = selectPracticeWords(words, {
    difficulty: "medium",
    count: 5,
    language: "ar",
    grade: "4"
  });

  assert.equal(selected.length, 5);
  assert.ok(selected.every(word => word.language === "ar" && word.grade === 4));
  assert.equal(selected.filter(word => word.difficulty === "medium").length, 2);
});
