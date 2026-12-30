import { globSync, readFileSync } from 'node:fs';

export default {
  isolated: true,
  files: globSync('src/**/*.js')
    .filter(file => readFileSync(file, 'utf8').includes('@ensures'))
    .sort(),
};
