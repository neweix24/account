import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

const services = [
  { name: "Neweix Account", description: "Your central identity, profiles and security settings.", tag: "Identity", href: "/account", icon: "◎" },
  { name: "Neweix Shop", description: "Explore products and manage your shopping experience.", tag: "Shopping", href: "https://www.neweix.com/services", icon: "▦" },
  { name: "Eixon Wallet", description: "Your Neweix wallet, connected to your Account.", tag: "Wallet", href: "https://www.neweix.com/services", icon: "◈" },
  { name: "Neweix Connect", description: "Communication across the Neweix ecosystem.", tag: "Communication", href: "https://www.neweix.com/services", icon: "⌁" },
  { name: "Eixora", description: "Discover the social side of Neweix.", tag: "Community", href: "https://www.neweix.com/services", icon: "✳" },
  { name: "Neweix+", description: "Membership, subscriptions and exclusive benefits.", tag: "Membership", href: "https://www.neweix.com/services", icon: "＋" },
];

export default async function HomePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> THE NEWEIX ECOSYSTEM</p>
          <h1>Everything connected.<br /><span>One Account.</span></h1>
          <p className="hero-lead">A single, secure identity for the services you use across Neweix. Manage your profiles and keep your digital life connected.</p>
          <div className="actions">
            {user ? <Link className="button primary" href="/account">Open your Account <span aria-hidden="true">→</span></Link> : <><Link className="button primary" href="/signup">Create your Account <span aria-hidden="true">→</span></Link><Link className="button secondary" href="/login">Sign in</Link></>}
          </div>
          <p className="hero-note">একটি Account, Neweix-এর সব সেবার কেন্দ্রীয় পরিচয়।</p>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="orbit-core"><span className="core-mark">N</span><span>NEWEIX</span><small>ONE IDENTITY</small></div>
          <span className="orbit-node node-one">◎</span><span className="orbit-node node-two">◈</span><span className="orbit-node node-three">⌁</span><span className="orbit-node node-four">✳</span>
        </div>
      </section>
      <section className="services-section" aria-labelledby="services-title">
        <div className="section-heading">
          <div><p className="eyebrow">CONNECTED SERVICES</p><h2 id="services-title">Your Neweix, in one place.</h2><p>Explore the services connected to your central Account.</p></div>
          <Link className="text-link" href="https://www.neweix.com/services">View all services <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="service-grid">
          {services.map((service) => <Link className="service-card" href={service.href} key={service.name}>
            <div className="service-card-top"><span className="service-icon">{service.icon}</span><span className="service-tag">{service.tag}</span></div>
            <h3>{service.name}</h3><p>{service.description}</p><span className="service-arrow" aria-hidden="true">↗</span>
          </Link>)}
        </div>
      </section>
      <section className="identity-banner">
        <div><p className="eyebrow">YOUR IDENTITY. YOUR CONTROL.</p><h2>One person. One Account.<br />Profiles that work for you.</h2><p>Create a Personal Profile and add Business Profiles under the same Account. Your Eixon Wallet stays attached to your Account.</p></div>
        <Link className="button light-button" href={user ? "/account" : "/signup"}>{user ? "Manage profiles" : "Get started"} <span aria-hidden="true">→</span></Link>
      </section>
    </main>
  );
}
