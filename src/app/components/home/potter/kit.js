// The engraved rings and the golden light, from instrument.js in the Dharmic
// Futures website design.
const TAU = Math.PI * 2;
const cl = (x, a, b) => Math.max(a, Math.min(b, x));
const ss = (a, b, x) => {
  x = cl((x - a) / (b - a), 0, 1);
  return x * x * x * (x * (6 * x - 15) + 10);
};
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* symbols, each in a 24 by 24 box */
const NAK = [
  "M7 21c0-4 1-6 3-8l-4 1-2-2 5-6 1-3 2 2c5 1 7 5 7 9 0 3-1 4-1 7M11.500 8h.1",
  "M3.500 5h17L12 20zM12 9.500v3.500",
  "M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2.500-6.500 1.500 1 2 2 2 3.500 1.500-2 2-5 1.500-8z",
  "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 3v18M3 12h18M5.600 5.600l12.800 12.800M18.400 5.600L5.600 18.400",
  "M8 12l4 9 4-9c0-2-2-3-4-3s-4 1-4 3M9.500 9.500C7 8 6 6 6.500 2.500M7 6.500L3.500 5M14.500 9.500C17 8 18 6 17.500 2.500M17 6.500L20.500 5",
  "M12 3c4 5.500 6 8 6 11.500a6 6 0 0 1-12 0C6 11 8 8.500 12 3z",
  "M6 3c9 2 13 8 13 9s-4 7-13 9M6 3v18M3 12h17M17 9.500l3 2.500-3 2.500",
  "M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 10c-3-3-2-7 0-7s3 4 0 7M14 12c3-3 7-2 7 0s-4 3-7 0M12 14c3 3 2 7 0 7s-3-4 0-7M10 12c-3 3-7 2-7 0s4-3 7 0",
  "M12 12a2 2 0 1 1 2 2c-3 0-5-1-5-4s3-5 6-5 6 3 6 7-4 9-9 9-9-3-9-8c0-2 .5-4 2-6",
  "M6 3v18M18 3v18M6 13h12M6 17h12M6 5c3 3 9 3 12 0",
  "M4 6v15M4 12h16c0-2-2-3-4-3H4M20 12v9",
  "M3 6v15M21 6v15M3 16h18M3 11h18",
  "M7 13V6.500a1.300 1.300 0 0 1 2.600 0V11M9.600 11V4.500a1.300 1.300 0 0 1 2.600 0V11M12.200 11V5.500a1.300 1.300 0 0 1 2.600 0V11.500M14.800 11.500V8a1.300 1.300 0 0 1 2.600 0v6.500c0 4-2.400 6.500-5.900 6.500-3 0-4.300-1.500-5.500-4L4 13.500c-.6-1.400 1.200-2.300 2-1.200L7 14",
  "M6 4h12l3.500 5L12 21 2.500 9zM2.500 9h19M12 21L8 9l2.500-5M12 21l4-12-2.500-5",
  "M12 21V11M12 13c0-5-3-7-8-7 0 5 3 7 8 7M12 11c0-5 3-7 8-7 0 5-3 7-8 7",
  "M4 21V11a8 8 0 0 1 16 0v10M8.500 21V11.500a3.500 3.500 0 0 1 7 0V21M2.500 21h19",
  "M12 5c3 4 3 9 0 13-3-4-3-9 0-13M12 18c-5 0-8-3-9-8 3 0 5 1 6.500 3M12 18c5 0 8-3 9-8-3 0-5 1-6.500 3M6 21h12",
  "M3 12a9 9 0 0 1 18 0zM12 12v7a2 2 0 0 1-4 0M12 3V1.500",
  "M12 3v6M12 9c-1 5-4 6-5 12M12 9c1 5 4 6 5 12M12 9v12M12 13c-3 1-6 2-8 5M12 13c3 1 6 2 8 5M8 3h8",
  "M12 21v-7M12 14a8 8 0 0 1-8-8c5-3 11-3 16 0a8 8 0 0 1-8 8zM12 14V4M12 14L7.500 4.500M12 14l4.500-9.500",
  "M5 4c0 9 5 15 15 16-6-4-8-9-8-16zM6 9h6.500",
  "M7 9.500a5.500 5.500 0 0 1 11 0c0 4-4 4.500-4 8a3.200 3.200 0 0 1-6 1.500M10 10a2.500 2.500 0 0 1 5 0c0 2-2.500 2-2.500 4",
  "M5 4h14l-5.500 8 5.500 8H5l5.500-8zM10 12h4",
  "M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17",
  "M4 3l13 13M20 3L7 16M14.500 18.500l4-4M9.500 18.500l-4-4M17 17l3.500 3.500M7 17l-3.500 3.500",
  "M4 8c3-4 5-4 8 0s5 4 8 0M4 16c3-4 5-4 8 0s5 4 8 0",
  "M3 12c4-6 10-6 14 0-4 6-10 6-14 0M17 12l4-4v8zM7.500 11h.1",
];
const VARA = [
  "M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14M12 13.2a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4",
  "M15.5 4.2a8 8 0 1 0 0 15.6 6.4 6.4 0 1 1 0-15.6",
  "M10 20a5 5 0 1 0 0-10 5 5 0 0 0 0 10M13.6 11.4L19.5 5.5M14.5 5h5.5v5.5",
  "M12 15.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8M8.6 3.2a3.4 3.4 0 0 0 6.8 0M12 15.5V22M9 19h6",
  "M6 8.5c0-3 2-5 4.2-5 2 0 3.3 1.4 3.3 3.4 0 3-3 6.3-7.5 9.1h13M15.5 3.5v18",
  "M12 13a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9M12 13v8.5M8.5 17.5h7",
  "M8 3v14M5 6.5h6M8 12c1.4-2.2 3.6-3.2 5.6-2.4 2 .8 2.2 3.4.2 5.8-1.6 1.9-1.5 3.9.7 5.6",
];

