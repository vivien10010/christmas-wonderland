import { PerspectiveCamera, Vector2, Vector3, type Matrix4 } from 'three'
import { streetLampSites } from '../village/street'
import { HEADLAMP } from '../rides/rolling-stock'
import { smooth } from './math'
import type { Frame } from './scene'

/** Local light scattering in view space, terminated at the first opaque surface.
 * The closed-form integral of a parabolic density profile gives a soft, finite halo.
 * A bounded, jittered ray march is confined to the locomotive's light cone. */
export const hazeShader = /* glsl */ `
  uniform vec3 lamps[6], lantern, forward;
  uniform vec2 radiance;
  float mote(vec3 centre,vec3 ray,float a,float b,float radius){
    float t=dot(ray,centre);
    if(t+radius<a || t-radius>b)return 0.;
    vec3 q=centre-t*ray;
    float profile=1.-dot(q,q)/(radius*radius);
    if(profile<=0.)return 0.;
    float extent=sqrt(profile);
    float front=max(-extent,(a-t)/radius);
    float back=min(extent,(b-t)/radius);
    return max(0.,(back-front)*(profile-(back*back+back*front+front*front)/3.))*.75*profile;
  }
  vec3 haze(vec3 surface,float noise){
    vec3 ray=normalize(surface);
    float a=-planes.x/ray.z, b=length(surface);
    float light=0.;
    if(radiance.x>.005){
      for(int k=0;k<6;k++){
        light+=mote(lamps[k],ray,a,b,1.28)*.079;
      }
      light*=radiance.x;
    }
    vec3 centre=lantern+forward*1.76;
    float align=dot(centre,ray);
    vec3 delta=centre-ray*align;
    if(dot(delta,delta)<4.6 && b>align-2.1 && align+2.1>a && radiance.y>.005){
      float lo=max(a,align-2.1),hi=min(b,align+2.1),stepSize=(hi-lo)/12.;
      float scatter=0.;
      for(int i=0;i<12;i++){
        vec3 p=ray*(lo+(float(i)+noise)*stepSize)-lantern;
        float d=dot(forward,p);
        if(d<0.||d>3.56) continue;
        vec3 off=p-d*forward;
        float spread=.175+.247*d;
        float peak=.28/(1.+1.66*d);
        scatter+=exp(-2.1*dot(off,off)/(spread*spread))*peak*(1.-smoothstep(1.7,3.55,d));
      }
      light+=radiance.y*(scatter*stepSize+.18*mote(lantern,ray,a,b,.49));
    }
    return vec3(1.,.51,.152)*light;
  }
`
export class Haze {
  readonly lamps = streetLampSites.map(() => new Vector3())
  readonly lantern = new Vector3()
  readonly forward = new Vector3()
  readonly radiance = new Vector2()
  update(f: Frame, cam: PerspectiveCamera, train: Matrix4) {
    const v = cam.matrixWorldInverse
    for (let i = 0; i < streetLampSites.length; i++) {
      const [x, z, k] = streetLampSites[i]
      this.lamps[i].set(x, 2.414 * k, z).applyMatrix4(v)
    }
    this.lantern.copy(HEADLAMP).applyMatrix4(train).applyMatrix4(v)
    this.forward.setFromMatrixColumn(train, 0).transformDirection(v)
    this.radiance
      .set(f.townLight, Math.max(f.townLight, smooth(11.55, 12.8, f.showTime)))
      .multiplyScalar(f.brilliance)
  }
}
