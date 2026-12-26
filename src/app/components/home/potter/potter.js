// A vessel raised on an engraved wheel between two hands: potter.js from the
// Dharmic Futures website design, with the parts it no longer drew left out.
// One turn of the story, from lump of clay to finished vessel, takes 56 seconds.
import * as I from "./kit.js";
import { HAND as H } from "./hand.js";

const TAU = Math.PI * 2,
  NP = 60;
/* half-sections of the vessel, centre of the base to rim to inside floor: [radius, height] x 14 */
const K = {
  lump: [
    [0, 0],
    [0.33, 0],
    [0.365, 0.05],
    [0.37, 0.11],
    [0.355, 0.17],
    [0.32, 0.22],
    [0.26, 0.262],
    [0.18, 0.29],
    [0.1, 0.303],
    [0.06, 0.306],
    [0.04, 0.307],
    [0.02, 0.307],
    [0.01, 0.307],
    [0, 0.307],
  ],
  cone: [
    [0, 0],
    [0.27, 0],
    [0.275, 0.07],
    [0.255, 0.17],
    [0.228, 0.27],
    [0.205, 0.37],
    [0.178, 0.47],
    [0.14, 0.55],
    [0.09, 0.595],
    [0.06, 0.605],
    [0.04, 0.607],
    [0.02, 0.607],
    [0.01, 0.607],
    [0, 0.607],
  ],
  open: [
    [0, 0],
    [0.32, 0],
    [0.35, 0.05],
    [0.365, 0.11],
    [0.37, 0.17],
    [0.372, 0.23],
    [0.37, 0.28],
    [0.355, 0.318],
    [0.32, 0.328],
    [0.27, 0.315],
    [0.225, 0.25],
    [0.2, 0.17],
    [0.14, 0.1],
    [0, 0.085],
  ],
  wall: [
    [0, 0],
    [0.27, 0],
    [0.285, 0.08],
    [0.288, 0.2],
    [0.286, 0.33],
    [0.284, 0.46],
    [0.283, 0.58],
    [0.283, 0.67],
    [0.272, 0.69],
    [0.25, 0.675],
    [0.24, 0.5],
    [0.236, 0.25],
    [0.18, 0.08],
    [0, 0.055],
  ],
  belly: [
    [0, 0],
    [0.22, 0],
    [0.29, 0.1],
    [0.385, 0.23],
    [0.425, 0.37],
    [0.385, 0.51],
    [0.3, 0.62],
    [0.262, 0.7],
    [0.25, 0.725],
    [0.23, 0.712],
    [0.255, 0.62],
    [0.385, 0.37],
    [0.22, 0.09],
    [0, 0.05],
  ],
  vessel: [
    [0, 0],
    [0.175, 0],
    [0.235, 0.07],
    [0.375, 0.22],
    [0.47, 0.4],
    [0.4, 0.58],
    [0.238, 0.695],
    [0.205, 0.765],
    [0.285, 0.872],
    [0.272, 0.884],
    [0.185, 0.765],
    [0.43, 0.4],
    [0.2, 0.08],
    [0, 0.045],
  ],
};
/* time, shape, hand height, hand gap, pose weights cup / shape / open, turn of the hands */
const T = [
  [0, "lump", 0.16, 0.02, 1, 0, 0, 0],
  [3.5, "lump", 0.18, 0, 1, 0, 0, 0.05],
  [8, "cone", 0.34, 0.035, 0.75, 0.25, 0, 0.1],
  [12, "open", 0.22, 0.0, 0.55, 0.45, 0, 0.0],
  [15, "open", 0.24, 0.0, 0.4, 0.6, 0, 0.0],
  [21, "wall", 0.46, 0.022, 0.78, 0.22, 0, 0.08],
  [27.5, "belly", 0.4, 0.012, 1, 0, 0, -0.04],
  [33.5, "vessel", 0.62, 0.0, 0.35, 0.65, 0, 0.12],
  [36.5, "vessel", 0.58, 0.16, 0.3, 0, 0.7, 0.0],
  [46, "vessel", 0.52, 0.22, 0.15, 0, 0.85, -0.05],
  [50.5, "vessel", 0.5, 0.06, 0.9, 0, 0.1, 0],
  [56, "lump", 0.16, 0.02, 1, 0, 0, 0],
];
const END = 56;
const ORDER = (p) => {
  const o = [];
  for (let i = 0; i < NP; i++) {
    const u = (i / (NP - 1)) * (p.length - 1),
      k = Math.min(p.length - 2, Math.floor(u)),
      f = u - k,
      a = p[Math.max(0, k - 1)],
      b = p[k],
      c = p[k + 1],
      d = p[Math.min(p.length - 1, k + 2)],
      h = (n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * f + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * f * f + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * f * f * f);
    o.push([Math.max(0, h(0)), Math.max(0, h(1))]);
  }
  return o;
};
const b64 = (s, A) => {
  const b = atob(s),
    u = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  return new A(u.buffer);
};

