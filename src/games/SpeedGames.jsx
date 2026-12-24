import { useState, useEffect, useRef, useCallback } from 'react';
import { useRoundTimer, TimerBar } from '../components/TimerBar';

// เกม 7: แยกสีกับคำ (Stroop) - หมดเวลา 5 วิ = แพ้
const STROOP = [
  { label: 'เขียว', code: '#16a34a' },
  { label: 'แดง', code: '#dc2626' },
  { label: 'น้ำเงิน', code: '#2563eb' },
  { label: 'เหลือง', code: '#ca8a04' },
];

export function StroopGame({ onScore }) {
  const nextQ = () => ({
    word: STROOP[Math.floor(Math.random() * 4)].label,
    color: STROOP[Math.floor(Math.random() * 4)],
  });
  const [q, setQ] = useState(nextQ);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState('');
  const [gameOver, setGameOver] = useState(false);

  const handleTimeout = useCallback(() => {
    setGameOver(true);
    setMsg(`⏰ หมดเวลา! (สีที่ถูกคือ ${q.color.label})`);
  }, [q.color.label]);

  const { timeLeft, resetTimer } = useRoundTimer(5, handleTimeout, !gameOver);

  const restart = () => {
    setScore(0);
    setMsg('');
    setGameOver(false);
    setQ(nextQ());
    resetTimer();
  };

  const pick = (code) => {
    if (gameOver) return;
    if (code === q.color.code) {
      const nextScore = score + 1;
      setScore(nextScore);
      onScore?.(nextScore, 'max');
      setMsg('✅ ถูกต้อง!');
    } else {
      setMsg('❌ ผิด! ลองดูสีตัวอักษรดีๆ');
    }
    setQ(nextQ());
    resetTimer();
  };

  if (gameOver) {
    return (
      <div className="game-box">
        <div className="gameover-box">
          <h3>💥 แพ้แล้ว! (หมดเวลา)</h3>
          <p>{msg}<br />คะแนนที่ทำได้: <strong>{score}</strong></p>
          <button className="btn" onClick={restart}>เริ่มเกมใหม่</button>
        </div>
      </div>
    );
  }

  return (
    <div className="game-box">
      <p>เลือก <strong>สีของตัวอักษร</strong> (คะแนน: {score})</p>
      <TimerBar timeLeft={timeLeft} duration={5} />
      <div className="big-text" style={{ color: q.color.code }}>{q.word}</div>
      <div className="choices">
        {STROOP.map((c) => (
          <button key={c.code} className="btn btn-soft" onClick={() => pick(c.code)}>
            {c.label}
          </button>
        ))}
      </div>
      <p style={{ marginTop: '1rem', minHeight: '1.5rem' }}>{msg}</p>
    </div>
  );
}

// เกม 8: วัดปฏิกิริยา (คงเดิม)
export function ReactionGame({ onScore }) {
  const [state, setState] = useState('idle');
  const [ms, setMs] = useState(null);
  const startRef = useRef(0);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const begin = () => {
    clearTimeout(timerRef.current);
    setState('wait');
    setMs(null);
    timerRef.current = setTimeout(() => {
      setState('go');
      startRef.current = performance.now();
    }, 1500 + Math.random() * 2000);
  };

  const clickBox = () => {
    if (state === 'wait') {
      clearTimeout(timerRef.current);
      setState('early');
    } else if (state === 'go') {
      const result = Math.round(performance.now() - startRef.current);
      setMs(result);
      onScore?.(result, 'min');
      setState('done');
    }
  };

  const bg =
    state === 'wait' ? '#fef08a'
    : state === 'go' ? '#16a34a'
    : state === 'early' ? '#fecaca'
    : '#dcfce7';

  const text =
    state === 'idle' ? 'กดปุ่มเริ่ม แล้วรอสีเขียว'
    : state === 'wait' ? 'รอเปลี่ยนเป็นสีเขียว...'
    : state === 'go' ? 'คลิกเลย!!'
    : state === 'early' ? '⚠️ กดเร็วเกินไป! รอสีเขียวก่อนนะ'
    : `⚡ เวลาตอบสนองของคุณ: ${ms} ms`;

  return (
    <div className="game-box">
      <div
        onClick={clickBox}
        style={{
          background: bg,
          color: state === 'go' ? 'white' : state === 'early' ? '#991b1b' : '#14532d',
          padding: '3rem 1rem',
          borderRadius: 12,
          fontSize: '1.3rem',
          fontWeight: 'bold',
          cursor: state === 'wait' || state === 'go' ? 'pointer' : 'default',
          margin: '1rem auto',
          maxWidth: 400,
          userSelect: 'none',
        }}
      >
        {text}
      </div>
      <button className="btn" onClick={begin}>
        {state === 'idle' ? 'เริ่มวัดปฏิกิริยา' : 'เล่นอีกครั้ง'}
      </button>
    </div>
  );
}

