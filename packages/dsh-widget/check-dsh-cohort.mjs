import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('./dsh-cohort.json', import.meta.url));
const digest = createHash('sha256').update(source).digest('hex');
if (digest !== '289562d340a6de8ba1d1482832c3e6a7c99d4326652d5f0e700b0fdaffd6a276') {
  throw Error('Use the fixed OpenKanban cohort from commit fe74d9a5c2905fae638536ecd5b9cc0c5a749cf3.');
}

const { qualifiedReplayHost: { version } } = JSON.parse(source);
const { peerDependencies } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url)));
const hostRange = peerDependencies['@mosaic/dsh-host'];
const floor = /^\^0\.([1-9]\d*)\.(\d+)$/.exec(hostRange);
const selected = /^0\.([1-9]\d*)\.(\d+)$/.exec(version);
if (!floor || !selected || floor[1] !== selected[1] || Number(selected[2]) < Number(floor[2])) {
  throw Error(`The cohort's Mosaic Host ${version} does not satisfy ${hostRange}.`);
}
