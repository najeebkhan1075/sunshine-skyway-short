// Sunshine Skyway, Tampa Bay, 9 May 1980. Timed to words.json (210 words, 60.135 s).
export const FPS = 30;
export const TOTAL = 1804;
export const D0 = 0.0;
export const PARK: V3 = [150, D0, -150];
export const POND_AT: V3 = [150, D0, -150];
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;
export const EXPLODE = 21.573; // bow smashed into pier (kick)
export const PATCH = 32.073; // Luckily
export const KETTLE = 42.099; // plank analogy
export type Light = "day" | "golden";
export type Crowd = "none";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number; towns?: boolean };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 135, light: "golden", crowd: "none", tau: (t) => t },
  { id: 2, a: 135, b: 297, light: "day", crowd: "none", tau: (t) => t },
  { id: 3, a: 297, b: 429, light: "day", crowd: "none", tau: (t) => t },
  { id: 4, a: 429, b: 594, light: "golden", crowd: "none", tau: (t) => t },
  { id: 5, a: 594, b: 728, light: "golden", crowd: "none", tau: (t) => t },
  { id: 6, a: 728, b: 801, light: "golden", crowd: "none", tau: (t) => t },
  { id: 7, a: 801, b: 962, light: "golden", crowd: "none", tau: (t) => t },
  { id: 8, a: 962, b: 1145, light: "golden", crowd: "none", tau: (t) => t },
  { id: 9, a: 1145, b: 1234, light: "golden", crowd: "none", tau: (t) => t },
  { id: 10, a: 1234, b: 1403, light: "day", crowd: "none", tau: (t) => t },
  { id: 11, a: 1403, b: 1525, light: "day", crowd: "none", tau: (t) => t },
  { id: 12, a: 1525, b: 1645, light: "day", crowd: "none", tau: (t) => t },
  { id: 13, a: 1645, b: 1758, light: "golden", crowd: "none", tau: (t) => t },
  { id: 14, a: 1758, b: 1804, light: "golden", crowd: "none", tau: (t) => t },
];
export const XFADE: Record<number, number> = { 10: 8, 11: 8, 13: 8, 14: 8 };
export const FLASH_AT = 135;
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};

// ---------------- camera (bridge grammar: glides 18-40 f, creeping holds, rolls) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const mix = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const full = (c: Shot): Cam => ({ fov: 40, roll: 0, ...c });
const run = (keys: Key[], f: number) => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mix(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};
const T = (f: number) => f / FPS;
const pushK = (f: number, f0: number, rate: number, punch = 0, n = 35) => {
  const x = Math.max(0, f - f0);
  let s = rate * x;
  if (punch > rate) for (let i = 0; i < Math.min(x, n); i++) s += (punch - rate) * Math.max(0, Math.min(1, (i + 0.5) / 8, (n - i - 0.5) / 8));
  return Math.exp(-s);
};
const dolly = (pos: V3, look: V3, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos: [look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look, ...rest });
const zoom = (pos: V3, look: V3, fov: number, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos, look, fov: (360 / Math.PI) * Math.atan(Math.tan((fov * Math.PI) / 360) * k), ...rest });


