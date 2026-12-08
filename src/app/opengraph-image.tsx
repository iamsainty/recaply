import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import SantaIllustration from "@/components/og/SantaIllustration";

export const alt = "Recaply — Your Year, Replayed";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const fontData = await readFile(
    join(process.cwd(), "public/fonts/ShortStack-Regular.ttf")
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(180deg, #DFF1FA 0%, #EDF7FB 58%, #FFFFFF 100%)",
          fontFamily: "ShortStack",
        }}
      >
        {/* Background sun glow */}
        <div
          style={{
            position: "absolute",
            width: "360px",
            height: "360px",
            borderRadius: "180px",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,229,177,0.5) 48%, rgba(255,229,177,0) 75%)",
            top: "-135px",
            right: "95px",
          }}
        />

        {/* Sun */}
        <div
          style={{
            position: "absolute",
            width: "105px",
            height: "105px",
            borderRadius: "55px",
            background: "#FFF0C9",
            top: "32px",
            right: "220px",
          }}
        />

        {/* Background clouds */}
        <div
          style={{
            position: "absolute",
            top: "125px",
            right: "390px",
            width: "120px",
            height: "30px",
            borderRadius: "30px",
            background: "rgba(255,255,255,0.8)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "105px",
            right: "425px",
            width: "65px",
            height: "55px",
            borderRadius: "40px",
            background: "rgba(255,255,255,0.8)",
          }}
        />

        {/* Far mountain range */}
        <svg
          width="1200"
          height="390"
          viewBox="0 0 1200 390"
          style={{
            position: "absolute",
            bottom: "55px",
            left: 0,
          }}
        >
          <path
            d="M0 285L125 155L220 235L360 55L510 245L650 105L790 245L930 60L1080 235L1150 145L1200 200V390H0Z"
            fill="#B5D7E8"
          />
          <path
            d="M315 112L360 55L415 125L380 112L360 135L340 108Z"
            fill="#FFFFFF"
          />
          <path
            d="M605 145L650 105L700 160L670 148L650 170L630 145Z"
            fill="#FFFFFF"
          />
          <path
            d="M885 105L930 60L980 120L950 108L930 130L910 105Z"
            fill="#FFFFFF"
          />
        </svg>

        {/* Near mountain range */}
        <svg
          width="1200"
          height="330"
          viewBox="0 0 1200 330"
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
          }}
        >
          <path
            d="M0 205L150 105L260 205L390 45L550 220L710 95L860 220L1010 75L1130 205L1200 140V330H0Z"
            fill="#8FBBD2"
          />
          <path
            d="M350 95L390 45L445 112L415 100L390 122L372 95Z"
            fill="#F7FCFF"
          />
          <path
            d="M675 130L710 95L760 150L730 138L710 160L692 130Z"
            fill="#F7FCFF"
          />
          <path
            d="M970 115L1010 75L1060 130L1030 118L1010 140L990 115Z"
            fill="#F7FCFF"
          />
        </svg>

        {/* Snow foreground */}
        <div
          style={{
            position: "absolute",
            bottom: "-80px",
            left: "-100px",
            width: "1450px",
            height: "180px",
            borderRadius: "50%",
            background: "#F8FCFE",
          }}
        />

        {/* Decorative sparkles */}
        <div
          style={{
            position: "absolute",
            top: "190px",
            right: "520px",
            color: "#D8A85D",
            fontSize: "30px",
          }}
        >
          ✦
        </div>

        <div
          style={{
            position: "absolute",
            top: "270px",
            right: "55px",
            color: "#FFFFFF",
            fontSize: "26px",
          }}
        >
          ✧
        </div>

        <div
          style={{
            position: "absolute",
            top: "85px",
            right: "55px",
            color: "#FFFFFF",
            fontSize: "24px",
          }}
        >
          ✦
        </div>

        {/* Main foreground content */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            width: "650px",
            padding: "62px 0 48px 76px",
          }}
        >
          {/* Brand */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                width: "13px",
                height: "13px",
                borderRadius: "7px",
                background: "#4384A9",
              }}
            />
            <span
              style={{
                color: "#527C98",
                fontSize: "21px",
                letterSpacing: "5px",
              }}
            >
              RECAPLY
            </span>
          </div>

          {/* Headline */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: "72px",
            }}
          >
            <span
              style={{
                color: "#29465D",
                fontSize: "65px",
                lineHeight: 1.25,
              }}
            >
              Your Year,
            </span>

            <span
              style={{
                color: "#4384A9",
                fontSize: "73px",
                lineHeight: 1.25,
              }}
            >
              Replayed.
            </span>
          </div>

          {/* Supporting copy */}
          <div
            style={{
              display: "flex",
              marginTop: "22px",
              color: "#58758A",
              fontSize: "22px",
            }}
          >
            Discover. Reflect. Relive.
          </div>

          {/* Small decorative label */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              marginTop: "34px",
              padding: "12px 20px",
              borderRadius: "30px",
              background: "rgba(255,255,255,0.72)",
              border: "1px solid rgba(255,255,255,0.95)",
              color: "#527C98",
              fontSize: "14px",
            }}
          >
            A year worth remembering
          </div>
        </div>

        {/* Santa illustration */}
        <div
          style={{
            position: "absolute",
            zIndex: 3,
            right: "5px",
            bottom: "8px",
            width: "550px",
            height: "580px",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
          }}
        >
          <SantaIllustration />
        </div>

        {/* Bottom branding */}
        <div
          style={{
            position: "absolute",
            zIndex: 4,
            bottom: "24px",
            left: "77px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            color: "#7393A7",
            fontSize: "12px",
            letterSpacing: "2px",
          }}
        >
          YOUR DIGITAL YEAR, REPLAYED.
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "ShortStack",
          data: fontData,
          style: "normal",
          weight: 400,
        },
      ],
    }
  );
}
