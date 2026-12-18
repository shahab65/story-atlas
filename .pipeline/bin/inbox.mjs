#!/usr/bin/env node
// The developer's inbox for the autopilot. The autopilot parks a ticket with an
// `ask`; /what lists the asks and records the developer's answer as a decision;
// the next autopilot run picks the decision up. Nothing here changes code.
import fs from 'node:fs';
import path from 'node:path';

const FILE = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'inbox.json');
const read = () => (fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : { asks: [], decisions: [] });
const write = (d) => fs.writeFileSync(FILE, JSON.stringify(d, null, 2) + '\n');

const [cmd, ticket, ...rest] = process.argv.slice(2);
const flag = (n) => { const i = rest.indexOf(`--${n}`); return i >= 0 ? rest[i + 1] : undefined; };
const data = read();

switch (cmd) {
  case 'ask': {
    data.asks = data.asks.filter((a) => a.ticket !== ticket);
    data.asks.push({ ticket, at: new Date().toISOString(), why: flag('why'), text: flag('text') });
    write(data);
    console.log(`parked ${ticket}: waiting for the developer`);
    break;
  }
  case 'list':
    console.log(data.asks.length ? data.asks.map((a) => `${a.ticket} — ${a.why}\n${a.text}`).join('\n\n') : 'inbox empty');
    break;
  case 'decide': {
    data.asks = data.asks.filter((a) => a.ticket !== ticket);
    data.decisions.push({ ticket, at: new Date().toISOString(), decision: flag('decision') });
    write(data);
    console.log(`recorded: ${ticket} → ${flag('decision')} (the autopilot applies it on its next run)`);
    break;
  }
  case 'decisions':
    console.log(JSON.stringify(data.decisions.filter((d) => !ticket || d.ticket === ticket), null, 2));
    break;
  default:
    console.log('usage: inbox.mjs ask <T> --why "<reason>" --text "<plan + questions>" | list | decide <T> --decision "<text>" | decisions [T]');
}
