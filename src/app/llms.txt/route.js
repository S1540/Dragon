import { aiOverview } from '@/lib/ai-content';

export function GET() {
  return new Response(aiOverview(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
