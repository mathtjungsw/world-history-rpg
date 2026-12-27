import {chronicles} from '../../data/chronicles.js'
import {regionOf} from '../../src/ui/atlas.js'
import {writeFileSync} from 'node:fs'
export const rows=chronicles.map(c=>[c.name,({genghis:'steppe',subutai:'steppe',tranhungdao:'southeast'})[c.id]??regionOf(c).id,c.life[1]])
if(process.argv[1]?.endsWith('export.mjs'))writeFileSync(new URL('list.js',import.meta.url),'export const list='+JSON.stringify(rows)+'\n')
