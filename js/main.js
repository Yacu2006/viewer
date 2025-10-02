import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );
scene.background = new THREE.Color(0x871C83);

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
renderer.setAnimationLoop( animate );
document.body.appendChild( renderer.domElement );


const controls = new OrbitControls( camera, renderer.domElement );

//controls.update() must be called after any manual changes to the camera's transform
camera.position.set( 0, 20, 100 );
controls.update();
const geometry = new THREE.BoxGeometry( 2, 2, 2 );
const material = new THREE.MeshStandardMaterial( { color: 0x00ff00, roughness:0.5, metalness:0.5 } );
const cube = new THREE.Mesh( geometry, material );
scene.add( cube );

const geometry2 = new THREE.BoxGeometry( 2, 2, 2 );
const material2 = new THREE.MeshBasicMaterial( { color: 0x00ff00, transparent:true, opacity:0.5} );
const cube2 = new THREE.Mesh( geometry2, material2 );
scene.add( cube2 );
cube2.position.x = 4;

const geometry3 = new THREE.BoxGeometry( 2, 2, 2 );
const material3 = new THREE.MeshLambertMaterial( { color: 0x00ff00, emissive: 0xff0000, emissiveIntensity:0.5 } );
const cube3 = new THREE.Mesh( geometry3, material3 );
scene.add( cube3 );
cube3.position.x = -4;

const geometry4 = new THREE.BoxGeometry( 2, 2, 2 );
const material4 = new THREE.MeshNormalMaterial( { color: 0x00ff00, emissive: 0xff0000, emissiveIntensity:0.1 } );
const cube4 = new THREE.Mesh( geometry4, material4 );
scene.add( cube4 );
cube4.position.x = 8;

const textureLoader = new THREE.TextureLoader();
const texture1 = textureLoader.load('./assets/img/ajedrez.png ');
const materialTxt = new THREE.MeshStandardMaterial({map:texture1, side: THREE.DoubleSide});

const cube5 = new THREE.Mesh( geometry, materialTxt );
scene.add( cube5 );
cube5.position.x = -8;

const texture2 = textureLoader.load('./assets/img/face1.jpg ');
const materialTxt2 = new THREE.MeshStandardMaterial({map:texture2, side: THREE.DoubleSide});

const cube6 = new THREE.Mesh( geometry, materialTxt2 );
scene.add( cube5 );
cube5.position.x = -8;

const floorTexture = textureLoader.load('./assets/img/floor.jpg');
const geometry5 = new THREE.BoxGeometry( 2, 2, 2 );
floorTexture.wrapS = THREE.RepeatWrapping;
floorTexture.wrapT = THREE.RepeatWrapping;
floorTexture.repeat.set(10, 10); 

const floorMaterial = new THREE.MeshStandardMaterial({
  map: floorTexture,
  side: THREE.DoubleSide
});

const floorGeometry = new THREE.PlaneGeometry(100, 100);
const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -2;
scene.add(floor);

const rainTexture = textureLoader.load('./assets/img/water.png'); // textura de lluvia con transparencia
rainTexture.wrapS = THREE.RepeatWrapping;
rainTexture.wrapT = THREE.RepeatWrapping;
rainTexture.repeat.set(5, 5);

const rainMaterial = new THREE.MeshStandardMaterial({
  map: rainTexture,
  transparent: true,
  side: THREE.DoubleSide
});

const rainGeometry = new THREE.PlaneGeometry(100, 100);
const rainPlane = new THREE.Mesh(rainGeometry, rainMaterial);
rainPlane.position.set(0, 50, 0);
scene.add(rainPlane);


camera.position.z = 5;

function animate() {

  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;

  cube2.rotation.x += 0.01;
  cube2.rotation.y += 0.01;

  cube3.rotation.x += 0.01;
  cube3.rotation.y += 0.01;

  cube4.rotation.x += 0.01;
  cube4.rotation.y += 0.01;

  cube5.rotation.x += 0.01;
  cube5.rotation.y += 0.01;

  rainTexture.offset.y += 0.01;

  renderer.render( scene, camera );

}

// White directional light at half intensity shining from the top.
const directionalLight = new THREE.DirectionalLight( 0xffffff, 0.5 );
scene.add( directionalLight );

const light = new THREE.AmbientLight( 0x404040 ); // soft white light
scene.add( light );

const pointLight = new THREE.PointLight( 0xff0000, 1, 100 );
pointLight.position.set( 4, 4, 4 );
scene.add( pointLight );

const sphereSize = 1;
const pointLightHelper = new THREE.PointLightHelper( pointLight, sphereSize );
scene.add( pointLightHelper );

