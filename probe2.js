/* 로딩 측정기. 포팅 전/후 빌드가 똑같은 이 파일을 앱보다 먼저 읽는다.
   WebGPU API 호출 자리에서 재므로 three.js 길과 직접 짠 길을 같은 기준으로 견준다. */
(() => {
  const KEY = 'slopload.v2';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
  const state = read();
  if (!state || !state.running) return; // 측정 중이 아니면 아무 일도 하지 않는다
  const variant = state.plan[state.i];
  if (!variant) return;

  const QUIET_MS = 5000; // 이만큼 새 셰이더가 없고
  const FRAMES_AFTER = 150; // 막이 걷힌 뒤 이만큼 그린 다음에야 끝낸다. 포팅 전 버전은 60프레임 멈춘 메시를 묶으며 셰이더를 더 만든다
  const LIMIT_MS = 90000;
  const now = () => performance.now();
  const gpu = { modules: 0, open: 0, last: 0 };
  /** 파이프라인마다: 맡긴 때 at, 끝난 때 end, 이름, 묶어 그리기용(이미 보이는 메시를 잇는 것)인지 */
  const pipes = [];
  const twinModules = new WeakSet();
  const start = (desc) => {
    const p = { at: now(), end: null, name: String(desc?.label ?? '').slice(0, 60), twin: Boolean(desc?.vertex && twinModules.has(desc.vertex.module)) };
    pipes.push(p); gpu.open++;
    return () => { gpu.open--; p.end = now(); gpu.last = Math.max(gpu.last, p.end); };
  };
  let frames = 0, readyFrame = null;
  const count = () => { frames++; requestAnimationFrame(count); };
  requestAnimationFrame(count);

  if (typeof GPUDevice !== 'undefined') {
    const proto = GPUDevice.prototype;
    for (const name of ['createRenderPipelineAsync', 'createComputePipelineAsync']) {
      const original = proto[name];
      proto[name] = function (...args) {
        const end = start(args[0]);
        const made = original.apply(this, args);
        made.then(end, end);
        return made;
      };
    }
    for (const name of ['createRenderPipeline', 'createComputePipeline']) {
      const original = proto[name];
      proto[name] = function (...args) {
        const end = start(args[0]);
        const made = original.apply(this, args);
        // 바로 돌려받는 파이프라인은 뒤에서 컴파일된다. 그것을 쓴 그리기가 GPU에서 끝난 때를 끝으로 본다
        requestAnimationFrame(() => requestAnimationFrame(() => this.queue.onSubmittedWorkDone().then(end, end)));
        return made;
      };
    }
    const makeModule = proto.createShaderModule;
    proto.createShaderModule = function (...args) {
      gpu.modules++;
      const module = makeModule.apply(this, args);
      if (String(args[0]?.code ?? '').includes('aLocalPos')) twinModules.add(module);
      return module;
    };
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
    // 다 보임: 묶어 그리기용을 뺀 모든 셰이더까지. 세 가지를 똑같이 잰다. 모두 끝남: 묶어 그리기용까지
    const seenEnds = pipes.filter((p) => !p.twin && p.end !== null).map((p) => p.end);
    const parts = t ? [ready, markAt(t, 'home:tier2-done'), stageEnd(t, 'gpu:pipeline'), ...seenEnds].filter((v) => v !== null) : [];
    const done = why === 'ok' ? Math.max(...parts) : null;
    const late = pipes.filter((p) => ready !== null && (p.end ?? Infinity) > ready);
    const resources = performance.getEntriesByType('resource');
    const tally = t ? t.tallyList().find((x) => x.name === 'node-build') : null;
    const row = {
      v: variant, warm: state.i < state.warm, why, hidden, errors,
      ready: round(ready), done: round(done),
      compile: t ? round(stageMs(t, 'home:compile')) : null,
      tsl: variant === 'after' ? 0 : round(tally ? tally.ms : null), tslCount: tally ? tally.count : 0,
      all: why === 'ok' ? round(Math.max(done, gpu.last)) : null, tier2: t ? round(markAt(t, 'home:tier2-done')) : null, lastPipe: round(gpu.last || null), pipes: pipes.length, twins: pipes.filter((p) => p.twin).length, modules: gpu.modules,
      busy: round(busy.filter(([at]) => done === null || at < done).reduce((sum, [, ms]) => sum + ms, 0)),
      js: round(Math.max(0, ...resources.filter((r) => /\.js(\?|$)/.test(r.name)).map((r) => r.responseEnd))),
      netKB: round(resources.reduce((sum, r) => sum + (r.transferSize || 0), 0) / 1024),
      backend: t ? (t.info.backend ?? null) : null, frames, readyFrame, end: round(now()),
      late: late.map((p) => `${round(p.at)}>${round(p.end)}${p.twin ? ' 묶음' : ''} ${p.name.replace('renderPipeline_', '')}`),
    };
    const fresh = read();
    if (!fresh || !fresh.running) return;
    fresh.rows.push(row);
    fresh.i = state.i + 1;
    if (fresh.i >= fresh.plan.length) fresh.running = false;
    localStorage.setItem(KEY, JSON.stringify(fresh));
    location.replace('../?v=2');
  };

  const settled = () => {
    const t = globalThis.__loadTrace;
    if (!t || markAt(t, 'ready') === null) return false;
    readyFrame ??= frames;
    if (gpu.open > 0 || frames - readyFrame < FRAMES_AFTER) return false;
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
