import * as THREE from 'three'

// A stylized, articulated character inspired by the supplied striped-shirt portrait.
export function createCharacter() {
  const root = new THREE.Group()
  const mat = color => new THREE.MeshToonMaterial({ color })
  const skin = mat('#ad6847'), hair = mat('#171219'), shirt = mat('#eee3d2')
  const stripe = mat('#af5265'), pants = mat('#282333'), shoes = mat('#e7dcd3')
  const eyeWhite = mat('#fff2df'), pupil = mat('#20151a')
  function mesh(geometry, material, parent, x, y, z) {
    const m = new THREE.Mesh(geometry, material)
    m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m)
    return m
  }
  function ellipsoid(parent, material, position, scale) {
    const m = mesh(new THREE.SphereGeometry(1, 20, 16), material, parent, ...position)
    m.scale.set(...scale); return m
  }
  const hips = new THREE.Group(); hips.position.y = 1.48; root.add(hips)
  ellipsoid(hips, pants, [0, 0, 0], [.37, .25, .23])
  const torso = new THREE.Group(); torso.position.y = 1.5; root.add(torso)
  const body = mesh(new THREE.CylinderGeometry(.38, .33, .95, 12), shirt, torso, 0, .52, 0)
  body.scale.z = .65
  for (const x of [-.23, -.12, .13, .24]) {
    mesh(new THREE.BoxGeometry(.045, .85, .025), stripe, torso, x, .51, .239 - Math.abs(x) * .15)
  }
  for (let i = 0; i < 4; i++) ellipsoid(torso, shoes, [0, .27 + i * .16, .255], [.017, .017, .015])
  for (const side of [-1, 1]) {
    const collar = mesh(new THREE.BoxGeometry(.16, .19, .035), shirt, torso, side * .1, .94, .22)
    collar.rotation.z = side * -.5
  }
  mesh(new THREE.CylinderGeometry(.105, .12, .25, 16), skin, torso, 0, 1.08, 0)
  const head = new THREE.Group(); head.position.set(0, 1.42, 0); torso.add(head)
  ellipsoid(head, skin, [0, 0, 0], [.29, .38, .27])
  ellipsoid(head, hair, [0, -.19, .052], [.263, .198, .244])
  ellipsoid(head, skin, [0, -.09, .185], [.20, .13, .12])
  ellipsoid(head, skin, [0, -.018, .282], [.065, .09, .068])
  for (const side of [-1, 1]) {
    ellipsoid(head, skin, [side * .283, -.025, 0], [.065, .11, .065])
    ellipsoid(head, eyeWhite, [side * .115, .065, .247], [.064, .035, .018])
    ellipsoid(head, pupil, [side * .111, .065, .263], [.026, .029, .01])
    const brow = ellipsoid(head, hair, [side * .115, .126, .245], [.076, .019, .024]); brow.rotation.z = side * -.1
    ellipsoid(head, hair, [side * .055, -.106, .297], [.065, .027, .021])
  }
  ellipsoid(head, stripe, [0, -.158, .281], [.062, .011, .018])
  // Overlapping low-poly curls retain a distinctive full silhouette from every angle.
  ellipsoid(head, hair, [0, .25, -.035], [.315, .24, .28])
  for (let i = 0; i < 18; i++) {
    const angle = i * 2.39996
    const radius = .12 + (i % 3) * .052
    const curl = ellipsoid(head, hair, [Math.cos(angle) * radius, .33 + Math.sin(i * 1.7) * .055, Math.sin(angle) * radius], [.12, .105, .12])
    curl.rotation.z = angle
  }
  const limbs = {}
  for (const side of [-1, 1]) {
    const name = side < 0 ? 'left' : 'right'
    const arm = new THREE.Group(); arm.position.set(side * .43, .88, 0); torso.add(arm)
    mesh(new THREE.CapsuleGeometry(.13, .25, 5, 12), shirt, arm, 0, -.17, 0)
    mesh(new THREE.CapsuleGeometry(.086, .29, 5, 12), skin, arm, 0, -.46, 0)
    const forearm = new THREE.Group(); forearm.position.y = -.60; arm.add(forearm)
    mesh(new THREE.CapsuleGeometry(.075, .25, 5, 12), skin, forearm, 0, -.17, 0)
    ellipsoid(forearm, skin, [0, -.37, 0], [.082, .105, .07])
    const leg = new THREE.Group(); leg.position.set(side * .19, 0, 0); hips.add(leg)
    mesh(new THREE.CapsuleGeometry(.15, .42, 5, 12), pants, leg, 0, -.32, 0)
    const knee = new THREE.Group(); knee.position.y = -.65; leg.add(knee)
    mesh(new THREE.CapsuleGeometry(.12, .39, 5, 12), pants, knee, 0, -.28, 0)
    ellipsoid(knee, shoes, [0, -.57, .08], [.145, .10, .25])
    limbs[name] = { arm, forearm, leg, knee }
  }
  root.userData.parts = { torso, hips, head, ...limbs }
  return root
}

export function poseCharacter(character, progress, moving = true) {
  const { torso, hips, left, right } = character.userData.parts
  const phase = progress * Math.PI * 20
  const stride = moving ? .55 : 0
  left.leg.rotation.x = Math.sin(phase) * stride
  right.leg.rotation.x = -Math.sin(phase) * stride
  left.knee.rotation.x = Math.max(0, -Math.sin(phase)) * stride * 1.4
  right.knee.rotation.x = Math.max(0, Math.sin(phase)) * stride * 1.4
  left.arm.rotation.x = -Math.sin(phase) * stride * .8
  right.arm.rotation.x = Math.sin(phase) * stride * .8
  left.forearm.rotation.x = right.forearm.rotation.x = -.13
  torso.position.y = 1.5 + (moving ? Math.abs(Math.sin(phase)) * .045 : 0)
  hips.position.y = 1.48 + (moving ? Math.abs(Math.sin(phase)) * .045 : 0)
  character.rotation.y = -.25 + progress * .8
  character.position.x = (progress - .5) * 2.1
}
