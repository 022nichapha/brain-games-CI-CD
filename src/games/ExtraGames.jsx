import { useState, useEffect, useRef, useCallback } from "react";
import { useRoundTimer, TimerBar } from "../components/TimerBar";

// Component แสดงหน้าจอ Game Over แบบใช้ร่วมกัน
function GameOverBox({ msg, score, label = "คะแนนที่ทำได้", onRestart }) {
  return (
    <div className="game-box">
      <div className="gameover-box">
        <h3>💥 แพ้แล้ว! (หมดเวลา)</h3>
        <p>
          {msg}
          <br />
          {label}: <strong>{score}</strong>
        </p>
        <button className="btn" onClick={onRestart}>
          เริ่มเกมใหม่
        </button>
      </div>
    </div>
  );
}

// ---------- หมวดตรรกะ / คำนวณ (ใหม่ 4 เกม) ----------

// เกม 11: คู่ หรือ คี่
export function EvenOddGame({ onScore }) {
  const nextNum = () => Math.floor(Math.random() * 99) + 1;
  const [num, setNum] = useState(nextNum);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState("");
  const [gameOver, setGameOver] = useState(false);

  const handleTimeout = useCallback(() => {
    setGameOver(true);
    setMsg(`⏰ หมดเวลา! เลข ${num} เป็นเลข${num % 2 === 0 ? "คู่" : "คี่"}`);
  }, [num]);

  const { timeLeft, resetTimer } = useRoundTimer(5, handleTimeout, !gameOver);

  const pick = (isEven) => {
    if ((num % 2 === 0) === isEven) {
      const next = score + 1;
      setScore(next);
      onScore?.(next, "max");
      setMsg("✅ ถูกต้อง!");
    } else {
      setMsg("❌ ผิด!");
    }
    setNum(nextNum());
    resetTimer();
  };

  if (gameOver)
    return (
      <GameOverBox
        msg={msg}
        score={score}
        onRestart={() => {
          setScore(0);
          setMsg("");
          setGameOver(false);
          setNum(nextNum());
          resetTimer();
        }}
      />
    );

  return (
    <div className="game-box">
      <p>
        คะแนน: <strong>{score}</strong>
      </p>
      <TimerBar timeLeft={timeLeft} duration={5} />
      <div className="big-text">{num}</div>
      <div className="choices">
        <button className="btn btn-soft" onClick={() => pick(true)}>
          เลขคู่
        </button>
        <button className="btn btn-soft" onClick={() => pick(false)}>
          เลขคี่
        </button>
      </div>
      <p style={{ marginTop: "1rem" }}>{msg}</p>
    </div>
  );
}

// เกม 12: เปรียบเทียบค่า
export function CompareGame({ onScore }) {
  const makePair = () => {
    const a1 = Math.floor(Math.random() * 20) + 1,
      a2 = Math.floor(Math.random() * 10) + 1;
    const b1 = Math.floor(Math.random() * 20) + 1,
      b2 = Math.floor(Math.random() * 10) + 1;
    return {
      left: { text: `${a1} + ${a2}`, val: a1 + a2 },
      right: { text: `${b1} + ${b2}`, val: b1 + b2 },
    };
  };
  const [pair, setPair] = useState(makePair);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState("");
  const [gameOver, setGameOver] = useState(false);

  const handleTimeout = useCallback(() => {
    setGameOver(true);
    setMsg("⏰ หมดเวลา!");
  }, []);

  const { timeLeft, resetTimer } = useRoundTimer(5, handleTimeout, !gameOver);

  const pick = (side) => {
    const ok =
      (side === "left" && pair.left.val >= pair.right.val) ||
      (side === "right" && pair.right.val >= pair.left.val);
    if (ok) {
      const next = score + 1;
      setScore(next);
      onScore?.(next, "max");
      setMsg("✅ ถูกต้อง!");
    } else {
      setMsg("❌ ผิด!");
    }
    setPair(makePair());
    resetTimer();
  };

  if (gameOver)
    return (
      <GameOverBox
        msg={msg}
        score={score}
        onRestart={() => {
          setScore(0);
          setMsg("");
          setGameOver(false);
          setPair(makePair());
          resetTimer();
        }}
      />
    );

  return (
    <div className="game-box">
      <p>
        เลือกฝั่งที่มีค่ามากกว่าหรือเท่ากัน (คะแนน: <strong>{score}</strong>)
      </p>
      <TimerBar timeLeft={timeLeft} duration={5} />
      <div className="choices" style={{ marginTop: "1.5rem" }}>
        <button
          className="btn btn-soft"
          style={{ fontSize: "1.3rem", padding: "1rem 2rem" }}
          onClick={() => pick("left")}
        >
          {pair.left.text}
        </button>
        <button
          className="btn btn-soft"
          style={{ fontSize: "1.3rem", padding: "1rem 2rem" }}
          onClick={() => pick("right")}
        >
          {pair.right.text}
        </button>
      </div>
      <p style={{ marginTop: "1rem" }}>{msg}</p>
    </div>
  );
}

