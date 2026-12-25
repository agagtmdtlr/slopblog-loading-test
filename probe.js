/* 로딩 측정기. 포팅 전/후 빌드가 똑같은 이 파일을 앱보다 먼저 읽는다.
   WebGPU API 호출 자리에서 재므로 three.js 길과 직접 짠 길을 같은 기준으로 견준다. */
(() => {
  const KEY = 'slopload.v1';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
  const state = read();
  if (!state || !state.running) return; // 측정 중이 아니면 아무 일도 하지 않는다
  const variant = state.plan[state.i];
  if (!variant) return;

  const QUIET_MS = 2000; // 이만큼 새 셰이더가 없으면 다 준비된 것으로 본다
  const LIMIT_MS = 90000;
  const now = () => performance.now();
  const gpu = { pipelines: 0, modules: 0, open: 0, last: 0 };
  const seen = () => { gpu.last = Math.max(gpu.last, now()); };

  if (typeof GPUDevice !== 'undefined') {
    const proto = GPUDevice.prototype;
    for (const name of ['createRenderPipelineAsync', 'createComputePipelineAsync']) {
      const original = proto[name];
      proto[name] = function (...args) {
        gpu.pipelines++; gpu.open++;
        const made = original.apply(this, args);
        const end = () => { gpu.open--; seen(); };
        made.then(end, end);
        return made;
      };
    }
    for (const name of ['createRenderPipeline', 'createComputePipeline']) {
      const original = proto[name];
      proto[name] = function (...args) {
        gpu.pipelines++; gpu.open++;
        const made = original.apply(this, args);
        // 바로 돌려받는 파이프라인은 뒤에서 컴파일된다. 그것을 쓴 그리기가 GPU에서 끝난 때를 끝으로 본다
        const end = () => { gpu.open--; seen(); };
        requestAnimationFrame(() => requestAnimationFrame(() => this.queue.onSubmittedWorkDone().then(end, end)));
        return made;
      };
    }
    const makeModule = proto.createShaderModule;
    proto.createShaderModule = function (...args) { gpu.modules++; return makeModule.apply(this, args); };
  }

  const busy = [];
  try { new PerformanceObserver((list) => { for (const e of list.getEntries()) busy.push([e.startTime, e.duration]); }).observe({ type: 'longtask', buffered: true }); } catch { /* 없는 브라우저 */ }
  let errors = 0;
  addEventListener('error', () => { errors++; }, true);
  addEventListener('unhandledrejection', () => { errors++; });
  let hidden = document.hidden;
  document.addEventListener('visibilitychange', () => { if (document.hidden) hidden = true; });
  try { navigator.wakeLock?.request('screen').catch(() => {}); } catch { /* 없는 브라우저 */ }

  addEventListener('DOMContentLoaded', () => {
    const badge = document.createElement('div');
    badge.textContent = `측정 중 ${state.i + 1}/${state.plan.length} · 화면을 만지지 마세요`;
    badge.style.cssText = 'position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:2147483647;background:#000c;color:#fff;font:14px sans-serif;padding:8px 14px;border-radius:99px;white-space:nowrap;pointer-events:none';
    document.body.append(badge);
  });

  const stageEnd = (t, name) => { const s = t.stages.find((x) => x.name === name); return s ? s.end : null; };
  const stageMs = (t, name) => { const s = t.stages.find((x) => x.name === name); return s ? s.end - s.start : null; };
  const markAt = (t, name) => { const m = t.marks.find((x) => x.name === name); return m ? m.at : null; };
  const round = (v) => (v === null || v === undefined || !Number.isFinite(v) ? null : Math.round(v));

  const finish = (why) => {
    clearInterval(timer);
    const t = globalThis.__loadTrace;
    const ready = t ? markAt(t, 'ready') : null;
    const parts = t ? [ready, markAt(t, 'home:tier2-done'), stageEnd(t, 'gpu:pipeline'), gpu.last || null].filter((v) => v !== null) : [];
    const done = why === 'ok' ? Math.max(...parts) : null;
    const resources = performance.getEntriesByType('resource');
    const tally = t ? t.tallyList().find((x) => x.name === 'node-build') : null;
    const row = {
      v: variant, warm: state.i < state.warm, why, hidden, errors,
      ready: round(ready), done: round(done),
      compile: t ? round(stageMs(t, 'home:compile')) : null,
      tsl: variant === 'after' ? 0 : round(tally ? tally.ms : null), tslCount: tally ? tally.count : 0,
      lastPipe: round(gpu.last || null), pipes: gpu.pipelines, modules: gpu.modules,
      busy: round(busy.filter(([at]) => done === null || at < done).reduce((sum, [, ms]) => sum + ms, 0)),
      js: round(Math.max(0, ...resources.filter((r) => /\.js(\?|$)/.test(r.name)).map((r) => r.responseEnd))),
      netKB: round(resources.reduce((sum, r) => sum + (r.transferSize || 0), 0) / 1024),
      backend: t ? (t.info.backend ?? null) : null,
    };
    const fresh = read();
    if (!fresh || !fresh.running) return;
    fresh.rows.push(row);
    fresh.i = state.i + 1;
    if (fresh.i >= fresh.plan.length) fresh.running = false;
    localStorage.setItem(KEY, JSON.stringify(fresh));
    location.replace('../');
  };

  const settled = () => {
    const t = globalThis.__loadTrace;
    if (!t || markAt(t, 'ready') === null || gpu.open > 0) return false;
    if (variant === 'before' && markAt(t, 'home:tier2-done') === null) return false;
    if (variant === 'after' && stageEnd(t, 'gpu:pipeline') === null) return false;
    const last = Math.max(markAt(t, 'ready'), markAt(t, 'home:tier2-done') ?? 0, stageEnd(t, 'gpu:pipeline') ?? 0, gpu.last);
    if (now() - last < QUIET_MS) return false;
    // 만든 그림을 저장한 뒤에 넘어간다. 안 그러면 다음 번이 다시 "첫 방문"이 된다
    const cache = String(t.info.resourceCache ?? '');
    return cache === 'off' || cache.includes('저장') || now() - last > 8000;
  };
  const timer = setInterval(() => {
    if (settled()) finish('ok');
    else if (now() > LIMIT_MS) finish('timeout');
  }, 200);
})();
