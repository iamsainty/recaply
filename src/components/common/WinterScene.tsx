import "./winter-scene.css";

interface WinterSceneProps {
  showSnowfall?: boolean;
}

export default function WinterScene({ showSnowfall = false }: WinterSceneProps) {
  return (
    <>
      <div className="winter-sky" aria-hidden="true">
        <div className="sun-glow" />
        <div className="sun" />

        <div className="cloud cloud-one">
          <span />
          <span />
          <span />
        </div>

        <div className="cloud cloud-two">
          <span />
          <span />
          <span />
        </div>

        <div className="cloud cloud-three">
          <span />
          <span />
          <span />
        </div>

        {/* Distant mountains */}
        <svg
          className="mountain-layer mountain-far"
          viewBox="0 0 1440 430"
          preserveAspectRatio="none"
        >
          <path
            d="M0 340L140 205L240 278L425 75L580 245L730 100L890 260L1080 65L1240 235L1370 140L1440 220V430H0Z"
            fill="#B5D7E8"
          />
          <path
            d="M340 143L425 75L493 150L452 137L426 158L400 129L378 148Z"
            fill="#FFFFFF"
          />
          <path
            d="M665 157L730 100L800 177L762 160L731 183L708 158Z"
            fill="#FFFFFF"
          />
          <path
            d="M1014 125L1080 65L1152 147L1110 132L1080 152L1055 124Z"
            fill="#FFFFFF"
          />
        </svg>

        {/* Near mountains */}
        <svg
          className="mountain-layer mountain-near"
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
        >
          <path
            d="M0 260L170 125L290 225L470 75L640 250L830 105L1010 245L1190 95L1350 225L1440 150V400H0Z"
            fill="#8FBBD2"
          />
          <path
            d="M405 124L470 75L532 143L495 131L469 153L445 128Z"
            fill="#F7FCFF"
          />
          <path
            d="M770 150L830 105L892 164L853 153L830 176L806 149Z"
            fill="#F7FCFF"
          />
          <path
            d="M1135 142L1190 95L1252 158L1216 146L1190 168L1166 143Z"
            fill="#F7FCFF"
          />
        </svg>
      </div>

      {/* Snowy ground */}
      <div className="snow-ground" aria-hidden="true">
        <div className="snow-hill snow-hill-one" />
        <div className="snow-hill snow-hill-two" />
        <div className="snow-ground-highlight" />
      </div>

      {showSnowfall && (
        <>
          <div className="snowfall snowfall-back" aria-hidden="true" />
          <div className="snowfall snowfall-middle" aria-hidden="true" />
          <div className="snowfall snowfall-front" aria-hidden="true" />
        </>
      )}
    </>
  );
}
