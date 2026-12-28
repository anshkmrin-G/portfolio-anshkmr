import { config as loadEnv } from 'dotenv';
import { config, higgsfield } from '@higgsfield/client/v2';

// Load server-side credentials from .env.local without exposing their values
loadEnv({ path: '.env.local' });

const credentials = process.env.HF_CREDENTIALS;
if (!credentials) {
  console.error('Error: HF_CREDENTIALS is not set in .env.local');
  process.exit(1);
}

config({ credentials });

async function main() {
  console.log('Submitting generation request to bytedance/seedance-2.5/text-to-video...');

  const result = await higgsfield.subscribe(
    'bytedance/seedance-2.5/text-to-video',
    {
      input: {
        prompt: 'A cinematic scene at sunset',
        duration: 5,
        resolution: '720p',
        aspect_ratio: '16:9',
      },
      withPolling: true,
    }
  );

  const status = String(result.status ?? '').toLowerCase();

  if (status === 'completed') {
    const videoUrl =
      result.video?.url ??
      (result as { videos?: Array<{ url?: string }> }).videos?.[0]?.url;

    if (!videoUrl) {
      console.error('Request completed, but no video URL was returned.');
      console.error('Response keys:', Object.keys(result));
      process.exit(1);
    }

    console.log('Generation completed successfully.');
    console.log('Video URL:', videoUrl);
    return;
  }

  if (status === 'failed' || status === 'canceled' || status === 'cancelled' || status === 'nsfw' || status === 'moderated') {
    console.error(`Generation did not succeed. Status: ${result.status}`);
    if ('error' in result && result.error) {
      console.error('Details:', result.error);
    }
    process.exit(1);
  }

  console.error(`Generation ended in unexpected status: ${result.status}`);
  process.exit(1);
}

main().catch((err: unknown) => {
  const message = err instanceof Error ? err.message : String(err);
  console.error('Request error:', message);
  process.exit(1);
});
