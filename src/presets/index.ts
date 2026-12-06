import { ant } from './ant.ts'
import { aura } from './aura.ts'
import { bootstrap } from './bootstrap.ts'
import { brutal } from './brutal.ts'
import { carbon } from './carbon.ts'
import { chakra } from './chakra.ts'
import { clarity } from './clarity.ts'
import { classic } from './classic.ts'
import { cupertino } from './cupertino.ts'
import { fiori } from './fiori.ts'
import { fluent } from './fluent.ts'
import { geist } from './geist.ts'
import { lara } from './lara.ts'
import { lightning } from './lightning.ts'
import { mantine } from './mantine.ts'
import { material } from './material.ts'
import { nora } from './nora.ts'
import { paper } from './paper.ts'
import { polaris } from './polaris.ts'
import { primer } from './primer.ts'
import { soft } from './soft.ts'
import { spectrum } from './spectrum.ts'
import { terminal } from './terminal.ts'

export { ant, aura, bootstrap, brutal, carbon, chakra, clarity, classic, cupertino, fiori, fluent, geist, lara, lightning, mantine, material, nora, paper, polaris, primer, soft, spectrum, terminal }

export const presets = { material, aura, lara, nora, fluent, carbon, ant, cupertino, primer, geist, polaris, spectrum, lightning, clarity, fiori, bootstrap, mantine, chakra, soft, paper, brutal, terminal, classic }

export type PresetName = keyof typeof presets
