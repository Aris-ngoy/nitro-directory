export async function POST(request: Request) {
  if (process.env.VERCEL_ENV !== 'production') {
    return new Response('Not found', { status: 404 });
  }

  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret || request.headers.get('authorization') !== `Bearer ${cronSecret}`) {
    return new Response('Unauthorized', { status: 401 });
  }

  const deployHookUrl = process.env.VERCEL_DEPLOY_HOOK_URL;

  if (!deployHookUrl) {
    console.error('VERCEL_DEPLOY_HOOK_URL is not configured');
    return Response.json({ error: 'Deployment hook is not configured' }, { status: 500 });
  }

  let response: Response;

  try {
    response = await fetch(deployHookUrl, { method: 'POST' });
  } catch (error) {
    console.error('Failed to trigger Vercel deployment hook', error instanceof Error ? error.name : 'Unknown error');
    return Response.json({ error: 'Failed to trigger deployment' }, { status: 502 });
  }

  if (!response.ok) {
    console.error(`Vercel deployment hook returned ${response.status}`);
    return Response.json({ error: 'Vercel deployment hook rejected the request' }, { status: 502 });
  }

  return Response.json({ success: true }, { status: 202 });
}
