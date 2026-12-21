// The one shader trick the whole look rests on. Every surface in a drop knows which year it belongs to: it is lit with
// that year's air, and while a drop is being torn it is cut along a ragged line that runs down the room.
import * as THREE from '../../vendor/three.module.min.js';
import { leftOf, DROP_WIDE } from './where-things-are.js';

const AIR = [new THREE.Color(0.86, 1.02, 0.84), new THREE.Color(1.1, 0.9, 0.8), new THREE.Color(1.2, 0.97, 0.66), new THREE.Color(0.72, 0.84, 1.0)];

export function yearUniforms(drop, layer) {
  return {
    uCut: { value: -9 }, uSide: { value: 1 }, uAir: { value: AIR[layer].clone() },
    uEnds: { value: new THREE.Vector2(leftOf(drop), leftOf(drop) + DROP_WIDE) },
    uRagged: { value: new THREE.Vector2(0, 0) }, // 1 where the neighbour is older: this sheet overhangs it, torn
    uUnder: { value: new THREE.Vector2(0, 0) }, // 1 where the neighbour is newer: its torn edge throws shade on this one
  };
}

const shared = `
uniform float uCut, uSide; uniform vec3 uAir; uniform vec2 uEnds, uRagged, uUnder; varying vec3 vRoom;
float rough1(float p){ float i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(i*127.1)*43758.5), b=fract(sin((i+1.)*127.1)*43758.5); return mix(a,b,f); }
float torn(float s, float seed){ return .018 + .05*rough1(s*3.1+seed*7.) + .022*rough1(s*13.+seed*3.) + .008*rough1(s*47.+seed); }`;

export function tornAndLit(material, uniforms, sheet = '') {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vRoom;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvRoom = (modelMatrix * vec4(transformed, 1.)).xyz;');
    const along = sheet === 'floor' ? 'vRoom.z' : 'vRoom.y';
    const edges = sheet ? `
      float eL = torn(${along}, uEnds.x), eR = torn(${along}, uEnds.y);
      float inL = vRoom.x - (uEnds.x - uRagged.x*eL), inR = (uEnds.y + uRagged.y*eR) - vRoom.x;
      if (inL < 0. || inR < 0.) discard;
      fray = max(uRagged.x*step(inL,.012+.02*rough1(${along}*29.)), uRagged.y*step(inR,.012+.02*rough1(${along}*31.)));
      shade *= 1. - uUnder.x*.62*exp(-max(0.,vRoom.x-uEnds.x-eL)/.055) - uUnder.y*.42*exp(-max(0.,uEnds.y-eR-vRoom.x)/.04);` : '';
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${shared}`)
      .replace('void main() {', `void main() {
      float fray = 0., shade = 1.;
      float line = uSide*(vRoom.y - uCut - .16*(rough1(vRoom.x*5.+vRoom.z*3.)-.5) - .05*rough1(vRoom.x*37.));
      if (line < 0.) discard;
      if (uSide < 0. && line < .035) fray = 1.;
      ${edges}`)
      .replace('#include <opaque_fragment>', `outgoingLight *= uAir * shade;
      outgoingLight = mix(outgoingLight, vec3(.93,.87,.76)*(.32+dot(outgoingLight,vec3(.55))), fray);
      #include <opaque_fragment>`);
  };
  material.customProgramCacheKey = () => `year-${sheet}`;
  return material;
}
