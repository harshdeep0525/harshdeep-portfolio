import Link from "next/link";
import { contactEmail, linkedinUrl } from "@/app/content/site";

export default function Footer() {
  return <footer className="site-footer"><div><span className="eyebrow">Harshdeep Singh Channa / Bhopal, India</span><p>Experience, technology, content and growth—connected.</p></div><div className="footer-links"><Link href="/work">Work</Link><Link href="/services">Services</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><a href={`mailto:${contactEmail}`}>Email</a><a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a></div><small>© {new Date().getFullYear()} Harshdeep Singh Channa</small></footer>;
}
