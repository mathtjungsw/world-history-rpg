import {chronicles} from '../../data/chronicles.js'
import {regionOf} from '../../src/ui/atlas.js'
import {writeFileSync} from 'node:fs'
const data=chronicles.map(c=>[c.id,c.name,regionOf(c).id,c.years])
writeFileSync(new URL('people.js',import.meta.url),'export const people='+JSON.stringify(data)+'\n')
