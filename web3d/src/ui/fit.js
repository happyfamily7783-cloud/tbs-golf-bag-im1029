// Shrink-to-fit for text blocks: the scale (0.01 steps, rounded down) that makes content of height
// `content` fit a box of height `box`, never below a readable floor.
export const FIT_MIN = 0.72;

export function fitScale(content, box, { min = FIT_MIN } = {}) {
  if (!(content > 0) || !(box > 0) || content <= box) return 1;
  return Math.max(min, Math.floor((box / content) * 100) / 100);
}
