type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <p className="mb-2 text-sm font-semibold text-emerald-700">{eyebrow}</p>}
      <h2 className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">{title}</h2>
      {description && <p className="mt-3 text-base leading-7 text-stone-600">{description}</p>}
    </div>
  );
}
