import { CATEGORIES } from "../data/games";

export default function Navbar({
  studentId,
  category,
  onSelectCategory,
  onGoHome,
  onLogout,
}) {
  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={onGoHome}>
        🌿 Brain Games
      </div>
      <div className="navbar-menu">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            className={`nav-btn ${category === cat.id ? "active" : ""}`}
            onClick={() => onSelectCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>
      <div className="navbar-user">
        <span>
          รหัส: <strong>{studentId}</strong>
        </span>
        <button className="btn-logout" onClick={onLogout}>
          🚪 ออกจากระบบ
        </button>
      </div>
    </nav>
  );
}
