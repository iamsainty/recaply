import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { GithubRecapData } from "@/types/github";

interface GithubOgImageProps {
  username: string;
  year: number;
  data: GithubRecapData;
}

const WIDTH = 1200;
const HEIGHT = 630;

const COLORS = {
  ink: "#29465d",
  muted: "#66849a",
  blue: "#4384a9",
  blueDark: "#326d91",
  paleBlue: "#eaf7fc",
  white: "#ffffff",
  gold: "#e6b765",
};

function formatNumber(value: number | undefined): string {
  return new Intl.NumberFormat("en-IN").format(value ?? 0);
}

function Cloud({
  top,
  left,
  scale = 1,
  opacity = 0.8,
}: {
  top: number;
  left: number;
  scale?: number;
  opacity?: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        top,
        left,
        width: 150 * scale,
        height: 48 * scale,
        opacity,
        display: "flex",
      }}
    >
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 15 * scale,
          width: 120 * scale,
          height: 30 * scale,
          borderRadius: 30 * scale,
          background: "rgba(255,255,255,0.9)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 8 * scale,
          left: 35 * scale,
          width: 48 * scale,
          height: 42 * scale,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.9)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 8 * scale,
          left: 68 * scale,
          width: 55 * scale,
          height: 48 * scale,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.9)",
        }}
      />
    </div>
  );
}

function Mountains() {
  return (
    <svg
      width={WIDTH}
      height="230"
      viewBox="0 0 1200 230"
      style={{
        position: "absolute",
        zIndex: 0,
        bottom: 0,
        left: 0,
      }}
    >
      {/* Distant mountain range */}
      <path
        d="M0 145 L115 65 L185 112 L300 25 L420 125 L535 55 L660 135 L790 35 L925 135 L1050 55 L1200 145 L1200 230 L0 230 Z"
        fill="#a9d7e9"
      />

      <path d="M115 65 L150 94 L135 87 L115 99 L95 85 Z" fill="#f8fdff" />
      <path d="M300 25 L350 80 L326 70 L300 84 L275 68 Z" fill="#f8fdff" />
      <path d="M535 55 L580 100 L556 90 L535 103 L512 89 Z" fill="#f8fdff" />
      <path d="M790 35 L840 90 L815 80 L790 95 L766 78 Z" fill="#f8fdff" />
      <path
        d="M1050 55 L1090 98 L1070 88 L1050 102 L1030 88 Z"
        fill="#f8fdff"
      />

      {/* Near mountain range */}
      <path
        d="M0 170 L145 95 L265 165 L420 75 L580 175 L730 95 L875 175 L1030 85 L1200 175 L1200 230 L0 230 Z"
        fill="#78b8d5"
      />

      <path d="M145 95 L190 139 L165 129 L145 143 L125 128 Z" fill="#f5fcff" />
      <path d="M420 75 L475 133 L447 121 L420 138 L392 121 Z" fill="#f5fcff" />
      <path d="M730 95 L780 144 L755 134 L730 149 L704 132 Z" fill="#f5fcff" />
      <path
        d="M1030 85 L1085 137 L1058 125 L1030 142 L1003 124 Z"
        fill="#f5fcff"
      />

      {/* Snow foreground */}
      <path
        d="M0 185 Q170 160 330 190 T650 185 T960 178 T1200 185 L1200 230 L0 230 Z"
        fill="#e9f7fc"
      />
      <path
        d="M0 205 Q180 185 360 207 T720 203 T1050 198 T1200 205 L1200 230 L0 230 Z"
        fill="#f8fdff"
      />
    </svg>
  );
}

function Stat({
  value,
  label,
  accent = false,
}: {
  value: string;
  label: string;
  accent?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        flex: 1,
        minWidth: 0,
        padding: "12px 15px",
        borderLeft: "2px solid rgba(67,132,169,0.24)",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 25,
          fontWeight: 800,
          lineHeight: 1.1,
          color: accent ? COLORS.blueDark : COLORS.ink,
        }}
      >
        {value}
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 6,
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: 1.2,
          color: COLORS.muted,
        }}
      >
        {label}
      </div>
    </div>
  );
}

