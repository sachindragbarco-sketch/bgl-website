import Link from 'next/link';
import { ArrowIcon } from './Icon';

type Variant = 'primary' | 'secondary' | 'light' | 'ghost-light';

const styles: Record<Variant, string> = {
  primary: 'btn-primary text-white',
  secondary: 'border border-indigo/30 text-indigo hover:border-indigo hover:bg-mist',
  light: 'bg-white text-indigo hover:bg-haze hover:shadow-[0_14px_30px_-12px_rgb(0_0_0/0.35)]',
  'ghost-light': 'border border-white/40 text-white hover:border-white hover:bg-white/10',
};

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  arrow = false,
  className = '',
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`btn inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md px-5 py-3 text-[0.95rem] font-medium ${styles[variant]} ${className}`}
    >
      {children}
      {arrow && <ArrowIcon className="btn-arrow h-4 w-4 shrink-0" />}
    </Link>
  );
}