// เกม 13: หาเครื่องหมาย
export function MissingOpGame({ onScore }) {
  const makeQ = () => {
    const a = Math.floor(Math.random() * 10) + 2;
    const b = Math.floor(Math.random() * 9) + 1;
    const ops = ["+", "-", "×"];
    const op = ops[Math.floor(Math.random() * ops.length)];
    const res = op === "+" ? a + b : op === "-" ? a - b : a * b;
    return { a, b, op, res };
  };
  const [q, setQ] = useState(makeQ);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState("");
  const [gameOver, setGameOver] = useState(false);

  const handleTimeout = useCallback(() => {
    setGameOver(true);
    setMsg(`⏰ หมดเวลา! (คำตอบคือ ${q.op})`);
  }, [q.op]);

  const { timeLeft, resetTimer } = useRoundTimer(5, handleTimeout, !gameOver);

  const pick = (op) => {
    const calc = op === "+" ? q.a + q.b : op === "-" ? q.a - q.b : q.a * q.b;
    if (calc === q.res) {
      const next = score + 1;
      setScore(next);
      onScore?.(next, "max");
      setMsg("✅ ถูกต้อง!");
    } else {
      setMsg(`❌ ผิด (คำตอบคือ ${q.op})`);
    }
    setQ(makeQ());
    resetTimer();
  };

  if (gameOver)
    return (
      <GameOverBox
        msg={msg}
        score={score}
        onRestart={() => {
          setScore(0);
          setMsg("");
          setGameOver(false);
          setQ(makeQ());
          resetTimer();
        }}
      />
    );

  return (
    <div className="game-box">
      <p>
        คะแนน: <strong>{score}</strong>
      </p>
      <TimerBar timeLeft={timeLeft} duration={5} />
      <div className="big-text">
        {q.a} [ ? ] {q.b} = {q.res}
      </div>
      <div className="choices">
        {["+", "-", "×"].map((op) => (
          <button
            key={op}
            className="btn btn-soft"
            style={{ fontSize: "1.4rem", minWidth: 64 }}
            onClick={() => pick(op)}
          >
            {op}
          </button>
        ))}
      </div>
      <p style={{ marginTop: "1rem" }}>{msg}</p>
    </div>
  );
}

