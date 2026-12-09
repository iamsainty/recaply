"use client";

import { useState, type SyntheticEvent } from "react";
import { useRouter } from "next/navigation";
import { FaArrowRight } from "react-icons/fa6";
import { FiLoader } from "react-icons/fi";

import { usePlatformRecap } from "@/hooks/platforms/usePlatformRecap";
import { storeGithubRecap } from "@/utils/storage/recap";

interface Props {
  viewedUsername?: string;
}

export default function GithubGetYoursPanel({ viewedUsername }: Props) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const { loading, loadingStep, error, clearError, generateRecap } =
    usePlatformRecap();

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    const recap = await generateRecap(username);
    if (recap) {
      await storeGithubRecap(recap);
      router.push(`/github/recap-${recap.data.recapId}`);
    }
  }

  return (
    <section className="github-get-yours-panel">
      <div className="gy-decoration gy-star gy-star-one" aria-hidden="true">
        ✦
      </div>
      <div className="gy-decoration gy-star gy-star-two" aria-hidden="true">
        ✧
      </div>
      <div className="gy-decoration gy-snow gy-snow-one" aria-hidden="true">
        ❄
      </div>
      <div className="gy-decoration gy-snow gy-snow-two" aria-hidden="true">
        ❄
      </div>

      <div className="gy-speech-bubble">
        <span className="gy-speech-small">PSST... YOUR TURN!</span>
        <strong className="font-display">
          {viewedUsername
            ? `Liked @${viewedUsername}'s recap?`
            : "Your year deserves a recap too!"}
        </strong>
        <span className="gy-bubble-tail" aria-hidden="true" />
      </div>

      <div className="gy-santa-wrap">
        <svg
          className="gy-santa"
          viewBox="0 0 420 460"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Cheerful Santa Claus waving and carrying a gift sack"
        >
          <defs>
            <linearGradient id="gy2-coat" x1="100" y1="200" x2="300" y2="430">
              <stop stopColor="#F75B61" />
              <stop offset="1" stopColor="#C92842" />
            </linearGradient>
            <linearGradient id="gy2-hat" x1="100" y1="10" x2="280" y2="170">
              <stop stopColor="#FF777A" />
              <stop offset="1" stopColor="#D72E48" />
            </linearGradient>
            <linearGradient id="gy2-sack" x1="290" y1="130" x2="390" y2="380">
              <stop stopColor="#E9B35D" />
              <stop offset="1" stopColor="#C47C36" />
            </linearGradient>
          </defs>

          {/* Ground shadow */}
          <ellipse
            cx="209"
            cy="435"
            rx="166"
            ry="16"
            fill="#9CC9DD"
            opacity=".45"
          />

          {/* Gift sack */}
          <path
            d="M290 155C316 119 357 119 385 151C413 184 407 267 389 332C375 384 315 395 287 353C267 324 267 198 290 155Z"
            fill="url(#gy2-sack)"
            stroke="#A96830"
            strokeWidth="5"
          />
          <path
            d="M284 156C318 177 365 179 397 151"
            stroke="#F8D28E"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M300 148C329 164 369 166 389 150"
            stroke="#9C612F"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M326 257L348 236L370 254L357 280L331 279L326 257Z"
            fill="#F8D28E"
          />
          <path
            d="M348 247L354 261L368 266L354 272L348 286L342 272L328 266L342 261L348 247Z"
            fill="white"
          />

          {/* Legs */}
          <path
            d="M140 365L128 416C125 438 150 447 179 438L205 420L194 367Z"
            fill="#293F5B"
          />
          <path
            d="M222 365L239 418C247 439 274 441 293 425L302 415L274 363Z"
            fill="#293F5B"
          />

          {/* Boots */}
          <path
            d="M127 412C104 414 91 435 108 449C126 461 165 451 187 441C204 432 193 417 178 414L151 405Z"
            fill="#563B37"
          />
          <path
            d="M235 417C218 427 224 448 247 453C273 459 309 448 317 434C324 419 306 412 289 414L263 406Z"
            fill="#563B37"
          />
          <path
            d="M108 438C128 446 163 440 189 428"
            stroke="white"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M232 439C258 450 295 444 315 426"
            stroke="white"
            strokeWidth="9"
            strokeLinecap="round"
          />

          {/* Body */}
          <path
            d="M119 209C138 178 175 163 214 166C255 163 289 187 304 224L321 377C325 407 299 422 266 421H136C102 420 88 397 98 368L119 209Z"
            fill="url(#gy2-coat)"
            stroke="#B92C3F"
            strokeWidth="5"
          />

          {/* Coat trim */}
          <path
            d="M99 370C155 391 260 393 317 370L323 399C264 430 135 428 92 399L99 370Z"
            fill="white"
          />

          {/* Belt */}
          <path
            d="M99 306C160 321 257 323 310 303L314 337C249 358 159 354 95 340L99 306Z"
            fill="#563B37"
          />
          <rect
            x="181"
            y="311"
            width="48"
            height="43"
            rx="7"
            fill="#F6D28A"
            stroke="#A56C2D"
            strokeWidth="4"
          />
          <rect x="194" y="322" width="22" height="21" rx="3" fill="#563B37" />

          {/* Waving arm */}
          <path
            d="M123 224C92 215 72 188 72 156L79 114C82 98 95 91 108 98C120 105 116 119 113 132L111 155C112 177 135 185 151 190L145 229Z"
            fill="url(#gy2-coat)"
            stroke="#B92C3F"
            strokeWidth="5"
          />
          <path
            d="M73 145L111 145L113 176L75 179C67 168 67 155 73 145Z"
            fill="white"
          />

          {/* Waving hand */}
          <path
            d="M80 108C66 98 63 79 70 66C74 57 84 58 89 69L95 79C91 61 96 47 106 47C118 48 118 68 116 84C126 70 140 67 146 77C151 88 137 103 124 114C109 128 92 123 80 108Z"
            fill="#F5C49D"
            stroke="#D99B73"
            strokeWidth="3"
          />

          {/* Other arm holding sack */}
          <path
            d="M279 220C308 207 324 221 332 250L340 281L308 306L276 270L261 247Z"
            fill="url(#gy2-coat)"
            stroke="#B92C3F"
            strokeWidth="4"
          />
          <path
            d="M306 273L340 263L352 292L323 309C312 302 306 287 306 273Z"
            fill="white"
          />
          <ellipse cx="327" cy="299" rx="19" ry="17" fill="#F5C49D" />

          {/* Neck */}
          <path
            d="M170 157L169 191C169 213 238 214 239 190L235 153Z"
            fill="#F2B78F"
          />

          {/* Face */}
          <ellipse
            cx="203"
            cy="112"
            rx="76"
            ry="81"
            fill="#F5C49D"
            stroke="#D99B73"
            strokeWidth="3"
          />

          {/* Ears */}
          <ellipse cx="128" cy="120" rx="14" ry="21" fill="#F0B58B" />
          <ellipse cx="278" cy="120" rx="14" ry="21" fill="#F0B58B" />

          {/* Beard */}
          <path
            d="M133 132C118 163 139 207 162 222C180 241 220 244 244 220C271 201 291 164 275 132C257 159 232 170 202 170C171 170 148 155 133 132Z"
            fill="white"
            stroke="#E5E9EC"
            strokeWidth="4"
          />
          <path
            d="M147 190C159 202 166 218 178 228"
            stroke="#E1E6EA"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M260 189C246 207 239 219 228 229"
            stroke="#E1E6EA"
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Eyes */}
          <ellipse cx="174" cy="112" rx="6" ry="8" fill="#433D3A" />
          <ellipse cx="231" cy="112" rx="6" ry="8" fill="#433D3A" />
          <path
            d="M160 95C168 88 181 88 188 95"
            stroke="#725047"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M218 95C226 88 239 89 246 96"
            stroke="#725047"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Nose and moustache */}
          <ellipse cx="203" cy="132" rx="13" ry="11" fill="#ED9F83" />
          <path
            d="M202 146C185 129 160 142 153 164C174 173 193 162 203 150C215 166 240 174 257 159C248 138 225 130 202 146Z"
            fill="white"
          />

          {/* Hat */}
          <path
            d="M130 77C134 26 177 -1 220 14C257 27 274 61 278 98C234 78 173 79 127 104L130 77Z"
            fill="url(#gy2-hat)"
            stroke="#C72D43"
            strokeWidth="4"
          />
          <path
            d="M127 88C172 66 237 68 280 91L284 118C234 99 173 103 124 130L127 88Z"
            fill="white"
          />
          <circle cx="222" cy="13" r="21" fill="white" />
          <circle cx="222" cy="13" r="10" fill="#F4F6F7" />
        </svg>
      </div>

      <div className="gy-cta">
        <p className="gy-cta-caption">
          Enter your GitHub username to unwrap your year in seconds:
        </p>

        <form className="gy-inline-form" onSubmit={handleSubmit}>
          <div className="gy-input-wrap">
            <span aria-hidden="true">@</span>
            <input
              type="text"
              aria-label="Your GitHub username"
              placeholder="your-github-username"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                if (error) clearError();
              }}
              disabled={loading}
            />
          </div>

          <button type="submit" className="gy-cta-button" disabled={loading}>
            {loading ? (
              <>
                <FiLoader className="gy-spinner" aria-hidden="true" />
                <span>Wrapping...</span>
              </>
            ) : (
              <>
                <span>Create mine</span>
                <FaArrowRight aria-hidden="true" />
              </>
            )}
          </button>
        </form>

        {loading && (
          <span className="gy-status-text" aria-live="polite">
            {loadingStep}
          </span>
        )}

        {error && (
          <p className="gy-error" role="alert">
            {error}
          </p>
        )}

        <span className="gy-cta-footnote">
          Free · No login required · 5 shareable cards
        </span>
      </div>
    </section>
  );
}
