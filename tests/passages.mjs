/** Sweep a set of moving-camera handoffs against conservative landmark volumes.
 * No alternate rendering code. Individual shots are tested in cameras and portal. */
import assert from 'node:assert/strict'
export default async function ({ api, page }) {
  await api('visibility', true)
  const result = await page.evaluate(
    (speed) => {
      const w = window.wonderland,
        d = w.director,
        { train, wheel, track } = w.rides
      const cam = d.camera,
        p = cam.position.clone(),
        q = cam.quaternion.clone()
      // Derive the coach envelopes from the real fittings and body geometry.
      const inverse = wheel.inverse.clone()
      const clearances = train.train.map(({ group }) => {
        const parts = group.children
          .filter((n) => n.isMesh && !n.material.transparent)
          .map((n) => {
            n.geometry.computeBoundingBox()
            return n.geometry.boundingBox.clone().applyMatrix4(n.matrix)
          })
        const box = parts.shift()
        for (const ext of parts) box.union(ext)
        return box.expandByScalar(0.052)
      })
      // Reuse samples of the centreline for the curved brick bore.
      const tunnel = Array.from({ length: 201 }, (_, i) => track.point(31.48 + (i - 100) * 0.034))
      const tests = {},
        dt = 1 / 30
      w.rides.trainSpeed = speed
      train.velocity = 1.35 * speed
      let frames = 0,
        worst = 0,
        peak = [],
        count = 0
      for (const origin of ['home', 'station', 'market', 'lake']) {
        for (const mode of ['train', 'chase']) {
          const key = origin + '-' + mode
          for (let meter = 0; meter < track.length; meter += 1) {
            train.s = meter
            train.pose()
            d.preset(origin, true)
            d.update(0, -1)
            d.ride(mode)
            for (const stage of ['in', 'out']) {
              if (stage === 'out') d.leave()
              const impacts = new Set()
              q.copy(cam.quaternion)
              for (let i = 0; d.travelling && i < 151; i++) {
                train.s += dt * 1.35 * speed
                train.pose()
                d.update(dt, -1)
                const vel = (q.angleTo(cam.quaternion) * 180) / Math.PI
                if (vel > worst) {
                  peak = [key, meter, stage, i]
                  worst = vel
                }
                if (vel > 19) count++
                q.copy(cam.quaternion)
                frames++
                const { x, y, z } = cam.position
                if (y > 11.5) continue
                p.copy(cam.position).applyMatrix4(wheel.inverse)
                const r = Math.hypot(p.x, p.y)
                if (Math.abs(p.z) < 0.815 && r < 4.5) impacts.add('circ')
                if (Math.abs(p.z - 1.72) < 0.543 && Math.abs(Math.hypot(p.x, p.y + 0.4) - 4.25) < 0.59)
                  impacts.add('seat')
                if (Math.abs(p.z) < 1.115 && Math.abs(p.x) < 2.47 && p.y < 0.1) impacts.add('foot')
                if (Math.hypot(x, z) < 3.16 * (1 - y / 11.25) && y < 10.49) impacts.add('tree')
                if (Math.abs(x + 9.2) < 1.08 && Math.abs(z + 4.43) < 1.15 && y < 8.7) impacts.add('clock')
                if (y < 3.36) {
                  for (let j = 0; j < train.train.length; j++) {
                    p.copy(cam.position).applyMatrix4(inverse.copy(train.train[j].pose).invert())
                    if (clearances[j].containsPoint(p)) impacts.add('coach-' + j)
                  }
                  if (cam.position.distanceToSquared(tunnel[100]) < 26) {
                    let nearest = Infinity,
                      index = 0
                    for (let n = 0; n < tunnel.length; n++) {
                      const dx = tunnel[n].x - x,
                        dz = tunnel[n].z - z,
                        d2 = dx * dx + dz * dz
                      if (d2 < nearest) {
                        nearest = d2
                        index = n
                      }
                    }
                    if (Math.abs(index - 100) * 0.034 < 2.36) {
                      const spring = Math.max(0, y - tunnel[index].y - 1.436)
                      const d = Math.sqrt(nearest / (1.135 * 1.135) + (spring * spring) / (1.029 * 1.029))
                      if (d > 0.921 && d < 1.54) impacts.add('bore')
                    }
                  }
                }
              }
              for (const hit of impacts) {
                const k = key + '-' + stage + '-' + hit
                ;(tests[k] ??= []).push(meter)
              }
            }
          }
        }
      }
      return { speed, frames, worst, peak, count, tests }
    },
    +(process.argv.find((v) => v.startsWith('--speed='))?.split('=')[1] || 1),
  )
  console.log('Camera transfers', JSON.stringify(result))
  assert.ok(result.frames > 96000)
  assert.ok(result.worst < 9, 'A turn exceeds 9 degrees per simulation interval')
  assert.deepEqual(result.tests, {})
}
