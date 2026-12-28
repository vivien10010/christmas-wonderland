// Browser-only export helper. Imported by tests/scene-model.mjs over a
// Playwright route. The game never imports this file or downloads its GLB.
import * as T from 'three'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

const V = (...xyz) => new T.Vector3(...xyz)
const rgb = (...rgb) => new T.Color(...rgb)
const peak = (c) => Math.max(c.r, c.g, c.b)
const tint = (c) => c.multiplyScalar(1 / Math.max(1, peak(c)))
const round = (n) => Number(n.toFixed(5))
const smooth = (n, a, b) => T.MathUtils.smoothstep(n, a, b)
const invariant = (ok, msg) => {
  if (!ok) throw new Error(msg)
}
const sites = [
  [-9.45, -4.35, 'Clock tower'],
  [-11.976, -4.035, 'Chapel'],
  [-5.657, -3.649, 'Bageri'],
  [-8.471, 0.052, 'Café Noël'],
  [-12.858, 0.327, 'Gaver'],
  [12.447, -0.272, 'Fjord lodge'],
  [-4.044, -7.763, 'Holly house'],
  [-0.345, -7.519, 'North cottage'],
  [3.016, -7.865, 'Red cottage'],
  [-5.161, 1.551, 'Hot cocoa'],
  [-9.142, 3.666, 'Pepperkake'],
  [5.936, -2.321, 'Julebod'],
]
function group(name, parent) {
  const g = new T.Group()
  g.name = name
  parent.add(g)
  return g
}
function mesh(parent, name, geometry, material) {
  const m = new T.Mesh(geometry, material)
  m.name = name
  parent.add(m)
  return m
}
function transform(obj, matrix) {
  matrix.decompose(obj.position, obj.quaternion, obj.scale)
  obj.quaternion.normalize()
}
function material(name, props = {}) {
  const m = new T.MeshStandardMaterial(props)
  m.name = name
  return m
}

// The desk model retains the original 50 cm terrain grid, UV trails and
// elevations. Only the four far corners taper into the rounded perimeter.
const rx = 22,
  rz = 19,
  radius = 6.5
function edge(x, z) {
  const dx = Math.max(0, Math.abs(x) - rx + radius)
  const dz = Math.max(0, Math.abs(z) - rz + radius)
  const k = dx && dz ? Math.max(dx, dz) / Math.hypot(dx, dz) : 1
  return [x - Math.sign(x) * dx * (1 - k), z - Math.sign(z) * dz * (1 - k)]
}
function snowCut(parent, geometry) {
  const pos = geometry.attributes.position
  const rim = []
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      z = pos.getZ(i),
      y = pos.getY(i)
    const [a, b] = edge(x, z)
    pos.setXYZ(i, a, y, b)
    if (Math.abs(x) === rx || Math.abs(z) === rz) rim.push([a, y, b])
  }
  geometry.computeVertexNormals()
  rim.sort(([x, , z], [u, , v]) => Math.atan2(z, x) - Math.atan2(v, u))
  const vertices = [],
    indices = [],
    colors = []
  // Section is a separate, removable editor object underneath the field.
  const ring = (x, y, z, push, h, c) => {
    vertices.push(x * (1 + push / rx), h, z * (1 + push / rz))
    colors.push(...c)
  }
  const n = rim.length
  rim.forEach(([x, y, z], i) => {
    const start = vertices.length / 3
    ring(x, y, z, 0, y, [0.69, 0.8, 0.93])
    ring(x, y, z, 0.072, y - 0.04, [0.59, 0.74, 0.94])
    ring(x, y, z, 0.103, y - 0.12, [0.42, 0.59, 0.82])
    ring(x, y, z, 0.103, -0.82, [0.19, 0.32, 0.54])
    ring(x, y, z, 0.07, -0.89, [0.16, 0.27, 0.44])
    ring(x, y, z, 0, -0.93, [0.11, 0.18, 0.34])
    for (let j = 0; j < 5; j++) {
      const a = start + j,
        b = 6 * ((i + 1) % n) + j
      indices.push(a, b, a + 1, b, b + 1, a + 1)
    }
  })
  const center = vertices.length / 3
  vertices.push(0, -0.93, 0)
  colors.push(0.12, 0.2, 0.35)
  for (let i = 0; i < n; i++) indices.push(center, 6 * i + 5, 6 * ((i + 1) % n) + 5)
  const cut = new T.BufferGeometry()
  cut.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  cut.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  cut.setIndex(indices)
  cut.computeVertexNormals()
  mesh(
    parent,
    'Optional • snow cross section',
    cut,
    material('Compressed snow', { vertexColors: true, roughness: 0.87 }),
  )
}

