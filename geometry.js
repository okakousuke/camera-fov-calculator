// Distances in metres, angles in degrees, exposure in milliseconds.
function calculate(height, tilt, vertical, horizontal, speed, exposure, pixels) {
  const rad = Math.PI / 180
  if (![height, tilt, vertical, horizontal, speed, exposure, pixels].every(Number.isFinite)
      || height <= 0 || tilt <= 0 || tilt > 90 || vertical <= 0 || vertical >= 180
      || horizontal <= 0 || horizontal >= 180 || speed < 0 || exposure <= 0
      || !Number.isInteger(pixels) || pixels < 1) throw new RangeError('Invalid camera parameters')
  const ground = angle => angle >= 90 ? 0 : height / Math.tan(angle * rad)
  const near = ground(tilt + vertical / 2)
  const far = tilt <= vertical / 2 ? Infinity : ground(tilt - vertical / 2)
  const center = ground(tilt)
  const width = 2 * Math.hypot(height, center) * Math.tan(horizontal * rad / 2)
  const blur = speed * exposure / 1000 * pixels / width
  return {near, far, center, width, blur}
}
if (typeof module !== 'undefined') module.exports = calculate
