import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TOPICS, makeQuestion, readingQuestions, levelInfo, rewardsAt, buildMission, answer, nextQuestion, finishMission, shootoutQuestion, finishShootout, BADGES, unlockedPlanets, PLANETS } from '../js/engine.js';
import { PASSAGES } from '../js/content/reading.js';
import { GRAMMAR } from '../js/content/grammar.js';
import { VOCAB } from '../js/content/vocab.js';
import { misspell, YEAR2, YEAR34, YEAR56, _test } from '../js/content/spelling.js';
import { defaultState, resetProgress, exportCode, importCode } from '../js/state.js';

const strip = (s) => String(s).replace(/<[^>]+>/g, '');

function checkQuestion(q, where) {
  assert.ok(q.prompt && typeof q.prompt === 'string', `${where}: prompt`);
  assert.ok(Array.isArray(q.options) && q.options.length >= 2 && q.options.length <= 4, `${where}: option count ${q.options && q.options.length}`);
  assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${where}: answer index`);
  const plain = q.options.map(strip);
  assert.equal(new Set(plain).size, plain.length, `${where}: duplicate options ${JSON.stringify(plain)} for ${strip(q.prompt)}`);
  for (const s of [q.prompt, q.hint, q.explain, ...q.options]) {
    assert.ok(!/undefined|NaN|null|Infinity|\[object/.test(String(s)), `${where}: bad text "${s}"`);
  }
  for (const o of plain) {
    const n = Number(o.replace(/[£,p°C cm²]/g, '').replace('−', '-'));
    if (/^-/.test(o)) assert.fail(`${where}: raw minus in "${o}"`);
    if (!Number.isNaN(n) && /^−?[\d,.]+$/.test(o)) assert.ok(Number.isFinite(n), `${where}: option ${o}`);
  }
}

test('every generated topic question is well formed at every level', () => {
  for (const [id, t] of Object.entries(TOPICS)) {
    if (!t.gen) continue;
    for (let d = 1; d <= t.max; d++) {
      for (let i = 0; i < 400; i++) checkQuestion(makeQuestion(id, d), `${id} d${d}`);
    }
  }
});

test('numeric maths answers are right', () => {
  // Spot-check the ones whose prompt is a plain sum.
  for (let i = 0; i < 3000; i++) {
    for (const id of ['times', 'addsub']) {
      const d = 1 + (i % 7);
      const q = makeQuestion(id, d);
      const m = strip(q.prompt).replace(/,/g, '').match(/^(\d+) ([+−×÷]) (\d+)(?: × (\d+))? = \?$/);
      if (!m) continue;
      const a = Number(m[1]), b = Number(m[3]);
      let v = { '+': a + b, '−': a - b, '×': a * b, '÷': a / b }[m[2]];
      if (m[4]) v *= Number(m[4]);
      assert.equal(Number(strip(q.options[q.answer]).replace(/,/g, '')), v, strip(q.prompt));
    }
  }
});

test('reading passages have three questions with unique options', () => {
  assert.ok(PASSAGES.length >= 30);
  const ids = new Set();
  for (const p of PASSAGES) {
    assert.ok(!ids.has(p.id), `duplicate id ${p.id}`);
    ids.add(p.id);
    assert.equal(p.qs.length, 3, p.id);
    assert.ok(p.word && p.word.word && p.word.meaning, p.id);
    for (const q of readingQuestions(p)) checkQuestion(q, p.id);
  }
  for (let d = 1; d <= 6; d++) assert.ok(PASSAGES.filter((p) => p.d === d).length >= 5, `level ${d}`);
});

test('grammar and vocab banks have unique options', () => {
  for (const g of GRAMMAR) assert.equal(new Set(g.o).size, g.o.length, g.q);
  for (const v of VOCAB) assert.equal(new Set([v[3], ...v[4]]).size, 4, v[2]);
});

test('misspellings are never the word itself or another real word', () => {
  for (const w of [...YEAR2, ...YEAR34, ...YEAR56]) {
    for (let i = 0; i < 20; i++) {
      for (const m of misspell(w)) {
        assert.notEqual(m, w);
        assert.ok(!_test.REAL.has(m.toLowerCase()), `${w} -> ${m}`);
      }
    }
  }
});

test('levels need more stars as you go up', () => {
  assert.deepEqual(levelInfo(0), { level: 1, into: 0, need: 90, title: 'Bedroom Singer' });
  assert.equal(levelInfo(90).level, 2);
  assert.equal(levelInfo(89).level, 1);
  assert.equal(levelInfo(90 + 120).level, 3);
  assert.ok(rewardsAt(2).some((r) => r.kind === 'bonus'));
  assert.ok(rewardsAt(6).some((r) => r.kind === 'planet' && r.planet === 'fraction'));
  assert.ok(rewardsAt(3).some((r) => r.kind === 'wardrobe'));
  assert.equal(unlockedPlanets(10).length, Object.keys(PLANETS).length);
});

test('a whole mission plays through, levels up and saves a day', () => {
  const s = defaultState();
  s.name = 'Test';
  const m = buildMission(s);
  assert.equal(m.qs.length, 10);
  assert.equal(m.qs.filter((q) => q.topic === 'reading').length, 3);
  assert.ok(m.qs.every((q) => TOPICS[q.topic].unlock <= 1));
  do {
    const q = m.qs[m.i];
    const r = answer(s, m, q.answer);
    assert.ok(r.correct && r.done);
  } while (nextQuestion(m));
  const res = finishMission(s, m);
  assert.equal(res.correct, 10);
  assert.ok(res.perfect);
  assert.equal(res.stars, 136); // 100 + 16 combo bonus + 20 perfect bonus
  assert.equal(res.levelAfter, 2);
  assert.ok(res.rewards.some((r) => r.kind === 'bonus'));
  assert.ok(res.newBadges.some((b) => b.id === 'first'));
  assert.ok(res.newBadges.some((b) => b.id === 'perfect'));
  assert.equal(s.totals.missions, 1);
  assert.equal(Object.keys(s.days).length, 1);
  assert.equal(s.wordBank.length >= 1, true);
});

test('wrong then right gives half stars; wrong twice gives none and lowers difficulty', () => {
  const s = defaultState();
  s.settings.startYear = 4;
  const m = buildMission(s);
  const q = m.qs[0];
  const d0 = s.skills[q.topic].d;
  const wrongs = q.options.map((_, i) => i).filter((i) => i !== q.answer);
  assert.equal(answer(s, m, wrongs[0]).done, false);
  assert.equal(answer(s, m, wrongs[0]), null, 'the same wrong answer twice is ignored');
  const r = answer(s, m, wrongs[1] ?? q.answer);
  assert.ok(r.done);
  if (wrongs.length > 1) {
    assert.equal(r.stars, 0);
    assert.ok(s.skills[q.topic].d < d0);
  }
});

test('shootout questions have three answers', () => {
  const s = defaultState();
  for (let i = 0; i < 200; i++) {
    const q = shootoutQuestion(s);
    assert.equal(q.options.length, 3);
    assert.ok(q.answer >= 0);
  }
  const r = finishShootout(s, 3);
  assert.equal(r.stars, 9);
  assert.ok(r.newBadges.some((b) => b.id === 'hattrick'));
});

test('reset keeps settings and flags but clears progress; backups round-trip', () => {
  const s = defaultState();
  s.name = 'Captain';
  s.stars = 500;
  s.settings.pin = '1234';
  s.flags.push({ note: 'x' });
  const code = exportCode(s);
  const back = importCode(code);
  assert.equal(back.stars, 500);
  assert.equal(back.name, 'Captain');
  const r = resetProgress(s);
  assert.equal(r.stars, 0);
  assert.equal(r.name, '');
  assert.equal(r.settings.pin, '1234');
  assert.equal(r.flags.length, 1);
  assert.throws(() => importCode(btoa('{"hello":1}')));
});

test('every badge can be tested on a fresh state without errors', () => {
  const s = defaultState();
  for (const b of BADGES) assert.ok(!b.test(s), b.id);
});

test('the one-off fresh start wipes test progress once and never again', async () => {
  const { load, save, freshStartOnce } = await import('../js/state.js');
  const mem = new Map();
  const storage = { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) };
  const tested = defaultState();
  tested.name = 'Tester';
  tested.stars = 900;
  tested.settings.pin = '1234';
  tested.settings.extraMissions = true;
  save(tested, storage);
  const first = load(storage);
  assert.equal(first.name, '');
  assert.equal(first.stars, 0);
  assert.equal(first.settings.pin, null);
  assert.equal(first.settings.extraMissions, false);
  first.name = 'Ada';
  first.stars = 50;
  save(first, storage);
  assert.equal(freshStartOnce(storage), false);
  const later = load(storage);
  assert.equal(later.name, 'Ada');
  assert.equal(later.stars, 50);
});

test('the offline file lists every app file, and each one exists and has content', async () => {
  const { readFileSync, statSync } = await import('node:fs');
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  assert.ok(sw.includes("self.addEventListener('fetch'"), 'sw.js is complete');
  const files = [...sw.match(/const FILES = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]).filter((f) => f !== './');
  assert.ok(files.length > 15);
  for (const f of files) assert.ok(statSync(new URL('../' + f, import.meta.url)).size > 0, f);
});

test('half-time games: due at the right point, score stars, questions are sound', async () => {
  const { gameDue, finishGame, quickFact, catchRule, PLANS } = await import('../js/engine.js');
  const s = defaultState();
  const m = buildMission(s);
  assert.equal(m.gameAt, PLANS[10].indexOf('G'));
  assert.ok(!gameDue(m));
  m.i = m.gameAt;
  assert.ok(gameDue(m));
  const before = s.stars;
  assert.equal(finishGame(s, m, 'clock', 7), 14);
  assert.equal(s.stars, before + 14);
  assert.ok(!gameDue(m));
  assert.equal(finishGame(s, null, 'shootout', 5), 15);
  assert.equal(finishGame(s, null, 'catch', 99), 30, 'capped');
  for (let i = 0; i < 500; i++) {
    const q = quickFact(s);
    assert.equal(q.options.length, 3);
    assert.equal(new Set(q.options).size, 3, q.prompt);
    assert.ok(q.answer >= 0);
    const r = catchRule(s);
    const n = r.make();
    assert.ok(n.label && typeof n.good === 'boolean');
    const mult = r.text.match(/multiples of (\d+)/);
    if (mult) assert.equal(Number(n.label) % Number(mult[1]) === 0, n.good, r.text + ' ' + n.label);
  }
});

test('combo bonus starts on the third right-first-time answer in a row', () => {
  const s = defaultState();
  const m = buildMission(s);
  const got = [];
  for (let k = 0; k < 4; k++) {
    got.push(answer(s, m, m.qs[m.i].answer).comboBonus);
    nextQuestion(m);
  }
  assert.deepEqual(got, [0, 0, 2, 2]);
});

test('sharing: codes, what goes online and what comes back', async () => {
  const Sync = await import('../js/sync.js');
  for (let i = 0; i < 200; i++) assert.ok(Sync.validCode(Sync.makeCode()));
  assert.equal(Sync.tidyCode(' Violet Guitar 4821 '), 'violet-guitar-4821');
  assert.equal(Sync.tidyCode('VIOLET-guitar-4821'), 'violet-guitar-4821');
  assert.ok(!Sync.validCode('violet-4821'));
  const local = defaultState();
  local.name = 'Ada Rodrigo';
  local.stars = 461;
  local.settings.pin = '1234';
  local.flags.push({ note: 'x' });
  const up = Sync.forUpload(local);
  assert.equal(up.settings.pin, null, 'the PIN never goes online');
  assert.equal(up.flags.length, 0);
  assert.equal(local.settings.pin, '1234', 'the phone keeps its own copy');
  const other = defaultState();
  other.settings.pin = '9999';
  const merged = Sync.applyDownload(up, other);
  assert.equal(merged.name, 'Ada Rodrigo');
  assert.equal(merged.stars, 461);
  assert.equal(merged.settings.pin, '9999', 'each phone keeps its own PIN');
  assert.ok(Sync.remoteIsNewer({ updatedAt: 20 }, { updatedAt: 10 }));
  assert.ok(!Sync.remoteIsNewer({ updatedAt: 10 }, { updatedAt: 20 }));
  assert.ok(!Sync.remoteIsNewer(null, { updatedAt: 1 }));
});

test('stories: never repeat while another near her level is unread, then oldest first', async () => {
  const { pickPassage } = await import('../js/engine.js');
  for (const lvl of [1, 3, 6]) {
    const s = defaultState();
    const near = PASSAGES.filter((p) => Math.abs(p.d - lvl) <= 1).length;
    const order = [];
    for (let night = 0; night < near * 2; night++) {
      const p = pickPassage(s, lvl);
      assert.ok(Math.abs(p.d - lvl) <= 2, `level ${lvl} got a level ${p.d} story`);
      const day = new Date(Date.UTC(2027, 0, 1 + night)).toISOString().slice(0, 10);
      s.seenPassages[p.id] = day;
      order.push(p.id);
    }
    const firstRound = order.slice(0, near);
    assert.equal(new Set(firstRound).size, near, `level ${lvl}: a repeat before every nearby story was read`);
    for (let i = near; i < order.length; i++) {
      const last = order.lastIndexOf(order[i], i - 1);
      assert.ok(i - last >= near, `level ${lvl}: ${order[i]} came back after ${i - last} nights`);
    }
  }
});

test('new half-time games are well formed', async () => {
  const E = await import('../js/engine.js');
  const s = defaultState();
  for (let i = 0; i < 200; i++) {
    const deck = E.memoryDeck(s);
    assert.equal(deck.length, 12);
    for (let p = 0; p < 6; p++) {
      const pair = deck.filter((c) => c.pair === p);
      assert.equal(pair.length, 2);
      const sum = pair.find((c) => c.label.includes('\u00d7'));
      const ans = pair.find((c) => !c.label.includes('\u00d7'));
      const [a, b] = sum.label.split(' \u00d7 ').map(Number);
      assert.equal(a * b, Number(ans.label), sum.label);
    }
    assert.equal(new Set(deck.filter((c) => !c.label.includes('\u00d7')).map((c) => c.label)).size, 6, 'answers unique');
    const words = E.spellWords(s);
    assert.equal(words.length, 3);
    assert.ok(words.every((w) => /^[a-z]{4,10}$/.test(w)));
    const c = E.higherCard(s, 40);
    assert.ok(c.value !== 40);
    const m = c.label.match(/^(\d+) (\u00d7|\+|\u2212) (\d+)$/);
    const [x, op, y] = [Number(m[1]), m[2], Number(m[3])];
    assert.equal(op === '\u00d7' ? x * y : op === '+' ? x + y : x - y, c.value);
  }
  assert.equal(E.GAMES[0].id, 'shootout');
  assert.equal(E.GAMES.length, 6);
});

test('world tour: starts from the next show and changes nothing she already earned', async () => {
  const E = await import('../js/engine.js');
  const T = await import('../js/tour.js');
  const s = defaultState();
  s.name = 'Ada Rodrigo';
  s.stars = 2500;
  s.totals.missions = 90;
  s.badges = { first: '2026-09-26', nights7: '2026-10-03' };
  s.wordBank = [{ word: 'crept', meaning: 'moved quietly' }];
  const before = JSON.stringify({ stars: s.stars, badges: s.badges, words: s.wordBank, level: E.levelInfo(s.stars).level });
  const info = T.tourInfo(s);
  assert.equal(info.done, 0);
  assert.equal(info.next.city, 'Manchester');
  const m = E.buildMission(s);
  do { E.answer(s, m, m.qs[m.i].answer); } while (E.nextQuestion(m));
  const res = E.finishMission(s, m);
  assert.equal(s.tourStart, 90);
  assert.equal(res.tour.stop.city, 'Manchester');
  assert.equal(res.tour.next.city, 'Liverpool');
  assert.equal(res.tour.number, 1);
  assert.ok(!res.tour.gold && !res.tour.platinum);
  const after = { badges: s.badges, words: s.wordBank };
  assert.ok(s.stars >= 2500, 'stars only go up');
  assert.deepEqual(after.badges.first, '2026-09-26');
  assert.ok(JSON.parse(before).words.every((w) => s.wordBank.some((x) => x.word === w.word)));
  assert.equal(T.tourReward(10).gold, true);
  assert.equal(T.tourReward(T.TOUR.length).platinum, true);
  assert.equal(T.tourReward(T.TOUR.length).stop.homecoming, true);
  assert.equal(T.tourReward(T.TOUR.length + 1).stop.city, 'Manchester');
});