// Convert the village's time-dependent pane shader to a fixed sRGB texture.
// Window panes retain their own UVs, including the painted clock/sign atlas.
function windowTexture(curtains) {
  const c = document.createElement('canvas')
  c.width = c.height = 96
  const ctx = c.getContext('2d'),
    image = ctx.createImageData(c.width, c.height)
  for (let y = 0; y < c.height; y++)
    for (let x = 0; x < c.width; x++) {
      const u = (x + 0.5) / c.width,
        v = 1 - (y + 0.5) / c.height,
        edge = Math.abs(u - 0.5) * 2
      const valance = 0.71 + 0.13 * Math.sin(3.6 * v) + 0.036 * Math.sin(11 * v)
      const drape = curtains ? smooth(edge, valance - 0.03, valance + 0.02) : 0
      const candle = 1 - smooth(Math.hypot(u - 0.55, (v - 0.22) * 0.79), 0, 0.22)
      const color = rgb(1.22, 1.08, 0.96)
        .lerp(rgb(0.53, 0.27, 0.14), v * v)
        .multiplyScalar(1 - 0.4 * smooth(edge, 0.83, 1))
      color.multiply(
        rgb(1, 1, 1).lerp(rgb(0.44, 0.21, 0.16).multiplyScalar(0.74 + 0.26 * Math.cos(u * 58 + v * 4)), drape),
      )
      color
        .add(rgb(0.48, 0.31, 0.12).multiplyScalar(candle))
        .multiplyScalar(1 / 1.7)
        .convertLinearToSRGB()
      image.data.set([255 * color.r, 255 * color.g, 255 * color.b, 255], 4 * (x + y * c.width))
    }
  ctx.putImageData(image, 0, 0)
  const map = new T.CanvasTexture(c)
  map.colorSpace = T.SRGBColorSpace
  map.name = curtains ? 'Linen curtains' : 'Amber glass'
  return map
}

// All GLB colour maps are sRGB. Our procedural wood DataTexture is linear.
function woodTexture(map) {
  const { data, width, height } = map.image,
    bytes = data.slice()
  for (let i = 0; i < bytes.length; i += 4) {
    const value = Math.round(
      255 *
        rgb()
          .setScalar(data[i] / 255)
          .convertLinearToSRGB().r,
    )
    bytes[i] = bytes[i + 1] = bytes[i + 2] = value
  }
  const result = new T.DataTexture(bytes, width, height)
  result.wrapS = result.wrapT = T.RepeatWrapping
  result.magFilter = T.LinearFilter
  result.minFilter = T.LinearMipmapLinearFilter
  result.generateMipmaps = true
  result.colorSpace = T.SRGBColorSpace
  result.name = 'Norwegian pine'
  result.needsUpdate = true
  return result
}

// The Snowfield shader stores window and tree light in two channels on
// the original grid. Sample them in its footprint UV space for glTF.
function bakeBounce(src, m) {
  const { bounce: b, uv } = src.geometry.attributes
  const stride = src.geometry.parameters.widthSegments + 1
  const rows = b.count / stride
  const u0 = uv.getX(0),
    v0 = uv.getY(0)
  const du = (uv.getX(stride - 1) - u0) / (stride - 1)
  const dv = (uv.getY(b.count - 1) - v0) / (rows - 1)
  const c = document.createElement('canvas')
  c.width = c.height = 512
  const ctx = c.getContext('2d'),
    img = ctx.createImageData(c.width, c.height)
  const sample = (x, z) => b.getX(x + z * stride) + b.getY(x + z * stride)
  for (let y = 0; y < c.height; y++)
    for (let x = 0; x < c.width; x++) {
      const u = T.MathUtils.clamp(((x + 0.5) / c.width - u0) / du, 0, stride - 1.001)
      const v = T.MathUtils.clamp((1 - (y + 0.5) / c.height - v0) / dv, 0, rows - 1.001)
      const a = Math.floor(u),
        d = Math.floor(v),
        fx = u - a,
        fy = v - d
      const value =
        (1 - fy) * ((1 - fx) * sample(a, d) + fx * sample(a + 1, d)) +
        fy * ((1 - fx) * sample(a, d + 1) + fx * sample(a + 1, d + 1))
      const s = 255 * rgb().setScalar(value).convertLinearToSRGB().r
      img.data.set([s, s, s, 255], 4 * (x + y * c.width))
    }
  ctx.putImageData(img, 0, 0)
  m.emissiveMap = new T.CanvasTexture(c)
  m.emissiveMap.colorSpace = T.SRGBColorSpace
  m.emissiveMap.name = 'Warm snow bounce'
  m.emissive.setRGB(0.89, 0.397, 0.118)
  m.vertexColors = true
}

