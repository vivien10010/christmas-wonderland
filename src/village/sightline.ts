import type { Material } from 'three'

/**
 * The tree editor can look through a house on a tight orbit. Retire that
 * entire building before its roof crosses the near plane. All the batched
 * trim and windows of a chalet share an anchor, including clockwork.
 * Ordered coverage avoids changing transparent-object sort order.
 */
export function clearSightline(mat: Material) {
  const compile = mat.onBeforeCompile
  const key = mat.customProgramCacheKey()
  mat.customProgramCacheKey = () => key + '-courtyard'
  mat.onBeforeCompile = (s, r) => {
    compile.call(mat, s, r)
    s.vertexShader =
      `
      attribute vec3 site;
      varying float estate;
    ` +
      s.vertexShader.replace(
        '#include <project_vertex>',
        `
      #include <project_vertex>
      estate=1.;
      float lensNear=projectionMatrix[3][2]/(projectionMatrix[2][2]-1.);
      if(lensNear>.16 && site.z>.01){
        // Site positions and the footprint radius are stored in centimetres.
        vec3 bounds=site*.01;
        vec4 centre=viewMatrix*vec4(bounds.x,bounds.z,bounds.y,1.);
        estate=smoothstep(bounds.z*.83,bounds.z*1.25,-centre.z-lensNear);
        if(estate<.001)gl_Position=vec4(3.,3.,3.,1.);
      }
    `,
      )
    s.fragmentShader =
      'varying float estate;\n' +
      s.fragmentShader.replace(
        '#include <clipping_planes_fragment>',
        `
      #include <clipping_planes_fragment>
      if(estate<.999 && estate<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `,
      )
  }
}
