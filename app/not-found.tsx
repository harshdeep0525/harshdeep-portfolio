import Link from "next/link";
export default function NotFound() { return <main className="inner-page not-found"><span className="eyebrow">404 / Disconnected route</span><h1>This Path Isn’t Part of the System.</h1><Link href="/" className="button primary">Return home ↗</Link></main>; }
