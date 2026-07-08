import Image from "next/image";

type SvgProps = React.SVGAttributes<SVGElement>;

/** Earth's Best badge logo — uses saved SVG file */
export function EarthsBestLogo({ className }: { className?: string }) {
  return (
    <Image
      src="/images/logo.svg"
      alt="Earth's Best Organic"
      width={127}
      height={115}
      className={className}
      priority
    />
  );
}

/** Search icon (30×31) */
export function SearchIcon({ className, ...props }: SvgProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 30 31"
      {...props}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M24.0203 22.1733c.5807.7477.963 1.6169 1.1352 2.5881l.0088.0028c.0408.24-.0555.5904-.2335.8277-.6858.9133-1.7481 1.3134-2.7929 1.6114a.7133.7133 0 0 1-.1955.0276c-.2948 0-.5283-.1959-.68-.3752-1.6227-1.926-2.9447-3.714-4.0391-5.4716-.3006-.4801-.6012-.9464-.9222-1.4403l-.0408-.0607a109.5688 109.5688 0 0 1-.394-.6098l-.0146-.0193-.0263.0055c-.1528.0285-.3075.0587-.464.0892l-.1226.0239-.2508.0483c-.3793.0733-.7622.1473-1.1471.2083-1.5847.2539-3.0555.1049-4.3717-.4442-.969-.4056-1.8065-1.0623-2.4223-1.9039-.7033-.9602-1.4884-2.1218-1.97-3.4766-.3501-.9823-.3326-1.9949.0555-3.0931.1343-.3808.2685-.7919.4115-1.2582.7646-2.5026 2.18-4.2547 4.325-5.3584.4499-.233.9504-.3888 1.438-.5407l.0271-.0084c.2977-.091.5954-.1849.8843-.2925 1.5788-.5932 3.0935-.2593 4.6344.1683.9134.2511 1.7364.8057 2.5186 1.6942 1.5496 1.7576 2.4777 3.7195 2.7578 5.8275.1372 1.0347.2014 2.3784-.5369 3.5897-.2648.4361-.5769.8591-.8792 1.269l-.0226.0306c-.0565.0783-.113.1554-.1692.2322 1.0157 1.5791 2.2264 3.2195 3.716 5.0015Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/** Chevron / arrow icon (12×8) — rotate with CSS to get all 4 directions */
export function ChevronIcon({ className, ...props }: SvgProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 12 8"
      role="presentation"
      {...props}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M.44 2.69a1.498 1.498 0 0 1 0-2.12 1.502 1.502 0 0 1 2.122 0l3.326 3.32L9.213.57a1.502 1.502 0 0 1 2.123 0 1.498 1.498 0 0 1 0 2.12L6.98 7.037a1.507 1.507 0 0 1-1.093.472 1.497 1.497 0 0 1-1.094-.472L.44 2.69Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/** Wave separator (1440×72) — fill via text color (currentColor) */
export function WaveSeparator({ className, ...props }: SvgProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 1440 72"
      preserveAspectRatio="none"
      {...props}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M1440 0H0v70.443c33.108.103 66.382-11.798 92.549-36.294C119.97 8.478 153.67-1.525 191.078 1.373c30.406 2.352 56.588 14.31 79.16 34.74 30.04 27.2 65.564 38.066 105.58 33.789 27.521-2.938 52.106-13.635 72.328-32.637 49.467-46.5 123.996-47.423 173.186-9.16 3.223 2.508 6.387 5.113 9.551 7.717 7.178 5.91 14.357 11.819 22.225 16.605 46.604 28.346 107.56 23.756 149.874-10.122 8.724-9.212 19.101-17.171 31.137-23.776 11.502-6.727 23.847-11.648 37.165-14.543 35.582-8.872 69.496-2.832 100.055 18.03a142.32 142.32 0 0 1 11.57 8.6 149.064 149.064 0 0 1 8.521 7.576c51.14 43.601 129.16 43.709 180.17-4.043 27.42-25.671 61.12-35.674 98.53-32.776 30.41 2.352 56.59 14.31 79.16 34.74 26.27 23.782 56.72 35.077 90.71 34.681V0Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/** Instagram icon (30×30) */
export function InstagramIcon({ className, ...props }: SvgProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 30 30"
      {...props}
    >
      <g clipPath="url(#ig-clip)">
        <path
          fill="currentColor"
          d="M4.546.32h21.569a3.62 3.62 0 0 1 3.715 3.715v21.57a3.619 3.619 0 0 1-3.715 3.715H4.546A3.619 3.619 0 0 1 .83 25.604V4.035A3.62 3.62 0 0 1 4.546.32Zm17.4 3.217a1.314 1.314 0 0 0-1.314 1.314v3.127a1.314 1.314 0 0 0 1.314 1.314h3.262a1.314 1.314 0 0 0 1.315-1.314V4.85a1.314 1.314 0 0 0-1.314-1.314h-3.263Zm4.622 9.063H24.03a9.47 9.47 0 0 1 .36 2.58c0 5.14-4.251 9.3-9.496 9.3-5.246 0-9.497-4.16-9.497-9.3 0-.9.131-1.77.36-2.58H3.146v13.54a.99.99 0 0 0 .993.985h21.43a.99.99 0 0 0 .993-.985l.006-13.54ZM14.894 9.7a5.48 5.48 0 0 0-5.494 5.48 5.48 5.48 0 0 0 5.494 5.48 5.48 5.48 0 0 0 5.494-5.48A5.48 5.48 0 0 0 14.894 9.7Z"
        />
      </g>
      <defs>
        <clipPath id="ig-clip">
          <path fill="#fff" d="M.831.32h29v29h-29z" />
        </clipPath>
      </defs>
    </svg>
  );
}

/** Facebook icon (30×30) */
export function FacebookIcon({ className, ...props }: SvgProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 30 30"
      {...props}
    >
      <g clipPath="url(#fb-clip)">
        <path
          fill="currentColor"
          d="M18.865 5.848h3.716V.32h-4.395c-5.302.227-6.39 3.217-6.48 6.344v2.764H8.081v5.392h3.625v14.5h5.438v-14.5h4.486l.86-5.392h-5.346V7.75a1.794 1.794 0 0 1 1.721-1.903Z"
        />
      </g>
      <defs>
        <clipPath id="fb-clip">
          <path fill="#fff" d="M.831.32h29v29h-29z" />
        </clipPath>
      </defs>
    </svg>
  );
}

/** Star icon for ratings */
export function StarIcon({ className, filled = true, ...props }: SvgProps & { filled?: boolean }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 1.5}
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292Z"
      />
    </svg>
  );
}

/** Rocket icon used in CTA buttons */
export function RocketIcon({ className, ...props }: SvgProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm-1 14H9V8l5 3-3 5Zm5-4-5-3V6h2l3 6Z" />
    </svg>
  );
}

/** Eye icon for "See all recipes" button */
export function EyeIcon({ className, ...props }: SvgProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
  );
}

/** Plus icon for accordion expand */
export function PlusIcon({ className, ...props }: SvgProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
    </svg>
  );
}

/** Close/X icon */
export function XIcon({ className, ...props }: SvgProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  );
}

/** Menu/hamburger icon for mobile nav */
export function MenuIcon({ className, ...props }: SvgProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}
