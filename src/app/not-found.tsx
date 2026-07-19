import Link from "next/link";

export default function NotFound() {
  return <main className="grid min-h-screen place-items-center px-6 text-center"><div><p className="text-sm text-accent">404</p><h1 className="mt-3 text-4xl font-medium tracking-tight">This route is still being engineered.</h1><Link href="/" className="mt-7 inline-block rounded-full border border-line px-5 py-3 text-sm hover:bg-white/[.04]">Return home</Link></div></main>;
}
