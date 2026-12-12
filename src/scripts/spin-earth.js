// Home "Flights" panel: the same NASA Blue Marble Earth as the flight globe, slowly turning.
// three is loaded only when the panel comes near the screen; frames stop when it scrolls away.
export function spinEarth(box, tex) {
  const io = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    const THREE = await import('three');
    const canvas = document.createElement('canvas');
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch { return; } // no WebGL: the CSS still image stays
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 10);
    cam.position.z = 4.6;
    const vs = `varying vec2 vUv;varying vec3 vN;void main(){vUv=uv;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
    const mat = new THREE.ShaderMaterial({ uniforms: { map: { value: null } }, vertexShader: vs,
      fragmentShader: `uniform sampler2D map;varying vec2 vUv;varying vec3 vN;void main(){vec3 c=texture2D(map,vUv).rgb;c*=.62+.55*max(dot(vN,normalize(vec3(-.45,.5,.75))),0.);
        float f=pow(1.-max(dot(vN,vec3(0,0,1)),0.),2.6);gl_FragColor=vec4(mix(c,vec3(.55,.8,1.),f*.7),1.);}` });
    const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 48), mat);
    earth.rotation.x = .38; // tilt so the populated north shows
    scene.add(earth);
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(1.1, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, depthWrite: false, vertexShader: vs,
      fragmentShader: `varying vec3 vN;void main(){float i=pow(max(.72-dot(vN,vec3(0,0,-1)),0.),2.6);gl_FragColor=vec4(.05,.55,.85,i*.38);}` })));
    mat.uniforms.map.value = await new THREE.TextureLoader().loadAsync(tex).catch(() => null);
    if (!mat.uniforms.map.value) return;
    const size = () => { const w = box.clientWidth; renderer.setSize(w, w, false); };
    size(); new ResizeObserver(size).observe(box);
    box.append(canvas); box.classList.add('live');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let on = true, last = performance.now();
    const draw = (t) => {
      earth.rotation.y += still ? 0 : Math.min(t - last, 50) * 0.00012; last = t;
      renderer.render(scene, cam);
      if (on && !still) requestAnimationFrame(draw);
    };
    draw(last);
    new IntersectionObserver(([v]) => { const was = on; on = v.isIntersecting; if (on && !was && !still) { last = performance.now(); requestAnimationFrame(draw); } }).observe(box);
  }, { rootMargin: '300px' });
  io.observe(box);
}
