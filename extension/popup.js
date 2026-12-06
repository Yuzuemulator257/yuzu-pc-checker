// Tabs
document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

const $ = id => document.getElementById(id);
const LEVELS = { 0: ['Below min', 'bad'], 1: ['Weak', 'warn'], 2: ['Minimum', 'warn'], 3: ['Good', 'ok'] };

function setStatus(id, level, textOverride) {
  const el = $(id);
  const [label, cls] = level === null ? ['Unknown', 'na'] : LEVELS[level];
  el.textContent = textOverride || label;
  el.className = 'st ' + cls;
}

// ---- Detection ----
function getGPU() {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return { name: null, webgl2: false };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    let name = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    const webgl2 = typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext;
    return { name: String(name), webgl2 };
  } catch (e) {
    return { name: null, webgl2: false };
  }
}

function getOS() {
  const p = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return 'Android';
  if (/win/i.test(p) || /Windows/i.test(ua)) return /Windows NT 10/.test(ua) ? 'Windows 10/11' : 'Windows';
  if (/mac/i.test(p)) return 'macOS';
  if (/linux|x11/i.test(p) || /Linux/i.test(ua)) return 'Linux';
  return p || 'Unknown';
}

// GPU tier: 0 below min, 1 integrated/weak, 2 minimum, 3 good, null unknown
function gpuTier(name) {
  if (!name) return { tier: null, integrated: false };
  const n = name.toUpperCase();
  let m;
  if (/APPLE|MESA.*LLVMPIPE|SWIFTSHADER|MICROSOFT BASIC/.test(n)) return { tier: 0, integrated: true };
  if (/ARC\s?[AB]\d/.test(n)) return { tier: 2, integrated: false };
  if (/INTEL/.test(n)) return { tier: /IRIS XE/.test(n) ? 1 : 0, integrated: true };
  if ((m = n.match(/RTX\s?(\d{4})/))) return { tier: 3, integrated: false };
  if ((m = n.match(/GTX\s?(\d{3,4})/))) {
    const num = parseInt(m[1], 10);
    if (num >= 1060 || (num >= 1650 && num <= 1699)) return { tier: 3, integrated: false };
    if (num >= 1050 || (num >= 950 && num < 1000)) return { tier: 2, integrated: false };
    return { tier: 0, integrated: false };
  }
  if ((m = n.match(/(?:GEFORCE\s)?(?:MX|GT)\s?(\d{3,4})/))) return { tier: 0, integrated: false };
  if ((m = n.match(/RX\s?(\d{3,4})/))) {
    const num = parseInt(m[1], 10);
    if (num >= 5500 || (num >= 570 && num < 600)) return { tier: 3, integrated: false };
    if (num >= 550 && num < 600) return { tier: 2, integrated: false };
    if (num >= 6000) return { tier: 3, integrated: false };
    return { tier: 1, integrated: false };
  }
  if (/RADEON.*(VEGA|GRAPHICS)|AMD RADEON\(TM\)/.test(n)) return { tier: 1, integrated: true };
  if (/QUADRO|TESLA|TITAN/.test(n)) return { tier: 3, integrated: false };
  if (/ADRENO|MALI/.test(n)) return { tier: null, integrated: false };
  return { tier: null, integrated: false };
}

function cpuTier(t) {
  if (!t) return null;
  if (t >= 12) return 3;
  if (t >= 6) return 2;   // 4-core CPUs w/o hyperthreading show 4; 6+ threads is comfortably above i5-4430
  if (t >= 4) return 2;
  return 0;
}

function ramTier(gb, integrated) {
  const minGB = integrated ? 12 : 8;
  if (gb >= 16) return 3;
  if (gb >= minGB) return 2;
  return 0;
}

// ---- Run ----
const threads = navigator.hardwareConcurrency || null;
const gpu = getGPU();
const os = getOS();
const reportedRam = navigator.deviceMemory || 8;

$('cpu-val').textContent = threads ? threads + ' threads' : 'Unknown';
$('gpu-val').textContent = gpu.name ? gpu.name.replace(/ANGLE \((.*)\)/, '$1').replace(/Direct3D.*$/i, '').replace(/,\s*$/, '') : 'Unknown';
$('os-val').textContent = os;
$('api-val').textContent = gpu.webgl2 ? 'WebGL2 OK' : 'Limited';

const ramSel = $('ram-sel');
const opts = [4, 8, 12, 16, 32];
ramSel.value = String(opts.includes(reportedRam) ? reportedRam : 8);

function evaluate() {
  const { tier: gTier, integrated } = gpuTier(gpu.name);
  const cTier = cpuTier(threads);
  const ram = parseInt(ramSel.value, 10);
  const rTier = ramTier(ram, integrated);

  setStatus('cpu-st', cTier);
  setStatus('ram-st', rTier);
  setStatus('gpu-st', gTier, integrated && gTier !== null && gTier < 2 ? 'Weak (iGPU)' : null);

  let osTier = 3, osText = 'OK';
  if (/Windows|Linux/.test(os)) { osTier = 3; osText = 'Supported'; }
  else if (os === 'macOS') { osTier = 0; osText = 'No official build'; }
  else if (os === 'Android') { osTier = 1; osText = 'Mobile'; }
  const osEl = $('os-st'); osEl.textContent = osText;
  osEl.className = 'st ' + (osTier === 3 ? 'ok' : osTier === 1 ? 'warn' : 'bad');

  const apiEl = $('api-st');
  apiEl.textContent = gpu.webgl2 ? 'Likely OK' : 'Check drivers';
  apiEl.className = 'st ' + (gpu.webgl2 ? 'ok' : 'warn');

  const tiers = [cTier, rTier, gTier, osTier].filter(t => t !== null);
  const worst = Math.min(...tiers);
  const unknown = gTier === null;
  const v = $('verdict');
  if (worst === 0) {
    v.textContent = 'Your PC is likely below the archived minimum requirements.';
    v.className = 'verdict bad';
  } else if (worst === 1) {
    v.textContent = 'Weak match. Expect poor performance with demanding games.';
    v.className = 'verdict warn';
  } else if (worst === 2) {
    v.textContent = unknown ? 'Likely meets minimum (GPU could not be identified).' : 'Your PC likely meets the minimum requirements.';
    v.className = 'verdict warn';
  } else {
    v.textContent = unknown ? 'Looks good (GPU could not be identified).' : 'Your PC likely meets the recommended requirements.';
    v.className = 'verdict ok';
  }
}

ramSel.addEventListener('change', evaluate);
evaluate();
