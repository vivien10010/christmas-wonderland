import {
  Box3,
  DoubleSide,
  Group,
  Material,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Texture,
} from 'three'
import { V, type Chunk, type Finish } from './craft'
import { makeOrnament } from './ornaments'
import type { Kind } from './types'

function foil() {
  const mat = new MeshPhysicalMaterial({
    vertexColors: true,
    metalness: 0.78,
    roughness: 0.147,
    clearcoat: 0.92,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.64,
  })
  // The nearest fairy lights are inside the reflection probe. Place a pair of
  // narrow local highlights in reflection space, so they slide with the view.
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
      vec3 eyeToPaint=normalize(vViewPosition);
      vec3 reflection=inverseTransformDirection(reflect(-eyeToPaint,normal),viewMatrix);
      float line=dot(reflection,normalize(vec3(-.38,.69,.61)));
      float goldGlint=pow(max(line,0.),76.);
      float coolGlint=pow(max(dot(reflection,normalize(vec3(.57,.40,.72))),0.),132.);
      outgoingLight += goldGlint*vec3(1.55,1.14,.66) + coolGlint*vec3(.61,.79,1.08);
      outgoingLight += diffuseColor.rgb*.082;
      #include <opaque_fragment>
    `,
    )
  }
  return mat
}

/** Foil stars and dotted diamonds printed on some of the large parcels. */
function wrapPaper() {
  const mat = new MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0.14 })
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'varying vec3 vWrapPosition;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vWrapPosition=position;')
    shader.fragmentShader =
      'varying vec3 vWrapPosition;\n' +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec2 p=vec2(vWrapPosition.x-vWrapPosition.z,vWrapPosition.y)*7.0;
        p.x += .5*floor(p.y);
        float filterWidth=max(fwidth(p.x),fwidth(p.y));
        vec2 u=abs(fract(p)-.5);
        float stamp=1.-smoothstep(.095,.16+filterWidth*.36,min(u.x,u.y)*2.3+max(u.x,u.y));
        float diagonal=abs(fract((vWrapPosition.x-vWrapPosition.z+vWrapPosition.y)*7.92)-.5);
        float stripe=1.-smoothstep(.088,.12+filterWidth*.31,diagonal);
        stripe+=.6*(1.-smoothstep(.014,.033+filterWidth*.25,abs(diagonal-.209)));
        bool pale=diffuseColor.b>.22&&diffuseColor.g>.34;
        vec3 foil=pale?vec3(.53,.027,.044):vec3(1.,.64,.16);
        float printMask=pale?stripe*.87:stamp;
        diffuseColor.rgb=mix(diffuseColor.rgb,foil,.85*printMask*(1.-smoothstep(.32,.76,filterWidth)));
      `,
      )
  }
  return mat
}

const options = { vertexColors: true }
export class OrnamentShop {
  private cache = new Map<Kind, Chunk[]>()
  private smallCache = new Map<Kind, Chunk[]>()
  readonly materials = {
    metal: foil(),
    matte: new MeshStandardMaterial({ ...options, roughness: 0.78 }),
    satin: new MeshStandardMaterial({
      ...options,
      side: DoubleSide,
      roughness: 0.33,
      metalness: 0.28,
      envMapIntensity: 1.2,
    }),
    glass: new MeshPhysicalMaterial({
      ...options,
      side: DoubleSide,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      metalness: 0.18,
      roughness: 0.07,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      envMapIntensity: 2.2,
      specularIntensity: 1,
      ior: 1.49,
    }),
    luminous: new MeshBasicMaterial({ ...options, side: DoubleSide }),
    ice: new MeshBasicMaterial({ ...options, side: DoubleSide }),
    confetti: wrapPaper(),
  } satisfies Record<Finish, Material>
  readonly ghost = new MeshBasicMaterial({
    ...options,
    transparent: true,
    opacity: 0.53,
    depthWrite: false,
    side: DoubleSide,
  })
  private readonly lit = new MeshBasicMaterial({ ...options, side: DoubleSide })
  constructor() {
    this.ghost.forceSinglePass = true
    this.materials.glass.forceSinglePass = true
  }
  setReflection(env: Texture | null) {
    for (const m of [this.materials.metal, this.materials.glass]) {
      m.envMap = env
      m.needsUpdate = true
    }
  }
  parts(kind: Kind, small = false) {
    const compact = small && ['red', 'gold', 'silver', 'crystal', 'bow', 'bell', 'flake'].includes(kind)
    const cache = compact ? this.smallCache : this.cache
    let pieces = cache.get(kind)
    if (!pieces) {
      pieces = makeOrnament(kind, compact)
      cache.set(kind, pieces)
    }
    return pieces
  }
  model(kind: Kind, ghost = false) {
    const group = new Group()
    for (const chunk of this.parts(kind)) {
      const material = ghost
        ? this.ghost
        : chunk.finish === 'luminous' || chunk.finish === 'ice'
          ? this.lit
          : this.materials[chunk.finish]
      group.add(new Mesh(chunk.geometry, material))
    }
    return group
  }
  thumbnail(kind: Kind) {
    const group = new Group()
    const model = this.model(kind)
    const box = new Box3().setFromObject(model, true)
    model.position.copy(box.getCenter(V())).multiplyScalar(-1)
    const dimensions = box.getSize(V())
    group.add(model)
    group.scale.setScalar(1.8 / Math.max(dimensions.x, dimensions.y))
    return group
  }
  reflect(light: number) {
    const power = 0.205 + 0.795 * light
    this.materials.metal.envMapIntensity = 1.64 * power
    this.materials.glass.envMapIntensity = 2.2 * power
  }
  updateCrown(intensity: number) {
    this.materials.luminous.color.setScalar(0.054 + intensity)
    this.materials.ice.color.setScalar(0.064 + intensity)
  }
  dispose() {
    for (const cache of [this.cache, this.smallCache]) {
      cache.forEach((part) => part.forEach((p) => p.geometry.dispose()))
      cache.clear()
    }
    Object.values(this.materials).forEach((m) => m.dispose())
    this.ghost.dispose()
    this.lit.dispose()
  }
}
