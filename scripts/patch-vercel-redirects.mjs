import { readFileSync, writeFileSync } from 'node:fs';

const configPath = '.vercel/output/config.json';
const config = JSON.parse(readFileSync(configPath, 'utf8'));

const cliRedirect = {
  src: '^/CLI$',
  headers: { Location: '/cli' },
  status: 301,
};

const alreadyPatched = config.routes.some(
  (route) => route.src === cliRedirect.src && route.headers?.Location === cliRedirect.headers.Location,
);

if (!alreadyPatched) {
  const filesystemIndex = config.routes.findIndex((route) => route.handle === 'filesystem');
  config.routes.splice(filesystemIndex, 0, cliRedirect);
  writeFileSync(configPath, `${JSON.stringify(config, null, '\t')}\n`);
}
