export type FieldDirection = "Learn" | "Build" | "Earn" | "Invest";

const center = [270, 160] as const;
const routes: Record<FieldDirection, { path: string; x: number; y: number }> = {
  Learn: { path: "M39 268 C64 268 80 262 104 249", x: 104, y: 249 },
  Build: { path: "M39 268 C91 268 112 246 144 225 Q160 224 175 239", x: 175, y: 239 },
  Earn: { path: "M39 268 C91 268 112 246 144 225 Q160 224 175 239 C218 291 310 292 360 240", x: 360, y: 240 },
  Invest: { path: "M39 268 C91 268 112 246 144 225 Q160 224 175 239 C218 291 310 292 360 240 C420 231 414 159 429 124 S466 58 507 50", x: 507, y: 50 },
};

function point(angle: number, radius: number) {
  const a = (angle - 90) * Math.PI / 180;
  return [Number((center[0] + Math.cos(a) * radius).toFixed(3)), Number((center[1] + Math.sin(a) * radius).toFixed(3))];
}

function pair(p: number[]) {
  return p[0].toFixed(2) + "," + p[1].toFixed(2);
}

export default function CompassPlate({ direction }: { direction: FieldDirection }) {
  const route = routes[direction];
  return (
    <svg className="skill-illustration" viewBox="0 0 540 320" role="img" aria-labelledby="compass-title">
      <title id="compass-title">{"Field map highlighting the " + direction + " route"}</title>
      <defs>
        <pattern id="map-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="#9eaa98" strokeWidth=".65" opacity=".42" />
        </pattern>
        <pattern id="rose-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <path d="M0 0V4" stroke="#174d54" strokeWidth=".8" opacity=".45" />
        </pattern>
        <clipPath id="map-clip"><rect x="14" y="6" width="512" height="306" rx="2" /></clipPath>
      </defs>
      <g clipPath="url(#map-clip)">
        <rect x="14" y="6" width="512" height="306" fill="url(#map-grid)" />
        <g fill="none" stroke="#879d8e" strokeWidth="1" opacity=".42">
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={"M-26 " + (73 + i * 13) + " C 31 " + (38 + i * 12) + ", 59 " + (95 + i * 12) + ", 106 " + (60 + i * 12) + " S 159 " + (14 + i * 11) + ", 185 " + (31 + i * 12)} />
          ))}
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d={"M355 " + (222 + i * 11) + " C 403 " + (184 + i * 12) + ", 426 " + (246 + i * 11) + ", 463 " + (207 + i * 11) + " S 520 " + (169 + i * 12) + ", 566 " + (192 + i * 12)} />
          ))}
        </g>
        <path d={routes.Invest.path} fill="none" stroke="#78968a" strokeWidth="1.5" strokeDasharray="4 5" />
        <path key={"trace-" + direction} className="route-trace" d={route.path} pathLength="1" fill="none" stroke="#20675d" strokeWidth="3" strokeLinecap="round" />
        <g fill="none" stroke="#55776e" strokeWidth="1">
          <circle cx="270" cy="160" r="112" strokeDasharray="2 4" opacity=".65" />
          <circle cx="270" cy="160" r="102" fill="#e6e9dc" strokeWidth="1.5" />
          <circle cx="270" cy="160" r="94" />
          {Array.from({ length: 72 }, (_, i) => {
            const a = point(i * 5, i % 3 === 0 ? 87 : 91);
            const b = point(i * 5, 97);
            return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} strokeWidth={i % 3 === 0 ? 1.5 : .8} />;
          })}
        </g>
        <g stroke="#245c60" strokeWidth="1.2" strokeLinejoin="round">
          {Array.from({ length: 8 }, (_, i) => {
            const a = i * 45;
            const tip = point(a, i % 2 === 0 ? 83 : 62);
            const left = point(a - 90, i % 2 === 0 ? 12 : 10);
            const right = point(a + 90, i % 2 === 0 ? 12 : 10);
            return (
              <g key={i}>
                <polygon points={pair([...center]) + " " + pair(left) + " " + pair(tip)} fill={i % 2 === 0 ? "#245c60" : "#6b9481"} />
                <polygon points={pair([...center]) + " " + pair(tip) + " " + pair(right)} fill={i % 2 === 0 ? "#b3c8ae" : "#d1d6bc"} />
                <polygon points={pair([...center]) + " " + pair(tip) + " " + pair(right)} fill="url(#rose-hatch)" stroke="none" />
              </g>
            );
          })}
          <circle cx="270" cy="160" r="5" fill="#e6e9dc" />
        </g>
        <g fill="#36594f" fontFamily="monospace" fontSize="10" fontWeight="bold" textAnchor="middle">
          <text x="270" y="42">N</text><text x="270" y="284">S</text>
          <text x="149" y="164">W</text><text x="391" y="164">E</text>
        </g>
        <g stroke="#426f66" strokeWidth="1.4" strokeLinejoin="round" fill="#d2dac5">
          <path d="M54 219q13-6 25 2 13-8 26-2v17q-14-5-26 2-12-7-25-2Z" />
          <path d="M79 221v17M59 224q9-3 15 2m11 0q8-5 15-2M59 229q8-3 15 2m11 0q8-5 15-2" fill="none" strokeWidth=".9" />
        </g>
        <g stroke="#426f66" strokeWidth="1.4" strokeLinejoin="round">
          <path d="M434 104h62M439 99V86h9v13m6 0V78h9v21m6 0V69h9v30m6 0V60h9v39" fill="#a9c3a7" />
          <path d="m439 81 14-8 13-7 16-14 10-7m-9 1 9-1-3 8" fill="none" />
        </g>
        <g fill="#55776e" fontFamily="monospace" fontSize="8" letterSpacing="1">
          <text x="46" y="253">STUDY</text><text x="433" y="117">GROWTH</text>
        </g>
        <circle cx="39" cy="268" r="4" fill="#e6e9dc" stroke="#20675d" strokeWidth="2" />
        <g key={"marker-" + direction} className="route-marker">
          <circle cx={route.x} cy={route.y} r="8" fill="#e6e9dc" stroke="#20675d" strokeWidth="1.5" />
          <circle cx={route.x} cy={route.y} r="3.5" fill="#20675d" />
        </g>
      </g>
    </svg>
  );
}





