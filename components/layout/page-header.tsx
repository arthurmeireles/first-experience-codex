type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="mb-8 max-w-3xl">
      {eyebrow ? (
        <p className="mb-2 text-sm font-medium text-emerald-700">{eyebrow}</p>
      ) : null}
      <h1 className="text-3xl font-semibold tracking-normal text-zinc-950">
        {title}
      </h1>
      {description ? (
        <p className="mt-3 text-base leading-7 text-zinc-600">{description}</p>
      ) : null}
    </header>
  );
}
