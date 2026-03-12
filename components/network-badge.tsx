type Props = {
  network?: string;
};

export function NetworkBadge({ network }: Props) {
  if (!network) return null;

  return (
    <span className="rounded-md border border-white/20 bg-white/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-200">
      {network}
    </span>
  );
}
