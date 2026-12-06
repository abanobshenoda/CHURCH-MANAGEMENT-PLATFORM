import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center gap-6 px-6 py-16">
      <div className="space-y-3">
        <p className="text-sm font-semibold text-primary">منصة إدارة الكنيسة</p>
        <h1 className="text-4xl font-bold tracking-tight">لوحة التحكم</h1>
        <p className="max-w-2xl text-lg text-foreground/70">
          الهيكل الأولي لتطبيق إدارة المدرسة وخدمات الكنيسة.
        </p>
      </div>
      <Link
        className="w-fit rounded-lg bg-primary px-5 py-3 font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        href="/health-check"
      >
        فحص الاتصال بالخادم
      </Link>
    </main>
  );
}
