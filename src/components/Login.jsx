import { useState } from "react";

export default function Login({ onLogin }) {
  const [studentId, setStudentId] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^\d{9}$/.test(studentId)) {
      setError("กรุณากรอกรหัสนักศึกษาเป็นตัวเลขให้ครบ 9 หลัก");
      return;
    }
    setError("");
    onLogin(studentId);
  };

  return (
    <div className="login-wrapper">
      <div className="card login-card">
        <h1>🌿 Brain Games</h1>
        <p style={{ color: "#4b5563", fontSize: "0.95rem" }}>
          ระบบเกมพัฒนาสมอง 20 เกม สำหรับนักศึกษา
        </p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="input"
            placeholder="กรอกรหัสนักศึกษา 9 หลัก"
            value={studentId}
            maxLength={9}
            onChange={(e) => setStudentId(e.target.value.replace(/\D/g, ""))}
          />
          {error && <div className="error-text">{error}</div>}
          <button type="submit" className="btn" style={{ width: "100%" }}>
            เข้าสู่ระบบ
          </button>
        </form>
      </div>
    </div>
  );
}
