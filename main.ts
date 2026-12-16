// Cold Email Formula Any Sales Team Can Send — writes /output/entry.txt.
//
// The modal entry is a polite template with {{first_name}} sprinkled on
// top. This one is built around a single memorable rule a rep can reuse
// for any product — one trigger, one pain, one proof, one ask — and a
// binary reply ("send" / "later") instead of the usual "15 minutes?"
// meeting grab, which is the highest-friction ask in cold outreach.

import { mkdirSync, writeFileSync } from 'node:fs';

const SECTIONS: ReadonlyArray<readonly [string, string[]]> = [
  [
    'THE 1-1-1-1 FORMULA — one trigger, one pain, one proof, one ask.',
    [],
  ],
  [
    'SUBJECT (pick one)',
    [
      '1. {{company}} + {{result}}?',
      '2. Saw {{trigger}} — one idea for {{team}}',
      '3. {{peer}} cut {{pain}} by {{%}}; relevant?',
      '4. {{first_name}}, is {{pain}} owned yet?',
    ],
  ],
  [
    'OPENER (fill 3 blanks, send in seconds)',
    [
      '{{first_name}}, noticed {{trigger: hire / launch / post}} at {{company}}. Teams at that stage usually lose {{hours or $}} to {{pain}} before anyone owns it.',
    ],
  ],
  [
    'BODY',
    [
      'We help {{similar teams}} {{outcome}} without {{usual trade-off}}. {{Proof in one clause: customer + number}}.',
    ],
  ],
  [
    'CALL TO ACTION (one ask, no meeting)',
    [
      'Reply "send" and I\'ll share the 2-minute breakdown. Reply "later" and I\'ll close the loop — either answer helps.',
    ],
  ],
  [
    'FOLLOW-UP (day 4, bring something new)',
    [
      'Floating this up with one useful thing: {{tip or link}}. If {{pain}} is not a priority this quarter, a quick "no" stops me guessing.',
    ],
  ],
  [
    'EXAMPLE: trigger = second office; pain = manual invoicing; proof = Acme cut billing 40%.',
    [],
  ],
];

function render(): string {
  return SECTIONS.map(([head, lines]) =>
    lines.length === 0 ? head : [head, ...lines].join('\n'),
  ).join('\n\n');
}

const entry = render();

for (const required of ['SUBJECT', 'OPENER', 'CALL TO ACTION', 'FOLLOW-UP']) {
  if (!entry.includes(required)) throw new Error(`missing section: ${required}`);
}
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${entry.length}`);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry, 'utf8');
console.log(`${entry.length} chars\n${entry}`);