// เกม 14: ถูก หรือ ผิด
export function TrueFalseGame({ onScore }) {
  const makeQ = () => {
    const a = Math.floor(Math.random() * 15) + 1;
    const b = Math.floor(Math.random() * 15) + 1;
    const real = a + b;
    const isTrue = Math.random() > 0.5;
    const shown = isTrue
      ? real
      : real +
        (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 3) + 1);
    return { text: `${a} + ${b} = ${shown}`, isTrue };
  };
  const [q, setQ] = useState(makeQ);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState("");
  const [gameOver, setGameOver] = useState(false);

  const handleTimeout = useCallback(() => {
    setGameOver(true);
    setMsg("⏰ หมดเวลา!");
  }, []);

  const { timeLeft, resetTimer } = useRoundTimer(5, handleTimeout, !gameOver);

  const pick = (val) => {
    if (val === q.isTrue) {
      const next = score + 1;
      setScore(next);
      onScore?.(next, "max");
      setMsg("✅ ถูกต้อง!");
    } else {
      setMsg("❌ ผิด!");
    }
    setQ(makeQ());
    resetTimer();
  };

  if (gameOver)
    return (
      <GameOverBox
        msg={msg}
        score={score}
        onRestart={() => {
          setScore(0);
          setMsg("");
          setGameOver(false);
          setQ(makeQ());
          resetTimer();
        }}
      />
    );

  return (
    <div className="game-box">
      <p>
        คะแนน: <strong>{score}</strong>
      </p>
      <TimerBar timeLeft={timeLeft} duration={5} />
      <div className="big-text">{q.text}</div>
      <div className="choices">
        <button className="btn btn-soft" onClick={() => pick(true)}>
          ✅ ถูก
        </button>
        <button className="btn btn-soft" onClick={() => pick(false)}>
          ❌ ผิด
        </button>
      </div>
      <p style={{ marginTop: "1rem" }}>{msg}</p>
    </div>
  );
}

// ---------- หมวดความจำ (ใหม่ 3 เกม) ----------

// เกม 15: จำลำดับอีโมจิ
const EMOJI_POOL = ["🐱", "🐶", "🐸", "🦊", "🐼", "🐵", "🦁", "🐰"];
export function EmojiMemGame({ onScore }) {
  const [phase, setPhase] = useState("idle");
  const [targets, setTargets] = useState([]);
  const [choices, setChoices] = useState([]);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState("จำอีโมจิ 3 ตัวที่ปรากฏใน 3 วินาที");
  const [gameOver, setGameOver] = useState(false);

  const handleTimeout = useCallback(() => {
    setGameOver(true);
    setPhase("idle");
    setMsg("⏰ หมดเวลา 5 วินาที!");
  }, []);

  const { timeLeft, resetTimer } = useRoundTimer(
    5,
    handleTimeout,
    phase === "ask",
  );

  useEffect(() => {
    if (phase === "show") {
      const t = setTimeout(() => {
        resetTimer();
        setPhase("ask");
      }, 3000);
      return () => clearTimeout(t);
    }
  }, [phase, resetTimer]);

  const start = () => {
    const shuffled = [...EMOJI_POOL].sort(() => Math.random() - 0.5);
    setTargets(shuffled.slice(0, 3));
    setChoices(shuffled.slice(0, 6).sort(() => Math.random() - 0.5));
    setMsg("จำอีโมจิเหล่านี้ไว้...");
    setGameOver(false);
    setPhase("show");
  };

  const pick = (e) => {
    if (targets.includes(e)) {
      const next = score + 1;
      setScore(next);
      onScore?.(next, "max");
      setMsg(`✅ ถูกต้อง! ${e} อยู่ในชุดเมื่อกี้`);
    } else {
      setMsg(`❌ ผิด! ${e} ไม่อยู่ในชุดเมื่อกี้`);
    }
    setPhase("idle");
  };

  if (gameOver)
    return (
      <GameOverBox
        msg={msg}
        score={score}
        onRestart={() => {
          setScore(0);
          start();
        }}
      />
    );

  return (
    <div className="game-box">
      <p>
        คะแนนสะสม: <strong>{score}</strong>
      </p>
      <p>{msg}</p>
      {phase === "show" && <div className="big-text">{targets.join(" ")}</div>}
      {phase === "ask" && (
        <>
          <TimerBar timeLeft={timeLeft} duration={5} />
          <div className="choices">
            {choices.map((e) => (
              <button
                key={e}
                className="btn btn-soft"
                style={{ fontSize: "1.6rem" }}
                onClick={() => pick(e)}
              >
                {e}
              </button>
            ))}
          </div>
        </>
      )}
      {phase === "idle" && (
        <button className="btn" style={{ marginTop: "1rem" }} onClick={start}>
          เริ่มเกม
        </button>
      )}
    </div>
  );
}

