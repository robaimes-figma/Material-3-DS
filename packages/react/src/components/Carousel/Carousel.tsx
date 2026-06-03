import type { ReactNode } from 'react';

export interface CarouselProps {
  children: ReactNode;
  itemWidth?: number;
  gap?: number;
}

export function Carousel({ children, itemWidth = 280, gap = 16 }: CarouselProps) {
  return (
    <div
      style={{
        display: 'flex',
        gap,
        overflowX: 'auto',
        scrollSnapType: 'x mandatory',
        padding: '8px 0',
        WebkitOverflowScrolling: 'touch',
      }}
    >
      {Array.isArray(children)
        ? children.map((child, i) => (
            <div
              key={i}
              style={{
                flex: `0 0 ${itemWidth}px`,
                scrollSnapAlign: 'start',
              }}
            >
              {child}
            </div>
          ))
        : children}
    </div>
  );
}
