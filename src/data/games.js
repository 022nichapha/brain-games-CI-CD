export const CATEGORIES = [
  { id: 'all', label: 'ทั้งหมด (10)' },
  { id: 'logic', label: 'ตรรกะ/คำนวณ' },
  { id: 'memory', label: 'ความจำ' },
  { id: 'speed', label: 'ความเร็ว/สมาธิ' },
];

export const GAMES = [
  { id: 'math', name: '1. คิดเลขเร็ว', category: 'logic', icon: '🧮', desc: 'ตอบโจทย์บวก ลบ คูณ ให้ไวที่สุด' },
  { id: 'guess', name: '2. ทายตัวเลข', category: 'logic', icon: '🔢', desc: 'เดาเลขปริศนา 1 - 100 ให้น้อยครั้งที่สุด' },
  { id: 'sequence', name: '3. ลำดับตัวเลข', category: 'logic', icon: '📈', desc: 'หาตัวเลขถัดไปจากรูปแบบที่กำหนด' },
  { id: 'match', name: '4. จับคู่ภาพ', category: 'memory', icon: '🃏', desc: 'เปิดแผ่นป้ายจับคู่สัญลักษณ์ให้ครบ' },
  { id: 'simon', name: '5. จำลำดับสี', category: 'memory', icon: '🎨', desc: 'กดปุ่มสีตามลำดับที่สว่างขึ้น' },
  { id: 'word', name: '6. จำคำศัพท์', category: 'memory', icon: '📚', desc: 'จำชุดคำที่ปรากฏแล้วเลือกคำที่ถูกต้อง' },
  { id: 'stroop', name: '7. แยกสีกับคำ', category: 'speed', icon: '🧠', desc: 'เลือกสีของ "ตัวอักษร" ไม่ใช่ความหมายของคำ' },
  { id: 'reaction', name: '8. วัดปฏิกิริยา', category: 'speed', icon: '⚡', desc: 'คลิกทันทีที่หน้าจอเปลี่ยนเป็นสีเขียว' },
  { id: 'odd', name: '9. หาตัวที่ต่าง', category: 'speed', icon: '🔍', desc: 'มองหาสัญลักษณ์ที่ต่างจากพวกให้เร็ว' },
  { id: 'target', name: '10. คลิกเป้าหมาย', category: 'speed', icon: '🎯', desc: 'กดปุ่มเป้าสีเขียวให้ได้มากที่สุดใน 15 วิ' },
];