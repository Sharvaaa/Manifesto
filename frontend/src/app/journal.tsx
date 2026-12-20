export function Journal() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 200"
      className="block h-auto w-full"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <defs>
        <path id="spark" d="M0-10Q1-1 6 0Q1 1 0 10Q-1 1-6 0Q-1-1 0-10Z" />
        <g id="sprig">
          <path d="M98 139Q70 113 51 81" />
          <path fill="var(--blush)" d="M57 91Q39 88 41 68Q55 71 57 91ZM70 109Q48 112 35 97Q54 93 70 109ZM67 104Q58 88 69 76Q77 91 67 104ZM85 125Q61 130 51 119Q68 112 85 125Z" />
        </g>
      </defs>
      <circle cx="180" cy="103" r="68" fill="var(--blush)" stroke="none" />
      <g className="text-rose-ink">
        <circle cx="180" cy="93" r="26" fill="var(--background)" />
        <path d="M180 56V20M168 58L162 41M156 64L140 44M148 74L135 66M192 58L198 41M204 64L220 44M212 74L225 66" />
        <use href="#spark" x="102" y="56" />
        <use href="#spark" x="266" y="39" />
        <use href="#spark" x="310" y="139" />
        <use href="#spark" x="65" y="154" />
        <use href="#sprig" />
        <use href="#sprig" transform="translate(360 0) scale(-1 1)" />
      </g>
      <path fill="var(--dusty-rose)" d="M92 95Q141 90 180 112Q223 89 268 95L289 169Q228 163 188 178Q180 184 172 178Q128 164 71 169Z" />
      <path fill="var(--card)" d="M98 91Q146 84 180 110Q214 84 262 91L282 162Q222 155 180 175Q138 155 78 162Z" />
      <path fill="var(--card)" d="M108 81Q150 79 180 110Q210 79 252 81L274 154Q220 144 180 175Q140 144 86 154Z" />
      <path d="M180 110V175" />
      <path stroke="var(--rose-mist)" d="M117 100Q142 99 165 116M113 113Q138 112 163 127M109 126Q136 125 153 135M195 116Q218 99 243 100M197 127Q222 112 247 113M201 138Q218 127 231 127" />
      <path fill="var(--dusty-rose)" d="M214 157L220 190L228 181L237 186L228 154Z" />
    </svg>
  );
}
