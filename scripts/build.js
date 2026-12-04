const { spawnSync } = require('node:child_process');

const nodeArgs = process.allowedNodeEnvironmentFlags.has('--no-experimental-webstorage')
    ? ['--no-experimental-webstorage']
    : [];
const result = spawnSync(process.execPath, [
    ...nodeArgs,
    require.resolve('@docusaurus/core/bin/docusaurus.mjs'),
    'build',
    ...process.argv.slice(2),
], {
    stdio: 'inherit',
    env: { ...process.env, NO_UPDATE_NOTIFIER: '1' },
});

if (result.error) {
    throw result.error;
}
if (result.status === null) {
    console.error(`Docusaurus build terminated by signal ${result.signal}.`);
    process.exitCode = 1;
} else {
    process.exitCode = result.status;
}
