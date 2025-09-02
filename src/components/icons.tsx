import { SVGProps } from 'react';

export function SevaSetuLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="M6 12c0-3.31 2.69-6 6-6s6 2.69 6 6" />
      <path d="M6 12c0 3.31 2.69 6 6 6s6-2.69 6-6" />
      <path d="M6 12h12" />
      <path d="M7 12c0 2.76 2.24 5 5 5s5-2.24 5-5" />
      <path d="M7 12c0-2.76 2.24-5 5-5s5 2.24 5-5" />
    </svg>
  );
}