/* r0, r1: inner and outer radius. Each ring is engraved on an unrolled strip: x runs round the ring, y from rim (0) to inner edge (1) */
const RING = [
  {
    r0: 1.055,
    r1: 1.26,
    paint: (a) => {
      a.line(0.035, 0.012);
      a.line(0.965, 0.012);
      a.ticks(540, 0.05, 0.085, 0.006);
      a.ticks(108, 0.05, 0.12, 0.01);
      a.line(0.135, 0.008);
      a.ticks(27, 0.135, 0.865, 0.012);
      a.line(0.865, 0.008);
      a.dots(108, 0.915, 0.016);
      a.icons(NAK, 0.5, 0.5, 1.5);
    },
  },
  {
    r0: 0.845,
    r1: 1.02,
    paint: (a) => {
      a.line(0.05, 0.016);
      a.line(0.95, 0.016);
      a.line(0.15, 0.008);
      a.line(0.85, 0.008);
      a.ticks(30, 0.15, 0.25, 0.012);
      a.ticks(30, 0.75, 0.85, 0.012);
      a.moons(30, 0.5, 0.215);
    },
  },
  {
    r0: 0.66,
    r1: 0.81,
    paint: (a) => {
      a.line(0.04, 0.014);
      a.line(0.96, 0.014);
      a.braid(72, 0.115, 0.036, 2, 0.01);
      a.line(0.19, 0.009);
      a.ticks(7, 0.19, 0.81, 0.02);
      a.ticks(168, 0.81, 0.9, 0.008);
      a.line(0.81, 0.009);
      a.icons(VARA, 0.5, 0.56, 1.5);
      a.gems(7, 0.5, 0.036);
    },
  },
];

