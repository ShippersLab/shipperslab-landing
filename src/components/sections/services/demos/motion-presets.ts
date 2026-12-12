export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export const SPRING = { type: "spring", duration: 0.6, bounce: 0.1 } as const;

export const FADE = { duration: 0.45, ease: EASE_OUT } as const;

export const RISE = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -4 },
} as const;

export const STAGGER_IN = {
  hidden: { opacity: 0, y: 8 },
  shown: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT, delay: 0.15 + index * 0.08 },
  }),
} as const;

export type DemoProps = {
  playing: boolean;
};
