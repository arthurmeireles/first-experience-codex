type InfoPopoverProps = {
  label: string;
  content: string;
};

export function InfoPopover({ label, content }: InfoPopoverProps) {
  return (
    <span className="group relative inline-flex">
      <button
        aria-label={label}
        className="flex h-5 w-5 items-center justify-center rounded-full border border-zinc-300 text-xs font-semibold text-zinc-500 transition-colors hover:border-zinc-500 hover:text-zinc-950 focus:border-zinc-950 focus:text-zinc-950 focus:outline-none"
        type="button"
      >
        i
      </button>
      <span className="pointer-events-none absolute right-0 top-7 z-20 hidden w-64 rounded-md border border-zinc-200 bg-white p-3 text-left text-xs font-normal leading-5 text-zinc-600 shadow-lg group-focus-within:block group-hover:block">
        {content}
      </span>
    </span>
  );
}