function engrave(R, W, H, soft) {
  const LO = soft ? "#5c5c5c" : "#fff",
    MID = soft ? "#8e8e8e" : "#fff",
    HI = "#fff",
    ink = (c) => {
      g.fillStyle = g.strokeStyle = c;
    };
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = "#000";
  g.fillRect(0, 0, W, H);
  const L = (TAU * (R.r0 + R.r1)) / 2 / (R.r1 - R.r0),
    U = W / L; /* L: length of the strip in ring widths */
  g.setTransform(U, 0, 0, H, 0, 0);
  g.strokeStyle = g.fillStyle = "#fff";
  g.lineCap = "round";
  g.lineJoin = "round";
  const a = {
    line: (y, w) => {
      ink(LO);
      g.fillRect(0, y - w / 2, L, w);
    },
    ticks: (n, y0, y1, w) => {
      ink(LO);
      for (let i = 0; i < n; i++) g.fillRect((i / n) * L - w / 2, y0, w, y1 - y0);
      g.fillRect(L - w / 2, y0, w, y1 - y0);
    },
    dots: (n, y, r) => {
      ink(MID);
      for (let i = 0; i < n; i++) {
        g.beginPath();
        g.arc(((i + 0.5) / n) * L, y, r, 0, TAU);
        g.fill();
      }
    },
    gems: (n, y, r) => {
      for (let i = 0; i <= n; i++) {
        const x = (i / n) * L;
        g.clearRect;
        g.fillStyle = "#000";
        g.fillRect(x - r * 2, y - r * 2.6, r * 4, r * 5.2);
        g.fillStyle = MID;
        g.beginPath();
        g.moveTo(x, y - r * 2);
        g.lineTo(x + r * 1.3, y);
        g.lineTo(x, y + r * 2);
        g.lineTo(x - r * 1.3, y);
        g.fill();
      }
    },
    braid: (n, y, h, k, w) => {
      ink(LO);
      g.lineWidth = w;
      for (let j = 0; j < k; j++) {
        g.beginPath();
        for (let i = 0; i <= n * 24; i++) {
          const x = (i / (n * 24)) * L,
            v = y + h * Math.sin((i / 24) * TAU + (j * TAU) / k);
          i ? g.lineTo(x, v) : g.moveTo(x, v);
        }
        g.stroke();
      }
    },
    arch: (n, y0, y1, w, o) => {
      ink(MID);
      g.lineWidth = w;
      const s = L / n;
      for (let i = -1; i <= n; i++) {
        const x = (i + (o || 0)) * s;
        g.beginPath();
        g.moveTo(x, y0);
        g.bezierCurveTo(x, y0 + (y1 - y0) * 0.6, x + s * 0.36, y0 + (y1 - y0) * 0.7, x + s / 2, y1);
        g.bezierCurveTo(x + s * 0.64, y0 + (y1 - y0) * 0.7, x + s, y0 + (y1 - y0) * 0.6, x + s, y0);
        g.stroke();
      }
    },
    icons: (P, y, size, w) =>
      P.forEach((p, i) => {
        ink(HI);
        g.save();
        g.translate(((i + 0.5) / P.length) * L, y);
        g.scale(size / 24, size / 24);
        g.translate(-12, -12);
        g.lineWidth = w;
        g.stroke(new Path2D(p));
        g.restore();
      }),
    moons: (n, y, r) => {
      ink(HI);
      for (let i = 0; i < n; i++) {
        const x = ((i + 0.5) / n) * L,
          f = ((i + 1) / n) * 2 * Math.PI,
          k = Math.cos(f),
          wax = i < n / 2;
        g.lineWidth = 0.016;
        g.beginPath();
        g.arc(x, y, r, 0, TAU);
        g.stroke();
        g.beginPath();
        g.arc(x, y, r, -Math.PI / 2, Math.PI / 2, !wax);
        g.ellipse(x, y, Math.abs(k) * r, r, 0, Math.PI / 2, -Math.PI / 2, wax ? k > 0 : k < 0);
        g.fill();
      }
    },
  };
  R.paint(a);
  return c;
}

/* a ring of real thickness with bevelled edges: position, normal, uv, face */
function solid(R, N, h, b) {
  const { r0, r1 } = R,
    pr = [
      [r0 + b, h],
      [r1 - b, h],
      [r1, h - b],
      [r1, -h + b],
      [r1 - b, -h],
      [r0 + b, -h],
      [r0, -h + b],
      [r0, h - b],
    ],
    V = [];
  for (let k = 0; k < 8; k++) {
    const A = pr[k],
      B = pr[(k + 1) % 8],
      d = [B[0] - A[0], B[1] - A[1]],
      l = Math.hypot(d[0], d[1]),
      nr = (-d[1] / l) * -1,
      nz = d[0] / l,
      face = k === 0 ? 1 : k === 4 ? 2 : 0,
      va = (r1 - A[0]) / (r1 - r0),
      vb = (r1 - B[0]) / (r1 - r0);
    const P = (i, p, v) => {
      const u = (i / N) * TAU,
        c = Math.cos(u),
        s = Math.sin(u);
      V.push(c * p[0], s * p[0], p[1], c * nr, s * nr, nz, i / N, v, face);
    };
    for (let i = 0; i < N; i++) {
      P(i, A, va);
      P(i + 1, A, va);
      P(i, B, vb);
      P(i, B, vb);
      P(i + 1, A, va);
      P(i + 1, B, vb);
    }
  }
  return new Float32Array(V);
}

const CAM =
  "uniform vec2 uV;uniform vec3 uC;vec4 cam(vec3 p){float q=1.-p.z*.20;vec2 s=uC.xy+vec2(p.x,-p.y)*uC.z/q;return vec4((s.x/uV.x*2.-1.)*q,(1.-s.y/uV.y*2.)*q,-p.z*.3*q,q);}";
