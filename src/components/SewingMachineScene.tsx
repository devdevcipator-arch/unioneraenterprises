import React from "react";

/**
 * Looping sewing machine illustration for the About hero. Pure SVG + CSS.
 *
 * Timing. Every cycle divides the 60s master loop, so the scene always ends
 * exactly where it began:
 *   needle / foot / lever / hum   0.5s
 *   handwheel                     2s
 *   fabric (one 480-unit tile)    15s  = 30 stitches of 16 units, one per needle cycle
 *   dashed ring / solid ring      30s / 60s, in opposite directions
 *
 * Moving groups sit inside static clip/mask groups, so the fabric slides
 * through a fixed window. Rotating groups are symmetrical about their centre,
 * which keeps the fill-box origin (and so the rotation) free of wobble.
 */

const TILE = 480;
const TILES = [0, 1, 2];
/** Needle position. A multiple of the 16-unit stitch, so it lands between stitches. */
const NEEDLE_X = 256;
const SEAM_Y = 540;

const PIECES = [
  { x: 0, fill: "#C4755B", edge: "#A9573D", thread: "#FCF9F3" },
  { x: 240, fill: "#E8C6B2", edge: "#CC9A82", thread: "#7A2F17" },
];

const CSS = `
.sew-move { transform-box: fill-box; transform-origin: center; }
.sew-ring-dashed { animation: sew-spin 30s linear infinite; }
.sew-ring-solid { animation: sew-spin 60s linear infinite reverse; }
.sew-wheel { animation: sew-spin 2s linear infinite; }
.sew-fabric { animation: sew-feed 15s linear infinite; }
.sew-needle { animation: sew-needle 0.5s ease-in-out infinite; }
.sew-foot { animation: sew-foot 0.5s ease-in-out infinite; }
.sew-lever { animation: sew-lever 0.5s ease-in-out infinite; }
.sew-hum { animation: sew-hum 0.5s ease-in-out infinite; }
@keyframes sew-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes sew-feed { from { transform: translateX(-${TILE}px); } to { transform: translateX(0px); } }
@keyframes sew-needle { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-42px); } }
@keyframes sew-foot { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-3px); } }
@keyframes sew-lever { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(38px); } }
@keyframes sew-hum { 0%, 50%, 100% { transform: translateY(0px); } 25%, 75% { transform: translateY(-1.2px); } }
@media (prefers-reduced-motion: reduce) { .sew-move { animation: none; } }
`;

