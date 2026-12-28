import { Color, ExtrudeGeometry, InstancedMesh, Matrix4, MeshStandardMaterial, Shape } from 'three'

/** Shared escapement. The station and the tower keep identical time,
 * including after a pause, while the hands use each building's own frame. */
export function clockwork(dials: { frame: Matrix4; r: number }[]) {
  const hand = new Shape()
  hand.moveTo(-0.38, -0.153)
  hand.lineTo(0.38, -0.153)
  hand.lineTo(0.35, 0.721)
  hand.lineTo(0.767, 0.814)
  hand.lineTo(0, 1)
  hand.lineTo(-0.767, 0.814)
  hand.lineTo(-0.35, 0.721)
  hand.closePath()
  const geo = new ExtrudeGeometry(hand, { depth: 0.008, bevelEnabled: false })
  const needles = new InstancedMesh(
    geo,
    new MeshStandardMaterial({ metalness: 0.17, roughness: 0.442 }),
    dials.length * 3,
  )
  const local = new Matrix4(),
    pose = new Matrix4(),
    size = new Matrix4()
  const periods = [43200, 3600, 60],
    lengths = [0.703, 0.871, 0.932],
    widths = [0.093, 0.066, 0.023]
  for (let i = 0; i < dials.length * 3; i++) needles.setColorAt(i, new Color(i % 3 === 2 ? 0xa6202c : 0x24181d))
  let last = -1
  const tick = (time: number) => {
    // Start in the same late-evening pose on each visit. The escapement
    // advances in one-second increments and updates all faces in one draw.
    const t = 10 * 3600 + 8 * 60 + 27 + Math.floor(time)
    if (last === t) return
    last = t
    for (let i = 0; i < dials.length; i++) {
      const { frame, r } = dials[i]
      for (let j = 0; j < 3; j++) {
        local.makeRotationZ((-Math.PI * 2 * (t % periods[j])) / periods[j])
        local.setPosition(0, 0, j * 0.013)
        size.makeScale(widths[j], lengths[j] * r, 1)
        pose.copy(frame).multiply(local).multiply(size)
        needles.setMatrixAt(i * 3 + j, pose)
      }
    }
    needles.instanceMatrix.needsUpdate = true
  }
  tick(0)
  return { needles, tick }
}
