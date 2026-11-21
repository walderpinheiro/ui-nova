// Copia o CSS do renderer para dist/ e confere que o catálogo foi gerado sem U+FFFD (decisão D12).
import fs from 'node:fs'
fs.copyFileSync('src/style.css', 'dist/style.css')
for (const f of ['catalog/v1.json', 'src/generated/runtime-catalog.json']) {
  if (fs.readFileSync(f, 'utf8').includes('\ufffd')) throw new Error(`${f} tem U+FFFD`)
}
console.log('[a2ui] dist/style.css copiado')
