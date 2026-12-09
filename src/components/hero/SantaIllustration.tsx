export default function SantaIllustration() {
  return (
    <div className="santa-scene">
      <div className="santa-callout" aria-hidden="true">
        <span className="callout-small">NO LOGIN NEEDED</span>
        <p className="font-display">5 shareable cards in 5s!</p>
        <span className="callout-pointer" />
      </div>

      <div className="santa-sparkles" aria-hidden="true">
        <span>✦</span>
        <span>✧</span>
        <span>✦</span>
        <span>❄</span>
      </div>

      <svg
        className="santa-illustration"
        viewBox="0 0 520 590"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Santa Claus carrying a large sack of gifts"
      >
        <defs>
          <linearGradient id="sackGradient" x1="300" y1="80" x2="450" y2="400">
            <stop stopColor="#E7A34B" />
            <stop offset="1" stopColor="#C77B32" />
          </linearGradient>

          <linearGradient id="coatGradient" x1="150" y1="220" x2="350" y2="550">
            <stop stopColor="#F04D52" />
            <stop offset="1" stopColor="#C82F43" />
          </linearGradient>

          <linearGradient id="hatGradient" x1="150" y1="10" x2="290" y2="160">
            <stop stopColor="#FF666B" />
            <stop offset="1" stopColor="#D93548" />
          </linearGradient>
        </defs>

        {/* Snow shadow */}
        <ellipse
          cx="258"
          cy="550"
          rx="185"
          ry="20"
          fill="#B5D7E6"
          opacity=".5"
        />

        {/* Gift sack */}
        <path
          d="M301 119C335 75 380 71 421 105C471 146 474 237 454 316L435 409C420 455 353 463 324 419C299 382 287 324 284 270C276 212 273 153 301 119Z"
          fill="url(#sackGradient)"
          stroke="#A9672D"
          strokeWidth="5"
        />

        <path
          d="M294 132C327 147 373 150 435 116"
          stroke="#F8D08D"
          strokeWidth="9"
          strokeLinecap="round"
        />

        <path
          d="M304 115C342 138 388 143 425 113"
          stroke="#9F5C2A"
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* Sack patch */}
        <path
          d="M356 235L388 214L417 236L398 267L365 265L356 235Z"
          fill="#F8D18A"
          opacity=".9"
        />

        <path
          d="M379 229L385 246L402 251L385 258L379 276L373 258L356 251L373 246L379 229Z"
          fill="#FFFFFF"
        />

        {/* Santa legs */}
        <path
          d="M175 437L161 515C158 535 174 546 195 541L224 535L238 454"
          fill="#273D59"
        />

        <path
          d="M271 440L281 514C284 537 307 542 329 533L348 526L329 437"
          fill="#273D59"
        />

        {/* Boots */}
        <path
          d="M157 511C139 512 125 530 129 547C132 562 157 566 190 558L220 548C235 542 233 527 217 519L190 510L157 511Z"
          fill="#563B37"
        />

        <path
          d="M284 511C271 518 270 536 286 546C305 558 341 554 365 542C383 532 375 515 358 512L329 505L284 511Z"
          fill="#563B37"
        />

        <path
          d="M136 539C157 545 193 541 220 530"
          stroke="#FFFFFF"
          strokeWidth="9"
          strokeLinecap="round"
        />

        <path
          d="M281 535C308 547 347 544 369 526"
          stroke="#FFFFFF"
          strokeWidth="9"
          strokeLinecap="round"
        />

        {/* Arms */}
        <path
          d="M170 262C125 284 115 345 141 385L184 423L218 383L188 347L213 302"
          fill="url(#coatGradient)"
          stroke="#B92C3F"
          strokeWidth="4"
        />

        <path
          d="M331 254C367 267 385 306 367 348L343 390L307 358L324 320L303 292"
          fill="url(#coatGradient)"
          stroke="#B92C3F"
          strokeWidth="4"
        />

        {/* Arm cuffs */}
        <path
          d="M127 376L151 355L183 383L161 413C147 408 133 394 127 376Z"
          fill="#FFFFFF"
        />

        <path
          d="M335 370L366 347L384 377C379 394 363 410 348 412L335 370Z"
          fill="#FFFFFF"
        />

        {/* Body */}
        <path
          d="M175 227C192 201 228 191 262 193C301 191 337 212 350 249L366 418C371 453 344 473 310 475L180 467C145 462 132 442 144 407L175 227Z"
          fill="url(#coatGradient)"
          stroke="#B92C3F"
          strokeWidth="5"
        />

        {/* Coat fur trim */}
        <path
          d="M147 418C195 432 308 442 365 416L371 451C321 482 183 484 137 448L147 418Z"
          fill="#FFFFFF"
        />

        {/* Belt */}
        <path
          d="M145 350C211 365 302 368 359 347L362 382C293 403 207 397 141 384L145 350Z"
          fill="#563B37"
        />

        <rect
          x="236"
          y="355"
          width="45"
          height="39"
          rx="7"
          fill="#F8D48B"
          stroke="#A56C2B"
          strokeWidth="4"
        />

        <rect x="248" y="365" width="21" height="19" rx="3" fill="#563B37" />

        {/* Neck */}
        <path
          d="M216 183L215 216C214 237 284 245 286 215L282 178"
          fill="#F5B98C"
        />

        {/* Face */}
        <ellipse
          cx="251"
          cy="139"
          rx="76"
          ry="79"
          fill="#F5C49D"
          stroke="#D99B73"
          strokeWidth="3"
        />

        {/* Ears */}
        <ellipse cx="177" cy="145" rx="14" ry="21" fill="#F0B58B" />
        <ellipse cx="325" cy="145" rx="14" ry="21" fill="#F0B58B" />

        {/* Beard */}
        <path
          d="M183 148C170 173 185 207 202 220C215 245 238 261 256 263C282 260 301 240 311 219C332 198 338 164 320 146C303 177 278 185 252 184C220 185 198 172 183 148Z"
          fill="#FFFFFF"
          stroke="#E7E9E9"
          strokeWidth="4"
        />

        <path
          d="M193 191C205 201 211 219 218 226"
          stroke="#E3E8EB"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <path
          d="M308 190C298 204 292 218 286 227"
          stroke="#E3E8EB"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Eyes */}
        <ellipse cx="222" cy="139" rx="6" ry="8" fill="#433D3A" />
        <ellipse cx="279" cy="139" rx="6" ry="8" fill="#433D3A" />

        <path
          d="M208 122C216 116 228 116 236 121"
          stroke="#725047"
          strokeWidth="4"
          strokeLinecap="round"
        />

        <path
          d="M266 121C274 116 287 117 294 123"
          stroke="#725047"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Nose */}
        <ellipse cx="251" cy="157" rx="13" ry="11" fill="#ED9F83" />

        {/* Moustache */}
        <path
          d="M250 169C232 153 209 165 201 184C220 191 239 184 250 173C263 187 285 192 302 181C295 160 272 154 250 169Z"
          fill="#FFFFFF"
        />

        {/* Hat */}
        <path
          d="M179 101C185 46 227 17 269 30C299 39 313 69 319 108C282 93 229 94 179 112V101Z"
          fill="url(#hatGradient)"
          stroke="#C72D43"
          strokeWidth="4"
        />

        <path
          d="M179 98C221 80 280 78 321 100L327 125C282 110 220 113 176 132L179 98Z"
          fill="#FFFFFF"
        />

        <circle cx="274" cy="25" r="21" fill="#FFFFFF" />
        <circle cx="274" cy="25" r="10" fill="#F4F6F7" />

        {/* Mittens */}
        <ellipse
          cx="185"
          cy="401"
          rx="24"
          ry="22"
          fill="#F5C49D"
          transform="rotate(-24 185 401)"
        />

        <ellipse
          cx="341"
          cy="390"
          rx="23"
          ry="21"
          fill="#F5C49D"
          transform="rotate(25 341 390)"
        />
      </svg>
      <div className="santa-ground-snow" />
    </div>
  );
}