// The game batches unrelated surfaces for low draw counts. Extract the near
// index range only, then separate the houses and physically distinct coatings.
function partition(node, field) {
  const g = node.geometry,
    a = g.attributes
  const limit = g.index?.count ?? a.position.count
  const [start, count] = g.userData.near ?? [g.drawRange.start, g.drawRange.count]
  const end = Math.min(start + count, limit),
    parts = new Map()
  const index = (i) => (g.index ? g.index.getX(i) : i)
  const inside = (i) => Math.abs(a.position.getX(i)) <= rx && Math.abs(a.position.getZ(i)) <= rz
  const finish = node.material.isMeshPhysicalMaterial ? null : a.aFinish
  for (let j = start; j < end; j += 3) {
    const i = index(j),
      b = index(j + 1),
      c = index(j + 2)
    if (field && !(inside(i) && inside(b) && inside(c))) continue
    // Instanced clock hands have a sightline anchor but local vertex data.
    const site = !node.isInstancedMesh && a.site?.getZ(i) ? [a.site.getX(i) / 100, a.site.getY(i) / 100] : null
    const pane = a.village ? Math.round(a.village.getY(i)) : null
    const coating = finish ? [finish.getX(i), finish.getY(i), finish.getZ(i) * 8] : null
    const key = [site, pane, coating].join('|')
    if (!parts.has(key)) parts.set(key, { site, pane, coating, faces: [], vertices: [], slots: new Map() })
    const part = parts.get(key)
    for (const k of [i, b, c]) {
      let slot = part.slots.get(k)
      if (slot === undefined) {
        slot = part.vertices.push(k) - 1
        part.slots.set(k, slot)
      }
      part.faces.push(slot)
    }
  }
  return parts
}
function extract(node, part) {
  const src = node.geometry.attributes
  const g = new T.BufferGeometry()
  const [dx, dz] = part.site ?? [0, 0]
  const n = part.vertices.length
  const xyz = new Float32Array(3 * n),
    normals = new Float32Array(3 * n)
  const uv = src.uv ? new Float32Array(2 * n) : null
  // 16-bit normalized colour keeps dark evergreen and velvet tones. Four
  // components make the stride naturally aligned in glTF and GPU buffers.
  const colors =
    src.bounce || (src.color && node.material.vertexColors)
      ? new T.Uint16BufferAttribute(new Uint16Array(4 * n), 4, true)
      : null
  const normal = V(),
    color = rgb()
  let white = 1
  if (colors && node.material.isMeshBasicMaterial) {
    for (const i of part.vertices) white = Math.max(white, peak(color.fromBufferAttribute(src.color, i)))
  }
  for (let j = 0; j < n; j++) {
    const i = part.vertices[j],
      p = src.position
    xyz[3 * j] = p.getX(i) - dx
    xyz[3 * j + 1] = p.getY(i)
    xyz[3 * j + 2] = p.getZ(i) - dz
    normal.fromBufferAttribute(src.normal, i).normalize()
    if (normal.lengthSq() === 0) normal.set(0, 1, 0)
    normal.toArray(normals, 3 * j)
    if (uv) {
      uv[2 * j] = src.uv.getX(i)
      uv[2 * j + 1] = src.uv.getY(i)
    }
    if (colors) {
      if (src.bounce)
        color.setScalar(
          (1 - 0.61 * Math.min(1, 3.6 * (src.bounce.getX(i) + src.bounce.getY(i)))) *
            (1 - (src.shade?.getX(i) ?? 0)),
        )
      else color.fromBufferAttribute(src.color, i).multiplyScalar(1 / white)
      if (src.aHoar && src.uv) {
        const frost = smooth(src.aHoar.getX(i) + color.g * 0.16, 0.562, 0.96)
        color.r *= 0.79
        color.g *= 1.05
        color.b *= 0.96
        color.lerp(rgb(0.57, 0.735, 0.86), frost * 0.52)
      }
      tint(color)
      colors.setXYZW(j, color.r, color.g, color.b, 1)
    }
  }
  g.setAttribute('position', new T.BufferAttribute(xyz, 3))
  g.setAttribute('normal', new T.BufferAttribute(normals, 3))
  if (uv) {
    const normalized = uv.every((v) => v >= 0 && v <= 1)
    g.setAttribute(
      'uv',
      normalized
        ? new T.BufferAttribute(
            Uint16Array.from(uv, (v) => Math.round(v * 65535)),
            2,
            true,
          )
        : new T.BufferAttribute(uv, 2),
    )
  }
  if (colors) g.setAttribute('color', colors)
  g.setIndex(part.faces)
  return g
}