// เกม 16: จำรหัสตัวเลข
export function NumMemGame({ onScore }) {
  const [phase, setPhase] = useState("idle");
  const [digits, setDigits] = useState(3);
  const [num, setNum] = useState("");
  const [input, setInput] = useState("");
  const [msg, setMsg] = useState("จำตัวเลขให้ได้แล้วพิมพ์ตอบภายใน 5 วิ");
  const [gameOver, setGameOver] = useState(false);

  const handleTimeout = useCallback(() => {
    setGameOver(true);
    setPhase("idle");
    setMsg(`⏰ หมดเวลา! (รหัสคือ ${num})`);
  }, [num]);

  const { timeLeft, resetTimer } = useRoundTimer(
    5,
    handleTimeout,
    phase === "ask",
  );

  useEffect(() => {
    if (phase === "show") {
      const t = setTimeout(() => {
        resetTimer();
        setPhase("ask");
      }, 2000);
      return () => clearTimeout(t);
    }
  }, [phase, resetTimer]);

  const startRound = (len = digits) => {
    let s = "";
    for (let i = 0; i < len; i++) s += Math.floor(Math.random() * 10);
    setNum(s);
    setInput("");
    setMsg(`จำเลข ${len} หลัก...`);
    setGameOver(false);
    setPhase("show");
  };

  const check = () => {
    if (input === num) {
      onScore?.(digits, "max");
      const nextLen = digits + 1;
      setDigits(nextLen);
      setMsg("✅ ถูกต้อง! เพิ่มเป็น " + nextLen + " หลัก");
      setPhase("idle");
    } else {
      setGameOver(true);
      setMsg(`❌ ผิด! (รหัสคือ ${num})`);
    }
  };

  if (gameOver)
    return (
      <GameOverBox
        msg={msg}
        score={digits - 1}
        label="จำได้สูงสุด (หลัก)"
        onRestart={() => {
          setDigits(3);
          startRound(3);
        }}
      />
    );

  return (
    <div className="game-box">
      <p>
        ระดับปัจจุบัน: <strong>{digits} หลัก</strong>
      </p>
      <p>{msg}</p>
      {phase === "show" && (
        <div className="big-text" style={{ letterSpacing: "0.25rem" }}>
          {num}
        </div>
      )}
      {phase === "ask" && (
        <>
          <TimerBar timeLeft={timeLeft} duration={5} />
          <input
            type="text"
            className="input"
            style={{ maxWidth: 220, textAlign: "center", fontSize: "1.2rem" }}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && check()}
            placeholder="พิมพ์ตัวเลข"
          />
          <div>
            <button className="btn" onClick={check}>
              ส่งคำตอบ
            </button>
          </div>
        </>
      )}
      {phase === "idle" && (
        <button
          className="btn"
          style={{ marginTop: "1rem" }}
          onClick={() => startRound(digits)}
        >
          เริ่มรอบ {digits} หลัก
        </button>
      )}
    </div>
  );
}

