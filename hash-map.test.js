const HashMap = require('./hash-map');

test('number of objects after one insertion is 1 ', () => {
  let hmap = new HashMap();
  hmap.set('foo', 12);
  expect(hmap.length()).toBe(1);
});

test('number of objects after two insertions is 2 ', () => {
  let hmap = new HashMap();
  hmap.set('foo', 12);
  hmap.set('bar', 11);
  expect(hmap.length()).toBe(2);
});

test('table is empty after last element is removed', () => {
  let hmap = new HashMap();
  hmap.set('foo', 12);
  hmap.set('bar', 11);
  hmap.remove('bar');
  hmap.remove('foo');
  expect(hmap.length()).toBe(0);
});

test('table is empty if nothing is inserted', () => {
  let hmap = new HashMap();
  expect(hmap.length()).toBe(0);
});

test('inserted keys exist', () => {
  let hmap = new HashMap();
  hmap.set('foo', 12);
  hmap.set('bar', 11);
  hmap.set('baz', 13);
  expect(hmap.has('foo')).toBe(true);
  expect(hmap.has('bar')).toBe(true);
  expect(hmap.has('baz')).toBe(true);
});

test('inserted values exist', () => {
  let hmap = new HashMap();
  hmap.set('foo', 12);
  hmap.set('bar', 11);
  hmap.set('baz', 13);
  expect(hmap.get('foo')).toBe(12);
  expect(hmap.get('bar')).toBe(11);
  expect(hmap.get('baz')).toBe(13);
  expect(hmap.length()).toBe(3);
});

test('proper growth, insert 40 elements', () => {
  let hmap = new HashMap();

  for (let i = 0; i < 40; i++) {
      hmap.set('f' + i, i);
  }

  expect(hmap.length()).toBe(40);
  expect(hmap.total).toBe(40);
});

test('proper growth, insert 40 elements with duplicates', () => {
  let hmap = new HashMap();

  for (let i = 0; i < 40; i++) {
      hmap.set('f' + i, i);
  }

  for (let i = 0; i < 40; i++) {
      hmap.set('f' + i, i);
  }

  expect(hmap.length()).toBe(40);
  expect(hmap.total).toBe(40);
});