interface Props {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  isInView: boolean;
  decimals?: number;
}

export function AnimatedCounter({ end, prefix = "", suffix = "", decimals = 0 }: Props) {
  const formatted = decimals > 0 ? end.toFixed(decimals) : Math.round(end).toLocaleString();

  return <span>{prefix}{formatted}{suffix}</span>;
}