function finishes() {
  const cache = new Map(),
    glass = [null, windowTexture(true), windowTexture(false)]
  function get(id, create) {
    if (!cache.has(id)) cache.set(id, create())
    return cache.get(id)
  }
  function getMaterial(node, part) {
    if (part.coating) {
      const [r, m, e] = part.coating
      return get('ride:' + part.coating, () => {
        const surface =
          e > 0.3
            ? 'Lantern glass'
            : m > 0.7
              ? 'Polished metal'
              : m > 0.32
                ? 'Iron'
                : r > 0.8
                  ? 'Snow'
                  : r > 0.59
                    ? 'Timber'
                    : 'Enamel'
        const name = surface + ' • ' + part.coating.map((x) => x.toFixed(2)).join(' ')
        return material(name, {
          roughness: r,
          metalness: m,
          vertexColors: true,
          emissive: e === 0 ? rgb(0) : e > 0.3 ? rgb(1, 0.478, 0.146) : rgb(1, 0.52, 0.162),
          emissiveIntensity: e === 0 ? 1 : e * 0.79,
        })
      })
    }
    if (part.pane !== null) {
      const style = Math.min(2, Math.max(0, part.pane))
      return get('illumination:' + style, () =>
        material(['Gilded lights', 'Window • linen', 'Window • clear'][style], {
          vertexColors: true,
          emissive: rgb(1, 0.404, 0.087),
          emissiveIntensity: style ? 2.9 : 2.36,
          map: glass[style],
          emissiveMap: glass[style],
          roughness: 0.44,
        }),
      )
    }
    const src = node.material
    return get('source:' + src.id + ':' + !!node.geometry.attributes.color, () => {
      if (src.isMeshBasicMaterial)
        return material('Gold • tree star', {
          vertexColors: true,
          side: T.DoubleSide,
          roughness: 0.31,
          metalness: 0.16,
          emissive: rgb(1, 0.457, 0.055),
          emissiveIntensity: 1.66,
        })
      const m = src.clone()
      m.name = src.name || node.name || node.parent.name + ' • ' + (m.metalness > 0.5 ? 'foil' : 'satin')
      if (node.parent.name === 'Parcels for the village')
        m.name = m.roughness > 0.7 ? 'Gift wrap' : m.roughness > 0.5 ? 'Printed paper' : 'Ribbon satin'
      if (node.parent.name === 'Nordmann fir' && !node.name) m.name = 'Nordmann bark'
      if (m.isMeshPhysicalMaterial && !m.transparent) m.name = 'Polished baubles and foil'
      m.vertexColors = !!(src.vertexColors && node.geometry.attributes.color)
      m.envMap = null
      m.bumpMap = null
      m.bumpScale = 1
      m.envMapIntensity = 1
      m.alphaToCoverage = false
      if (src.map?.isDataTexture) m.map = woodTexture(src.map)
      if (m.isMeshPhysicalMaterial) {
        m.roughness = Math.max(m.roughness, m.transparent ? 0.115 : 0.2)
        m.clearcoat = Math.min(0.65, m.clearcoat)
        m.metalness = Math.min(0.73, m.metalness)
        m.clearcoatRoughness = Math.max(0.14, m.clearcoatRoughness)
      }
      tint(m.color)
      return m
    })
  }
  function dyed(m, tone) {
    if (!tone) return m
    // Preserve every per-instance tint by reusing the geometry accessor with
    // a different baseColorFactor. No GPU instancing extension is required.
    return get('tint:' + m.id + ':' + tone.toArray(), () => {
      const copy = m.clone()
      tint(copy.color.multiply(tone))
      copy.name = m.name + ' • ' + copy.color.getHexString()
      return copy
    })
  }
  return { getMaterial, dyed }
}