const FD = "uniform vec3 uF;float fd(){float y=uF.z-gl_FragCoord.y;return mix(1.,1.-smoothstep(uF.x,uF.y,y),.96)*mix(.10,1.,smoothstep(uF.x*.14,uF.x*.42,y));}";
const RV =
  "precision highp float;attribute vec3 p;attribute vec3 n;attribute vec3 t;uniform mat3 uM;" +
  CAM +
  "varying vec3 P,N,R,T;varying vec3 u;void main(){P=uM*p;N=uM*n;vec3 e=normalize(vec3(p.xy,0.));R=uM*e;T=uM*vec3(-e.y,e.x,0.);u=t;gl_Position=cam(P);}";
const ENV =
  "vec3 env(vec3 r,float ro){vec3 c=mix(vec3(.010,.013,.030),vec3(.075,.085,.16),smoothstep(-.5,1.,r.y));float a=dot(r,normalize(uK));c+=vec3(3.6,3.05,2.35)*smoothstep(.80-ro*.5,.985,a);c+=vec3(.95,.80,.62)*smoothstep(.10-ro,.75,a)*.42;float b=dot(r,normalize(vec3(-.72,-.18,.52)));c+=vec3(.34,.46,.95)*smoothstep(.72-ro*.5,.98,b);c+=vec3(.50,.40,.28)*exp(-pow((r.y+.12)*5.,2.))*.55;return c;}" +
  "float h1(float x){return fract(sin(x*127.1)*43758.5453);}float ns(float x){float i=floor(x),f=fract(x);return mix(h1(i),h1(i+1.),f*f*(3.-2.*f));}" +
  "vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}";
const RF =
  "precision highp float;varying vec3 P,N,R,T,u;uniform sampler2D uX;uniform vec4 uQ;uniform vec3 uK;uniform vec2 uE;uniform float uO;" +
  FD +
  ENV +
  "void main(){vec3 n=normalize(N),V=normalize(vec3(0.,0.,5.)-P);float m=1.,ro=.20,br=0.;if(u.z>.5){vec2 q=vec2(u.z>1.5?1.-u.x:u.x,u.y);float s=u.z>1.5?-1.:1.;m=texture2D(uX,q).r;float a=texture2D(uX,q+vec2(uE.x,0.)).r-texture2D(uX,q-vec2(uE.x,0.)).r,b=texture2D(uX,q+vec2(0.,uE.y)).r-texture2D(uX,q-vec2(0.,uE.y)).r;br=ns(u.y*210.)*.6+ns(u.y*57.)*.4;n=normalize(n-normalize(T)*a*.55*s+normalize(R)*b*.55+normalize(R)*(br-.5)*.10*(1.-m*.7));ro=mix(.42,.16,m);}" +
  "vec3 r=reflect(-V,n);float nv=max(dot(n,V),0.),fr=pow(1.-nv,5.);vec3 gold=vec3(1.,.64,.235);float d=length(P);vec3 L=-P/d;float at=1./(.10+d*d*1.6);float li=uQ.w;" +
  "float wv=exp(-pow((d-uQ.x)*8.5,2.))*uQ.y;" +
  "vec3 g=env(r,ro)*mix(gold,vec3(1.),fr);g+=gold*gold*(.075+.05*n.y);g+=gold*vec3(1.,.86,.62)*max(dot(n,L),0.)*at*1.5*li;g+=gold*pow(max(dot(r,L),0.),28.)*at*2.2*li;" +
  "vec3 e=vec3(.0035,.0050,.0135)*(1.+br*.8)+env(r,.5)*vec3(.0062,.0070,.0100)+env(r,.4)*.40*fr+vec3(.10,.065,.03)*at*li*.10;" +
  "vec3 c=mix(e,g,smoothstep(.18,.72,m));c+=vec3(1.,.80,.45)*wv*(m*1.5+.02);c*=mix(.42,1.08,smoothstep(-1.2,1.1,P.z))*li;c=pow(aces(c*.98),vec3(.4545));float f=fd()*uO;gl_FragColor=vec4(c*f,f);}";

const mul = (a, b) => {
  const o = new Array(9);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o[i * 3 + j] = a[j] * b[i * 3] + a[3 + j] * b[i * 3 + 1] + a[6 + j] * b[i * 3 + 2];
  return o;
};
const rx = (t) => {
  const c = Math.cos(t),
    s = Math.sin(t);
  return [1, 0, 0, 0, c, s, 0, -s, c];
};
const ry = (t) => {
  const c = Math.cos(t),
    s = Math.sin(t);
  return [c, 0, -s, 0, 1, 0, s, 0, c];
};
const rz = (t) => {
  const c = Math.cos(t),
    s = Math.sin(t);
  return [c, s, 0, -s, c, 0, 0, 0, 1];
};

export { solid, engrave, RING, RV, RF, ENV, FD, CAM, mul, rx, ry, rz, cl, ss, still };
