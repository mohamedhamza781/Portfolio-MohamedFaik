const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', 'src');
const MODULES = path.join(SRC, 'modules');
const SHARED = path.join(SRC, 'shared');
const errors = [];

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : full.endsWith('.js') ? [full] : [];
  });

const moduleOf = (file) => {
  const rel = path.relative(MODULES, file);
  return rel.startsWith('..') ? null : rel.split(path.sep)[0];
};

for (const file of walk(SRC)) {
  const src = fs.readFileSync(file, 'utf8');
  const fromModule = moduleOf(file);
  const inShared = !path.relative(SHARED, file).startsWith('..');

  for (const [, spec] of src.matchAll(/require\(\s*['"](\.[^'"]*)['"]\s*\)/g)) {
    const target = path.resolve(path.dirname(file), spec);
    const toModule = moduleOf(target);
    if (!toModule) continue;

    const rel = path.relative(SRC, file);
    const targetIsIndex = target === path.join(MODULES, toModule) || target === path.join(MODULES, toModule, 'index');
    const targetIsRegistry = target === MODULES || target === path.join(MODULES, 'index');

    if (inShared && !targetIsRegistry) errors.push(`${rel}: shared must not import module "${toModule}" ("${spec}")`);
    else if (fromModule && toModule !== fromModule && !targetIsIndex)
      errors.push(`${rel}: reaches into module "${toModule}" internals ("${spec}") — import ../${toModule} instead`);
  }
}

if (errors.length) {
  console.error('❌ Module boundary violations:\n  ' + errors.join('\n  '));
  process.exit(1);
}
console.log('✅ Module boundaries OK');
