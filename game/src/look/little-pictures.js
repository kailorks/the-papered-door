// The little engraved picture of each thing that stands in the room: over the door's wheels, and on your worksheet.
const P = {
  wardrobe(c) { c.strokeRect(22, 12, 56, 74); c.beginPath(); c.moveTo(50, 12); c.lineTo(50, 86); c.moveTo(28, 86); c.lineTo(28, 94); c.moveTo(72, 86); c.lineTo(72, 94); c.stroke(); c.fillRect(42, 46, 4, 12); c.fillRect(54, 46, 4, 12); },
  pot(c) { c.beginPath(); c.moveTo(28, 56); c.lineTo(72, 56); c.lineTo(64, 90); c.lineTo(36, 90); c.closePath(); c.fill(); c.beginPath(); c.moveTo(50, 56); c.lineTo(50, 24); c.stroke(); for (const [x, y] of [[36, 32], [64, 32], [50, 18], [34, 46], [66, 46]]) { c.beginPath(); c.ellipse(x, y, 12, 8, 0, 0, 7); c.fill(); } },
  hearth(c) { c.fillRect(12, 16, 76, 12); c.fillRect(18, 28, 14, 60); c.fillRect(68, 28, 14, 60); c.beginPath(); c.moveTo(50, 44); c.quadraticCurveTo(70, 66, 58, 86); c.lineTo(42, 86); c.quadraticCurveTo(30, 66, 50, 44); c.fill(); },
  sink(c) { c.beginPath(); c.moveTo(14, 52); c.lineTo(86, 52); c.lineTo(76, 84); c.lineTo(24, 84); c.closePath(); c.fill(); c.beginPath(); c.moveTo(34, 50); c.lineTo(34, 24); c.lineTo(60, 24); c.lineTo(60, 34); c.stroke(); c.fillRect(24, 14, 22, 7); c.beginPath(); c.arc(60, 43, 4, 0, 7); c.fill(); },
  crock(c) { c.strokeRect(28, 20, 44, 68); c.fillRect(24, 12, 52, 9); c.beginPath(); c.arc(50, 70, 14, 0, 7); c.fill(); },
  clock(c) { c.beginPath(); c.arc(50, 50, 36, 0, 7); c.stroke(); c.beginPath(); c.moveTo(50, 26); c.lineTo(50, 50); c.lineTo(66, 60); c.stroke(); },
  window(c) { c.strokeRect(20, 12, 60, 70); c.beginPath(); c.moveTo(50, 12); c.lineTo(50, 82); c.moveTo(20, 47); c.lineTo(80, 47); c.stroke(); c.fillRect(12, 84, 76, 8); },
  bracket(c) { c.beginPath(); c.moveTo(16, 74); c.lineTo(54, 74); c.lineTo(54, 60); c.stroke(); c.fillRect(8, 60, 9, 28); c.beginPath(); c.moveTo(54, 10); c.quadraticCurveTo(78, 40, 54, 58); c.quadraticCurveTo(30, 40, 54, 10); c.fill(); },
  safe(c) { c.strokeRect(14, 14, 72, 72); c.beginPath(); c.arc(50, 50, 20, 0, 7); c.stroke(); c.beginPath(); c.moveTo(50, 50); c.lineTo(50, 34); c.stroke(); },
  trunk(c) { c.fillRect(10, 40, 80, 44); c.beginPath(); c.moveTo(10, 36); c.quadraticCurveTo(14, 18, 30, 18); c.lineTo(70, 18); c.quadraticCurveTo(86, 18, 90, 36); c.closePath(); c.fill(); c.save(); c.globalCompositeOperation = 'destination-out'; c.fillRect(44, 38, 12, 16); c.restore(); },
  door(c) { c.strokeRect(24, 8, 52, 84); c.beginPath(); c.arc(66, 52, 5, 0, 7); c.fill(); },
};
export function drawPicture(c, fixture, x, y, size, colour) {
  const own = document.createElement('canvas'); own.width = own.height = 100;
  const k = own.getContext('2d'); k.fillStyle = k.strokeStyle = colour; k.lineWidth = 7; k.lineJoin = k.lineCap = 'round';
  P[fixture](k);
  c.drawImage(own, x, y, size, size);
}
const kept = new Map();
export function pictureUrl(fixture, colour = '#221a14') {
  const mark = fixture + colour;
  if (!kept.has(mark)) { const c = document.createElement('canvas'); c.width = c.height = 100; drawPicture(c.getContext('2d'), fixture, 0, 0, 100, colour); kept.set(mark, c.toDataURL()); }
  return kept.get(mark);
}