// เกม 9: หาตัวที่ต่าง - หมดเวลา 5 วิ = แพ้
export function OddGame({ onScore }) {
  const makeRound = () => {
    const pairs = [
      ['O', 'Q'],
      ['E', 'F'],
      ['6', '9'],
      ['🌿', '🍀'],
      ['M', 'W'],
      ['B', '8'],
    ];
    const [a, b] = pairs[Math.floor(Math.random() * pairs.length)];
    const oddIdx = Math.floor(Math.random() * 16);
    return { a, b, oddIdx };
  };
  const [round, setRound] = useState(makeRound);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState('');
  const [gameOver, setGameOver] = useState(false);

  const handleTimeout = useCallback(() => {
    setGameOver(true);
    setMsg(`⏰ หมดเวลา! หา "${round.b}" ไม่ทัน`);
  }, [round.b]);

  const { timeLeft, resetTimer } = useRoundTimer(5, handleTimeout, !gameOver);

  const restart = () => {
    setScore(0);
    setMsg('');
    setGameOver(false);
    setRound(makeRound());
    resetTimer();
  };

  const pick = (i) => {
    if (gameOver) return;
    if (i === round.oddIdx) {
      const nextScore = score + 1;
      setScore(nextScore);
      onScore?.(nextScore, 'max');
      setMsg('✅ เจอแล้ว!');
      setRound(makeRound());
      resetTimer();
    } else {
      setMsg('❌ ยังไม่ใช่ตัวที่ต่าง ลองดูใหม่นะ');
    }
  };

  if (gameOver) {
    return (
      <div className="game-box">
        <div className="gameover-box">
          <h3>💥 แพ้แล้ว! (หมดเวลา)</h3>
          <p>{msg}<br />คะแนนที่ทำได้: <strong>{score}</strong></p>
          <button className="btn" onClick={restart}>เริ่มเกมใหม่</button>
        </div>
      </div>
    );
  }

  return (
    <div className="game-box">
      <p>คะแนน: <strong>{score}</strong></p>
      <TimerBar timeLeft={timeLeft} duration={5} />
      <div className="grid-4">
        {Array.from({ length: 16 }).map((_, i) => (
          <button key={i} className="tile-btn flipped" onClick={() => pick(i)}>
            {i === round.oddIdx ? round.b : round.a}
          </button>
        ))}
      </div>
      <p style={{ marginTop: '0.75rem', minHeight: '1.5rem' }}>{msg}</p>
    </div>
  );
}

// เกม 10: คลิกเป้าหมาย (คงเดิม)
export function TargetGame({ onScore }) {
  const [time, setTime] = useState(15);
  const [score, setScore] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState({ top: 40, left: 40 });
  const scoreRef = useRef(0);

  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  useEffect(() => {
    if (!playing) return;
    if (time <= 0) {
      setPlaying(false);
      onScore?.(scoreRef.current, 'max');
      return;
    }
    const t = setTimeout(() => setTime((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [playing, time, onScore]);

  const start = () => {
    setScore(0);
    scoreRef.current = 0;
    setTime(15);
    setPlaying(true);
    setPos({
      top: Math.floor(Math.random() * 75) + 5,
      left: Math.floor(Math.random() * 75) + 5,
    });
  };

  const hit = () => {
    if (!playing) return;
    setScore((s) => s + 1);
    setPos({
      top: Math.floor(Math.random() * 75) + 5,
      left: Math.floor(Math.random() * 75) + 5,
    });
  };

  return (
    <div className="game-box">
      <p>เวลา: <strong>{time} วิ</strong> | คะแนน: <strong>{score}</strong></p>
      <div
        style={{
          position: 'relative',
          height: 220,
          background: '#dcfce7',
          border: '2px solid #86efac',
          borderRadius: 12,
          margin: '1rem auto',
          maxWidth: 420,
          overflow: 'hidden',
        }}
      >
        {playing && (
          <button
            onClick={hit}
            style={{
              position: 'absolute',
              top: `${pos.top}%`,
              left: `${pos.left}%`,
              width: 44,
              height: 44,
              borderRadius: '50%',
              border: 'none',
              background: '#16a34a',
              color: 'white',
              fontSize: '1.2rem',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            🎯
          </button>
        )}
      </div>
      <button className="btn" onClick={start} disabled={playing}>
        {playing ? 'กำลังเล่น...' : 'เริ่มเกม'}
      </button>
    </div>
  );
}