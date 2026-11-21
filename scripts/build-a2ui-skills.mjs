#!/usr/bin/env node
/**
 * Builda @vueui-nova/a2ui e copia dist/a2ui + dist/skills para o pacote raiz (vueui-nova-kit),
 * permitindo que um único `npm run build` entregue componentes, /a2ui e skills.
 */
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const A2UI_PKG = path.join(ROOT, 'a2ui/packages/a2ui')
const SKILLS_SRC = path.join(ROOT, 'a2ui/skills')
const DIST_A2UI = path.join(ROOT, 'dist/a2ui')
const DIST_SKILLS = path.join(ROOT, 'dist/skills')

// 1. Builda @vueui-nova/a2ui
execFileSync('npm', ['--prefix', A2UI_PKG, 'run', 'build'], { stdio: 'inherit' })

// 2. Copia dist e catalog do @vueui-nova/a2ui para dist/a2ui
fs.rmSync(DIST_A2UI, { recursive: true, force: true })
fs.cpSync(path.join(A2UI_PKG, 'dist'), DIST_A2UI, { recursive: true })
fs.cpSync(path.join(A2UI_PKG, 'catalog'), path.join(DIST_A2UI, 'catalog'), { recursive: true })

// 3. Copia skills para dist/skills e gera index.json
fs.rmSync(DIST_SKILLS, { recursive: true, force: true })
fs.cpSync(SKILLS_SRC, DIST_SKILLS, { recursive: true })

const listFiles = (dir, base = dir) => {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...listFiles(full, base))
    else out.push(path.relative(base, full).split(path.sep).join('/'))
  }
  return out.sort()
}

const skills = fs
  .readdirSync(DIST_SKILLS, { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => ({
    name: e.name,
    entry: `./${e.name}/SKILL.md`,
    files: listFiles(path.join(DIST_SKILLS, e.name)),
  }))
  .sort((a, b) => a.name.localeCompare(b.name))

fs.writeFileSync(path.join(DIST_SKILLS, 'index.json'), JSON.stringify({ skills }, null, 2) + '\n')
console.log(`[build] dist/a2ui e dist/skills (${skills.length} skills) prontos`)
