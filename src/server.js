import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { capture, init } from 'runguard-sdk';
import { BREADS, orderLine } from './orders.js';

const { PORT = '4000', RUNGUARD_API_KEY } = process.env;

if (!RUNGUARD_API_KEY) {
  console.error('Put your RunGuard key in .env first. The README says how.');
  process.exit(1);
}
init({ apiKey: RUNGUARD_API_KEY });

const PAGE = new URL('../public/index.html', import.meta.url);

function send(response, status, body) {
  response.writeHead(status, { 'content-type': 'application/json' });
  response.end(JSON.stringify(body));
}

/** The order in the request, or null if there is none in it. */
async function readOrder(request) {
  let text = '';
  for await (const part of request) text += part;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function handle(request, response) {
  const route = `${request.method} ${request.url}`;

  if (route === 'GET /') {
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    response.end(await readFile(PAGE));
  } else if (route === 'POST /orders') {
    const order = await readOrder(request);
    if (!Object.hasOwn(BREADS, order?.bread)) {
      send(response, 400, { error: 'We do not bake that.' });
      return;
    }
    send(response, 201, { line: orderLine(order) });
  } else {
    send(response, 404, { error: 'Not found' });
  }
}

createServer(async (request, response) => {
  try {
    await handle(request, response);
  } catch (error) {
    console.error(error);
    send(response, 500, { error: 'Something went wrong. Please try again.' });

    const sent = await capture(error, {
      service: 'corner-bakery',
      env: 'production',
      metadata: { route: `${request.method} ${request.url}` },
    });
    console.log(
      sent
        ? 'RunGuard has the error. Open your inbox.'
        : 'RunGuard did not take the error. Check the key in .env.',
    );
  }
}).listen(PORT, 'localhost', () =>
  console.log(`Corner Bakery: http://localhost:${PORT}`),
);
