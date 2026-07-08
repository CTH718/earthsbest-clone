declare module "@splidejs/react-splide" {
  import { ReactNode } from "react";

  export interface SplideOptions {
    type?: "loop" | "fade" | "slide";
    autoplay?: boolean;
    interval?: number;
    arrows?: boolean;
    pagination?: boolean;
    rewind?: boolean;
    speed?: number;
    perPage?: number;
    perMove?: number;
    gap?: string | number;
    padding?: string | number | { left?: string | number; right?: string | number };
    pauseOnHover?: boolean;
    breakpoints?: Record<number, Partial<SplideOptions>>;
    [key: string]: unknown;
  }

  export interface SplideProps {
    options?: SplideOptions;
    "aria-label"?: string;
    className?: string;
    children?: ReactNode;
  }

  export interface SplideSlideProps {
    children?: ReactNode;
    className?: string;
  }

  export function Splide(props: SplideProps): JSX.Element;
  export function SplideSlide(props: SplideSlideProps): JSX.Element;
}
