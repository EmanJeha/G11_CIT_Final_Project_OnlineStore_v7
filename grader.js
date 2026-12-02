/* G11 CIT Final Project · Online Store SQL · questions, sandboxes and automatic marking
   Shared by index.html (students) and board.html (teachers, for re-marking). Uses sql.js (SQLite in the browser). */
window.Grader = (function () {
  const SCHEMA = {
    category: `CREATE TABLE category (category_id INT PRIMARY KEY, name VARCHAR(50), description VARCHAR(50));`,
    product: `CREATE TABLE product (product_id INT PRIMARY KEY, name VARCHAR(50), price REAL, category_id INT, FOREIGN KEY (category_id) REFERENCES category(category_id));`,
    orders: `CREATE TABLE orders (order_id INT PRIMARY KEY, customer_name VARCHAR(50), quantity INT, product_id INT, FOREIGN KEY (product_id) REFERENCES product(product_id));`,
  };
  const SEED = `
INSERT INTO category VALUES (1,'Electronics','Phones, tablets and accessories'),(2,'Books','Stories and study guides'),(3,'Sports','Equipment for all sports'),(4,'Home','Kitchen and home items');
INSERT INTO product VALUES (1,'Wireless Headphones',149.99,1),(2,'Phone Case',35.5,1),(3,'Science Fiction Novel',42.0,2),(4,'Yoga Mat',89.95,3),(5,'Water Bottle',24.75,3),(6,'Smart Watch',399.0,1),(7,'Coffee Mug',19.0,4),(8,'Desk Lamp',120.0,4);
INSERT INTO orders VALUES (1,'Noura',2,1),(2,'Fahad',1,6),(3,'Lama',3,5),(4,'Omar',1,4),(5,'Reem',2,3),(6,'Yousef',4,7);`;
  const ALL = SCHEMA.category + SCHEMA.product + SCHEMA.orders;

  // ---- questions: 4 types (fill = fill in the blanks, write = write the SQL, match = matching, mcq = multiple choice) ----
  const MATCH_TERMS = ['PRIMARY KEY', 'FOREIGN KEY', 'WHERE', 'ORDER BY price DESC', 'INSERT INTO'];
  const MATCH_MEANINGS = { a: 'sorts the rows from the highest price to the lowest', b: 'adds a new row to a table', c: 'uniquely identifies each row in a table', d: 'keeps only the rows that meet a condition', e: 'links a column to the primary key of another table' };
  const MATCH_KEY = ['c', 'e', 'd', 'a', 'b'];
  const Q = [
    { id: 'q1', type: 'fill', step: 'Create tables', marks: 5, title: 'Create the category table',
      task: 'Fill in the blanks to create the table <code>category</code> exactly as in the diagram.',
      starter: 'CREATE TABLE category (\n  category_id ______ ______________,\n  name ______,\n  description ______\n);', setup: '', show: 'category',
      key: 'CREATE TABLE category (\n  category_id INT PRIMARY KEY,\n  name VARCHAR(50),\n  description VARCHAR(50)\n);' },
    { id: 'q2', type: 'fill', step: 'Create tables', marks: 5, title: 'Create the product table',
      task: 'Fill in the blanks to create the table <code>product</code>. Prices have decimals, and <code>category_id</code> must link to the <code>category</code> table.',
      starter: 'CREATE TABLE product (\n  product_id INT ______________,\n  name ______,\n  price ______,\n  category_id INT,\n  FOREIGN KEY (category_id) REFERENCES ______________\n);', setup: SCHEMA.category, show: 'product',
      key: 'CREATE TABLE product (\n  product_id INT PRIMARY KEY,\n  name VARCHAR(50),\n  price REAL,\n  category_id INT,\n  FOREIGN KEY (category_id) REFERENCES category(category_id)\n);' },
    { id: 'q3', type: 'fill', step: 'Create tables', marks: 5, title: 'Create the orders table',
      task: 'Fill in the blanks to create the table <code>orders</code>. Each order links to a product, so <code>product_id</code> is a foreign key.<br><small>Why “orders” and not “order”? ORDER is an SQL keyword (ORDER BY), so it cannot easily be used as a table name.</small>',
      starter: 'CREATE TABLE orders (\n  order_id ______ ______________,\n  customer_name ______,\n  quantity ______,\n  product_id ______,\n  ______________ (product_id) REFERENCES product(product_id)\n);', setup: SCHEMA.category + SCHEMA.product, show: 'orders',
      key: 'CREATE TABLE orders (\n  order_id INT PRIMARY KEY,\n  customer_name VARCHAR(50),\n  quantity INT,\n  product_id INT,\n  FOREIGN KEY (product_id) REFERENCES product(product_id)\n);' },
    { id: 'q4', type: 'match', step: 'Matching: key terms', marks: 5, checks: 1, title: 'Match the SQL terms',
      task: 'Match each SQL term with its meaning. Each meaning is used <b>once</b>. You have <b>one</b> check for this question.',
      terms: MATCH_TERMS, meanings: MATCH_MEANINGS, keyList: MATCH_KEY },
    { id: 'q5', type: 'fill', step: 'Insert data', marks: 2, title: 'Insert a category',
      task: 'Fill in the blanks to insert the category with id <b>1</b>, name <b>Electronics</b> and description <b>Phones, tablets and accessories</b>.',
      starter: "INSERT INTO category (category_id, name, description)\nVALUES (1, '__________', '__________');", setup: ALL, show: 'category',
      key: "INSERT INTO category (category_id, name, description)\nVALUES (1, 'Electronics', 'Phones, tablets and accessories');" },
    { id: 'q6', type: 'fill', step: 'Insert data', marks: 2, title: 'Insert a product',
      task: 'Fill in the blanks to insert the product with id <b>1</b>, name <b>Wireless Headphones</b>, price <b>149.99</b>, in category <b>1</b>.<br><small>Category 1 already exists in this question’s practice database.</small>',
      starter: "INSERT INTO product (product_id, name, price, category_id)\nVALUES (___, '__________', ______, ___);", setup: ALL + "INSERT INTO category VALUES (1,'Electronics','Phones, tablets and accessories');", show: 'product',
      key: "INSERT INTO product (product_id, name, price, category_id)\nVALUES (1, 'Wireless Headphones', 149.99, 1);" },
    { id: 'q7', type: 'mcq', step: 'Query the data', marks: 2, checks: 1, title: 'Choose: select all products',
      task: 'Which statement displays <b>all columns</b> of <b>all products</b>? You have <b>one</b> check for this question.',
      options: { A: 'SELECT ALL product;', B: 'SELECT * FROM product;', C: 'SHOW * FROM product;', D: 'SELECT product FROM *;' }, answer: 'B',
      why: '* means “all columns”, and FROM names the table. SELECT ALL, SHOW and FROM * are not correct SQL here.' },
    { id: 'q8', type: 'fill', step: 'Filtering & ordering', marks: 2, title: 'Products under 100 SAR, most expensive first',
      task: 'Fill in the blanks to display all columns of the products whose price is <b>less than 100</b>, ordered from the <b>most expensive to the cheapest</b>.',
      starter: 'SELECT * FROM product\nWHERE price ___ 100\nORDER BY __________ ____;', setup: ALL + SEED, show: null,
      key: 'SELECT * FROM product\nWHERE price < 100\nORDER BY price DESC;' },
    { id: 'q9', type: 'mcq', step: 'Deleting records', marks: 2, checks: 1, title: 'Choose: delete a cancelled order',
      task: 'Order number <b>3</b> was cancelled. Which statement deletes <b>only</b> that order? You have <b>one</b> check for this question.',
      options: { A: 'DELETE FROM orders;', B: 'DROP TABLE orders WHERE order_id = 3;', C: 'DELETE FROM orders WHERE order_id = 3;', D: 'DELETE order_id = 3 FROM orders;' }, answer: 'C',
      why: 'DELETE FROM … WHERE removes only the matching row. Without WHERE every order is deleted; DROP TABLE removes the whole table.' },
  ];
  const STEPS = [['Create tables', 15], ['Matching: key terms', 5], ['Insert data', 4], ['Query the data', 2], ['Filtering & ordering', 2], ['Deleting records', 2]];
  let SQL = null;
  // SQL engine: uses sql-wasm.js / sql-wasm.wasm next to the page if they were uploaded, otherwise loads them from the jsDelivr CDN.
  const CDN = 'https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/';
  const loadScript = (src) => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('could not load ' + src)); document.head.appendChild(s); });
  async function localWasm(path) { if (typeof fetch === 'undefined' || typeof document === 'undefined') return true; try { const r = await fetch(path + 'sql-wasm.wasm', { method: 'HEAD', cache: 'no-store' }); return r.ok; } catch (e) { return false; } }
  async function ready(path = '') {
    if (SQL) return;
    if (typeof initSqlJs === 'undefined') await loadScript(CDN + 'sql-wasm.js');
    const base = (await localWasm(path)) ? path : CDN;
    SQL = await initSqlJs({ locateFile: (f) => base + f });
  }
  function sandbox(setup) { const db = new SQL.Database(); db.run('PRAGMA foreign_keys = ON;'); if (setup) db.exec(setup); return db; }
  const rows = (db, sql) => { const r = db.exec(sql); return r.length ? r[0].values : []; };
  const cols = (db, t) => rows(db, `PRAGMA table_info(${t})`).map((r) => ({ name: String(r[1]).toLowerCase(), type: String(r[2]).toUpperCase(), pk: r[5] > 0 }));
  const fks = (db, t) => rows(db, `PRAGMA foreign_key_list(${t})`).map((r) => ({ table: String(r[2]).toLowerCase(), from: String(r[3]).toLowerCase(), to: String(r[4] || '').toLowerCase() }));
  const hasTable = (db, t) => rows(db, `SELECT name FROM sqlite_master WHERE type='table' AND lower(name)='${t}'`).length > 0;
  const isInt = (t) => /INT/.test(t), isText = (t) => /TEXT|CHAR|CLOB/.test(t), isReal = (t) => /REAL|FLOA|DOUB|DEC|NUMERIC/.test(t);
  const norm = (v) => typeof v === 'string' ? v.trim().toLowerCase() : v;
  const same = (a, b) => a.length === b.length && a.every((r, i) => r.length === b[i].length && r.every((v, j) => (typeof v === 'number' && typeof b[i][j] === 'number') ? Math.abs(v - b[i][j]) < 1e-9 : norm(v) === norm(b[i][j])));
  const sortRows = (r) => [...r].map((x) => [...x]).sort((a, b) => JSON.stringify(a) < JSON.stringify(b) ? -1 : 1);

  // run student SQL in the question's sandbox (used by Run and by Check)
  function run(q, code) {
    const db = sandbox(q.setup); let results = [], error = null;
    try { results = db.exec(code); } catch (e) { error = e.message; }
    return { db, results, error };
  }
  function hint(e) {
    e = String(e || '');
    if (/incomplete input/i.test(e)) return 'The statement is not finished: check for a missing ) or a missing ; at the end.';
    if (/near "(.*?)": syntax error/i.test(e)) return `Syntax error near “${e.match(/near "(.*?)"/)[1]}”: look at the SQL just before that word (missing comma? misspelt keyword?).`;
    if (/FOREIGN KEY constraint failed/i.test(e)) return 'FOREIGN KEY constraint failed: the id you link to does not exist in the other table.';
    if (/UNIQUE constraint failed|PRIMARY KEY/i.test(e)) return 'That id is already used: a PRIMARY KEY must be unique.';
    if (/no such table: (\w+)/i.test(e)) return `There is no table called “${e.match(/no such table: (\w+)/i)[1]}”: check the spelling.`;
    if (/no such column: (\w+)/i.test(e)) return `There is no column called “${e.match(/no such column: (\w+)/i)[1]}”: check the spelling (or put text values in 'quotes').`;
    if (/already exists/i.test(e)) return 'That table already exists here: write the CREATE TABLE statement only once.';
    if (/values for \d+ columns/i.test(e)) return 'The number of values does not match the number of columns.';
    return '';
  }
  function blanks(code) { return /_{3,}/.test(code); }

  // criteria list: [label, marks, ok]
  function tableCriteria(db, t, spec, fk) {
    const out = [], ex = hasTable(db, t), c = ex ? cols(db, t) : [], col = (n) => c.find((x) => x.name === n);
    if (!ex) return [[`table <code>${t}</code> was created`, 0, false, true]];
    spec.forEach(([n, kind, m, pk]) => {
      const x = col(n), typeOk = x && (kind === 'INT' ? isInt(x.type) : kind === 'REAL' ? isReal(x.type) : isText(x.type));
      if (pk === 'one') out.push([`<code>${n}</code> is ${kind} PRIMARY KEY`, 1, !!(typeOk && x.pk)]);
      else if (pk) { out.push([`<code>${n}</code> is ${kind}`, 1, !!typeOk]); out.push([`<code>${n}</code> is the PRIMARY KEY`, m - 1, !!(x && x.pk)]); }
      else out.push([`<code>${n}</code> is ${kind}`, m, !!typeOk]);
    });
    if (fk) { const f = fks(db, t).find((k) => k.from === fk[0]); out.push([`FOREIGN KEY <code>${fk[0]}</code> → <code>${fk[1]}(${fk[2]})</code>`, fk[3] || 1, !!(f && f.table === fk[1] && (f.to === fk[2] || f.to === ''))]); }
    return out;
  }
  function parseAns(v) { try { return typeof v === 'string' ? JSON.parse(v) : v; } catch (e) { return null; } }
  function grade(q, code) {
    if (q.type === 'match') {
      const a = parseAns(code) || []; if (!a.length || a.every((x) => !x)) return { score: 0, crit: [['You have not matched any term yet', 0, false]], msg: 'Choose a meaning for each term first.' };
      const crit = q.terms.map((t, i) => [`<code>${t}</code> → ${a[i] ? a[i] + '. ' + q.meanings[a[i]] : '(no answer)'}`, 1, a[i] === q.keyList[i]]);
      const score = crit.filter((c) => c[2]).length; return { score, crit, msg: score === q.marks ? 'All terms matched correctly!' : `${score} of ${q.marks} terms matched correctly.` };
    }
    if (q.type === 'mcq') {
      const a = parseAns(code); if (!a) return { score: 0, crit: [['You have not chosen an answer yet', 0, false]], msg: 'Choose one option first.' };
      const ok = a === q.answer; return { score: ok ? q.marks : 0, crit: [[`You chose ${a}: <code>${q.options[a]}</code>`, q.marks, ok]], msg: ok ? 'Correct! ' + q.why : 'Not correct. ' + q.why };
    }
    if (!code || !code.trim()) return { score: 0, crit: [['You have not written any SQL yet', 0, false]], msg: 'Write your SQL first.' };
    if (blanks(code)) return { score: 0, crit: [['All blanks ______ are filled in', 0, false]], msg: 'Replace every ______ with SQL before checking.' };
    const r = run(q, code); let crit = [];
    if (r.error) { r.db.close(); return { score: 0, crit: [['The SQL runs without an error', 0, false]], msg: 'SQL error: ' + r.error + (hint(r.error) ? ' — ' + hint(r.error) : ''), error: r.error }; }
    const db = r.db, last = r.results.length ? r.results[r.results.length - 1] : null;
    if (q.id === 'q1') crit = tableCriteria(db, 'category', [['category_id', 'INT', 3, true], ['name', 'VARCHAR(50)', 1], ['description', 'VARCHAR(50)', 1]]);
    if (q.id === 'q2') crit = tableCriteria(db, 'product', [['product_id', 'INT', 1, 'one'], ['name', 'VARCHAR(50)', 1], ['price', 'REAL', 1]], ['category_id', 'category', 'category_id', 2]);
    if (q.id === 'q3') crit = tableCriteria(db, 'orders', [['order_id', 'INT', 1, 'one'], ['customer_name', 'VARCHAR(50)', 1], ['quantity', 'INT', 1], ['product_id', 'INT', 1]], ['product_id', 'product', 'product_id']);
    const ins = (t, exp) => { const all = rows(db, `SELECT * FROM ${t}`); return [[`one new row was added to <code>${t}</code>`, 1, all.length === 1], ['the row has exactly the right values', 1, all.length === 1 && same(all, [exp])]]; };
    if (q.id === 'q5') crit = ins('category', [1, 'Electronics', 'Phones, tablets and accessories']);
    if (q.id === 'q6') crit = ins('product', [1, 'Wireless Headphones', 149.99, 1]);
    if (q.id === 'q7' || q.id === 'q8') {
      const ref = sandbox(ALL + SEED), want = ref.exec(q.id === 'q7' ? 'SELECT * FROM product' : 'SELECT * FROM product WHERE price < 100 ORDER BY price DESC')[0]; ref.close();
      const got = last ? last.values : [], gotCols = last ? last.columns.map((c) => c.toLowerCase()) : [], colOk = last && gotCols.join() === want.columns.map((c) => c.toLowerCase()).join();
      if (q.id === 'q7') crit = [['your query returns all 8 products', 1, !!last && got.length === want.values.length], ['all columns of every product are shown', 1, !!colOk && same(sortRows(got), sortRows(want.values))]];
      else { const setOk = !!colOk && same(sortRows(got), sortRows(want.values)); crit = [['only the products under 100 SAR are shown (all columns)', 1, setOk], ['they are ordered from most expensive to cheapest', 1, setOk && same(got, want.values)]]; }
    }
    if (q.id === 'q9') { const left = rows(db, 'SELECT order_id FROM orders ORDER BY order_id').map((r) => r[0]); crit = [['order 3 was deleted', 1, !left.includes(3) && left.length > 0], ['all the other orders are still there', 1, !left.includes(3) && left.join() === '1,2,4,5,6']]; if (!left.length) crit.push(['⚠️ every order was deleted — did you forget WHERE?', 0, false]); }
    db.close();
    const score = Math.min(q.marks, crit.reduce((s, c) => s + (c[2] ? c[1] : 0), 0));
    return { score, crit, msg: score === q.marks ? 'Full marks for this question!' : 'Some parts are not right yet — read the list.' };
  }
  return { hint, parseAns, Q, STEPS, SCHEMA, SEED, ALL, ready, run, grade, cols, fks, hasTable, rows, blanks, total: 30 };
})();
