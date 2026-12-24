export function getScores(studentId) {
  try {
    const raw = localStorage.getItem(`brain_games_scores_${studentId}`);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/**
 * บันทึกคะแนนสูงสุด
 * @param {string} studentId รหัสนักศึกษา 9 หลัก
 * @param {string} gameId รหัสเกม
 * @param {number} value คะแนนที่ทำได้
 * @param {'max' | 'min'} mode 'max' = ยิ่งมากยิ่งดี, 'min' = ยิ่งน้อยยิ่งดี (เช่น ทายเลข, วัดปฏิกิริยา, จับคู่ภาพ)
 */
export function saveBestScore(studentId, gameId, value, mode = 'max') {
  const scores = getScores(studentId);
  const current = scores[gameId];

  const isBetter =
    current === undefined ||
    (mode === 'max' ? value > current : value < current);

  if (isBetter) {
    scores[gameId] = value;
    localStorage.setItem(`brain_games_scores_${studentId}`, JSON.stringify(scores));
    return true;
  }
  return false;
}