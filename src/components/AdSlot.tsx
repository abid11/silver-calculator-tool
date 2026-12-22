interface AdSlotProps {
  slotType: 'horizontal' | 'in-content' | 'sidebar';
}

export function AdSlot({ slotType }: AdSlotProps) {
  const heightClass =
    slotType === 'horizontal'
      ? 'min-h-[90px]'
      : slotType === 'sidebar'
      ? 'min-h-[250px]'
      : 'min-h-[110px]';

  const dimensionLabel =
    slotType === 'horizontal'
      ? 'Responsive Leaderboard Space'
      : slotType === 'sidebar'
      ? 'Responsive Rectangle Space'
      : 'Responsive In-Content Space';

  return (
    <aside
      aria-label="Advertisement"
      className="w-full rounded-md border border-[#22304A] bg-[#0E1626] p-3"
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-medium tracking-wide text-[#94A3B8]">
          Advertisement
        </span>
        <span className="text-[11px] text-[#64748B]">{dimensionLabel}</span>
      </div>
      <div
        className={`w-full ${heightClass} rounded border border-dashed border-[#334666] bg-[#0B1220] flex items-center justify-center text-center px-4`}
      >
        <p className="text-xs text-[#64748B]">
          Reserved ad slot. No publisher ID or external ad script is active.
        </p>
      </div>
    </aside>
  );
}
