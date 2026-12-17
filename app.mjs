import { readFileSync } from 'node:fs'

function analyze({vertices}){
  if(!Array.isArray(vertices)||vertices.length<3||vertices.some(p=>!Array.isArray(p)||p.length!==2||!p.every(Number.isFinite))||
      new Set(vertices.map(p=>p.join(','))).size!==vertices.length)
    throw new Error('Expected at least three distinct finite vertices')
  const [ox, oy] = vertices[0]
  const bounds = {minX: ox, maxX: ox, minY: oy, maxY: oy}
  let twice=0,perimeter=0
  for(const [i,[x,y]] of vertices.entries()){
    const [a,b]=vertices[(i+1)%vertices.length]
    // Translate before multiplying to avoid cancellation far from the origin.
    twice += (x - ox) * (b - oy) - (a - ox) * (y - oy)
    bounds.minX = Math.min(bounds.minX, x)
    bounds.maxX = Math.max(bounds.maxX, x)
    bounds.minY = Math.min(bounds.minY, y)
    bounds.maxY = Math.max(bounds.maxY, y)
    perimeter+=Math.hypot(a-x,b-y)
  }
  if(!twice||!Number.isFinite(twice)||!Number.isFinite(perimeter))throw new Error('Invalid or degenerate polygon')
  return {bounds,area:Math.abs(twice)/2,perimeter,winding:twice>0?'counterclockwise':'clockwise'}
}

try {
  if (process.argv.length !== 3) throw new Error('Usage: node app.mjs input.json')
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2], 'utf8').replace(/^\uFEFF/, '')))))
} catch (error) {
  console.error(error.message)
  process.exitCode = 2
}