// The live bulbs are additive sprites. Rebuild physical beads in the same
// local coordinates, keeping each circuit under its original animated pivot.
function circuit(node, dst) {
  const a = node.geometry.attributes
  const p = a.aPoint ?? a.position,
    data = a.aData ?? a.aBulb
  const seeds = new T.IcosahedronGeometry(1, 0)
  const unit = [],
    indices = [],
    slots = new Map(),
    v = V()
  const positions = seeds.attributes.position
  for (let i = 0; i < positions.count; i++) {
    v.fromBufferAttribute(positions, i)
    const key = v.toArray().join(',')
    if (!slots.has(key)) slots.set(key, unit.push(v.clone()) - 1)
    indices.push(slots.get(key))
  }
  const xyz = [],
    normals = [],
    colors = [],
    faces = []
  for (let i = 0; i < p.count; i++) {
    const r = data.getX(i),
      offset = xyz.length / 3
    const color = a.aFilament ? tint(rgb().fromBufferAttribute(a.aFilament, i)) : rgb(1, 0.599, 0.195)
    for (const pt of unit) {
      xyz.push(p.getX(i) + pt.x * r, p.getY(i) + pt.y * r, p.getZ(i) + pt.z * r)
      normals.push(pt.x, pt.y, pt.z)
      colors.push(color.r, color.g, color.b)
    }
    for (const id of indices) faces.push(id + offset)
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(xyz, 3))
  g.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.setIndex(faces)
  const m = mesh(
    dst,
    node.name || 'Pearl lights',
    g,
    material(a.aPoint ? 'Champagne bulbs' : 'Marquee lights', {
      vertexColors: true,
      roughness: 0.37,
      emissive: rgb(1, 0.497, 0.132),
      emissiveIntensity: a.aPoint ? 4.4 : 4,
    }),
  )
  m.userData.bulbs = p.count
  transform(m, node.matrix)
}

