// tests/templates.test.mjs — встроенные основы templates/*.md: контракт один
// раз, английский системный текст, запреты отказных формулировок.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'templates');
const uni = readFileSync(join(dir, 'universal.md'), 'utf8');
const photo = readFileSync(join(dir, 'universal-photo.md'), 'utf8');
const testDie = readFileSync(join(dir, 'test.md'), 'utf8');

test('все встроенные основы: {{CONTRACT}} ровно один раз, без отказных формулировок, на английском', () => {
  for (const [name, text] of [['universal', uni], ['universal-photo', photo], ['TestDie', testDie]]) {
    assert.equal(text.split('{{CONTRACT}}').length - 1, 1, `${name}: маркер {{CONTRACT}} обязан быть ровно один`);
    assert.ok(!/pulse:?false|"pulse":\s*false/u.test(text), `${name}: без pulse:false`);
    assert.ok(!/не выдумывай|если импульса нет|you may skip|optional to skip/iu.test(text), `${name}: без отказных лазеек`);
    assert.ok(!/\p{Script=Cyrillic}/u.test(text), `${name}: промпт — только английский`);
  }
});

test('universal-photo: фото через data-dg-img слоты с плейсхолдер-фолбэком', () => {
  assert.ok(photo.includes('data-dg-img'), 'фото-вариант использует нашу механику слотов');
  assert.ok(photo.includes('CSS placeholder'), 'плейсхолдер-фолбэк обязателен');
});
