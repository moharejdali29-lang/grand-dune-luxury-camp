import Link from "next/link";
import { Icon } from "@/components/icons";

export default function NotFound() {
  return <main className="not-found"><div><p className="eyebrow">Grand Dune Luxury Camp</p><h1>This path leads into the dunes.</h1><p>The page you are looking for has moved or is resting somewhere beyond the horizon.</p><div><Link className="button button-dark" href="/en">Return to the camp <Icon name="arrow" size={16} /></Link><Link className="text-link" href="/en/contact">Contact our concierge <Icon name="arrow" size={16} /></Link></div></div></main>;
}
