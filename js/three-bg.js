// Three.js animated 3D background (particles + floating geometric shapes)
(function () {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 30;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Particle field
  const PARTICLE_COUNT = window.innerWidth < 768 ? 900 : 2200;
  const positions = new Float32Array(PARTICLE_COUNT * 3);
  const colorsArr = new Float32Array(PARTICLE_COUNT * 3);

  const palette = [
    [0.486, 0.361, 1.0],   // purple
    [0.0, 0.827, 0.757],   // teal
    [1.0, 0.42, 0.42],     // coral
    [1.0, 0.71, 0.33]      // amber
  ];

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 90;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 90;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 90;

    const c = palette[Math.floor(Math.random() * palette.length)];
    colorsArr[i * 3] = c[0];
    colorsArr[i * 3 + 1] = c[1];
    colorsArr[i * 3 + 2] = c[2];
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colorsArr, 3));

  const material = new THREE.PointsMaterial({
    size: 0.18,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    depthWrite: false
  });

  const particles = new THREE.Points(geometry, material);
  scene.add(particles);

  // Floating wireframe shapes
  const shapes = [];
  const geoTypes = [
    new THREE.IcosahedronGeometry(3, 0),
    new THREE.OctahedronGeometry(2.5, 0),
    new THREE.TorusGeometry(2, 0.6, 8, 24),
    new THREE.TetrahedronGeometry(2.5, 0),
    new THREE.BoxGeometry(3, 3, 3)
  ];

  const shapeColors = [0x7c5cff, 0x00d3c1, 0xff6b6b, 0xffb454, 0x9b5de5];

  for (let i = 0; i < 5; i++) {
    const geo = geoTypes[i % geoTypes.length];
    const mat = new THREE.MeshBasicMaterial({
      color: shapeColors[i % shapeColors.length],
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 50,
      (Math.random() - 0.5) * 50,
      (Math.random() - 0.5) * 30 - 10
    );
    mesh.userData.speed = 0.002 + Math.random() * 0.004;
    mesh.userData.rotAxis = new THREE.Vector3(Math.random(), Math.random(), Math.random()).normalize();
    scene.add(mesh);
    shapes.push(mesh);
  }

  let mouseX = 0, mouseY = 0;
  let targetX = 0, targetY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  let scrollY = 0;
  window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
  });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    targetX += (mouseX - targetX) * 0.02;
    targetY += (mouseY - targetY) * 0.02;

    particles.rotation.y = t * 0.02 + targetX * 0.2;
    particles.rotation.x = t * 0.01 + targetY * 0.1;

    camera.position.x = targetX * 2;
    camera.position.y = -targetY * 2 - scrollY * 0.004;
    camera.lookAt(scene.position);

    shapes.forEach((mesh, i) => {
      mesh.rotation.x += mesh.userData.speed;
      mesh.rotation.y += mesh.userData.speed * 0.8;
      mesh.position.y += Math.sin(t * 0.5 + i) * 0.01;
    });

    renderer.render(scene, camera);
  }
  animate();
})();
