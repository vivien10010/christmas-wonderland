import { DataTexture, LinearFilter, LinearMipmapLinearFilter, MeshStandardMaterial, RepeatWrapping } from 'three'

function frost() {
  const n = 128,
    bytes = new Uint8Array(n * n * 4)
  let seed = 117
  for (let i = 0; i < bytes.length; i++) {
    seed = (seed * 16807) % 2147483647
    bytes[i] = i % 4 === 3 ? 255 : seed % 256
  }
  const t = new DataTexture(bytes, n, n)
  t.magFilter = LinearFilter
  t.minFilter = LinearMipmapLinearFilter
  t.wrapS = t.wrapT = RepeatWrapping
  t.generateMipmaps = t.needsUpdate = true
  return t
}

/** The ice uses a rough specular image of the two main luminous shapes.
 * Intersecting reflected view rays with their world planes keeps the highlights
 * tied to the bridge and the wheel, with no additional full-scene render. */
export function frozenLake(uniforms: Record<string, { value: number }>) {
  const mat = new MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.31,
    metalness: 0.28,
    envMapIntensity: 0.782,
  })
  const map = frost()
  mat.addEventListener('dispose', () => map.dispose())
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms, { surfaceNoise: { value: map } })
    shader.vertexShader =
      `
      varying vec3 pond;
    ` +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      pond=(modelMatrix*vec4(position,1.)).xyz;
    `,
      )
    shader.fragmentShader =
      `
      varying vec3 pond;
      uniform sampler2D surfaceNoise;
      uniform float vNight;
      uniform float vStrength;
      uniform float vWheel;
    ` +
      shader.fragmentShader
        .replace(
          '#include <map_fragment>',
          `
      #include <map_fragment>
      vec2 area=(pond.xz-vec2(7.2,2.))/vec2(3.2,2.17);
      vec3 coarse=texture2D(surfaceNoise,pond.xz*.017).rgb-.5;
      vec3 fine=texture2D(surfaceNoise,pond.xz*.21).rgb-.5;
      vec2 grain=texture2D(surfaceNoise,pond.xz*vec2(.036,.154)).rg-.5;
      float crystals=smoothstep(.65,1.06,length(area)+coarse.g*.16+.086*fine.x);
      diffuseColor.rgb*=.79+.19*coarse.r+.091*fine.b;
      diffuseColor.rgb+=vec3(.33,.39,.51)*crystals;
    `,
        )
        .replace(
          '#include <opaque_fragment>',
          `
      vec3 waterN=normalize(vec3(.021*grain.x+.014*coarse.z,1.,.033*grain.y+.027*fine.y));
      vec3 mirrorRay=normalize(reflect(pond-cameraPosition,waterN));
      float spark=0.;
      if (abs(mirrorRay.z)>.015) {
        float walk=(.662-pond.z)/mirrorRay.z;
        if(walk>0. && walk<9.) {
          vec3 lit=pond+mirrorRay*walk;
          float x=lit.x-7.2;
          float section=fract((x+2.711)/.90367);
          float arch=.637+.438*(1.-x*x*.136)-.193*sin(section*3.14159);
          float dy=lit.y-arch;
          float width=.164+.059*walk;
          float beads=.624-.374*cos(section*31.416);
          float mask=1.-smoothstep(2.54,2.795,abs(x));
          spark+=.38*exp(-dy*dy/(width*width))*beads*mask*vNight;
          float rail=1.-smoothstep(.22,.44,abs(dy+.355));
          outgoingLight*=1.-.28*mask*rail;
        }
      }
      vec3 axle=vec3(9.3,5.25,-5.7);
      vec3 axis=vec3(-.267,0.,.964);
      float facing=dot(mirrorRay,axis);
      if(facing<-.05) {
        float beyond=dot(axle-pond,axis)/facing;
        vec3 tangent=pond+mirrorRay*beyond-axle;
        float radius=length(tangent);
        float rim=exp(-pow(abs(radius-4.25)*2.43,2.))+.62*exp(-pow(abs(radius-3.83)*2.87,2.));
        spark+=rim*.118*vWheel;
      }
      outgoingLight+=vec3(1.,.47,.116)*spark*(.89+.74*fine.g)*(1.-crystals)*vStrength;
      outgoingLight+=vec3(.016,.042,.073)*crystals*(.5+.5*vNight);
      #include <opaque_fragment>
    `,
        )
  }
  return mat
}
