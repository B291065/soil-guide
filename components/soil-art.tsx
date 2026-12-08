export function HeroSoilArt() {
  return (
    <svg
      viewBox="0 0 800 500"
      role="img"
      aria-label="ภาพประกอบหน้าตัดดินในแปลงผัก เห็นต้นกล้า ราก และชั้นดิน"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="heroSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FBF8F0" />
          <stop offset="100%" stopColor="#F0EAD9" />
        </linearGradient>
        <linearGradient id="heroTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8A6A4C" />
          <stop offset="100%" stopColor="#75583F" />
        </linearGradient>
        <linearGradient id="heroMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A98A63" />
          <stop offset="100%" stopColor="#97795A" />
        </linearGradient>
        <linearGradient id="heroDeep" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C4A87F" />
          <stop offset="100%" stopColor="#B39370" />
        </linearGradient>
        <linearGradient id="heroLeaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6E9A6B" />
          <stop offset="100%" stopColor="#4C6B54" />
        </linearGradient>
        <clipPath id="heroCut">
          <rect x="60" y="250" width="680" height="270" rx="34" />
        </clipPath>
      </defs>

      <rect width="800" height="500" fill="url(#heroSky)" />
      <circle cx="660" cy="110" r="58" fill="#EADFC8" />
      <circle cx="660" cy="110" r="36" fill="#F1E8D4" />

      <g clipPath="url(#heroCut)">
        <rect x="60" y="250" width="680" height="86" fill="url(#heroTop)" />
        <rect x="60" y="330" width="680" height="88" fill="url(#heroMid)" />
        <rect x="60" y="404" width="680" height="120" fill="url(#heroDeep)" />

        <path
          d="M60 258c60-6 118 8 170 2s104-12 158-4 108 12 166 4 116-8 186-2"
          fill="none"
          stroke="#5E4633"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.55"
        />

        <g fill="#5E4633" opacity="0.35">
          <ellipse cx="150" cy="372" rx="16" ry="8" />
          <ellipse cx="300" cy="430" rx="22" ry="10" />
          <ellipse cx="470" cy="360" rx="12" ry="6" />
          <ellipse cx="590" cy="452" rx="26" ry="11" />
          <ellipse cx="700" cy="386" rx="14" ry="7" />
          <ellipse cx="380" cy="492" rx="18" ry="8" />
          <ellipse cx="220" cy="470" rx="11" ry="5" />
        </g>

        <g fill="#FFFDF7" opacity="0.16">
          <circle cx="230" cy="300" r="3" />
          <circle cx="410" cy="316" r="2.5" />
          <circle cx="560" cy="300" r="3" />
          <circle cx="340" cy="352" r="2" />
        </g>
      </g>

      <g stroke="#3E2E22" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.85">
        <path d="M400 258v-52" />
        <path d="M400 226c-16 22-34 34-56 40" />
        <path d="M400 232c16 20 34 32 54 38" />
        <path d="M400 258c-12 34-18 62-14 96" />
        <path d="M400 258c14 30 22 56 20 88" />
        <path d="M386 300l-30 16" />
        <path d="M414 296l30 14" />
        <path d="M390 336l-24 22" />
        <path d="M410 334l26 20" />
      </g>

      <g>
        <path d="M397 206c-34-4-58-26-62-52-30 12-40 46-22 72 14 20 46 26 84 4Z" fill="url(#heroLeaf)" />
        <path d="M403 200c34-6 56-28 58-54 30 14 38 48 18 74-15 20-46 24-76 2Z" fill="url(#heroLeaf)" />
        <path d="M400 200c-6-34-2-62 6-84 22 14 32 46 26 78Z" fill="#7FAA79" />
        <path d="M362 176c-14-4-24-12-28-22" stroke="#3E2E22" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.5" />
        <path d="M440 178c14-6 22-14 26-24" stroke="#3E2E22" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.5" />
      </g>

      <g stroke="#6E9A6B" strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M118 262c6-30 2-48-6-64" />
        <path d="M146 262c2-22 8-36 18-46" />
        <path d="M690 262c-6-28 0-46 10-60" />
        <path d="M716 262c2-20 8-32 16-42" />
      </g>
    </svg>
  );
}

