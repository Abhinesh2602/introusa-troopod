import { useRef } from "react";

export function useInView(options?: IntersectionObserverInit) {
  const ref = useRef<HTMLDivElement>(null);

  void options;
  return { ref, isInView: true };
}
