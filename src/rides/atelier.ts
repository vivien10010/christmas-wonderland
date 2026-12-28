import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  CylinderGeometry,
  Euler,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  Matrix3,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  Quaternion,
  SphereGeometry,
  TorusGeometry,
  Vector3,
  Vector4,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import type { Frame } from '../core/scene'

export const TAU = 2 * Math.PI
export const up = new Vector3(0, 1, 0)
export const forward = new Vector3(1, 0, 0)
export const out = new Vector3(0, 0, 1)
export const sides = [-1, 1] as const
export function random(seed: number) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
}
export function smooth(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
export const v = (x = 0, y = 0, z = 0) => new Vector3(x, y, z)
type Finish = [hex: number, roughness: number, metalness: number, emission?: number]
export const coat = (hex: number, r = 0.63, m = 0.08, e = 0): Finish => [hex, r, m, e]
export const lamp = (hex: number, e: number) => coat(hex, 0.28, 0.18, e)
export const enamel = (hex: number) => coat(hex, 0.32, 0.3)
export const paint = {
  scarlet: enamel(0xc12633),
  berry: enamel(0x911427),
  garnet: enamel(0x651525),
  pine: enamel(0x0e4c3e),
  fir: enamel(0x0c322c),
  sage: enamel(0x216554),
  ivory: enamel(0xffe6b3),
  gold: coat(0xf1b955, 0.28, 0.78, 0.075),
  brass: coat(0xdf9a43, 0.33, 0.76, 0.04),
  bright: coat(0xffdb8a, 0.3, 0.58, 0.15),
  bronze: coat(0x9c6738, 0.37, 0.72),
  iron: coat(0x22303a, 0.43, 0.64),
  soot: coat(0x172026, 0.46, 0.55),
  black: coat(0x11171a, 0.73, 0.24),
  steel: coat(0xa7b6c2, 0.36, 0.76),
  tin: coat(0x68727a, 0.49, 0.66),
  amber: lamp(0xffb357, 2.1),
  light: lamp(0xffc46b, 3.4),
  cream: lamp(0xffe8ad, 3.9),
  snow: coat(0xe0edf9, 0.86, 0.015),
  frost: coat(0xb8d1e6, 0.91, 0.015),
  wood: coat(0xa25d33, 0.72, 0.015),
  oak: coat(0x854426, 0.77, 0.02),
  dark: coat(0x522e20, 0.78, 0.015),
}

/** A single PBR batch can contain enamel, brass, snow and emissive lamp glass. */
export function finishMaterial(name: string, track = false) {
  const material = new MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1 })
  const gain = { value: 1 }
  const contact = { value: Array.from({ length: 5 }, () => new Vector4()) }
  material.name = name
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uRidesGain = gain
    shader.vertexShader =
      'attribute vec3 aFinish; varying vec3 vFinish;\n' +
      shader.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\n vFinish = aFinish;')
    shader.fragmentShader =
      'uniform float uRidesGain; varying vec3 vFinish;\n' +
      shader.fragmentShader
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vFinish.x;')
        .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vFinish.y;')
        .replace(
          '#include <emissivemap_fragment>',
          'totalEmissiveRadiance += diffuseColor.rgb * vFinish.z * (8. * uRidesGain);',
        )
    if (track) {
      // Project the articulated footprints exactly onto the rails, timber and
      // snow. Static shadow maps alone would leave the contact points fixed.
      shader.uniforms.uCar = contact
      shader.vertexShader =
        'varying vec2 vGround;\n' +
        shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vGround=position.xz;')
      shader.fragmentShader =
        'varying vec2 vGround; uniform vec4 uCar[5];\n' +
        shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
          float shadow=0.;
          vec3 spill=vec3(0.);
          for(int i=0;i<5;i++){
            vec2 axis=uCar[i].zw, d=vGround-uCar[i].xy;
            float x=dot(d,axis);
            float z=abs(dot(d,vec2(-axis.y,axis.x)));
            float wheel=i==0?min(min(abs(x+.856),abs(x+.279)),min(abs(x-.298),abs(x-.934)))
              :abs(abs(x)-(i==1?.45:i==3?.581:.76));
            float car=i==0?1.04:i==1?.496:i==3?.631:.82;
            float body=1.-smoothstep(.03,1.,length(vec2(max(abs(x)-car,0.)*1.63,z*1.15)));
            float tyre=1.-smoothstep(.026,.254,length(vec2(wheel,z-.393)));
            shadow=max(shadow,.54*body+.43*tyre);
            if(i==0){
              float beam=smoothstep(1.13,1.86,x)*(1.-smoothstep(2.31,4.65,x));
              beam*=1.-smoothstep(.064,.24+.22*max(0.,x),z);
              spill+=vec3(.50,.224,.062)*beam;
            }
            if(i!=1 && i!=3) {
              vec2 offset=vec2(max(abs(x)-car*.83,0.),z-.67);
              spill+=vec3(.19,.069,.017)*exp(-4.38*dot(offset,offset));
            }
          }
          outgoingLight=outgoingLight*(1.-shadow)+spill*(diffuseColor.rgb+.106)*uRidesGain;
          #include <opaque_fragment>
        `,
        )
    }
  }
  material.customProgramCacheKey = () => (track ? 'wonderland-rail-contact' : 'wonderland-rides-pbr-1')
  return { material, gain, contact }
}
export type Coating = ReturnType<typeof finishMaterial>

const boxGeo = new BoxGeometry()
const forms = new Map<string, BufferGeometry>()
function cache(id: string, create: () => BufferGeometry) {
  let geo = forms.get(id)
  if (!geo) forms.set(id, (geo = create()))
  return geo
}
const qIdentity = new Quaternion()
const normalMatrix = new Matrix3(),
  unit = new Matrix4(),
  local = new Matrix4()
const p = new Vector3(),
  n = new Vector3(),
  tint = new Color()
const q = new Quaternion(),
  axis = new Vector3(),
  tmp = new Vector3()

export function mold(parent: Object3D, name: string, position = v()) {
  const node = new Group()
  node.name = name
  node.position.copy(position)
  parent.add(node)
  return node
}

/** Batch the parametric metalwork directly into indexed buffers, no intermediate scene objects. */
export class Casting {
  private positions: number[] = []
  private normals: number[] = []
  private colors: number[] = []
  private finishes: number[] = []
  private indices: number[] = []
  private world: Matrix4 | null = null

  at(place: Matrix4, fn: () => void) {
    const before = this.world
    this.world = before ? before.clone().multiply(place) : place
    fn()
    this.world = before
  }
  private vertex(point: Vector3, normal: Vector3, f: Finish, c: Color) {
    // Slight occlusion on shaded undersides, preserving the diffuse snow colour above.
    const level = 1 + Math.min(0, normal.y) * 0.14
    this.positions.push(point.x, point.y, point.z)
    this.normals.push(normal.x, normal.y, normal.z)
    this.colors.push(c.r * level, c.g * level, c.b * level)
    this.finishes.push(Math.round(f[1] * 255), Math.round(f[2] * 255), Math.round((f[3] ?? 0) * 31.875))
  }
  add(shape: BufferGeometry, f: Finish, at: Vector3, scale: Vector3, rot = qIdentity) {
    const position = shape.attributes.position,
      normal = shape.attributes.normal
    const base = this.positions.length / 3
    tint.setHex(f[0])
    local.compose(at, rot, scale)
    if (this.world) unit.multiplyMatrices(this.world, local)
    else unit.copy(local)
    normalMatrix.getNormalMatrix(unit)
    for (let i = 0; i < position.count; i++) {
      p.fromBufferAttribute(position, i).applyMatrix4(unit)
      n.fromBufferAttribute(normal, i).applyNormalMatrix(normalMatrix)
      this.vertex(p, n, f, tint)
    }
    if (shape.index) {
      const idx = shape.index.array
      for (let i = 0; i < idx.length; i++) this.indices.push(idx[i] + base)
    } else for (let i = 0; i < position.count; i++) this.indices.push(i + base)
  }
  box(f: Finish, x: number, y: number, z: number, w: number, h: number, d: number, rz = 0, rx = 0, ry = 0) {
    const rot = rz || rx || ry ? q.setFromEuler(new Euler(rx, ry, rz, 'YXZ')) : qIdentity
    this.add(boxGeo, f, v(x, y, z), v(w, h, d), rot)
  }
  beveled(
    f: Finish,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r: number,
    rz = 0,
    rx = 0,
    ry = 0,
  ) {
    const shape = cache('b' + [w, h, d, r], () => new RoundedBoxGeometry(w, h, d, 1, r))
    const rot = rz || rx || ry ? q.setFromEuler(new Euler(rx, ry, rz, 'YXZ')) : qIdentity
    this.add(shape, f, v(x, y, z), v(1, 1, 1), rot)
  }
  ellipse(
    f: Finish,
    x: number,
    y: number,
    z: number,
    a: number,
    b = a,
    c = a,
    seg = 10,
    rings = 5,
    rz = 0,
    rx = 0,
  ) {
    const shape = cache('s' + [seg, rings], () => new SphereGeometry(1, seg, rings))
    const rot = rz || rx ? q.setFromEuler(new Euler(rx, 0, rz)) : qIdentity
    this.add(shape, f, v(x, y, z), v(a, b, c), rot)
  }
  rod(f: Finish, a: Vector3, b: Vector3, r: number, seg = 7, end = r, closed = false) {
    const len = axis.subVectors(b, a).length()
    if (len < 0.000001) return
    const ratio = end / r
    const shape = cache('c' + [seg, ratio, closed], () => new CylinderGeometry(ratio, 1, 1, seg, 1, !closed))
    q.setFromUnitVectors(up, axis.divideScalar(len))
    this.add(shape, f, tmp.addVectors(a, b).multiplyScalar(0.5), v(r, len, r), q)
  }
  disc(f: Finish, c: Vector3, dir: Vector3, r: number, len: number, seg = 16, end = r) {
    this.rod(
      f,
      c.clone().addScaledVector(dir, -len / 2),
      c.clone().addScaledVector(dir, len / 2),
      r,
      seg,
      end,
      true,
    )
  }
  hoop(f: Finish, center: Vector3, dir: Vector3, r: number, t: number, seg = 24, sides = 5) {
    const ratio = t / r
    const shape = cache('t' + [seg, ratio, sides], () => new TorusGeometry(1, ratio, sides, seg))
    this.add(shape, f, center, v(r, r, r), q.setFromUnitVectors(out, dir))
  }
  face(f: Finish, a: Vector3, b: Vector3, c: Vector3, d?: Vector3) {
    const start = this.positions.length / 3
    const points = d ? [a, b, c, d] : [a, b, c]
    n.crossVectors(axis.subVectors(b, a), tmp.subVectors(c, a)).normalize()
    if (this.world) n.transformDirection(this.world)
    tint.setHex(f[0])
    for (const point of points) {
      if (this.world) this.vertex(p.copy(point).applyMatrix4(this.world), n, f, tint)
      else this.vertex(point, n, f, tint)
    }
    this.indices.push(start, start + 1, start + 2)
    if (d) this.indices.push(start, start + 2, start + 3)
  }
  /** Smooth parametric shell, wound with du × dv. */
  shell(f: Finish, nu: number, nv: number, point: (u: number, w: number) => Vector3) {
    const count = (nu + 1) * (nv + 1)
    const coords = new Float32Array(count * 3)
    const idx: number[] = []
    for (let j = 0; j <= nv; j++)
      for (let i = 0; i <= nu; i++) {
        const k = j * (nu + 1) + i
        point(i / nu, j / nv).toArray(coords, k * 3)
        if (i < nu && j < nv) idx.push(k, k + 1, k + nu + 2, k, k + nu + 2, k + nu + 1)
      }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(coords, 3))
    g.setIndex(idx)
    g.computeVertexNormals()
    this.add(g, f, v(), v(1, 1, 1))
    g.dispose()
  }
  finish() {
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new Float32BufferAttribute(this.positions, 3))
    geometry.setAttribute('normal', new Float32BufferAttribute(this.normals, 3))
    geometry.setAttribute('color', new Float32BufferAttribute(this.colors, 3))
    geometry.setAttribute('aFinish', new BufferAttribute(new Uint8Array(this.finishes), 3, true))
    geometry.setIndex(this.indices)
    geometry.computeBoundingSphere()
    this.positions = []
    this.normals = []
    this.colors = []
    this.finishes = []
    this.indices = []
    return geometry
  }
  mesh(parent: Object3D, finish: Coating, name: string, cast = false) {
    const mesh = new Mesh(this.finish(), finish.material)
    mesh.name = name
    mesh.castShadow = cast
    mesh.receiveShadow = true
    parent.add(mesh)
    return mesh
  }
  instances(parent: Object3D, finish: Coating, name: string, count: number) {
    const set = new InstancedMesh(this.finish(), finish.material, count)
    set.name = name
    set.receiveShadow = true
    set.frustumCulled = false
    parent.add(set)
    return set
  }
}

/** Small fittings can disappear beyond subpixel scale without replacing the larger silhouette. */
export class Detail {
  private entries: { obj: Object3D; origin: Vector3; max: number }[] = []
  track(obj: Object3D, origin: Vector3, max: number) {
    this.entries.push({ obj, origin, max })
  }
  update(f: Frame) {
    const factor = [0.36, 0.66, 1, 1.52][f.quality]
    for (const e of this.entries) {
      const distance = e.max * factor * (e.obj.visible ? 1.04 : 1)
      e.obj.visible = f.eye.distanceToSquared(e.origin) < distance * distance
    }
  }
}
