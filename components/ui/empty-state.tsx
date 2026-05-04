type EmptyStateProps = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <section className="rounded-lg border border-dashed border-zinc-300 bg-white px-6 py-10">
      <div className="max-w-xl">
        <h2 className="text-xl font-semibold tracking-normal text-zinc-950">
          {title}
        </h2>
        <p className="mt-3 text-sm leading-6 text-zinc-600">{description}</p>
      </div>
    </section>
  );
}