// เกม 17: จำตำแหน่งช่อง (Grid Memory)
export function PosMemGame({ onScore }) {
  const [level, setLevel] = useState(1);
  const [targets, setTargets] = useState([]);
  const [picked, setPicked] = useState([]);
  const [phase, setPhase] = useState("idle");
  const [msg, setMsg] = useState("กดเริ่มเพื่อจำตำแหน่งช่องสีเขียว");

  const startRound = (lvl = level) => {
    const count = Math.min(2 + lvl, 8);
    const set = new Set();
    while (set.size < count) set.add(Math.floor(Math.random() * 16));
    setTargets([...set]);
    setPicked([]);
    setMsg(`จำ ${count} ช่องสีเขียว...`);
    setPhase("show");
    setTimeout(() => {
      setPhase("ask");
      setMsg("คลิกช่องสีเขียวให้ครบ!");
    }, 1800);
  };

  const clickTile = (i) => {
    if (phase !== "ask" || picked.includes(i)) return;
    if (!targets.includes(i)) {
      setMsg(`❌ ผิดช่อง! จบที่รอบ ${level}`);
      setLevel(1);
      setPhase("idle");
      return;
    }
    const next = [...picked, i];
    setPicked(next);
    if (next.length === targets.length) {
      onScore?.(level, "max");
      setMsg(`🎉 ผ่านรอบ ${level}!`);
      setLevel((l) => l + 1);
      setPhase("idle");
    }
  };

  return (
    <div className="game-box">
      <p>
        รอบที่: <strong>{level}</strong> | {msg}
      </p>
      <div className="grid-4">
        {Array.from({ length: 16 }).map((_, i) => {
          const isLit =
            (phase === "show" && targets.includes(i)) || picked.includes(i);
          return (
            <button
              key={i}
              className="tile-btn"
              style={{
                background: isLit ? "#16a34a" : "#dcfce7",
                color: "white",
              }}
              onClick={() => clickTile(i)}
            />
          );
        })}
      </div>
      {phase === "idle" && (
        <button className="btn" onClick={() => startRound(level)}>
          เริ่มรอบที่ {level}
        </button>
      )}
    </div>
  );
}

// ---------- หมวดความเร็ว / สมาธิ (ใหม่ 3 เกม) ----------

// เกม 18: ลูกศรทิศทาง
const ARROWS = [
  { label: "⬆️ ขึ้น", key: "up" },
  { label: "⬇️ ลง", key: "down" },
  { label: "⬅️ ซ้าย", key: "left" },
  { label: "➡️ ขวา", key: "right" },
];
export function ArrowGame({ onScore }) {
  const next = () => ARROWS[Math.floor(Math.random() * 4)];
  const [target, setTarget] = useState(next);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState("");
  const [gameOver, setGameOver] = useState(false);

  const handleTimeout = useCallback(() => {
    setGameOver(true);
    setMsg("⏰ หมดเวลา!");
  }, []);

  const { timeLeft, resetTimer } = useRoundTimer(5, handleTimeout, !gameOver);

  const pick = (key) => {
    if (key === target.key) {
      const nextScore = score + 1;
      setScore(nextScore);
      onScore?.(nextScore, "max");
      setMsg("✅ ถูกต้อง!");
    } else {
      setMsg("❌ ผิดทิศ!");
    }
    setTarget(next());
    resetTimer();
  };

  if (gameOver)
    return (
      <GameOverBox
        msg={msg}
        score={score}
        onRestart={() => {
          setScore(0);
          setMsg("");
          setGameOver(false);
          setTarget(next());
          resetTimer();
        }}
      />
    );

  return (
    <div className="game-box">
      <p>
        คะแนน: <strong>{score}</strong>
      </p>
      <TimerBar timeLeft={timeLeft} duration={5} />
      <div className="big-text">{target.label.split(" ")[0]}</div>
      <div className="choices">
        {ARROWS.map((a) => (
          <button
            key={a.key}
            className="btn btn-soft"
            onClick={() => pick(a.key)}
          >
            {a.label}
          </button>
        ))}
      </div>
      <p style={{ marginTop: "1rem" }}>{msg}</p>
    </div>
  );
}