export async function createGithubOgImage({
  username,
  year,
  data,
}: GithubOgImageProps) {
  const hennyPenny = await readFile(
    join(process.cwd(), "public/fonts/ShortStack-Regular.ttf")
  );

  const profile = data.profile;
  const activity = data.activity;
  const repositories = data.repositories;

  const name = profile.name || username;

  const contributionCount = formatNumber(activity.totalContributions);
  const commitCount = formatNumber(activity.totalCommits);
  const pullRequestCount = formatNumber(activity.totalPullRequests);
  const issueCount = formatNumber(activity.totalIssues);
  const reviewCount = formatNumber(activity.totalPullRequestReviews);
  const activeDays = formatNumber(activity.activeDays);
  const longestStreak = formatNumber(activity.longestStreak);
  const repositoryCount = formatNumber(repositories.total);
  const starCount = formatNumber(repositories.totalStars);
  const forkCount = formatNumber(repositories.totalForks);

  const mostActiveMonth = activity.mostActiveMonth?.month || "—";
  const mostActiveDay = activity.mostActiveDay?.date || "—";

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          width: WIDTH,
          height: HEIGHT,
          overflow: "hidden",
          background:
            "linear-gradient(180deg, #91d0ed 0%, #c4e8f7 48%, #e8f7fc 100%)",
          color: COLORS.ink,
          fontFamily: "Arial",
        }}
      >
        {/* Background sun glow */}
        <div
          style={{
            position: "absolute",
            top: -115,
            left: 720,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.16) 50%, rgba(255,255,255,0) 72%)",
          }}
        />

        {/* Sun */}
        <div
          style={{
            position: "absolute",
            top: 60,
            left: 890,
            width: 112,
            height: 112,
            borderRadius: "50%",
            background: "#fff4ce",
            boxShadow: "0 0 75px rgba(255,247,210,0.55)",
          }}
        />

        {/* Clouds */}
        <Cloud top={115} left={65} scale={1.05} opacity={0.75} />
        <Cloud top={195} left={480} scale={0.75} opacity={0.5} />
        <Cloud top={85} left={1000} scale={0.85} opacity={0.65} />

        {/* Decorative stars */}
        <div
          style={{
            position: "absolute",
            top: 190,
            left: 375,
            color: "rgba(255,255,255,0.85)",
            fontSize: 22,
          }}
        >
          ✦
        </div>
        <div
          style={{
            position: "absolute",
            top: 240,
            right: 85,
            color: "rgba(255,255,255,0.85)",
            fontSize: 18,
          }}
        >
          ✧
        </div>

        {/* Mountains are behind all foreground content */}
        <Mountains />

        {/* Foreground content */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            width: "100%",
            height: "100%",
            padding: "34px 68px 0",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: 42,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                fontFamily: "Henny Penny",
                fontSize: 32,
                color: COLORS.blueDark,
              }}
            >
              recaply
              <span style={{ color: COLORS.gold }}>.</span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "8px 16px",
                borderRadius: 30,
                border: "1px solid rgba(255,255,255,0.55)",
                background: "rgba(255,255,255,0.24)",
                color: COLORS.blueDark,
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: 2,
              }}
            >
              GITHUB YEAR IN REVIEW&nbsp; / &nbsp;{year}
            </div>
          </div>

          {/* Main two-column foreground */}
          <div
            style={{
              display: "flex",
              gap: 48,
              marginTop: 37,
              width: "100%",
            }}
          >
            {/* Left: identity and hero metric */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                width: 535,
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: 3,
                  color: "#527d98",
                }}
              >
                THIS YEAR BELONGED TO
              </div>

              <div
                style={{
                  display: "flex",
                  marginTop: 8,
                  fontFamily: "Henny Penny",
                  fontSize: 43,
                  lineHeight: 1.2,
                  color: COLORS.ink,
                }}
              >
                {name}
              </div>

              <div
                style={{
                  display: "flex",
                  marginTop: 3,
                  fontSize: 17,
                  color: "#527d98",
                }}
              >
                @{username}
              </div>

              {/* Hero contribution number */}
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  marginTop: 30,
                  gap: 12,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    fontSize: 76,
                    fontWeight: 800,
                    letterSpacing: -4,
                    lineHeight: 1,
                    color: "#245e83",
                  }}
                >
                  {contributionCount}
                </div>

                <div
                  style={{
                    display: "flex",
                    fontSize: 21,
                    fontWeight: 700,
                    color: COLORS.blueDark,
                  }}
                >
                  contributions
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  marginTop: 9,
                  maxWidth: 450,
                  fontSize: 15,
                  lineHeight: 1.5,
                  color: "#527d98",
                }}
              >
                Your ideas didn't stay ideas. You put them into code.
              </div>

              {/* Two personal highlights */}
              <div
                style={{
                  display: "flex",
                  gap: 12,
                  marginTop: 24,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: 180,
                    padding: "11px 14px",
                    borderRadius: 13,
                    border: "1px solid rgba(255,255,255,0.6)",
                    background: "rgba(255,255,255,0.28)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      fontSize: 10,
                      fontWeight: 800,
                      letterSpacing: 1.2,
                      color: COLORS.muted,
                    }}
                  >
                    MOST ACTIVE MONTH
                  </div>
                  <div
                    style={{
                      display: "flex",
                      marginTop: 5,
                      fontSize: 19,
                      fontWeight: 800,
                      color: COLORS.blueDark,
                    }}
                  >
                    {mostActiveMonth}
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: 180,
                    padding: "11px 14px",
                    borderRadius: 13,
                    border: "1px solid rgba(255,255,255,0.6)",
                    background: "rgba(255,255,255,0.28)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      fontSize: 10,
                      fontWeight: 800,
                      letterSpacing: 1.2,
                      color: COLORS.muted,
                    }}
                  >
                    LONGEST STREAK
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      marginTop: 5,
                      gap: 5,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 22,
                        fontWeight: 800,
                        color: COLORS.blueDark,
                      }}
                    >
                      {longestStreak}
                    </span>
                    <span style={{ fontSize: 12, color: COLORS.muted }}>
                      days
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: activity and repository statistics */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                minWidth: 0,
                paddingTop: 7,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 17,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    width: 25,
                    height: 2,
                    background: COLORS.blue,
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: 2,
                    color: "#527d98",
                  }}
                >
                  THE YEAR IN NUMBERS
                </div>
              </div>

              {/* Activity stats */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  borderTop: "1px solid rgba(67,132,169,0.25)",
                  borderBottom: "1px solid rgba(67,132,169,0.25)",
                  background: "rgba(255, 255, 255, 0.5)",
                }}
              >
                <div style={{ display: "flex" }}>
                  <Stat value={commitCount} label="COMMITS" accent />
                  <Stat value={pullRequestCount} label="PULL REQUESTS" />
                  <Stat value={issueCount} label="ISSUES" />
                </div>

                <div
                  style={{
                    display: "flex",
                    borderTop: "1px solid rgba(67,132,169,0.16)",
                  }}
                >
                  <Stat value={reviewCount} label="REVIEWS" />
                  <Stat value={activeDays} label="ACTIVE DAYS" accent />
                  <Stat value={repositoryCount} label="REPOSITORIES" />
                </div>
              </div>

              {/* Repository highlights */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginTop: 23,
                  marginBottom: 12,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    width: 25,
                    height: 2,
                    background: COLORS.gold,
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: 2,
                    color: "#527d98",
                  }}
                >
                  YOUR OPEN SOURCE FOOTPRINT
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,
                    padding: "12px 14px",
                    borderRadius: 13,
                    background: "rgba(255,255,255,0.3)",
                    border: "1px solid rgba(255,255,255,0.55)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      fontSize: 25,
                      fontWeight: 800,
                      color: COLORS.blueDark,
                    }}
                  >
                    {starCount}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      marginTop: 4,
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: 1,
                      color: COLORS.muted,
                    }}
                  >
                    STARS EARNED
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,
                    padding: "12px 14px",
                    borderRadius: 13,
                    background: "rgba(255,255,255,0.3)",
                    border: "1px solid rgba(255,255,255,0.55)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      fontSize: 25,
                      fontWeight: 800,
                      color: COLORS.blueDark,
                    }}
                  >
                    {forkCount}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      marginTop: 4,
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: 1,
                      color: COLORS.muted,
                    }}
                  >
                    FORKS
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer: explicitly kept above the mountain foreground */}
          <div
            style={{
              position: "absolute",
              zIndex: 3,
              left: 68,
              right: 68,
              bottom: 22,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: 1.8,
              color: "#527d98",
            }}
          >
            <div>YOUR YEAR IN CODE</div>
            <div>MADE WITH A LITTLE WINTER MAGIC ✦ RECAPLY</div>
          </div>
        </div>
      </div>
    ),
    {
      width: WIDTH,
      height: HEIGHT,
      fonts: [
        {
          name: "Henny Penny",
          data: hennyPenny,
          weight: 400,
          style: "normal",
        },
      ],
    }
  );
}
