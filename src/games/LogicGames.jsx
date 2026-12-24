import { useState } from 'react';

// เกม 1: คิดเลขเร็ว
export function MathGame({ onScore }) {
  const makeQuestion = () => {
    const a = Math.floor(Math.random() * 15) + 1;
    const b = Math.floor(Math.random() * 15) + 1;
    const ops = ['+', '-', '×'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    const ans = op === '+' ? a + b : op === '-' ? a - b : a * b;
    const opts = new Set([ans]);
    while (opts.size < 4) opts.add(ans + Math.floor(Math.random() * 11) - 5);
    return { text: `${a} ${op} ${b} = ?`, ans, opts: [...opts].sort(() => Math.random() - 0.5) };
  };

  const [q, setQ] = useState(makeQuestion);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState('');

  const answer = (val) => {
    if (val === q.ans) {
      const nextScore = score + 1;
      setScore(nextScore);
      onScore?.(nextScore, 'max');
      setMsg('✅ ถูกต้อง!');
    } else {
      setMsg(`❌ ผิด (คำตอบคือ ${q.ans})`);
    }
    setQ(makeQuestion());
  };

  return (
    <div className="game-box">
      <p>คะแนน: <strong>{score}</strong></p>
      <div className="big-text">{q.text}</div>
      <div className="choices">
        {q.opts.map((o) => (
          <button key={o} className="btn btn-soft" onClick={() => answer(o)}>{o}</button>
        ))}
      </div>
      <p style={{ marginTop: '1rem' }}>{msg}</p>
    </div>
  );
}

// เกม 2: ทายตัวเลข
export function GuessGame({ onScore }) {
  const [target, setTarget] = useState(() => Math.floor(Math.random() * 100) + 1);
  const [input, setInput] = useState('');
  const [tries, setTries] = useState(0);
  const [msg, setMsg] = useState('ทายตัวเลขระหว่าง 1 ถึง 100');

  const check = () => {
    const n = Number(input);
    if (!n) return;
    const nextTries = tries + 1;
    setTries(nextTries);
    if (n === target) {
      setMsg(`🎉 ถูกต้อง! ใช้ไป ${nextTries} ครั้ง`);
      onScore?.(nextTries, 'min');
    } else if (n < target) {
      setMsg('🔼 มากกว่านี้');
    } else {
      setMsg('🔽 น้อยกว่านี้');
    }
    setInput('');
  };

  const reset = () => {
    setTarget(Math.floor(Math.random() * 100) + 1);
    setTries(0);
    setMsg('ทายตัวเลขระหว่าง 1 ถึง 100');
  };

  return (
    <div className="game-box">
      <p>{msg}</p>
      <input
        type="number"
        className="input"
        style={{ maxWidth: 200 }}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="ใส่ตัวเลข"
      />
      <div className="choices">
        <button className="btn" onClick={check}>ทาย</button>
        <button className="btn btn-soft" onClick={reset}>เริ่มใหม่</button>
      </div>
    </div>
  );
}

// เกม 3: ลำดับตัวเลข
const SEQUENCES = [
  { seq: '2, 4, 6, 8, ?', ans: 10, opts: [9, 10, 11, 12] },
  { seq: '3, 6, 12, 24, ?', ans: 48, opts: [36, 42, 48, 50] },
  { seq: '1, 4, 9, 16, ?', ans: 25, opts: [20, 24, 25, 27] },
  { seq: '5, 10, 17, 26, ?', ans: 37, opts: [35, 36, 37, 38] },
  { seq: '1, 1, 2, 3, 5, ?', ans: 8, opts: [7, 8, 9, 10] },
];

export function SequenceGame({ onScore }) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState('');
  const current = SEQUENCES[idx];

  const pick = (val) => {
    if (val === current.ans) {
      const nextScore = score + 1;
      setScore(nextScore);
      onScore?.(nextScore, 'max');
      setMsg('✅ ถูกต้อง!');
    } else {
      setMsg(`❌ ผิด (คำตอบคือ ${current.ans})`);
    }
    setIdx((i) => (i + 1) % SEQUENCES.length);
  };

  return (
    <div className="game-box">
      <p>คะแนน: <strong>{score}</strong></p>
      <div className="big-text">{current.seq}</div>
      <div className="choices">
        {current.opts.map((o) => (
          <button key={o} className="btn btn-soft" onClick={() => pick(o)}>{o}</button>
        ))}
      </div>
      <p style={{ marginTop: '1rem' }}>{msg}</p>
    </div>
  );
}