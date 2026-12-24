import { useState, useEffect } from "react";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import SpinWheel from "./components/SpinWheel";
import { GAMES } from "./data/games";
import { getScores, saveBestScore } from "./utils/storage";
import { MathGame, GuessGame, SequenceGame } from "./games/LogicGames";
import { MatchGame, SimonGame, WordGame } from "./games/MemoryGames";
import {
  StroopGame,
  ReactionGame,
  OddGame,
  TargetGame,
} from "./games/SpeedGames";
import {
  EvenOddGame,
  CompareGame,
  MissingOpGame,
  TrueFalseGame,
  EmojiMemGame,
  NumMemGame,
  PosMemGame,
  ArrowGame,
  CountGame,
  AlphaGame,
} from "./games/ExtraGames";

const GAME_COMPONENTS = {
  // หมวดตรรกะ / คำนวณ (7)
  math: MathGame,
  guess: GuessGame,
  sequence: SequenceGame,
  evenodd: EvenOddGame,
  compare: CompareGame,
  missingop: MissingOpGame,
  truefalse: TrueFalseGame,

  // หมวดความจำ (6)
  match: MatchGame,
  simon: SimonGame,
  word: WordGame,
  emoji: EmojiMemGame,
  nummem: NumMemGame,
  posmem: PosMemGame,

  // หมวดความเร็ว / สมาธิ (7)
  stroop: StroopGame,
  reaction: ReactionGame,
  odd: OddGame,
  target: TargetGame,
  arrow: ArrowGame,
  count: CountGame,
  alpha: AlphaGame,
};

const SCORE_LABELS = {
  math: (v) => `สูงสุด: ${v} คะแนน`,
  guess: (v) => `ดีที่สุด: ${v} ครั้ง`,
  sequence: (v) => `สูงสุด: ${v} คะแนน`,
  evenodd: (v) => `สูงสุด: ${v} คะแนน`,
  compare: (v) => `สูงสุด: ${v} คะแนน`,
  missingop: (v) => `สูงสุด: ${v} คะแนน`,
  truefalse: (v) => `สูงสุด: ${v} คะแนน`,

  match: (v) => `ดีที่สุด: ${v} ครั้ง`,
  simon: (v) => `สูงสุด: ${v} รอบ`,
  word: (v) => `สูงสุด: ${v} คะแนน`,
  emoji: (v) => `สูงสุด: ${v} คะแนน`,
  nummem: (v) => `สูงสุด: ${v} หลัก`,
  posmem: (v) => `สูงสุด: ${v} รอบ`,

  stroop: (v) => `สูงสุด: ${v} คะแนน`,
  reaction: (v) => `ไวสุด: ${v} ms`,
  odd: (v) => `สูงสุด: ${v} คะแนน`,
  target: (v) => `สูงสุด: ${v} คะแนน`,
  arrow: (v) => `สูงสุด: ${v} คะแนน`,
  count: (v) => `สูงสุด: ${v} คะแนน`,
  alpha: (v) => `ไวสุด: ${v} ms`,
};

export default function App() {
  const [studentId, setStudentId] = useState(null);
  const [category, setCategory] = useState("all");
  const [activeGameId, setActiveGameId] = useState(null);
  const [scores, setScores] = useState({});
  const [showWheel, setShowWheel] = useState(false);

  useEffect(() => {
    if (studentId) {
      setScores(getScores(studentId));
    }
  }, [studentId]);

  const handleScore = (gameId, value, mode = "max") => {
    if (!studentId) return;
    const updated = saveBestScore(studentId, gameId, value, mode);
    if (updated) {
      setScores(getScores(studentId));
    }
  };

  if (!studentId) {
    return <Login onLogin={(id) => setStudentId(id)} />;
  }

  const filteredGames =
    category === "all" ? GAMES : GAMES.filter((g) => g.category === category);

  const activeGame = GAMES.find((g) => g.id === activeGameId);
  const ActiveComponent = activeGameId ? GAME_COMPONENTS[activeGameId] : null;

  return (
    <div>
      <Navbar
        studentId={studentId}
        category={category}
        onSelectCategory={(cat) => {
          setCategory(cat);
          setActiveGameId(null);
        }}
        onGoHome={() => {
          setCategory("all");
          setActiveGameId(null);
        }}
        onLogout={() => {
          setStudentId(null);
          setActiveGameId(null);
          setCategory("all");
          setScores({});
          setShowWheel(false);
        }}
      />

      <main className="container">
        {!activeGame ? (
          <>
            <div className="home-header">
              <h2>เลือกเกมพัฒนาสมอง ({filteredGames.length} เกม)</h2>
              <button className="btn" onClick={() => setShowWheel(true)}>
                🎡 สุ่มเกมด้วยวงล้อ
              </button>
            </div>

            <div className="game-grid">
              {filteredGames.map((game) => (
                <div
                  key={game.id}
                  className="game-card"
                  onClick={() => setActiveGameId(game.id)}
                >
                  <div>
                    <div className="game-card-image">{game.icon}</div>
                    <span className="badge">
                      {game.category === "logic"
                        ? "ตรรกะ/คำนวณ"
                        : game.category === "memory"
                          ? "ความจำ"
                          : "ความเร็ว/สมาธิ"}
                    </span>
                    <h3 style={{ marginTop: "0.5rem" }}>
                      {game.name || game.title}
                    </h3>
                    <p
                      style={{
                        color: "#4b5563",
                        fontSize: "0.9rem",
                        marginTop: "0.35rem",
                      }}
                    >
                      {game.desc}
                    </p>
                    <p
                      style={{
                        color: "#15803d",
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        marginTop: "0.5rem",
                      }}
                    >
                      {scores[game.id] !== undefined
                        ? `🏆 ${SCORE_LABELS[game.id](scores[game.id])}`
                        : "ยังไม่มีสถิติ"}
                    </p>
                  </div>
                  <button className="btn" style={{ marginTop: "0.75rem" }}>
                    เล่นเลย
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="card">
            <div className="game-header">
              <div>
                <h2>{activeGame.name || activeGame.title}</h2>
                {scores[activeGame.id] !== undefined && (
                  <small style={{ color: "#15803d", fontWeight: 600 }}>
                    🏆 {SCORE_LABELS[activeGame.id](scores[activeGame.id])}
                  </small>
                )}
              </div>
              <button
                className="btn btn-soft"
                onClick={() => setActiveGameId(null)}
              >
                ← กลับหน้ารวมเกม
              </button>
            </div>
            <p style={{ color: "#4b5563", marginBottom: "0.5rem" }}>
              {activeGame.desc}
            </p>
            <ActiveComponent
              onScore={(value, mode = "max") =>
                handleScore(activeGame.id, value, mode)
              }
            />
          </div>
        )}
      </main>

      {showWheel && (
        <SpinWheel
          games={filteredGames}
          onClose={() => setShowWheel(false)}
          onPickGame={(gameId) => {
            setShowWheel(false);
            setActiveGameId(gameId);
          }}
        />
      )}
    </div>
  );
}
