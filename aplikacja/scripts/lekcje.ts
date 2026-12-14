// Zapisuje listę identyfikatorów lekcji do dist/lekcje.json.
// Wtyczka WordPress używa jej, żeby zaliczać tylko prawdziwe lekcje.
import { writeFileSync } from 'node:fs'
import { dzialOtwarty, flatLessons } from '../src/content'

// Lekcje otwarte (prototyp Erasmus+) nie liczą się do rabatu ani do Pro, więc nie trafiają na listę.
const lekcje = flatLessons.filter((l) => !dzialOtwarty(l.unitIndex)).map((l) => l.id)
writeFileSync(new URL('../dist/lekcje.json', import.meta.url), JSON.stringify(lekcje))
console.log(`lekcje.json: ${lekcje.length} lekcji`)
