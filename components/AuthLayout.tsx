"use client";

type AuthLayoutProps = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
};

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <section className="bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="w-full max-w-md">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                {subtitle}
              </p>
            )}
          </div>
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-soft sm:p-8">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

