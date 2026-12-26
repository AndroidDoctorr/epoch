// Optional. Run with Node 20+ before publishing to serve Commons files locally.
const fs = require('node:fs/promises')
const path = require('node:path')
const {createHash} = require('node:crypto')
const {setTimeout: pause} = require('node:timers/promises')
const photographs = require('./photographs.js')

async function cache() {
  const dir = path.join(__dirname, 'images', 'commons')
  await fs.mkdir(dir, {recursive:true})
  const lines = ['// Optional offline photo inventory. Rebuilt by node cache-photos.cjs.']
  let downloaded = 0
  for (const [id, photo] of photographs) {
    const key = createHash('sha256').update(photo.src).digest('hex').slice(0,12)
    const name = id + '-' + key + '.jpg'
    const file = path.join(dir, name)
    try {
      if (!await fs.stat(file).catch(() => null)) {
        if (downloaded++) await pause(1600)
        const response = await fetch(photo.src, {
          headers:{'User-Agent':'EpochPhotoCache/1.0 (https://andrew-torr.com/epoch)', Accept:'image/jpeg'},
          signal:AbortSignal.timeout(25000)
        })
        if (response.status === 429) throw Object.assign(new Error('Rate limited. Retry later.'), {stop:true})
        if (!response.ok) throw new Error('HTTP ' + response.status)
        const bytes = Buffer.from(await response.arrayBuffer())
        if (bytes.length < 1000 || bytes.readUInt16BE() !== 0xffd8 || bytes.readUInt16BE(bytes.length-2) !== 0xffd9)
          throw new Error('Expected a complete JPEG')
        await fs.writeFile(file, bytes, {flag:'wx'})
      }
      lines.push(`if(photographs.get('${id}')?.src===${JSON.stringify(photo.src)})photographs.get('${id}').src='images/commons/${name}'`)
    } catch (err) {
      console.error(id, err.cause?.message || err.message)
      process.exitCode = 1
      if (err.stop || ['ENOTFOUND','EAI_AGAIN'].includes(err.cause?.code)) return
    }
  }
  await fs.writeFile(path.join(__dirname,'localphotos.js'), lines.join('\n')+'\n')
  console.log(lines.length-1, 'of', photographs.size, 'photographs available locally')
}
cache().catch(err => {console.error(err); process.exitCode=1})
