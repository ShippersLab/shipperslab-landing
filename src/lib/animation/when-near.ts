const NEAR_MARGIN = "50% 0px";

export function whenNearViewport(element: Element, start: () => (() => void) | undefined) {
  let stop: (() => void) | undefined;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      stop = start();
    },
    { rootMargin: NEAR_MARGIN },
  );
  observer.observe(element);

  return () => {
    observer.disconnect();
    stop?.();
  };
}
