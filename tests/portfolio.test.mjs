import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { skillGroups } from '../src/skills.js'
import { experience } from '../src/experience.js'
import { createCharacter, poseCharacter } from '../src/three/character.js'
import { Box3, Vector3 } from 'three'

test('all six original skill groups and 49 entries are retained, with local icons', () => {
  assert.deepEqual(skillGroups.map(group => group.skills.length), [4, 10, 12, 10, 5, 8])
  for (const group of skillGroups) for (const skill of group.skills) {
    assert.ok(skill.name)
    if (skill.icon) assert.ok(existsSync(new URL(`../public${skill.icon}`, import.meta.url)), skill.icon)
  }
})

test('all five experience entries include role dates and stack details', () => {
  assert.equal(experience.length, 5)
  for (const role of experience) {
    assert.ok(role.period && role.role && role.company)
    assert.ok(role.tags.length >= 3)
  }
})

test('scroll drives opposite leg swings, knee bends and forward movement', () => {
  const character = createCharacter()
  poseCharacter(character, .025)
  const {left, right} = character.userData.parts
  assert.ok(left.leg.rotation.x > 0)
  assert.ok(right.leg.rotation.x < 0)
  assert.ok(right.knee.rotation.x > 0)
  const before = character.position.x
  poseCharacter(character, .075)
  assert.ok(left.leg.rotation.x < 0)
  assert.ok(right.leg.rotation.x > 0)
  assert.ok(character.position.x > before)
  poseCharacter(character, .5, false)
  assert.equal(Math.abs(left.leg.rotation.x), 0)
  assert.equal(Math.abs(right.arm.rotation.x), 0)
})

test('character remains finite and fully within the stage over the scroll range', () => {
  const character = createCharacter()
  for (let i = 0; i <= 100; i++) {
    poseCharacter(character, i / 100)
    character.updateMatrixWorld(true)
    const box = new Box3().setFromObject(character)
    const size = box.getSize(new Vector3())
    assert.ok(Number.isFinite(size.x + size.y + size.z))
    assert.ok(box.min.y > -.05 && box.max.y < 4, `pose ${i} fits vertically`)
    assert.ok(box.min.x > -3 && box.max.x < 3, `pose ${i} stays on the stage`)
  }
})
