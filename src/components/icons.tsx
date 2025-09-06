import { SVGProps } from 'react';

export function SevaSetuLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1"
      {...props}
    >
        <path d="M15.5,6.5c0,2.5-1.5,4-3.5,4s-3.5-1.5-3.5-4s1.5-4,3.5-4S15.5,4,15.5,6.5z M12,11.5c-2.5,0-4-1.5-4-3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M8.5,17.5c0-2.5,1.5-4,3.5-4s3.5,1.5,3.5,4s-1.5,4-3.5,4S8.5,20,8.5,17.5z M12,12.5c2.5,0,4,1.5,4,3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}
