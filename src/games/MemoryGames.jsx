import { useState, useEffect } from 'react';

// เกม 4: จับคู่ภาพ
const ICONS = ['🍀', '🌵', '🌻', '🍎', '🐝', '🍉', '⭐', '🎲'];

export function MatchGame({ onScore }) {
  const makeDeck = () =>
    [...ICONS, ...ICONS]
      .sort(() => Math.random() - 0.5)
      .map((icon, i) => ({ id: i, icon, matched: false }));

  const [deck, setDeck] = useState(makeDeck);
  const [open, setOpen] = useState([]);
  const [moves, setMoves] = useState(0);

  const flip = (idx) => {
    if (open.length === 2 || open.includes(idx) || deck[idx].matched) return;
    const nextOpen = [...open, idx];
    setOpen(nextOpen);
    if (nextOpen.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const [a, b] = nextOpen;
      if (deck[a].icon === deck[b].icon) {
        const nextDeck = deck.map((c, i) => (i === a || i === b ? { ...c, matched: true } : c));
        setDeck(nextDeck);
        setOpen([]);
        if (nextDeck.every((c) => c.matched)) {
          onScore?.(nextMoves, 'min');
        }
      } else {
        setTimeout(() => setOpen([]), 700);
      }
    }
  };

  const reset = () => {
    setDeck(makeDeck());
    setOpen([]);
    setMoves(0);
  };

  return (
    <div className="game-box">
      <p>จำนวนครั้งที่เปิด: <strong>{moves}</strong></p>
      <div className="grid-4">
        {deck.map((c, i) => {
          const show = c.matched || open.includes(i);
          return (
            <button
              key={c.id}
              className={`tile-btn ${show ? 'flipped' : ''}`}
              onClick={() => flip(i)}
            >
              {show ? c.icon : '❓'}
            </button>
          );
        })}
      </div>
      <button className="btn btn-soft" onClick={reset}>เริ่มใหม่</button>
    </div>
  );
}

// เกม 5: จำลำดับสี
const COLORS = ['#16a34a', '#2563eb', '#eab308', '#dc2626'];

export function SimonGame({ onScore }) {
  const [seq, setSeq] = useState([]);
  const [userIdx, setUserIdx] = useState(0);
  const [active, setActive] = useState(null);
  const [status, setStatus] = useState('กด "เริ่มเล่น" เพื่อดูลำดับสี');

  const playSeq = (arr) => {
    arr.forEach((c, i) => {
      setTimeout(() => setActive(c), i * 600 + 200);
      setTimeout(() => setActive(null), i * 600 + 550);
    });
  };

  const start = () => {
    const next = [Math.floor(Math.random() * 4)];
    setSeq(next);
    setUserIdx(0);
    setStatus('จำลำดับสี...');
    playSeq(next);
  };

  const press = (colorIdx) => {
    if (!seq.length) return;
    if (colorIdx === seq[userIdx]) {
      if (userIdx + 1 === seq.length) {
        onScore?.(seq.length, 'max');
        const next = [...seq, Math.floor(Math.random() * 4)];
        setSeq(next);
        setUserIdx(0);
        setStatus(`ยอดเยี่ยม! รอบที่ ${next.length}`);
        setTimeout(() => playSeq(next), 500);
      } else {
        setUserIdx(userIdx + 1);
      }
    } else {
      setStatus(`❌ พลาด! ได้ทั้งหมด ${seq.length - 1} รอบ`);
      setSeq([]);
    }
  };

  return (
    <div className="game-box">
      <p>{status}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 90px)', gap: 12, justifyContent: 'center', margin: '1.2rem auto' }}>
        {COLORS.map((bg, i) => (
          <button
            key={bg}
            onClick={() => press(i)}
            style={{
              height: 90,
              borderRadius: 12,
              border: 'none',
              background: bg,
              opacity: active === i ? 1 : 0.45,
              cursor: 'pointer',
              transition: '0.15s',
            }}
          />
        ))}
      </div>
      <button className="btn" onClick={start}>เริ่มเล่น</button>
    </div>
  );
}

// เกม 6: จำคำศัพท์
const WORD_POOL = ['ต้นไม้', 'สมุด', 'ภูเขา', 'ทะเล', 'กาแฟ', 'ดินสอ', 'นาฬิกา', 'จักรยาน', 'สายลม', 'ก้อนเมฆ'];

export function WordGame({ onScore }) {
  const [phase, setPhase] = useState('idle');
  const [targets, setTargets] = useState([]);
  const [choices, setChoices] = useState([]);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState('จำคำ 3 คำให้ได้ภายใน 3 วินาที');

  useEffect(() => {
    if (phase === 'show') {
      const t = setTimeout(() => setPhase('ask'), 3000);
      return () => clearTimeout(t);
    }
  }, [phase]);

  const start = () => {
    const shuffled = [...WORD_POOL].sort(() => Math.random() - 0.5);
    setTargets(shuffled.slice(0, 3));
    setChoices(shuffled.slice(0, 6).sort(() => Math.random() - 0.5));
    setMsg('รีบจำคำต่อไปนี้...');
    setPhase('show');
  };

  const pick = (w) => {
    if (targets.includes(w)) {
      const nextScore = score + 1;
      setScore(nextScore);
      onScore?.(nextScore, 'max');
      setMsg(`✅ ถูกต้อง! "${w}" อยู่ในชุดคำ`);
    } else {
      setMsg(`❌ ผิด! "${w}" ไม่อยู่ในชุดคำ`);
    }
    setPhase('idle');
  };

  return (
    <div className="game-box">
      <p>คะแนนสะสม: <strong>{score}</strong></p>
      <p>{msg}</p>
      {phase === 'show' && <div className="big-text">{targets.join(' • ')}</div>}
      {phase === 'ask' && (
        <div className="choices">
          {choices.map((w) => (
            <button key={w} className="btn btn-soft" onClick={() => pick(w)}>{w}</button>
          ))}
        </div>
      )}
      {phase === 'idle' && (
        <button className="btn" style={{ marginTop: '1rem' }} onClick={start}>เริ่มเกม</button>
      )}
    </div>
  );
}