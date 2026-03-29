"use client";

// Glowing windows scattered across building faces
const WINDOWS = (() => {
  const wins: { x: number; y: number; w: number; h: number }[] = [];
  const seed = (n: number) => ((n * 1664525 + 1013904223) & 0xffffffff) >>> 0;
  let s = 42;
  const rand = () => { s = seed(s); return s / 0xffffffff; };

  const buildings = [
    // [x, y_top, width] — y measured from top of SVG, bottom is 600
    [30, 440, 55], [90, 460, 40], [135, 420, 70], [210, 390, 50],
    [265, 450, 45], [315, 410, 60], [380, 380, 50], [435, 400, 45],
    [485, 360, 55], [545, 390, 40], [590, 350, 65], [660, 430, 35],
    [700, 160, 52], // Empire State Building — tallest center
    [757, 360, 30], [792, 200, 44], // Chrysler
    [840, 380, 50], [895, 250, 28], // 432 Park (thin supertall)
    [928, 390, 55], [988, 370, 45], [1038, 320, 60],
    [1103, 380, 50], [1158, 400, 55], [1218, 370, 45],
    [1268, 420, 50], [1323, 440, 55], [1383, 450, 57],
  ];

  for (const [bx, by, bw] of buildings) {
    const bh = 600 - by;
    const cols = Math.floor(bw / 8);
    const rows = Math.floor(bh / 12);
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        if (rand() < 0.28) {
          wins.push({
            x: bx + 3 + c * 8,
            y: by + 6 + r * 12,
            w: 4,
            h: 5,
          });
        }
      }
    }
  }
  return wins;
})();

export default function NYCSkyline() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
      }}
    >
      <svg
        viewBox="0 0 1440 600"
        preserveAspectRatio="xMidYMax slice"
        style={{ width: "100%", height: "100%" }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#02020a" />
            <stop offset="40%" stopColor="#060920" />
            <stop offset="75%" stopColor="#0d1535" />
            <stop offset="100%" stopColor="#151f45" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="winGlow">
            <feGaussianBlur stdDeviation="0.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Subtle horizon haze */}
          <radialGradient id="haze" cx="50%" cy="100%" r="60%">
            <stop offset="0%" stopColor="#1a2a5e" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sky */}
        <rect width="1440" height="600" fill="url(#sky)" />

        {/* Horizon haze */}
        <rect width="1440" height="600" fill="url(#haze)" />

        {/* Stars */}
        {[
          [120,30],[200,60],[350,20],[450,50],[600,15],[700,45],[820,25],
          [950,55],[1050,20],[1150,40],[1280,30],[1380,60],[80,80],[300,90],
          [500,70],[750,85],[1000,75],[1200,65],[1350,85],[160,110],[420,100],
          [640,115],[880,95],[1100,105],[1320,115],
        ].map(([sx, sy], i) => (
          <circle key={i} cx={sx} cy={sy} r="0.8" fill="white" opacity={0.4 + (i % 5) * 0.1} />
        ))}

        {/* Background buildings (far, darker) */}
        <g fill="#080c1a" opacity="0.9">
          <rect x="0" y="460" width="55" height="140" />
          <rect x="60" y="480" width="40" height="120" />
          <rect x="105" y="440" width="70" height="160" />
          <rect x="180" y="410" width="50" height="190" />
          <rect x="235" y="465" width="45" height="135" />
          <rect x="285" y="425" width="60" height="175" />
          <rect x="350" y="395" width="50" height="205" />
          <rect x="405" y="415" width="45" height="185" />
          <rect x="455" y="375" width="55" height="225" />
          <rect x="515" y="405" width="40" height="195" />
          <rect x="560" y="365" width="65" height="235" />
          <rect x="630" y="445" width="35" height="155" />
          {/* Empire State Building */}
          <rect x="695" y="175" width="52" height="425" />
          {/* ESB spire */}
          <rect x="718" y="110" width="6" height="65" />
          <rect x="712" y="140" width="18" height="35" />
          {/* Setbacks */}
          <rect x="700" y="200" width="42" height="20" />
          <rect x="705" y="240" width="32" height="20" />
          {/* Chrysler Building */}
          <rect x="787" y="215" width="44" height="385" />
          <polygon points="787,215 809,155 831,215" fill="#080c1a" opacity="0.9" />
          <rect x="797" y="155" width="24" height="60" />
          <rect x="800" y="145" width="18" height="10" />
          {/* 432 Park */}
          <rect x="890" y="265" width="28" height="335" />
          <rect x="830" y="395" width="55" height="205" />
          <rect x="940" y="405" width="55" height="195" />
          <rect x="1000" y="385" width="45" height="215" />
          <rect x="1050" y="335" width="60" height="265" />
          <rect x="1115" y="395" width="50" height="205" />
          <rect x="1170" y="415" width="55" height="185" />
          <rect x="1230" y="385" width="45" height="215" />
          <rect x="1280" y="435" width="50" height="165" />
          <rect x="1335" y="455" width="55" height="145" />
          <rect x="1395" y="465" width="45" height="135" />
        </g>

        {/* Ground/street level */}
        <rect x="0" y="590" width="1440" height="10" fill="#04060f" />

        {/* Glowing windows */}
        <g filter="url(#winGlow)">
          {WINDOWS.map((w, i) => (
            <rect
              key={i}
              x={w.x}
              y={w.y}
              width={w.w}
              height={w.h}
              fill="#ffd06e"
              opacity={0.55 + (i % 7) * 0.05}
            />
          ))}
        </g>

        {/* Subtle reflection at the very bottom */}
        <rect x="0" y="592" width="1440" height="8" fill="#0d1535" opacity="0.6" />
      </svg>
    </div>
  );
}
