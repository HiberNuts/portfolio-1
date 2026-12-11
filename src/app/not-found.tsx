import Link from "next/link";
import { Header, Footer } from "@/components/shell";
export default function NotFound() { return <><Header/><main id="main" className="not-found"><h1>This page doesn’t exist.</h1><Link className="button primary" href="/">Back to the portfolio</Link></main><Footer/></>; }