// เกม 19: นับให้ไว
export function CountGame({ onScore }) {
  const makeQ = () => {
    const targetCount = Math.floor(Math.random() * 6) + 2;
    const arr = [
      ...Array(targetCount).fill("🍀"),
      ...Array(12 - targetCount).fill("🌿"),
    ].sort(() => Math.random() - 0.5);
    const opts = new Set([targetCount]);
    while (opts.size < 4)
      opts.add(Math.max(1, targetCount + Math.floor(Math.random() * 5) - 2));
    return { arr, ans: targetCount, opts: [...opts].sort((a, b) => a - b) };
  };
  const [q, setQ] = useState(makeQ);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState("");
  const [gameOver, setGameOver] = useState(false);

  const handleTimeout = useCallback(() => {
    setGameOver(true);
    setMsg(`⏰ หมดเวลา! (มี 🍀 ทั้งหมด ${q.ans} อัน)`);
  }, [q.ans]);

  const { timeLeft, resetTimer } = useRoundTimer(5, handleTimeout, !gameOver);

  const pick = (n) => {
    if (n === q.ans) {
      const next = score + 1;
      setScore(next);
      onScore?.(next, "max");
      setMsg("✅ ถูกต้อง!");
    } else {
      setMsg(`❌ ผิด (มี ${q.ans} อัน)`);
    }
    setQ(makeQ());
    resetTimer();
  };

  if (gameOver)
    return (
      <GameOverBox
        msg={msg}
        score={score}
        onRestart={() => {
          setScore(0);
          setMsg("");
          setGameOver(false);
          setQ(makeQ());
          resetTimer();
        }}
      />
    );

  return (
    <div className="game-box">
      <p>
        มี <strong>🍀</strong> กี่อัน? (คะแนน: <strong>{score}</strong>)
      </p>
      <TimerBar timeLeft={timeLeft} duration={5} />
      <div
        style={{
          fontSize: "2rem",
          letterSpacing: "0.4rem",
          margin: "1rem auto",
          maxWidth: 280,
        }}
      >
        {q.arr.join(" ")}
      </div>
      <div className="choices">
        {q.opts.map((o) => (
          <button key={o} className="btn btn-soft" onClick={() => pick(o)}>
            {o}
          </button>
        ))}
      </div>
      <p style={{ marginTop: "1rem" }}>{msg}</p>
    </div>
  );
}

// เกม 20: เรียง A-I ให้ไว
const LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H", "I"];
export function AlphaGame({ onScore }) {
  const shuffle = () => [...LETTERS].sort(() => Math.random() - 0.5);
  const [board, setBoard] = useState(shuffle);
  const [nextIdx, setNextIdx] = useState(0);
  const [ms, setMs] = useState(null);
  const startRef = useRef(null);

  const clickChar = (ch) => {
    if (ch !== LETTERS[nextIdx]) return;
    if (nextIdx === 0) startRef.current = performance.now();
    if (nextIdx === LETTERS.length - 1) {
      const elapsed = Math.round(performance.now() - startRef.current);
      setMs(elapsed);
      onScore?.(elapsed, "min");
    }
    setNextIdx((i) => i + 1);
  };

  const reset = () => {
    setBoard(shuffle());
    setNextIdx(0);
    setMs(null);
    startRef.current = null;
  };

  return (
    <div className="game-box">
      <p>
        {ms !== null
          ? `🎉 เสร็จสิ้น! ใช้เวลา ${ms} ms`
          : `กดเรียงตามลำดับ: ถัดไปคือ "${LETTERS[nextIdx]}"`}
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 72px)",
          gap: 10,
          justifyContent: "center",
          margin: "1rem auto",
        }}
      >
        {board.map((ch) => {
          const done = LETTERS.indexOf(ch) < nextIdx;
          return (
            <button
              key={ch}
              className={`tile-btn ${done ? "" : "flipped"}`}
              style={{ opacity: done ? 0.35 : 1 }}
              onClick={() => clickChar(ch)}
            >
              {ch}
            </button>
          );
        })}
      </div>
      <button className="btn btn-soft" onClick={reset}>
        เริ่มใหม่
      </button>
    </div>
  );
}
