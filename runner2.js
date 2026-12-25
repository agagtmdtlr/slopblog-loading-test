(() => {
  const KEY = 'slopload.v2';
  const VARIANTS = {
    before: { label: '포팅 전', url: 'before/?engine=three&profile=0&v=2' },
    beforeAll: { label: '포팅 전, 분할 로드 끔', url: 'before/?engine=three&profile=0&progressive=off&v=2' },
    after: { label: '포팅 후', url: 'after/?profile=0&v=2' },
  };
  const ROUNDS = 3;
  const REST_MS = 3000; // 기기가 뜨거워져 뒤쪽이 느려지는 것을 줄이려고 사이마다 쉰다
  const $ = (id) => document.getElementById(id);
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
  const write = (s) => localStorage.setItem(KEY, JSON.stringify(s));

  /** 준비 운동 한 바퀴 뒤, 바퀴마다 시작을 하나씩 밀어 순서 탓을 없앤다 */
  const planOf = (rounds) => {
    const names = Object.keys(VARIANTS);
    const plan = [...names];
    for (let r = 0; r < rounds; r++) for (let k = 0; k < names.length; k++) plan.push(names[(r + k) % names.length]);
    return plan;
  };
  const begin = (mode, plan, warm) => { write({ mode, plan, warm, i: 0, rows: [], running: true, at: new Date().toISOString(), env }); show(); };

  const median = (v) => { const s = [...v].sort((a, b) => a - b); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  const sec = (ms) => (ms / 1000).toFixed(2);
  const COLUMNS = [
    ['done', '장면이 다 보임'], ['ready', '로딩 화면이 걷힘'], ['all', '묶음용 셰이더까지 끝'], ['tsl', 'TSL 변환'],
  ];
  const good = (rows, v) => rows.filter((r) => r.v === v && !r.warm && r.why === 'ok' && !r.hidden);

  let env = {};
  async function readEnv() {
    try {
      const u = await navigator.userAgentData?.getHighEntropyValues(['model', 'platformVersion', 'fullVersionList']);
      if (u) env = { model: u.model, os: `${u.platform} ${u.platformVersion}`, browser: (u.fullVersionList ?? []).filter((b) => /Chrome|Edge|Samsung/.test(b.brand)).map((b) => `${b.brand} ${b.version}`).join(', ') };
      else env = { browser: navigator.userAgent };
    } catch { env = { browser: navigator.userAgent }; }
    try {
      const adapter = await navigator.gpu?.requestAdapter();
      env.gpu = adapter ? [adapter.info?.vendor, adapter.info?.architecture].filter(Boolean).join(' ') || '있음' : null;
    } catch { env.gpu = null; }
    $('env').textContent = [env.model, env.os, env.browser, env.gpu ? `WebGPU ${env.gpu}` : 'WebGPU 없음'].filter(Boolean).join(' · ');
    $('nogpu').hidden = Boolean(env.gpu);
    $('start').disabled = !env.gpu;
    for (const b of document.querySelectorAll('[data-first]')) b.disabled = !env.gpu;
  }

  function report(s) {
    const lines = [`SlopBlog 로딩 측정 2판 (${s.mode === 'first' ? '처음 방문' : '다시 방문'}) ${s.at}`, Object.entries({ ...env, ...(s.env ?? {}) }).map(([k, v]) => `${k}=${v}`).join(' | ')];
    for (const [v, { label }] of Object.entries(VARIANTS)) {
      const rows = good(s.rows, v);
      if (rows.length) lines.push(`${label} (${rows.length}번): ` + COLUMNS.map(([k, name]) => { const x = rows.map((r) => r[k]).filter((n) => n !== null); return x.length ? `${name} ${sec(median(x))}초 (${sec(Math.min(...x))}~${sec(Math.max(...x))})` : `${name} -`; }).join(', '));
    }
    lines.push('--- 원본', ...s.rows.map((r) => JSON.stringify(r)));
    return lines.join('\n');
  }

  function draw(s) {
    const all = s.rows.filter((r) => !r.warm);
    const bad = all.filter((r) => r.why !== 'ok' || r.hidden).length;
    const wrong = s.rows.some((r) => r.v !== 'after' && r.backend && !/^WebGPU/.test(r.backend));
    $('note').textContent = [
      s.mode === 'first' ? '처음 방문' : '다시 방문', `쓴 값 ${all.length - bad}개`,
      bad ? `뺀 값 ${bad}개 (다른 앱으로 갔거나 90초를 넘김)` : '',
      wrong ? '주의: 포팅 전 버전이 WebGPU가 아닌 WebGL2로 돌았어요' : '',
    ].filter(Boolean).join(' · ');
    const table = $('table');
    table.replaceChildren();
    const head = table.insertRow();
    for (const name of ['', ...COLUMNS.map((c) => c[1])]) { const th = document.createElement('th'); th.textContent = name; head.append(th); }
    for (const [v, { label }] of Object.entries(VARIANTS)) {
      const rows = good(s.rows, v);
      if (!rows.length) continue;
      const tr = table.insertRow();
      tr.insertCell().textContent = label;
      for (const [k] of COLUMNS) {
        const x = rows.map((r) => r[k]).filter((n) => n !== null);
        const td = tr.insertCell();
        if (!x.length) { td.textContent = '-'; continue; }
        td.textContent = sec(median(x));
        const small = document.createElement('small');
        small.textContent = `${sec(Math.min(...x))}~${sec(Math.max(...x))}`;
        td.append(small);
      }
    }
    $('text').value = report(s);
  }

  let timer = 0;
  function show() {
    const s = read();
    clearTimeout(timer);
    const running = Boolean(s && s.running);
    $('run').hidden = !running;
    $('home').hidden = running;
    $('result').hidden = running || !s || !s.rows.length;
    if (running) {
      $('count').textContent = `${s.i + 1} / ${s.plan.length}`;
      timer = setTimeout(() => location.replace(VARIANTS[s.plan[s.i]].url), REST_MS);
    } else if (s && s.rows.length) draw(s);
  }

  $('start').onclick = () => begin('repeat', planOf(ROUNDS), Object.keys(VARIANTS).length);
  for (const b of document.querySelectorAll('[data-first]')) b.onclick = () => begin('first', [b.dataset.first], 0);
  $('stop').onclick = () => { const s = read(); if (s) write({ ...s, running: false }); show(); };
  $('clear').onclick = () => { localStorage.removeItem(KEY); show(); };
  $('copy').onclick = async () => {
    try { await navigator.clipboard.writeText($('text').value); $('copy').textContent = '복사했어요'; }
    catch { $('text').select(); document.execCommand('copy'); $('copy').textContent = '복사했어요'; }
  };
  show();
  void readEnv().then(() => { const s = read(); if (s && !s.running && s.rows.length) draw(s); });
})();
