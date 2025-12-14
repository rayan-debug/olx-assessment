import type { TopCategoryKey } from '@/constants/categories';

type Props = {
  name: TopCategoryKey;
  className?: string;
};

export function CategoryIcon({ name, className }: Props) {
  const common = {
    width: 48,
    height: 48,
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
  };

  switch (name) {
    case 'vehicles':
      return (
        <svg {...common}>
          <path d="M6 15h12l-1.2-5.1A2 2 0 0 0 14.85 8H9.15A2 2 0 0 0 7.2 9.9L6 15Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7 15v2m10-2v2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M7.5 17.5h2m5 0h2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'properties':
      return (
        <svg {...common}>
          <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case 'mobiles':
      return (
        <svg {...common}>
          <path d="M9 4h6a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M11 18h2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'electronics':
      return (
        <svg {...common}>
          <path d="M7 7h10v10H7V7Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M9 4h6M9 20h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'furniture':
      return (
        <svg {...common}>
          <path d="M6 12a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3H6v-3Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7 18v2m10-2v2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'business':
      return (
        <svg {...common}>
          <path d="M4 20V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8 20v-6h8v6" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case 'kids':
      return (
        <svg {...common}>
          <path d="M12 4a4 4 0 0 0-4 4v2a4 4 0 0 0 8 0V8a4 4 0 0 0-4-4Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8 14c1.2 1 2.6 1.5 4 1.5S14.8 15 16 14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'sports':
      return (
        <svg {...common}>
          <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M5.5 9.5c2.5 1 4 1 6.5 0s4-1 6.5 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'hobbies':
      return (
        <svg {...common}>
          <path d="M12 3l2.2 5.2L20 9l-4.5 3.6L16.8 19 12 16.2 7.2 19l1.3-6.4L4 9l5.8-.8L12 3Z" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case 'jobs':
      return (
        <svg {...common}>
          <path d="M9 7V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1" stroke="currentColor" strokeWidth="1.7" />
          <path d="M4 8h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case 'fashion':
      return (
        <svg {...common}>
          <path d="M9 5 7 7l2 2v12h6V9l2-2-2-2-2 2H11L9 5Z" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case 'services':
      return (
        <svg {...common}>
          <path d="M12 2l2 3 3 .8-2 2.6.4 3.4-3.4-1.4-3.4 1.4.4-3.4-2-2.6 3-.8 2-3Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12 14v8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    default:
      return <svg {...common} />;
  }
}
