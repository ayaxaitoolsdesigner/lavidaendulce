function move(index, delta, total) {
  return (index + delta + total) % total;
}
function swipe(dx, dy) {
  return Math.abs(dx) >= 38 && Math.abs(dx) > Math.abs(dy) * 1.25 ? -Math.sign(dx) : 0;
}
if (typeof module !== 'undefined') module.exports = {move, swipe};
