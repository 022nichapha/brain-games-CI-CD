import { useState } from "react";

const SLICE_COLORS = ["#86efac", "#4ade80", "#bbf7d0", "#22c55e", "#dcfce7"];

export default function SpinWheel({ games, onPickGame, onClose }) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState(null);

  const count = games.length;
  const sliceAngle = 360 / count;

  // สร้างพื้นหลังสีแบ่งช่องวงล้อด้วย conic-gradient
  const gradientStops = games
    .map((_, i) => {
      const color = SLICE_COLORS[i % SLICE_COLORS.length];
      const start = (i * sliceAngle).toFixed(2);
      const end = ((i + 1) * sliceAngle).toFixed(2);
      return `${color} ${start}deg ${end}deg`;
    })
    .join(", ");

  const spin = () => {
    if (spinning || count === 0) return;
    setSpinning(true);
    setWinner(null);

    const winnerIdx = Math.floor(Math.random() * count);
    // หมุนอย่างน้อย 5 รอบ + ตำแหน่งให้ช่องผู้ชนะไปหยุดตรงเข็มชี้ด้านบน (0deg)
    const targetSliceCenter = winnerIdx * sliceAngle + sliceAngle / 2;
    const desiredOffset = (360 - targetSliceCenter) % 360;
    const currentMod = rotation % 360;
    const delta = (desiredOffset - currentMod + 360) % 360;
    const nextRotation = rotation + 360 * 5 + delta;

    setRotation(nextRotation);

    setTimeout(() => {
      setSpinning(false);
      setWinner(games[winnerIdx]);
    }, 3600);
  };

  return (
    <div className="wheel-overlay" onClick={onClose}>
      <div className="wheel-modal" onClick={(e) => e.stopPropagation()}>
        <div className="wheel-header">
          <h3>🎡 วงล้อสุ่มเกม ({count} เกม)</h3>
          <button
            className="btn btn-soft"
            onClick={onClose}
            style={{ padding: "0.3rem 0.7rem" }}
          >
            ✕
          </button>
        </div>

        <div className="wheel-stage">
          <div className="wheel-pointer">▼</div>
          <div
            className="wheel-circle"
            style={{
              background: `conic-gradient(${gradientStops})`,
              transform: `rotate(${rotation}deg)`,
              transition: spinning
                ? "transform 3.5s cubic-bezier(0.17, 0.67, 0.12, 0.99)"
                : "none",
            }}
          >
            {games.map((g, i) => {
              const angle = i * sliceAngle + sliceAngle / 2;
              return (
                <div
                  key={g.id}
                  className="wheel-icon"
                  style={{
                    transform: `rotate(${angle}deg) translateY(-108px) rotate(-${angle}deg)`,
                  }}
                >
                  {g.icon}
                </div>
              );
            })}
            <div className="wheel-center">🎯</div>
          </div>
        </div>

        {winner && (
          <div className="wheel-result">
            <span className="wheel-result-icon">{winner.icon}</span>
            <div>
              <strong>{winner.name || winner.title}</strong>
              <p>{winner.desc}</p>
            </div>
          </div>
        )}

        <div className="choices" style={{ marginTop: "1rem" }}>
          <button className="btn" onClick={spin} disabled={spinning}>
            {spinning
              ? "กำลังหมุน..."
              : winner
                ? "หมุนใหม่อีกครั้ง"
                : "หมุนวงล้อเลย!"}
          </button>
          {winner && !spinning && (
            <button
              className="btn btn-soft"
              style={{ borderColor: "#16a34a", color: "#15803d" }}
              onClick={() => onPickGame(winner.id)}
            >
              ▶ เล่นเกมนี้เลย!
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
