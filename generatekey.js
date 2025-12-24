addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})

/**
 * Generate a random key in the format: LOKUS-XXXXX
 */
function generateKey() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let suffix = '';
  for (let i = 0; i < 5; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `LOKUS-${suffix}`;
}

async function handleRequest(request) {
  // Only allow GET requests
  if (request.method !== 'GET') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  // Check the Origin header to ensure request comes from your GitHub Pages frontend
  const allowedOrigin = 'https://your-username.github.io'; // <-- Change this!
  const origin = request.headers.get('Origin');

  if (!origin || origin !== allowedOrigin) {
    return new Response(JSON.stringify({ error: 'Unauthorized origin' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Generate a key
  const key = generateKey();

  return new Response(JSON.stringify({ key }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}
