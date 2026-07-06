import { useEffect, useRef, useState } from "react";
import mansionImage from "./assets/mansion.svg";
import girlImage from "./assets/girl.svg";
import artRoomImage from "./assets/art-room.svg";

const palette = [
  "#ff8fab",
  "#ffd166",
  "#8ecae6",
  "#b8f7b8",
  "#cdb4db",
  "#ffb703",
  "#90be6d",
  "#f28482",
  "#ffffff"
];

const emptyFills = {
  flowerPetalTop: "#ffffff",
  flowerPetalLeft: "#ffffff",
  flowerPetalRight: "#ffffff",
  flowerPetalBottom: "#ffffff",
  flowerCenter: "#ffffff",
  flowerStem: "#ffffff",
  flowerLeafLeft: "#ffffff",
  flowerLeafRight: "#ffffff",
  flowerPot: "#ffffff",
  houseRoof: "#ffffff",
  houseWall: "#ffffff",
  houseDoor: "#ffffff",
  houseWindowLeft: "#ffffff",
  houseWindowRight: "#ffffff",
  sun: "#ffffff",
  cloud: "#ffffff"
};

function App() {
  const [screen, setScreen] = useState("start");
  const [bookOpen, setBookOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState("#ff8fab");
  const [page, setPage] = useState("flower");
  const [fills, setFills] = useState(emptyFills);
  const svgRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = () => {
      if (screen === "room") {
        setBookOpen(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [screen]);

  const enterRoom = () => {
    setBookOpen(true);
  };

  const colorShape = (shapeName) => {
    setFills((current) => ({
      ...current,
      [shapeName]: selectedColor
    }));
  };

  const resetCurrentPage = () => {
    if (page === "flower") {
      setFills((current) => ({
        ...current,
        flowerPetalTop: "#ffffff",
        flowerPetalLeft: "#ffffff",
        flowerPetalRight: "#ffffff",
        flowerPetalBottom: "#ffffff",
        flowerCenter: "#ffffff",
        flowerStem: "#ffffff",
        flowerLeafLeft: "#ffffff",
        flowerLeafRight: "#ffffff",
        flowerPot: "#ffffff"
      }));
      return;
    }

    setFills((current) => ({
      ...current,
      houseRoof: "#ffffff",
      houseWall: "#ffffff",
      houseDoor: "#ffffff",
      houseWindowLeft: "#ffffff",
      houseWindowRight: "#ffffff",
      sun: "#ffffff",
      cloud: "#ffffff"
    }));
  };

  const downloadColoringPage = () => {
    const svg = svgRef.current;
    if (!svg) return;

    const serializer = new XMLSerializer();
    const svgText = serializer.serializeToString(svg);
    const svgBlob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 900;
      canvas.height = 900;
      const context = canvas.getContext("2d");
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);

      const link = document.createElement("a");
      link.download = `color-mansion-${page}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      URL.revokeObjectURL(url);
    };

    image.src = url;
  };

  return (
    <main className="app">
      {screen === "start" && (
        <section className="screen start-screen">
          <div className="sparkle sparkle-one">✦</div>
          <div className="sparkle sparkle-two">✧</div>

          <div className="intro-card">
            <p className="eyebrow">A small surprise</p>
            <h1>Color Mansion</h1>
            <p className="subtitle">
              A cozy little mansion where every room has something waiting to be colored.
            </p>

            <img className="mansion-image" src={mansionImage} alt="Cute mansion" />

            <button className="primary-button" onClick={() => setScreen("hall")}>
              Enter Mansion
            </button>
          </div>
        </section>
      )}

      {screen === "hall" && (
        <section className="screen hall-screen">
          <div className="hall-card">
            <img className="girl-image" src={girlImage} alt="Cute girl entering the mansion" />

            <div className="hall-text">
              <p className="eyebrow">Inside the mansion</p>
              <h2>Welcome in.</h2>
              <p>
                There are many rooms here, but one room was made specially for the person
                who still loves coloring like a kid.
              </p>

              <div className="room-grid">
                <button className="room-card active-room" onClick={() => setScreen("room")}>
                  <span>🎨</span>
                  Art Room
                </button>
                <button className="room-card locked-room" type="button">
                  <span>🌸</span>
                  Garden Room
                  <small>Coming soon</small>
                </button>
                <button className="room-card locked-room" type="button">
                  <span>💌</span>
                  Memory Room
                  <small>Coming soon</small>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {screen === "room" && (
        <section className="screen room-screen" onClick={enterRoom}>
          <button
            className="back-button"
            onClick={(event) => {
              event.stopPropagation();
              setScreen("hall");
              setBookOpen(false);
            }}
          >
            ← Back
          </button>

          <p className="eyebrow">The Art Room</p>
          <h2>Tap anywhere or press any key.</h2>
          <p className="room-instruction">The coloring book will appear when she interacts with the room.</p>

          <div className="art-room-frame">
            <img src={artRoomImage} alt="Art room with brushes, canvas and paint" />
          </div>

          {bookOpen && (
            <div className="overlay" onClick={() => setBookOpen(false)}>
              <div className="book-popup" onClick={(event) => event.stopPropagation()}>
                <button className="close-button" onClick={() => setBookOpen(false)}>
                  ×
                </button>

                <p className="eyebrow">Coloring Book</p>
                <h3>Your page is ready.</h3>
                <p className="book-hint">Pick a color, then tap any white part of the picture.</p>

                <div className="page-tabs">
                  <button
                    className={page === "flower" ? "tab active-tab" : "tab"}
                    onClick={() => setPage("flower")}
                  >
                    Flower
                  </button>
                  <button
                    className={page === "house" ? "tab active-tab" : "tab"}
                    onClick={() => setPage("house")}
                  >
                    House
                  </button>
                </div>

                <div className="palette" aria-label="Color palette">
                  {palette.map((color) => (
                    <button
                      key={color}
                      className={selectedColor === color ? "color-dot selected" : "color-dot"}
                      style={{ backgroundColor: color }}
                      onClick={() => setSelectedColor(color)}
                      aria-label={`Select color ${color}`}
                    />
                  ))}
                </div>

                <div className="coloring-paper">
                  {page === "flower" ? (
                    <FlowerPage refValue={svgRef} fills={fills} colorShape={colorShape} />
                  ) : (
                    <HousePage refValue={svgRef} fills={fills} colorShape={colorShape} />
                  )}
                </div>

                <div className="book-actions">
                  <button className="secondary-button" onClick={resetCurrentPage}>
                    Reset Page
                  </button>
                  <button className="primary-button small-button" onClick={downloadColoringPage}>
                    Save PNG
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      )}
    </main>
  );
}

function FlowerPage({ refValue, fills, colorShape }) {
  return (
    <svg ref={refValue} width="100%" viewBox="0 0 900 900" xmlns="http://www.w3.org/2000/svg">
      <rect width="900" height="900" fill="#ffffff" />
      <text x="450" y="82" textAnchor="middle" fontSize="38" fontFamily="Arial" fill="#35243b">
        Flower Page
      </text>
      <circle cx="450" cy="250" r="72" fill={fills.flowerCenter} stroke="#222" strokeWidth="12" onClick={() => colorShape("flowerCenter")} />
      <circle cx="450" cy="150" r="80" fill={fills.flowerPetalTop} stroke="#222" strokeWidth="12" onClick={() => colorShape("flowerPetalTop")} />
      <circle cx="340" cy="250" r="80" fill={fills.flowerPetalLeft} stroke="#222" strokeWidth="12" onClick={() => colorShape("flowerPetalLeft")} />
      <circle cx="560" cy="250" r="80" fill={fills.flowerPetalRight} stroke="#222" strokeWidth="12" onClick={() => colorShape("flowerPetalRight")} />
      <circle cx="450" cy="365" r="80" fill={fills.flowerPetalBottom} stroke="#222" strokeWidth="12" onClick={() => colorShape("flowerPetalBottom")} />
      <rect x="423" y="430" width="54" height="240" rx="25" fill={fills.flowerStem} stroke="#222" strokeWidth="12" onClick={() => colorShape("flowerStem")} />
      <ellipse cx="350" cy="540" rx="90" ry="45" transform="rotate(-25 350 540)" fill={fills.flowerLeafLeft} stroke="#222" strokeWidth="12" onClick={() => colorShape("flowerLeafLeft")} />
      <ellipse cx="555" cy="575" rx="90" ry="45" transform="rotate(25 555 575)" fill={fills.flowerLeafRight} stroke="#222" strokeWidth="12" onClick={() => colorShape("flowerLeafRight")} />
      <path d="M270 665H630L580 820H320L270 665Z" fill={fills.flowerPot} stroke="#222" strokeWidth="12" strokeLinejoin="round" onClick={() => colorShape("flowerPot")} />
      <path d="M300 715H600" stroke="#222" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

function HousePage({ refValue, fills, colorShape }) {
  return (
    <svg ref={refValue} width="100%" viewBox="0 0 900 900" xmlns="http://www.w3.org/2000/svg">
      <rect width="900" height="900" fill="#ffffff" />
      <text x="450" y="82" textAnchor="middle" fontSize="38" fontFamily="Arial" fill="#35243b">
        Cozy House Page
      </text>
      <circle cx="720" cy="160" r="72" fill={fills.sun} stroke="#222" strokeWidth="12" onClick={() => colorShape("sun")} />
      <path d="M150 190C168 140 235 140 255 190C282 178 326 194 326 235C326 273 293 292 260 292H145C103 292 75 267 75 233C75 196 115 176 150 190Z" fill={fills.cloud} stroke="#222" strokeWidth="12" strokeLinejoin="round" onClick={() => colorShape("cloud")} />
      <path d="M450 220L175 420H725L450 220Z" fill={fills.houseRoof} stroke="#222" strokeWidth="12" strokeLinejoin="round" onClick={() => colorShape("houseRoof")} />
      <rect x="235" y="420" width="430" height="330" rx="18" fill={fills.houseWall} stroke="#222" strokeWidth="12" onClick={() => colorShape("houseWall")} />
      <rect x="405" y="555" width="95" height="195" rx="42" fill={fills.houseDoor} stroke="#222" strokeWidth="12" onClick={() => colorShape("houseDoor")} />
      <circle cx="477" cy="650" r="10" fill="#222" />
      <rect x="290" y="485" width="82" height="82" rx="14" fill={fills.houseWindowLeft} stroke="#222" strokeWidth="12" onClick={() => colorShape("houseWindowLeft")} />
      <path d="M331 485V567M290 526H372" stroke="#222" strokeWidth="7" />
      <rect x="530" y="485" width="82" height="82" rx="14" fill={fills.houseWindowRight} stroke="#222" strokeWidth="12" onClick={() => colorShape("houseWindowRight")} />
      <path d="M571 485V567M530 526H612" stroke="#222" strokeWidth="7" />
      <path d="M120 750H780" stroke="#222" strokeWidth="12" strokeLinecap="round" />
    </svg>
  );
}

export default App;
