import { createServer } from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dist = new URL('../dist/', import.meta.url);
const port = 4173;
const types = { html: 'text/html', css: 'text/css', js: 'text/javascript', json: 'application/json', svg: 'image/svg+xml' };

if (!existsSync(new URL('preview/index.html', dist))) {
    console.error('Run npm run build to generate the docs preview.');
    process.exit(1);
}

createServer((request, response) => {
    const path = request.url.split('?', 1)[0];
    if (path === '/' || path === '/preview') {
        response.writeHead(302, { Location: '/preview/' }).end();
        return;
    }

    const entry = path === '/preview/' ? '/preview/index.html' : path;
    if (!/^\/(?:[a-f0-9]{64}\.html|preview\/(?:index\.html|viewer\.(?:css|js)|search\.js|(?:catalog|search-v[0-9]+)\.json|typerocket-logo(?:-purple)?\.svg))$/.test(entry)) {
        response.writeHead(404).end('Not found');
        return;
    }
    const stream = createReadStream(fileURLToPath(new URL(entry.slice(1), dist)));
    stream.on('error', () => response.writeHead(404).end('Not found'));
    stream.on('open', () => {
        response.setHeader('Content-Type', types[entry.split('.').pop()] + '; charset=utf-8');
        stream.pipe(response);
    });
}).listen(port, '127.0.0.1', () => console.log('TypeRocket Docs: http://127.0.0.1:' + port + '/preview/'));
