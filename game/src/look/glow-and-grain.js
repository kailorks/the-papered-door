// The last thing done to the picture: lamps bleed, corners go dark, and the more of you is wallpaper the less light there is.
import * as THREE from '../../vendor/three.module.min.js';

const SCREEN = 'varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const pass = (uniforms, fragmentShader, toneMapped = false) => new THREE.ShaderMaterial({ uniforms, vertexShader: SCREEN, fragmentShader, depthTest: false, depthWrite: false, toneMapped });

const onlyTheBright = `uniform sampler2D from; varying vec2 at;
void main() { vec3 c = min(texture2D(from, at).rgb, vec3(6.)); float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(.95, 2.2, l), 1.); }`;
const smear = `uniform sampler2D from; uniform vec2 step; varying vec2 at;
void main() { vec3 c = texture2D(from, at).rgb * .2; for (int i = 1; i < 6; i++) { float w = .2 * exp(-float(i * i) / 9.) ; c += w * (texture2D(from, at + step * float(i)).rgb + texture2D(from, at - step * float(i)).rgb); } gl_FragColor = vec4(c / 1.06, 1.); }`;
const develop = `uniform sampler2D from, near, far; uniform float dread, second, close; varying vec2 at;
float grain(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233)) + second) * 43758.5453); }
void main() {
  vec3 c = texture2D(from, at).rgb + (texture2D(near, at).rgb * .5 + texture2D(far, at).rgb * .62) * mix(1., .3, close);
  vec2 off = (at - vec2(.5, .53)) * vec2(1., .92);
  float edge = smoothstep(.26 - .06 * dread, .78, length(off));
  c *= 1. - edge * mix(.82 + .1 * dread, .6, close);
  float l = dot(c, vec3(.3, .59, .11));
  c = mix(vec3(l), c, 1.1 - .16 * dread); c = max(c, 0.);
  c += vec3(.004, .008, .012) * (1. - smoothstep(0., .25, l));
  gl_FragColor = vec4(c, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb += (grain(at * 911.) - .5) * .022;
}`;

export class GlowAndGrain {
  constructor(renderer) {
    this.renderer = renderer; this.dread = 0; this.close = 0;
    const sheet = (samples) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples });
    this.whole = sheet(4); this.near = [sheet(0), sheet(0)]; this.far = [sheet(0), sheet(0)];
    this.bright = pass({ from: { value: null } }, onlyTheBright);
    this.smear = pass({ from: { value: null }, step: { value: new THREE.Vector2() } }, smear);
    this.develop = pass({ from: { value: this.whole.texture }, near: { value: this.near[0].texture }, far: { value: this.far[0].texture }, dread: { value: 0 }, second: { value: 0 }, close: { value: 0 } }, develop, true);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.bright); this.quad.frustumCulled = false;
    this.flat = new THREE.Scene(); this.flat.add(this.quad); this.eye = new THREE.Camera();
  }

  fit(w, h) {
    this.whole.setSize(w, h);
    for (const s of this.near) s.setSize(Math.ceil(w / 4), Math.ceil(h / 4));
    for (const s of this.far) s.setSize(Math.ceil(w / 14), Math.ceil(h / 14));
  }

  through(material, to) { this.quad.material = material; this.renderer.setRenderTarget(to); this.renderer.render(this.flat, this.eye); }
  soften([a, b]) {
    for (const [from, to, x, y] of [[a, b, 1, 0], [b, a, 0, 1]]) { this.smear.uniforms.from.value = from.texture; this.smear.uniforms.step.value.set(x / a.width, y / a.height); this.through(this.smear, to); }
  }

  draw(scene, camera) {
    this.renderer.setRenderTarget(this.whole); this.renderer.render(scene, camera);
    this.bright.uniforms.from.value = this.whole.texture; this.through(this.bright, this.near[0]); this.soften(this.near);
    this.bright.uniforms.from.value = this.whole.texture; this.through(this.bright, this.far[0]); this.soften(this.far); this.soften(this.far);
    const u = this.develop.uniforms; u.dread.value = this.dread; u.close.value = this.close; u.second.value = (performance.now() / 90) % 60 | 0;
    this.through(this.develop, null);
  }
}