/**
 * Draws in `host` until the returned function is called. Returns null without WebGL.
 * o.frame(w, h) gives the centre and scale, o.from the second to start at,
 * o.ready runs after the first frame and o.lost if the graphics context goes.
 */
export function mount(host, o) {
  const { mul, rx, ry, rz, cl, ss, still } = I,
    S = {};
  Object.keys(K).forEach((k) => {
    S[k] = ORDER(K[k]);
  });
  const cv = document.createElement("canvas");
  cv.setAttribute("aria-hidden", "true");
  cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
  const gl = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: true, depth: true });
  if (!gl || !gl.getExtension("OES_standard_derivatives")) return null;
  const LV =
    "precision highp float;attribute vec3 a,b,c;attribute float g;uniform vec3 uB;uniform mat3 uM;uniform vec3 uT;uniform mat3 uW;uniform float uX,uD;" +
    I.CAM +
    "varying float l;void main(){vec3 p=a*uB.x+b*uB.y+c*uB.z;p.x*=uX;p.z=-p.z;vec3 P=uW*(uM*p+uT-vec3(0.,.42,0.));P.z+=.045;gl_Position=cam(P);l=g;gl_PointSize=uD*(g>1.5?1.3:g>.5?2.2:1.7);}";
  const LF =
    "precision highp float;varying float l;uniform float uO,uPt;" +
    I.FD +
    "void main(){float i=1.;if(uPt>.5){float r=length(gl_PointCoord*2.-1.);i=smoothstep(1.,.45,r);}float a=i*uO*fd()*(l>1.5?l-2.:1.);gl_FragColor=vec4(vec3(1.,.88,.64)*a,a);}";
  /* the hands as fine lines along their surface, brighter at the edges and where the slow light passes */
  const DV =
    "precision highp float;attribute vec3 a,b,c,na,nb,nc;uniform vec3 uB;uniform mat3 uM;uniform vec3 uT;uniform mat3 uW;uniform float uX,uD,uT1;" +
    I.CAM +
    "varying float al;void main(){vec3 p=(a*uB.x+b*uB.y+c*uB.z)*1.2,n=na*uB.x+nb*uB.y+nc*uB.z;vec3 Q=p;p.x*=uX;n.x*=uX;p.z=-p.z;n.z=-n.z;vec3 P=uW*(uM*p+uT-vec3(0.,.42,0.));vec3 N=normalize(uW*(uM*n)+1e-4);float ed=pow(1.-abs(N.z),2.);float fade=smoothstep(-.36,-.02,Q.y);float sw=pow(.5+.5*sin(Q.y*5.-uT1*.9),6.);al=fade*(.16+.55*ed+.45*sw);gl_Position=cam(P);gl_PointSize=uD*1.1;}";
  const DF = "precision highp float;varying float al;uniform float uO;" + I.FD + "void main(){float a=al*uO*fd();gl_FragColor=vec4(vec3(1.,.86,.6)*a,a);}";
  /* the vessel as fine dots on its surface: brighter on the lit side, along the rim of the form and in the throwing grooves; the far side shows faintly through */
  const VDV =
    "precision highp float;attribute vec2 a;uniform vec4 uP[" +
    NP +
    "];uniform mat3 uW;uniform float uS,uD,uA,uGl;uniform vec3 uK;" +
    I.CAM +
    "varying float al;void main(){int i=int(floor(a.x));float f=fract(a.x);vec4 q=mix(uP[i],uP[i+1],f);float an=a.y;vec3 p=vec3(cos(an)*q.x,q.y,sin(an)*q.x);vec3 P=uW*(p-vec3(0.,.42,0.));vec3 N=normalize(uW*vec3(cos(an)*q.z,q.w,sin(an)*q.z)+1e-4);vec3 V=normalize(vec3(0.,0.,5.)-P);float nv=dot(N,V);float fr=pow(1.-abs(nv),2.);float key=max(dot(N*sign(nv),normalize(uK)),0.);float tw=q.y*46.+(an+uS)/6.28318;float g=pow(.5+.5*cos(tw*6.28318),10.)*(.3+.7*uA);float s=a.x/" +
    (NP - 1) +
    ".;float ins=smoothstep(.64,.70,s);al=(nv>0.?1.:.2)*(.07+.5*key+.4*fr+.55*g)*(1.-ins*.55)+ins*uGl*.25;gl_Position=cam(P);gl_PointSize=uD*1.05;}";
  const VDF =
    "precision highp float;varying float al;uniform float uO;" +
    I.FD +
    "void main(){float r=length(gl_PointCoord*2.-1.);float i=smoothstep(1.,.2,r);float a=i*al*uO*fd();gl_FragColor=vec4(vec3(1.,.80,.5)*a,a);}";
  const prog = (v, f) => {
    const p = gl.createProgram();
    [
      [gl.VERTEX_SHADER, v],
      [gl.FRAGMENT_SHADER, f],
    ].forEach(([k, s]) => {
      const x = gl.createShader(k);
      gl.shaderSource(x, s);
      gl.compileShader(x);
      if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x));
      gl.attachShader(p, x);
    });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const c = {};
    return { p, u: (n) => (n in c ? c[n] : (c[n] = gl.getUniformLocation(p, n))), a: (n) => gl.getAttribLocation(p, n) };
  };
  let R0, R1, R2, R3;
  try {
    R0 = prog(
      I.RV,
      I.RF.replace(
        "c*=mix(.42,1.08,smoothstep(-1.2,1.1,P.z))*li;",
        "c*=mix(.42,1.08,smoothstep(-1.2,1.1,P.z))*li;c*=u.z>.5?mix(.5,1.,smoothstep(.45,.85,m)):.18;",
      ),
    );
    R1 = prog(VDV, VDF);
    R3 = prog(LV, LF);
    R2 = prog(DV, DF);
  } catch (e) {
    console.warn(e.message);
    return null;
  }
  host.appendChild(cv);
  const buf = (d, t) => {
    t = t || gl.ARRAY_BUFFER;
    const b = gl.createBuffer();
    gl.bindBuffer(t, b);
    gl.bufferData(t, d, gl.STATIC_DRAW);
    return b;
  };
  /* the wheel: moons on the rim, rāśis inside, petals under the clay */
  /* only rings: the 27 nakṣatras outside, the 12 rāśis, the 30 phases of the moon inside; nothing solid under the clay */
  const WH = [
    { r0: 0.86, r1: 1.04, paint: I.RING[0].paint },
    { r0: 0.665, r1: 0.845, paint: I.RING[1].paint },
    { r0: 0.5, r1: 0.65, paint: I.RING[2].paint },
  ].map((R) => {
    const d = I.solid(R, 300, 0.012, 0.004),
      tx = gl.createTexture(),
      w = 4096;
    gl.bindTexture(gl.TEXTURE_2D, tx);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, I.engrave(R, w, 256, true));
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    const an = gl.getExtension("EXT_texture_filter_anisotropic");
    if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    return { b: buf(d), n: d.length / 9, tx, w };
  });
  const VDp = [];
  for (let i = 0; i <= 3 * (NP - 1); i++) {
    const x = Math.min(NP - 1.0001, i / 3);
    for (let j = 0; j < 240; j++) VDp.push(x, ((j + (i % 2) * 0.5) / 240) * TAU);
  }
  const bVD = buf(new Float32Array(VDp)),
    NVD = VDp.length / 2;
  /* the hands as fine lines: every edge of the surface, once */
  const HE = (() => {
    const t = b64(H.i, Uint16Array),
      seen = new Set(),
      e = [];
    for (let k = 0; k < t.length; k += 3)
      for (const [a, b] of [
        [t[k], t[k + 1]],
        [t[k + 1], t[k + 2]],
        [t[k + 2], t[k]],
      ]) {
        const lo = Math.min(a, b),
          hi2 = Math.max(a, b),
          key = lo * 65536 + hi2;
        if (!seen.has(key)) {
          seen.add(key);
          e.push(lo, hi2);
        }
      }
    return new Uint16Array(e);
  })();
  const bHE = buf(HE, gl.ELEMENT_ARRAY_BUFFER),
    hp = buf(b64(H.p, Int16Array)),
    hq = buf(b64(H.q, Int8Array));
  /* the bones as a constellation, and the forearm as ordered points that thin out into the dark */
  const LN = [],
    PT = [];
  H.chains.forEach((c) => {
    for (let i = 1; i < c.length; i++) [c[i - 1], c[i]].forEach((k) => LN.push(...H.j[0][k], ...H.j[1][k], ...H.j[2][k], 0));
  });
  H.j[0].forEach((_, k) => PT.push(...H.j[0][k], ...H.j[1][k], ...H.j[2][k], /4|9|14|19|24/.test("") ? 1 : k % 5 === 4 ? 1 : 0));
  const NJ = PT.length / 10;
  for (let i = 0; i < 620; i++) {
    const u = i / 620,
      y = -0.06 - u * 1.25,
      r = 0.15 + 0.035 * Math.sin(u * 2.6),
      an = i * 2.39996,
      p = [Math.cos(an) * r * 0.72 + 0.11 + 0.02 * u, y, Math.sin(an) * r + 0.02];
    PT.push(...p, ...p, ...p, 2 + 0.62 * Math.min(1, u * 6) * Math.pow(1 - u, 1.3));
  }
  const bL = buf(new Float32Array(LN)),
    bP = buf(new Float32Array(PT));
  let raf = 0,
    seen = false,
    dead = false,
    w = 0,
    h = 0,
    d = 1,
    t0 = 0,
    held = 0;
  const m = { x: 0, tx: 0, y: 0, ty: 0 };
  const size = () => {
    w = cv.clientWidth;
    h = cv.clientHeight;
    d = Math.min(2, devicePixelRatio || 1);
    cv.width = w * d;
    cv.height = h * d;
  };
  const at = (p, n, b, k, ty, nm, st, of) => {
    const l = p.a(n);
    if (l < 0) return -1;
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.enableVertexAttribArray(l);
    gl.vertexAttribPointer(l, k, ty, nm, st, of);
    return l;
  };
  const off_ = (p, L) =>
    L.forEach((n) => {
      const l = p.a(n);
      if (l > 0) gl.disableVertexAttribArray(l);
    });
  const draw = (now) => {
    raf = 0;
    if (dead) return;
    if (!w) size();
    if (!w || !h) return;
    const q = still();
    if (!t0) t0 = now;
    const t = o.at != null ? o.at : q ? 29.5 : (now - t0) / 1000 + (o.from || 0);
    m.x += (m.tx - m.x) * 0.04;
    m.y += (m.ty - m.y) * 0.04;
    const u = t % END;
    let k = 0;
    while (k < T.length - 2 && u >= T[k + 1][0]) k++;
    const A = T[k],
      B = T[k + 1],
      e = ss(0, 1, (u - A[0]) / (B[0] - A[0])),
      mix = (i) => A[i] + (B[i] - A[i]) * e;
    /* section and its normals */
    const a = S[A[1]],
      b = S[B[1]],
      pr = a.map((v, i) => [v[0] + (b[i][0] - v[0]) * e, v[1] + (b[i][1] - v[1]) * e]),
      U = new Float32Array(NP * 4);
    pr.forEach((v, i) => {
      const x = pr[Math.max(0, i - 1)],
        y = pr[Math.min(NP - 1, i + 1)];
      let nx = y[1] - x[1],
        ny = -(y[0] - x[0]);
      const l = Math.hypot(nx, ny) || 1;
      U.set([v[0], v[1] + 0.024, nx / l, ny / l], i * 4);
    });
    const hy = mix(2),
      gp = mix(3),
      B3 = [mix(4), mix(5), mix(6)],
      tn = mix(7);
    const rad = (y) => {
      let r = 0.3;
      for (let i = 1; i < NP * 0.62; i++)
        if (pr[i][1] >= y) {
          const f = (y - pr[i - 1][1]) / Math.max(1e-4, pr[i][1] - pr[i - 1][1]);
          r = pr[i - 1][0] + (pr[i][0] - pr[i - 1][0]) * cl(f, 0, 1);
          break;
        } else r = pr[i][0];
      return r;
    };
    const f = (o.frame || ((w, h) => ({ x: w * 0.5, y: h * 0.5, R: Math.min(w, h) * 0.5 })))(w, h),
      fa = f.fade || [1e-3, 1e9],
      W = mul(rx(0.36 + m.y * 0.12), ry(m.x * 0.35)),
      sp = (t * TAU) / 30;
    gl.viewport(0, 0, cv.width, cv.height);
    gl.clearColor(0, 0, 0, 0);
    gl.depthMask(true);
    gl.colorMask(true, true, true, true);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    const key = [0.42 + m.x * 0.8, 0.62, 0.66],
      com = (p) => {
        gl.useProgram(p.p);
        gl.uniform2f(p.u("uV"), cv.width, cv.height);
        gl.uniform3f(p.u("uC"), f.x * d, f.y * d, f.R * d);
        gl.uniform3f(p.u("uF"), fa[0] * d, fa[1] * d, cv.height);
        gl.uniform3f(p.u("uK"), ...key);
        gl.uniform1f(p.u("uO"), 1);
      };
    com(R0);
    gl.uniform1f(R0.u("uO"), 0.62);
    gl.uniform4f(R0.u("uQ"), -2, 0, 0, 0.9);
    gl.uniform1i(R0.u("uX"), 0);
    gl.activeTexture(gl.TEXTURE0);
    WH.forEach((g) => {
      const M = mul(W, mul(rx(-Math.PI / 2), rz(-sp)));
      gl.uniformMatrix3fv(R0.u("uM"), false, M);
      gl.uniform2f(R0.u("uE"), 1.1 / g.w, 1.1 / 256);
      gl.bindTexture(gl.TEXTURE_2D, g.tx);
      /* the wheel lies a little below the centre of view */
      const c = W,
        y0 = -0.42 * f.R * d;
      gl.uniform3f(R0.u("uC"), f.x * d, f.y * d - y0 * c[4], f.R * d);
      at(R0, "p", g.b, 3, gl.FLOAT, false, 36, 0);
      at(R0, "n", g.b, 3, gl.FLOAT, false, 36, 12);
      at(R0, "t", g.b, 3, gl.FLOAT, false, 36, 24);
      gl.drawArrays(gl.TRIANGLES, 0, g.n);
    });
    off_(R0, ["p", "n", "t"]);
    /* where each hand rests */
    const HN = [1, -1].map((s) => {
      const an = -0.1,
        r0 = rad(hy),
        r = r0 + gp,
        p = [s * Math.cos(an) * r, hy, Math.sin(an) * r],
        lf = B3[2],
        M = mul(ry(-s * (0.1 + 0.2 * (1 - ss(0.2, 0.34, r0)) + 0.16 * lf)), mul(rz(s * (-0.08 + tn - 0.1 * lf)), rx(Math.PI / 2 - 0.3 + tn - 0.95 * lf))),
        c = [s * -0.118, 0.2, 0.02];
      const v = [0, 1, 2].map((i) => M[i] * c[0] + M[3 + i] * c[1] + M[6 + i] * c[2]);
      return { s, p, M, T: [p[0] - v[0], p[1] - v[1], p[2] - v[2]] };
    });
    const tp = (v) => [
      W[0] * v[0] + W[3] * (v[1] - 0.42) + W[6] * v[2],
      W[1] * v[0] + W[4] * (v[1] - 0.42) + W[7] * v[2],
      W[2] * v[0] + W[5] * (v[1] - 0.42) + W[8] * v[2],
    ];
    com(R1);
    gl.uniform4fv(R1.u("uP[0]"), U);
    gl.uniformMatrix3fv(R1.u("uW"), false, W);
    gl.uniform1f(R1.u("uS"), sp);
    const made = u < 12 ? ss(3, 10, u) * 0.5 : u < 36 ? 0.5 + 0.5 * ss(12, 33, u) : 1 - ss(50, 55, u);
    gl.uniform1f(R1.u("uA"), Math.max(0.18, made));
    gl.uniform1f(R1.u("uGl"), ss(33, 39, u) * (1 - ss(48, 52, u)));
    const near = Math.max(0, 1 - gp * 8);
    gl.uniform3f(R1.u("uH0"), ...(near ? tp(HN[0].p) : [9, 9, 9]));
    gl.uniform3f(R1.u("uH1"), ...(near ? tp(HN[1].p) : [9, 9, 9]));
    gl.uniform1f(R1.u("uD"), d);
    gl.uniform3f(R1.u("uK"), ...key);
    gl.depthMask(false);
    gl.blendFunc(gl.ONE, gl.ONE);
    at(R1, "a", bVD, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.POINTS, 0, NVD);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(true);
    const hand = (p, x) => {
      gl.uniform3f(p.u("uB"), ...B3);
      gl.uniformMatrix3fv(p.u("uM"), false, x.M);
      gl.uniform3f(p.u("uT"), ...x.T);
      gl.uniformMatrix3fv(p.u("uW"), false, W);
      gl.uniform1f(p.u("uX"), x.s);
    };
    com(R2);
    gl.uniform1f(R2.u("uT1"), t);
    [
      ["a", 0],
      ["b", 6],
      ["c", 12],
    ].forEach(([n, of]) => at(R2, n, hp, 3, gl.SHORT, true, 18, of));
    [
      ["na", 0],
      ["nb", 3],
      ["nc", 6],
    ].forEach(([n, of]) => at(R2, n, hq, 3, gl.BYTE, true, 9, of));
    gl.uniform1f(R2.u("uD"), d);
    gl.uniform1f(R2.u("uO"), 0.8);
    gl.depthMask(false);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.uniform1f(R2.u("uO"), 0.13);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bHE);
    HN.forEach((x) => {
      hand(R2, x);
      gl.drawElements(gl.LINES, HE.length, gl.UNSIGNED_SHORT, 0);
    });
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    off_(R2, ["a", "b", "c", "na", "nb", "nc"]);
    com(R3);
    gl.uniform1f(R3.u("uD"), d);
    gl.depthMask(false);
    gl.blendFunc(gl.ONE, gl.ONE);
    HN.forEach((x) => {
      hand(R3, x);
      [
        ["a", 0],
        ["b", 12],
        ["c", 24],
      ].forEach(([n, of]) => at(R3, n, bL, 3, gl.FLOAT, false, 40, of));
      at(R3, "g", bL, 1, gl.FLOAT, false, 40, 36);
      [
        ["a", 0],
        ["b", 12],
        ["c", 24],
      ].forEach(([n, of]) => at(R3, n, bP, 3, gl.FLOAT, false, 40, of));
      at(R3, "g", bP, 1, gl.FLOAT, false, 40, 36);
      gl.uniform1f(R3.u("uPt"), 1);
      gl.uniform1f(R3.u("uO"), 0.6);
      gl.drawArrays(gl.POINTS, 0, PT.length / 10);
    });
    off_(R3, ["a", "b", "c", "g"]);
    if (o.ready) {
      o.ready();
      o.ready = null;
    }
    if (!q && o.at == null && seen && !document.hidden) raf = requestAnimationFrame(draw);
  };
  function wake() {
    if (!raf && !dead) raf = requestAnimationFrame(draw);
  }
  const mv = (e) => {
    if (!w || !h) return;
    const b = cv.getBoundingClientRect();
    m.tx = cl((e.clientX - b.left) / b.width - 0.5, -0.6, 0.6);
    m.ty = cl((e.clientY - b.top) / b.height - 0.5, -0.6, 0.6);
  };
  const ro = new ResizeObserver(() => {
    size();
    wake();
  });
  ro.observe(cv);
  const io = new IntersectionObserver((e) => {
    seen = e[e.length - 1].isIntersecting;
    if (seen) {
      if (held) t0 += performance.now() - held;
      held = 0;
      wake();
    } else held = performance.now();
  });
  io.observe(cv);
  const rm = matchMedia("(prefers-reduced-motion: reduce)"),
    lost = (e) => {
      e.preventDefault();
      dead = true;
      cv.remove();
      o.lost && o.lost();
    };
  cv.addEventListener("webglcontextlost", lost);
  addEventListener("pointermove", mv, { passive: true });
  document.addEventListener("visibilitychange", wake);
  rm.addEventListener("change", wake);
  wake();
  const off = () => {
    if (dead) return;
    dead = true;
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    removeEventListener("pointermove", mv);
    document.removeEventListener("visibilitychange", wake);
    rm.removeEventListener("change", wake);
    cv.removeEventListener("webglcontextlost", lost);
    const x = gl.getExtension("WEBGL_lose_context");
    x && x.loseContext();
    cv.remove();
  };
  off.seek = (s) => {
    o.at = s;
    draw(0);
  };
  return off;
}