function capture(world) {
  const f = { ...world.frame, dt: 0, eye: V(0, 4, 2), quality: 3, time: 0 }
  for (const part of [world.rides, world.village, world.tree]) part.update(f)
  world.scene.updateMatrixWorld(true)
  const out = new T.Scene()
  out.name = 'Christmas Wonderland'
  const { getMaterial, dyed } = finishes()
  const buildings = new Map(),
    sets = new Map(),
    pins = new Map()
  const firs = world.forest.root.children.find((o) => o.name === 'Frost-laden silver firs')
  const instanceMatrix = new T.Matrix4()
  const before = V(),
    after = V()
  // Compare the re-parented pieces with the actual live transforms. This
  // detects accidental double application of a house or instancing offset.
  function verifyPlacement(copy, source, part, instance) {
    const model = source.matrixWorld.clone()
    if (instance) model.multiply(instance)
    copy.updateWorldMatrix(true, false)
    const from = source.geometry.attributes.position,
      to = copy.geometry.attributes.position
    for (let i = 0; i < part.vertices.length; i++) {
      before.fromBufferAttribute(from, part.vertices[i]).applyMatrix4(model)
      after.fromBufferAttribute(to, i).applyMatrix4(copy.matrixWorld)
      if (before.distanceToSquared(after) > 1e-10) throw new Error('Placement changed for ' + source.name)
    }
  }
  function building(site, parent) {
    const key = site.join(',')
    if (!buildings.has(key)) {
      // Display names follow small layout changes. Geometry placement uses
      // the live site's own coordinates and never these approximate anchors.
      const distance = ([x, z]) => Math.hypot(site[0] - x, site[1] - z)
      const nearby = sites.filter((s) => distance(s) < 1.85).sort((a, b) => distance(a) - distance(b))
      const name = nearby[0]?.[2] ?? 'Site ' + key
      const obj = group(name, parent)
      obj.position.set(site[0], 0, site[1])
      buildings.set(key, obj)
    }
    return buildings.get(key)
  }
  function instances(node, parent, parts, label) {
    const grove = node === firs || (node.parent === world.forest.root && !node.name && node.count === firs?.count)
    const clock = node.name.startsWith('Clockwork')
    const common = grove ? 'Silver fir grove' : label
    if (clock) parent = [...buildings.values()].find((o) => o.name === 'Clock tower') ?? parent
    const key = parent.id + ':' + common
    if (!sets.has(key)) {
      const batch = group(common, parent)
      transform(batch, node.matrix)
      if (clock) batch.position.sub(parent.position)
      sets.set(key, batch)
    }
    const container = sets.get(key)
    for (let i = 0; i < node.count; i++) {
      node.getMatrixAt(i, instanceMatrix)
      if (!instanceMatrix.determinant()) continue
      const pin = key + '/' + i
      if (!pins.has(pin)) {
        const item = group(common + ' ' + String(i + 1).padStart(3, '0'), container)
        transform(item, instanceMatrix)
        pins.set(pin, item)
      }
      const item = pins.get(pin),
        t = node.instanceColor ? rgb() : null
      if (t) node.getColorAt(i, t)
      for (const part of parts) {
        const copy = mesh(item, part.mat.name, part.geometry, dyed(part.mat, t))
        verifyPlacement(copy, node, part, instanceMatrix)
      }
    }
  }
  function visit(
    node,
    parent,
    label = node.name || node.parent?.name + ' ' + (node.parent?.children.indexOf(node) + 1),
  ) {
    if (!node.visible || node.name === 'Hillside hamlets' || node.name.startsWith('Blue ridgeline')) return
    if (node.isMesh || node.isPoints) {
      if (node.material.isShaderMaterial) {
        const a = node.geometry.attributes
        if (a.aBulb || a.aPoint) circuit(node, parent)
        return
      }
      if (!node.isMesh || (node.material.isMeshBasicMaterial && node.material.transparent)) return
      const field = node.parent === world.field.root && !!node.geometry.attributes.bounce
      const parts = [...partition(node, field).values()]
      for (const part of parts) {
        part.geometry = extract(node, part)
        part.mat = getMaterial(node, part)
        if (field) {
          snowCut(parent, part.geometry)
          bakeBounce(node, part.mat)
        }
      }
      if (node.isInstancedMesh) {
        instances(node, parent, parts, label)
        return
      }
      const split = !!node.geometry.attributes.site
      const dst = !split && parts.length > 1 ? group(label, parent) : parent
      if (dst !== parent) transform(dst, node.matrix)
      for (const part of parts) {
        const to = part.site ? building(part.site, parent) : dst
        const m = mesh(to, dst === parent ? label : part.mat.name, part.geometry, part.mat)
        if (dst === parent) transform(m, node.matrix)
        if (!field) verifyPlacement(m, node, part)
      }
    } else {
      const dst = group(label, parent)
      transform(dst, node.matrix)
      for (const child of node.children) visit(child, dst)
      if (!dst.children.length) dst.removeFromParent()
    }
  }
  visit(world.field.root, out, 'Snowfield')
  visit(world.forest.root, out, 'Fir grove')
  visit(world.village.root, out)
  visit(world.rides.root, out)
  visit(world.tree.root, out)
  return out
}

function measure(scene) {
  const geometries = new Set(),
    maps = new Set()
  const bounds = new T.Box3()
  const point = V()
  let meshCount = 0,
    triangles = 0,
    vertices = 0,
    bulbs = 0,
    emissive = 0
  scene.updateMatrixWorld(true)
  scene.traverse((o) => {
    if (!o.isMesh) return
    meshCount++
    const g = o.geometry,
      a = g.attributes,
      m = o.material
    const count = a.position.count
    invariant(o.matrixWorld.elements.every(Number.isFinite), 'Invalid transform: ' + o.name)
    invariant(m.isMeshStandardMaterial, 'Unsupported material: ' + m.name)
    invariant((!m.map || a.uv) && (!m.vertexColors || a.color), 'Missing mapped attribute: ' + o.name)
    if (m.map) maps.add(m.map)
    if (peak(m.emissive) > 0) emissive++
    if (!geometries.has(g)) {
      geometries.add(g)
      for (const attr of Object.values(a))
        invariant(attr.count === count && attr.array.every(Number.isFinite), 'Invalid buffer: ' + o.name)
      for (let i = 0; i < count; i++) {
        invariant(
          Math.abs(point.fromBufferAttribute(a.normal, i).length() - 1) < 0.0005,
          'Invalid normal: ' + o.name,
        )
        if (a.color) {
          const c = a.color
          invariant(
            Math.min(c.getX(i), c.getY(i), c.getZ(i)) >= 0 && Math.max(c.getX(i), c.getY(i), c.getZ(i)) <= 1,
            'Invalid colour: ' + o.name,
          )
        }
      }
      invariant(g.index.count % 3 === 0 && g.index.array.every((i) => i < count), 'Invalid indices: ' + o.name)
    }
    for (let i = 0; i < count; i++)
      bounds.expandByPoint(point.fromBufferAttribute(a.position, i).applyMatrix4(o.matrixWorld))
    vertices += count
    triangles += g.index.count / 3
    bulbs += o.userData.bulbs ?? 0
  })
  invariant(
    meshCount > 600 && triangles > 500000 && bulbs > 1500 && emissive > 20 && maps.size >= 5,
    'Missing scene features',
  )
  const min = bounds.min.toArray().map(round),
    max = bounds.max.toArray().map(round)
  invariant(min[0] < -22 && max[0] > 22 && max[1] > 10 && max[1] < 16, 'Unexpected scene bounds')
  return { meshCount, vertices, triangles, bulbs, emissiveMeshNodes: emissive, bounds: { min, max } }
}

