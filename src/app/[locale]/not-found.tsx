import Link from "next/link";
import { Icon } from "@/components/icons";

export default function LocaleNotFound() {
  return <main className="not-found"><div><p className="eyebrow">Grand Dune Luxury Camp</p><h1>This path leads into the dunes.</h1><p>The page you are looking for has moved or is resting somewhere beyond the horizon.</p><Link className="button button-dark" href="/en">Return to the camp <Icon name="arrow" size={16} /></Link></div></main>;
}
