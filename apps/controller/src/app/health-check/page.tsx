export const dynamic = 'force-dynamic';

type ApiCheck =
  | { status: 'healthy'; statusCode: number }
  | { status: 'unhealthy'; statusCode: number }
  | { status: 'unconfigured' }
  | { status: 'unreachable'; message: string };

async function checkApi(): Promise<ApiCheck> {
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiBaseUrl) {
    return { status: 'unconfigured' };
  }

  try {
    const response = await fetch(new URL('/api/v1/health', apiBaseUrl), {
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    });

    return {
      status: response.ok ? 'healthy' : 'unhealthy',
      statusCode: response.status,
    };
  } catch (error: unknown) {
    return {
      status: 'unreachable',
      message: error instanceof Error ? error.message : 'تعذر الاتصال بالخادم.',
    };
  }
}

export default async function HealthCheckPage() {
  const result = await checkApi();

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-6 px-6 py-16">
      <h1 className="text-3xl font-bold">فحص الاتصال بالخادم</h1>
      {result.status === 'healthy' && (
        <p className="rounded-lg border border-border bg-surface p-5 text-green-800" role="status">
          الاتصال بالـ API ناجح (HTTP {result.statusCode}).
        </p>
      )}
      {result.status === 'unhealthy' && (
        <p className="rounded-lg border border-border bg-surface p-5 text-amber-800" role="alert">
          وصل الرد من الـ API لكنه غير سليم (HTTP {result.statusCode}).
        </p>
      )}
      {result.status === 'unconfigured' && (
        <p className="rounded-lg border border-border bg-surface p-5 text-red-800" role="alert">
          متغير NEXT_PUBLIC_API_URL غير مضبوط.
        </p>
      )}
      {result.status === 'unreachable' && (
        <p className="rounded-lg border border-border bg-surface p-5 text-red-800" role="alert">
          تعذر الوصول إلى الـ API: {result.message}
        </p>
      )}
    </main>
  );
}