export async function exportModel(world, name) {
  const scene = capture(world)
  const info = measure(scene)
  const bytes = await new GLTFExporter().parseAsync(scene, { binary: true, trs: true })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([bytes], { type: 'model/gltf-binary' }))
  link.download = name
  link.click()
  return info
}

let studio
export async function readModel(world, path) {
  const { scene } = await new GLTFLoader().loadAsync(path)
  const info = measure(scene)
  studio = new T.Scene()
  studio.background = rgb(0x0c1932)
  studio.environment = world.scene.environment
  studio.environmentIntensity = 0.48
  studio.add(scene)
  scene.traverse((o) => {
    if (!o.isMesh) return
    o.receiveShadow = true
    o.castShadow = !o.material.transparent && peak(o.material.emissive) < 0.7
    if (o.material.map) o.material.map.anisotropy = 8
  })
  const moon = new T.DirectionalLight(0x85baff, 1.25)
  moon.position.set(-18, 31, -14)
  moon.castShadow = true
  moon.shadow.mapSize.set(4096, 4096)
  Object.assign(moon.shadow.camera, { left: -29, right: 29, top: 29, bottom: -29, near: 5, far: 86 })
  moon.shadow.camera.updateProjectionMatrix()
  moon.shadow.bias = -0.00019
  moon.shadow.normalBias = 0.028
  moon.shadow.radius = 2
  const fill = new T.DirectionalLight(0xffdac2, 0.46)
  fill.position.set(14, 15, 16)
  studio.add(moon, fill, new T.HemisphereLight(0x76a2ed, 0x52669c, 0.64))
  for (const [x, y, z, w, d] of [
    [-1.28, 3.36, 3.15, 10, 8],
    [0, 9.8, 0, 5, 4],
    [4, 2, 3.9, 5, 6],
    [-6, 3.5, 4, 5, 6],
    [-9.2, 3.8, 6, 5, 5],
    [8.98, 3.2, -4.3, 12, 8],
  ]) {
    const lamp = new T.PointLight(0xffb05a, w, d)
    lamp.position.set(x, y, z)
    studio.add(lamp)
  }
  world.optics.renderer.shadowMap.needsUpdate = true
  // This studio does not contain the interactive camera's moving lamps.
  world.optics.haze.radiance.set(0, 0)
  world.optics.lens = 0
  world.optics.glow = 0.39
  return info
}
export function renderView(world, name) {
  const views = {
    overview: [[-13, 42, 60], [0, 0.25, 0], 32.5],
    square: [[-2, 7.8, 29], [0, 4, 0], 36],
    platform: [[-13.8, 2.46, -3.55], [-16.45, 1.88, -5.5], 78],
  }
  const [eye, target, fov] = views[name],
    w = 1920,
    h = 1200
  const camera = new T.PerspectiveCamera(fov, w / h, 0.1, 156)
  camera.position.fromArray(eye)
  camera.lookAt(...target)
  world.optics.resize(w, h, 3)
  world.optics.render(studio, camera, camera.position.distanceTo(V(...target)))
  return world.canvas.toDataURL('image/png')
}
