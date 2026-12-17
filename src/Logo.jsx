// Malla Reddy University logo, drawn entirely in code (no image files).
//   <LogoFull />  stacked logo: emblem + "MALLA REDDY / UNIVERSITY"   (sidebar, expanded)
//   <LogoMark />  emblem only: cap, pillar "M" and laurel wreath       (sidebar, collapsed / mobile header)
// Colours come from CSS variables so they can be changed in one place (see styles.css).

const BLUE = "var(--logo-blue, #333d8f)";
const ORANGE = "var(--logo-orange, #ec6c25)";
const CX = 597; // vertical centre line of the emblem

// 5-point star centred on (x, y) with outer radius r
const star = (x, y, r) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r * 0.42 : r;
    return `${(x + rad * Math.cos(a)).toFixed(1)},${(y + rad * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

// Laurel branch (left side). Stem is a quadratic curve with leaf pairs along it.
const P0 = [412, 190], C = [268, 352], P2 = [432, 522];
const bez = (t) => [
  (1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * C[0] + t * t * P2[0],
  (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * C[1] + t * t * P2[1],
];
const tan = (t) => {
  const x = 2 * (1 - t) * (C[0] - P0[0]) + 2 * t * (P2[0] - C[0]);
  const y = 2 * (1 - t) * (C[1] - P0[1]) + 2 * t * (P2[1] - C[1]);
  const l = Math.hypot(x, y);
  return [x / l, y / l];
};
const rot = ([x, y], deg) => {
  const a = (deg * Math.PI) / 180;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};
const lens = (len, w) =>
  `M0 0C${len * 0.2} ${-w} ${len * 0.75} ${-w * 1.1} ${len} 0C${len * 0.75} ${w * 1.1} ${len * 0.2} ${w} 0 0Z`;

const NODES = 9;
const leaves = [];
for (let i = 0; i < NODES; i++) {
  const t = 0.1 + (i * 0.86) / (NODES - 1);
  const [bx, by] = bez(t);
  const T = tan(t);
  const up = [-T[0], -T[1]]; // leaves grow back up the stem
  const out = [-T[1], T[0]]; // outward normal (away from the emblem)
  const size = 44 - Math.abs(t - 0.5) * 14; // slightly smaller at the ends
  const a = rot(up, 48), b = rot(up, -48);
  const [outer, inner] = a[0] * out[0] + a[1] * out[1] > 0 ? [a, b] : [b, a];
  const deg = (v) => Math.atan2(v[1], v[0]) * (180 / Math.PI);
  leaves.push({ x: bx, y: by, ang: deg(outer), len: size });
  leaves.push({ x: bx, y: by, ang: deg(inner), len: size * 0.9 });
}
// leaf at the very top of the branch
leaves.push({ x: 412, y: 190, ang: -62, len: 40 });

const Branch = () => (
  <g fill={BLUE}>
    <path d={`M${P0} Q${C} ${P2}`} fill="none" stroke={BLUE} strokeWidth="3.2" strokeLinecap="round" />
    {leaves.map((l, i) => (
      <path key={i} d={lens(l.len, l.len * 0.23)} transform={`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)}) rotate(${l.ang.toFixed(1)})`} />
    ))}
  </g>
);

// The emblem, in a 1194-wide coordinate space centred on x = 597.
const Emblem = () => (
  <g>
    {/* stars */}
    <polygon points={star(CX, 50, 28)} fill={BLUE} />
    <polygon points={star(688, 92, 22)} fill={ORANGE} />
    <polygon points={star(500, 92, 22)} fill={ORANGE} />
    <polygon points={star(770, 125, 16)} fill={BLUE} />
    <polygon points={star(424, 125, 16)} fill={BLUE} />

    {/* laurel wreath: left branch + mirrored right branch */}
    <Branch />
    <g transform={`translate(${CX * 2} 0) scale(-1 1)`}>
      <Branch />
    </g>

    {/* graduation cap */}
    <path d="M415 172 L597 100 L782 172 L700 208 V248 H492 V208 Z" fill={ORANGE} />
    {/* tassel */}
    <rect x="415" y="172" width="5" height="40" fill={ORANGE} />
    <rect x="410" y="208" width="20" height="90" rx="4" fill={ORANGE} />

    {/* pillar "M" */}
    <path d="M492 268 H700 V475 L653 509 V311 H620 V520 L572 553 V311 H539 V487 L492 452 Z" fill={BLUE} />
  </g>
);

export function LogoMark({ className, title = "Malla Reddy University" }) {
  return (
    <svg className={className} viewBox="297 15 600 548" role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
      <Emblem />
    </svg>
  );
}

// Lettering converted to outlines, so the logo looks the same everywhere and needs no font.
const MALLA_REDDY =
  "M103.0 753.0V580.0H154.0L168.0 685.5L182.0 580.0H233.4V753.0H202.8V628.4L183.6 753.0H153.6L133.2 628.4V753.0ZM243.7 753.0 259.9 580.0H316.6L332.5 753.0H300.8L298.5 725.1H278.3L276.2 753.0ZM280.7 697.5H295.9L288.6 609.5H287.1ZM342.8 753.0V580.0H376.2V723.5H410.7V753.0ZM420.2 753.0V580.0H453.6V723.5H488.0V753.0ZM493.0 753.0 509.2 580.0H565.9L581.8 753.0H550.1L547.8 725.1H527.6L525.5 753.0ZM530.0 697.5H545.2L537.9 609.5H536.3ZM646.6 753.0V580.0H697.9Q710.8 580.0 717.3 586.0Q723.9 592.1 726.1 603.0Q728.3 613.8 728.3 628.5Q728.3 642.6 724.9 651.1Q721.4 659.5 711.8 662.8Q719.7 664.4 722.9 670.9Q726.1 677.3 726.1 687.5V753.0H693.1V685.3Q693.1 677.7 690.1 675.9Q687.1 674.1 680.4 674.1V753.0ZM680.6 644.1H688.7Q695.6 644.1 695.6 628.5Q695.6 618.3 694.1 615.2Q692.6 612.0 688.4 612.0H680.6ZM739.4 753.0V580.0H806.3V613.4H773.4V647.1H805.0V679.7H773.4V719.3H808.5V753.0ZM819.5 753.0V580.0H865.5Q883.6 580.0 892.7 590.4Q901.8 600.7 901.8 620.7V701.7Q901.8 726.3 893.5 739.6Q885.2 753.0 864.4 753.0ZM853.2 722.4H859.0Q868.2 722.4 868.2 713.2V623.9Q868.2 615.3 866.0 612.8Q863.7 610.3 856.9 610.3H853.2ZM915.5 753.0V580.0H961.6Q979.6 580.0 988.7 590.4Q997.9 600.7 997.9 620.7V701.7Q997.9 726.3 989.6 739.6Q981.2 753.0 960.4 753.0ZM949.2 722.4H955.0Q964.2 722.4 964.2 713.2V623.9Q964.2 615.3 962.0 612.8Q959.7 610.3 952.9 610.3H949.2ZM1031.8 753.0V696.1L1005.1 580.0H1038.3L1047.6 638.6L1056.9 580.0H1090.0L1063.4 696.1V753.0Z";
const UNIVERSITY =
  "M297.0 928.3Q279.0 928.3 270.5 918.2Q262.0 908.1 262.0 888.5V783.0H290.0V887.3Q290.0 890.9 290.4 894.2Q290.8 897.5 292.3 899.7Q293.7 901.8 297.0 901.8Q300.4 901.8 301.8 899.7Q303.3 897.6 303.7 894.3Q304.1 890.9 304.1 887.3V783.0H332.0V888.5Q332.0 908.1 323.5 918.2Q315.0 928.3 297.0 928.3ZM342.4 927.0V783.0H372.0L385.3 852.0V783.0H413.1V927.0H385.0L370.6 855.0V927.0ZM423.9 927.0V783.0H451.7V927.0ZM475.8 927.0 458.0 782.9H485.4L496.0 880.9L505.4 782.9H532.8L515.0 927.0ZM540.5 927.0V783.0H598.1V810.8H569.7V838.9H596.9V866.0H569.7V898.9H599.9V927.0ZM608.8 927.0V783.0H652.9Q664.0 783.0 669.6 788.0Q675.3 793.1 677.2 802.1Q679.1 811.1 679.1 823.3Q679.1 835.1 676.1 842.2Q673.2 849.2 664.9 851.9Q671.7 853.3 674.4 858.6Q677.2 864.0 677.2 872.5V927.0H648.8V870.6Q648.8 864.3 646.2 862.8Q643.6 861.3 637.9 861.3V927.0ZM638.1 836.3H645.0Q651.0 836.3 651.0 823.3Q651.0 814.9 649.7 812.3Q648.4 809.7 644.8 809.7H638.1ZM722.1 928.3Q702.4 928.3 693.7 918.5Q685.0 908.7 685.0 887.2V873.2H713.5V891.2Q713.5 896.2 715.0 899.0Q716.5 901.8 720.3 901.8Q724.2 901.8 725.7 899.5Q727.2 897.2 727.2 892.0Q727.2 885.4 725.9 880.9Q724.6 876.4 721.4 872.4Q718.1 868.3 712.4 862.9L699.5 850.7Q685.0 837.0 685.0 819.4Q685.0 801.0 693.6 791.3Q702.1 781.7 718.3 781.7Q738.1 781.7 746.4 792.2Q754.7 802.8 754.7 824.3H725.4V814.4Q725.4 811.5 723.7 809.8Q722.1 808.2 719.2 808.2Q715.8 808.2 714.2 810.1Q712.6 812.0 712.6 815.1Q712.6 818.1 714.2 821.6Q715.8 825.1 720.7 829.7L737.3 845.7Q742.3 850.4 746.4 855.7Q750.6 861.0 753.2 868.0Q755.7 875.0 755.7 885.0Q755.7 905.3 748.2 916.8Q740.7 928.3 722.1 928.3ZM763.3 927.0V783.0H791.1V927.0ZM814.2 927.0V810.7H797.1V783.0H860.1V810.7H843.0V927.0ZM884.9 927.0V879.6L861.9 783.0H890.5L898.5 831.8L906.5 783.0H935.0L912.1 879.6V927.0Z";

export function LogoFull({ className, title = "Malla Reddy University" }) {
  return (
    <svg className={className} viewBox="90 15 1010 925" role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
      <Emblem />
      <path d={MALLA_REDDY} fill={BLUE} />
      <path d={UNIVERSITY} fill={BLUE} />
    </svg>
  );
}