export function AcidLeafArt() {
  return (
    <svg
      viewBox="0 0 800 450"
      role="img"
      aria-label="ภาพประกอบใบไม้ขาดธาตุอาหารเพราะดินเปรี้ยว ใบเหลืองระหว่างเส้นใบ"
      className="h-full w-full"
    >
      <defs>
        <clipPath id="acidLeafClip">
          <path d="M400 44c96 42 152 122 152 202 0 92-70 158-152 158s-152-66-152-158c0-80 56-160 152-202Z" />
        </clipPath>
      </defs>
      <rect width="800" height="450" fill="#FBF7EC" />

      <path
        d="M400 44c96 42 152 122 152 202 0 92-70 158-152 158s-152-66-152-158c0-80 56-160 152-202Z"
        fill="#CDBF74"
      />
      <g clipPath="url(#acidLeafClip)">
        <g fill="#E5D998" opacity="0.9">
          <ellipse cx="308" cy="132" rx="62" ry="34" />
          <ellipse cx="494" cy="146" rx="60" ry="36" />
          <ellipse cx="272" cy="228" rx="58" ry="42" />
          <ellipse cx="524" cy="234" rx="58" ry="44" />
          <ellipse cx="336" cy="320" rx="48" ry="34" />
          <ellipse cx="464" cy="324" rx="48" ry="34" />
          <ellipse cx="400" cy="384" rx="72" ry="38" />
        </g>
        <g fill="#8B7A3E" opacity="0.55">
          <circle cx="300" cy="150" r="4" />
          <circle cx="330" cy="118" r="3" />
          <circle cx="486" cy="166" r="4" />
          <circle cx="512" cy="128" r="3" />
          <circle cx="268" cy="246" r="3.5" />
          <circle cx="300" cy="212" r="3" />
          <circle cx="524" cy="252" r="3.5" />
          <circle cx="500" cy="216" r="3" />
          <circle cx="342" cy="330" r="3" />
          <circle cx="462" cy="336" r="3" />
        </g>
        <path
          d="M400 44c96 42 152 122 152 202 0 92-70 158-152 158s-152-66-152-158c0-80 56-160 152-202Z"
          fill="none"
          stroke="#6E7F49"
          strokeWidth="6"
        />
      </g>

      <g stroke="#5F7444" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M400 60v340" />
        <path d="M400 150c-34-16-62-24-88-24" />
        <path d="M400 150c34-16 62-24 88-24" />
        <path d="M400 216c-40-18-72-26-102-26" />
        <path d="M400 216c40-18 72-26 102-26" />
        <path d="M400 282c-38-16-68-24-96-24" />
        <path d="M400 282c38-16 68-24 96-24" />
        <path d="M400 340c-30-12-54-18-76-18" />
        <path d="M400 340c30-12 54-18 76-18" />
      </g>
      <path d="M400 402c-8 14-16 22-24 28" stroke="#6E7F49" strokeWidth="7" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function SalineLeafArt() {
  return (
    <svg
      viewBox="0 0 800 450"
      role="img"
      aria-label="ภาพประกอบใบไม้ขอบไหม้เพราะดินเค็ม ขอบใบแห้งสีน้ำตาลม้วนเข้า"
      className="h-full w-full"
    >
      <defs>
        <clipPath id="salLeafClip">
          <path d="M400 44c96 42 152 122 152 202 0 92-70 158-152 158s-152-66-152-158c0-80 56-160 152-202Z" />
        </clipPath>
        <linearGradient id="salLeafG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7FA36D" />
          <stop offset="100%" stopColor="#5F8557" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="#FBF7EC" />

      <path
        d="M400 44c96 42 152 122 152 202 0 92-70 158-152 158s-152-66-152-158c0-80 56-160 152-202Z"
        fill="#9A5B33"
      />
      <g clipPath="url(#salLeafClip)">
        <path
          d="M400 44c96 42 152 122 152 202 0 92-70 158-152 158s-152-66-152-158c0-80 56-160 152-202Z"
          fill="url(#salLeafG)"
          transform="translate(400 224) scale(0.88) translate(-400 -224)"
        />
        <g stroke="#8E5433" strokeWidth="11" strokeLinecap="round" fill="none" opacity="0.7">
          <path d="M300 128c10 14 14 28 12 42" />
          <path d="M508 268c-8 14-20 26-34 32" />
          <path d="M336 356c8-10 18-16 30-18" />
        </g>
        <g fill="#B77A46" opacity="0.5">
          <circle cx="300" cy="104" r="9" />
          <circle cx="332" cy="140" r="6" />
          <circle cx="496" cy="112" r="8" />
          <circle cx="268" cy="200" r="7" />
          <circle cx="540" cy="210" r="8" />
          <circle cx="300" cy="360" r="9" />
          <circle cx="500" cy="366" r="8" />
        </g>
      </g>

      <g stroke="#4E7048" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M400 62v336" />
        <path d="M400 150c-32-16-58-24-82-24" />
        <path d="M400 150c32-16 58-24 82-24" />
        <path d="M400 218c-38-18-68-26-96-26" />
        <path d="M400 218c38-18 68-26 96-26" />
        <path d="M400 284c-34-14-62-22-88-22" />
        <path d="M400 284c34-14 62-22 88-22" />
      </g>

      <path d="M400 402c-6 12-14 20-22 26" stroke="#5F8557" strokeWidth="7" strokeLinecap="round" fill="none" />
    </svg>
  );
}