export default function SewingMachineScene({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 12 800 800"
      role="img"
      aria-label="Sewing machine stitching pieces of fabric"
      className={className}
    >
      <style>{CSS}</style>
      <defs>
        <linearGradient id="sew-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#C58A75" />
          <stop offset="1" stopColor="#9A3F22" />
        </linearGradient>
        <linearGradient id="sew-base" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#A9573D" />
          <stop offset="1" stopColor="#7A2F17" />
        </linearGradient>
        {/* Fabric window: fades in at the left end, out at the right end */}
        <linearGradient
          id="sew-fade"
          gradientUnits="userSpaceOnUse"
          x1="64"
          y1="0"
          x2="736"
          y2="0"
        >
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.12" stopColor="#fff" />
          <stop offset="0.88" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask
          id="sew-window"
          maskUnits="userSpaceOnUse"
          x="64"
          y="516"
          width="672"
          height="48"
        >
          <rect x="64" y="516" width="672" height="48" fill="url(#sew-fade)" />
        </mask>
        {/* The seam only exists once the cloth has passed the needle */}
        <clipPath id="sew-stitched">
          <rect x={NEEDLE_X} y="516" width={736 - NEEDLE_X} height="48" />
        </clipPath>
        {/* Hides the bar inside the head and the tip once it is through the cloth */}
        <clipPath id="sew-above-cloth">
          <rect x="200" y="414" width="112" height={SEAM_Y - 414} />
        </clipPath>
      </defs>

      {/* Rings */}
      <g className="sew-move sew-ring-solid">
        <circle
          cx="400"
          cy="412"
          r="386"
          fill="none"
          stroke="#9A3F22"
          strokeOpacity="0.45"
          strokeWidth="2"
        />
        {/* Opposite beads make the solid ring's rotation visible */}
        <circle cx="14" cy="412" r="8" fill="#9A3F22" />
        <circle cx="786" cy="412" r="8" fill="#C58A75" />
      </g>
      <g className="sew-move sew-ring-dashed">
        <circle
          cx="400"
          cy="412"
          r="350"
          fill="none"
          stroke="#9A3F22"
          strokeOpacity="0.6"
          strokeWidth="3"
          strokeLinecap="round"
          pathLength="720"
          strokeDasharray="5 5"
        />
      </g>

      {/* Upper machine: hums very slightly. Its foot is hidden behind the steady bed. */}
      <g className="sew-move sew-hum">
        {/* Spool and thread */}
        <rect x="437" y="176" width="6" height="66" fill="#7A2F17" />
        <rect x="418" y="192" width="44" height="38" rx="3" fill="#E8C6B2" />
        <path
          d="M418 201H462M418 211H462M418 221H462"
          stroke="#C58A75"
          strokeWidth="2"
        />
        <rect x="412" y="186" width="56" height="8" rx="3" fill="#9A3F22" />
        <rect x="412" y="228" width="56" height="8" rx="3" fill="#9A3F22" />
        <path
          d="M418 211L300 222L256 238"
          fill="none"
          stroke="#7A2F17"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect x="296" y="218" width="8" height="22" rx="3" fill="#7A2F17" />

        {/* Arm, head and pillar */}
        <path
          d="M230 236H586Q622 236 622 272V534H502V376Q502 342 468 342H312V402Q312 416 298 416H214Q200 416 200 402V266Q200 236 230 236Z"
          fill="url(#sew-body)"
        />
        <path
          d="M332 322H470Q522 322 522 374V500"
          fill="none"
          stroke="#FCF9F3"
          strokeOpacity="0.35"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <rect
          x="340"
          y="266"
          width="140"
          height="30"
          rx="15"
          fill="#FCF9F3"
          fillOpacity="0.85"
        />
        <circle cx="356" cy="281" r="6" fill="#9A3F22" />
        <path
          d="M376 281H464"
          stroke="#C58A75"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="12 10"
        />
        <circle cx="562" cy="420" r="22" fill="#FCF9F3" fillOpacity="0.85" />
        <path
          d="M562 420V405"
          stroke="#9A3F22"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Take-up lever */}
        <rect x="249" y="266" width="14" height="80" rx="7" fill="#7A2F17" />
        <g className="sew-move sew-lever">
          <rect x="242" y="274" width="28" height="12" rx="6" fill="#FCF9F3" />
        </g>
        <path
          d="M216 384H296"
          stroke="#FCF9F3"
          strokeOpacity="0.35"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>

      {/* Handwheel */}
      <g className="sew-move sew-wheel">
        <circle cx="622" cy="300" r="48" fill="#7A2F17" />
        <circle cx="622" cy="300" r="37" fill="#E8C6B2" />
        <path
          d="M622 300V264M622 300L653.2 318M622 300L590.8 318"
          stroke="#7A2F17"
          strokeWidth="9"
        />
        <circle cx="622" cy="300" r="13" fill="#7A2F17" />
        <circle cx="622" cy="258" r="4" fill="#FCF9F3" />
      </g>

      {/* Steady bed */}
      <rect x="168" y="560" width="486" height="62" rx="10" fill="url(#sew-base)" />
      <path
        d="M192 591H630"
        stroke="#FCF9F3"
        strokeOpacity="0.3"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="200" y="622" width="52" height="10" rx="3" fill="#7A2F17" />
      <rect x="570" y="622" width="52" height="10" rx="3" fill="#7A2F17" />
      <rect x="64" y="514" width="672" height="52" rx="8" fill="#F6EADA" />
      <rect x="64" y="560" width="672" height="10" rx="5" fill="#C9A58F" />

      {/* Fabric feeding left to right through a fixed window */}
      <g mask="url(#sew-window)">
        <g className="sew-move sew-fabric">
          {TILES.map((tile) =>
            PIECES.map((piece) => (
              <g key={`${tile}-${piece.x}`}>
                <rect
                  x={tile * TILE + piece.x + 4}
                  y="520"
                  width="216"
                  height="38"
                  rx="4"
                  fill={piece.fill}
                />
                <rect
                  x={tile * TILE + piece.x + 4}
                  y="552"
                  width="216"
                  height="6"
                  rx="3"
                  fill={piece.edge}
                />
              </g>
            ))
          )}
        </g>
        <g clipPath="url(#sew-stitched)">
          <g className="sew-move sew-fabric">
            {TILES.map((tile) =>
              PIECES.map((piece) => (
                <path
                  key={`${tile}-${piece.x}`}
                  d={`M${tile * TILE + piece.x + 18} ${SEAM_Y}h188`}
                  stroke={piece.thread}
                  strokeWidth="3.5"
                  strokeDasharray="12 4"
                />
              ))
            )}
          </g>
        </g>
      </g>

      {/* Presser foot, then needle, both in front of the cloth */}
      <g className="sew-move sew-foot">
        <rect x="276" y="414" width="10" height="98" fill="#7A2F17" />
        <path
          d="M232 530Q224 530 220 520L228 518L236 522H270V508H292V530Z"
          fill="#7A2F17"
        />
      </g>
      <g clipPath="url(#sew-above-cloth)">
        <g className="sew-move sew-needle">
          <rect x="250" y="340" width="12" height="128" fill="#A9573D" />
          <rect x="246" y="462" width="20" height="16" rx="3" fill="#7A2F17" />
          <path d="M253 478H259V536L256 548L253 536Z" fill="#5A5048" />
        </g>
      </g>
      {/* Lower lip of the head: the bars slide up behind it */}
      <rect x="236" y="408" width="60" height="12" rx="4" fill="#7A2F17" />
    </svg>
  );
}
