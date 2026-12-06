import { aiFullContent } from '@/lib/ai-content';

export function GET() {
  return new Response(aiFullContent(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
