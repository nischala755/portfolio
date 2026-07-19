export function PageHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return <header><div className="flex items-center gap-2 text-xs uppercase tracking-[.16em] text-accent"><span className="h-1.5 w-1.5 rounded-full bg-current" />{eyebrow}</div><h1 className="mt-4 max-w-3xl text-4xl font-medium tracking-[-.045em] sm:text-5xl">{title}</h1></header>;
}