const S1a=(f:number)=>dolly([-42,28,74],[2,8,0],pushK(f,0,0.0018),{fov:47});
const S1b=(f:number)=>dolly([-34,24,66],[2,8,0],pushK(f,64,0.0018),{fov:44,roll:0.035});
const S2a=(f:number)=>dolly([-34,22,64],[0,9,0],pushK(f,126,0.0018),{fov:46});
const S2b=(f:number)=>dolly([30,19,58],[2,9,0],pushK(f,220,0.0018),{fov:44,roll:0.035});
const S3a=(f:number)=>dolly([-38,18,58],[3,5,22],pushK(f,301,0.0018),{fov:45});
const S3b=(f:number)=>dolly([36,17,54],[4,5,16],pushK(f,385,0.0018),{fov:43,roll:0.035});
const S4a=(f:number)=>dolly([-36,21,62],[4,8,6],pushK(f,457,0.0018),{fov:45});
const S4b=(f:number)=>dolly([-28,18,54],[5,8,4],pushK(f,525,0.0018),{fov:43,roll:0.035});
const S5a=(f:number)=>dolly([-32,20,60],[4,8,4],pushK(f,583,0.0018),{fov:45});
const S5b=(f:number)=>dolly([-24,17,52],[5,7,2],pushK(f,650,0.0018),{fov:43,roll:0.035});
const S6a=(f:number)=>dolly([-38,24,68],[2,6,4],pushK(f,704,0.0018),{fov:46});
const S6b=(f:number)=>dolly([36,22,64],[2,6,4],pushK(f,782,0.0018),{fov:44,roll:0.035});
const S7a=(f:number)=>dolly([-36,21,64],[2,7,4],pushK(f,850,0.0018),{fov:45});
const S7b=(f:number)=>dolly([-24,13,50],[4,4,6],pushK(f,912,0.0018),{fov:43,roll:0.035});
const S8a=(f:number)=>dolly([-24,19,42],[-13,12,0],pushK(f,968,0.0018),{fov:44});
const S8b=(f:number)=>dolly([26,19,44],[18,12,0],pushK(f,1032,0.0018),{fov:44,roll:0.035});
const S9a=(f:number)=>dolly([-22,18,36],[-14,13,1],pushK(f,1088,0.0016),{fov:43});
const S9b=(f:number)=>dolly([-6,17,34],[-14,12.5,0],pushK(f,1190,0.0016),{fov:42,roll:-0.035});
const S10a=(f:number)=>dolly([POND_AT[0]-10,8.5,POND_AT[2]-16],[POND_AT[0],2.4,POND_AT[2]+4],pushK(f,1281,0.0016),{fov:44});
const S10b=(f:number)=>dolly([POND_AT[0]+10,8.5,POND_AT[2]-16],[POND_AT[0],2.4,POND_AT[2]+4],pushK(f,1360,0.0016),{fov:44,roll:0.035});
const S11a=(f:number)=>dolly([-46,27,80],[2,11,0],pushK(f,1403,0.0018),{fov:46});
const S11b=(f:number)=>dolly([40,24,74],[2,11,0],pushK(f,1520,0.0018),{fov:44,roll:0.035});
const S12a=(f:number)=>dolly([30,16,58],[4,7,8],pushK(f,1525,0.0018),{fov:46});
const S12b=(f:number)=>dolly([28,19,56],[2,9,0],pushK(f,1670,0.0018),{fov:44,roll:0.035});
const S13a=(f:number)=>dolly([42,25,78],[2,11,0],pushK(f,1645,0.0016),{fov:46});
const S13b=(f:number)=>dolly([-40,23,74],[2,11,0],pushK(f,1700,0.0016),{fov:44,roll:0.035});
const S14a=(f:number)=>dolly([14,8,25],[0,3.2,-13],pushK(f,1758,0.0016),{fov:44});
const S14b=(f:number)=>dolly([-10,7,22],[0,3.2,-13],pushK(f,1782,0.0016),{fov:42,roll:-0.035});
const CAMS: Record<number, Key[]> = {
 1:[{f:0,s:S1a},{f:67,dur:26,s:S1b}],
 2:[{f:135,s:S2a},{f:216,dur:26,s:S2b}],
 3:[{f:297,s:S3a},{f:363,dur:26,s:S3b}],
 4:[{f:429,s:S4a},{f:511,dur:26,s:S4b}],
 5:[{f:594,s:S5a},{f:661,dur:26,s:S5b}],
 6:[{f:728,s:S6a},{f:764,dur:26,s:S6b}],
 7:[{f:801,s:S7a},{f:881,dur:26,s:S7b}],
 8:[{f:962,s:S8a},{f:1053,dur:26,s:S8b}],
 9:[{f:1145,s:S9a},{f:1189,dur:26,s:S9b}],
 10:[{f:1234,s:S10a},{f:1318,dur:26,s:S10b}],
 11:[{f:1403,s:S11a},{f:1464,dur:26,s:S11b}],
 12:[{f:1525,s:S12a},{f:1585,dur:26,s:S12b}],
 13:[{f:1645,s:S13a},{f:1701,dur:26,s:S13b}],
 14:[{f:1758,s:S14a},{f:1781,dur:26,s:S14b}],
};

const KICKS: [number, number][] = [[EXPLODE, 1.0]];
export const kickAt = (t: number) => {
  let a = 0;
  for (const [t0, g] of KICKS) {
    const n = Math.floor((t - t0) * FPS + 1e-6);
    if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5;
  }
  return a;
};
export const camAt = (id: number, f: number): Cam => {
  const c = run(CAMS[id], f), a = kickAt(SHOTS[id - 1].tau(T(f)));
  if (!a) return c;
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]];
  const L = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
  const m = (3 / 640) * Math.tan((c.fov * Math.PI) / 360) * L * a;
  return { ...c, look: [c.look[0] - (d[2] / h) * m, c.look[1] + 0.6 * m, c.look[2] + (d[0] / h) * m], roll: c.roll + a * 0.004 };
};
export const keyEnd = (id: number, f: number) => {
  let e = 0;
  for (const k of CAMS[id]) if (f >= k.f) e = k.f + (k.cut ? 0 : k.dur ?? 24);
  return Math.max(f, e);
};

// ---------------- lens ----------------
export type Dof = { f: number; dur?: number; cInf: number; focus?: (f: number) => V3 };
export const DOF: Dof[] = [
 {f:0,cInf:0},{f:135,cInf:0},{f:297,cInf:4,focus:()=>[6,6,10]},{f:429,cInf:0},
 {f:594,cInf:5,focus:()=>[6,8,0]},{f:728,cInf:0},{f:801,cInf:4,focus:()=>[6,4,6]},
 {f:962,cInf:6,focus:()=>[-13,12,0]},{f:1145,cInf:9,focus:()=>[-14,13,1]},
 {f:1234,cInf:10,focus:()=>[POND_AT[0],1.8,POND_AT[2]+4]},
 {f:1403,cInf:0},{f:1525,cInf:0},{f:1645,cInf:0},{f:1758,cInf:7,focus:()=>[0,4,-12]},
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
export const focusAt = (id: number, f: number): V3 => {
  const d = dofAt(f);
  return d.focus ? d.focus(f) : camAt(id, f).look;
};

export type Fg = { a: number; b: number; kit: string; pos: V3; s?: number; yaw?: number };
export const FOREGROUND: Fg[] = [];
