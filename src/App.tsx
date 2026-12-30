import { useEffect, useRef } from "react";
import * as THREE from 'three';
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

function App(){
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container){
      return;
    }
    
    const scene = new THREE.Scene();
    scene.background= new THREE.Color('#1a1c29');

    const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(4, 3, 5);

    const renderer = new THREE.WebGLRenderer({antialias: false});
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    const geometry = new THREE.BoxGeometry(1,1,1);
    const material = new THREE.MeshStandardMaterial({ color: '#e07a5f',flatShading: true});
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);
    cube.position.set(0, 0.5, 0);

    const ambient_light = new THREE.AmbientLight('#8fa3bf', 0.6);
    const directional_light = new THREE.DirectionalLight('#ffd6a5', 1.8);
    directional_light.position.set(3,5,4);
    scene.add(ambient_light, directional_light);

    const grid = new THREE.GridHelper(10, 10, '#4a5568', '#2d3748');
    scene.add(grid);

    const axes = new THREE.AxesHelper(2);
    scene.add(axes);

    function handleResize(){
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    }

    window.addEventListener('resize', handleResize);

    // renderer.render(scene, camera);

    let animationFrameId = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    }

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose(); 
      controls.dispose();
      container.removeChild(renderer.domElement)
    };

  }, []);

  return <div ref={containerRef} style={{width: '100%', height: '100%'}} />
}

export default App;