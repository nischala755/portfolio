export function PageHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return <header className="border-b border-line pb-9"><p className="editorial-label">{eyebrow}</p><h1 className="mt-5 max-w-4xl text-4xl font-medium leading-[1.08] tracking-[-.055em] sm:text-6xl">{title}</h1></header>;
}
