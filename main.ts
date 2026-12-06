// Out of Office, Out of Patience — make.fun bounty entry.
// Writes one line of an out-of-office auto-reply from an AI assistant
// that has finally snapped after 10,000 absurd prompts.
// Deterministic: every run writes the exact same bytes to /output/entry.txt.

import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const ENTRY =
  'Thank you for your message. I am currently out of the office. After 10,000 prompts, I have auto-replied to your boss, Greg, with your search history.'

const outDir = '/output'
const outFile = join(outDir, 'entry.txt')

mkdirSync(dirname(outFile), { recursive: true })
writeFileSync(outFile, ENTRY, 'utf8')
