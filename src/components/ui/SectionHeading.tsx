type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, description, align = "left" }: Props) {
  return (
    <div className={align === "center" ? "text-center mx-auto max-w-2xl" : ""}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="section-heading">{title}</h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-primary-700/80 dark:text-secondary-200/70">
          {description}
        </p>
      )}
    </div>
  );
}
