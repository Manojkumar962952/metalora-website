'use client';
import { useState } from "react";
import { ArrowRight, Menu, X, MessageCircle, MapPin, ShieldCheck, Layers3, Sparkles, Factory, UploadCloud, Phone, Mail, Instagram } from "lucide-react";

const products = [
  { title: "Industrial Name Plates", desc: "Machine labels, equipment IDs and durable identification plates.", tag: "For manufacturers", img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85" },
  { title: "Electrical Panel Plates", desc: "Clear, custom-printed legends, labels and control panel graphics.", tag: "B2B solutions", img: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=85" },
  { title: "Metal Signage", desc: "Professional office, retail, reception and wayfinding signage.", tag: "Brand identity", img: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=900&q=85" },
  { title: "Decorative Metal Panels", desc: "Custom artwork and decorative panels for interiors and furniture.", tag: "Made to order", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85" },
  { title: "Custom Photo Prints", desc: "Personalized photo and artwork printing on compatible metal surfaces.", tag: "Personalized", img: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=900&q=85" },
  { title: "Logo & Branding Plates", desc: "Custom logo plates and branded metal details for businesses.", tag: "Custom branding", img: "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=900&q=85" }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", product: "Industrial Name Plates", size: "", details: "" });
  const [fileName, setFileName] = useState("");
  const whatsapp = "919000000000"; // Replace with the business WhatsApp number before launch.
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hello METALORA, I need a quotation.%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0AProduct: ${encodeURIComponent(form.product)}%0ASize: ${encodeURIComponent(form.size)}%0ADetails: ${encodeURIComponent(form.details)}%0AFile: ${encodeURIComponent(fileName || "Not attached")}`;
    window.open(`https://wa.me/${whatsapp}?text=${msg}`, "_blank");
  };
  return <main>
    <div className="topbar"><span>PRECISION • CRAFT • IMPACT</span><span><MapPin size={13}/> Coimbatore, Tamil Nadu</span></div>
    <header className="header">
      <a className="brand" href="#"><img src="/metalora-logo.png" alt="METALORA logo"/><span className="brand-fallback">METALORA<small>METAL PRINTING & DESIGN</small></span></a>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? "nav open" : "nav"}>
        <a href="#products" onClick={() => setMenuOpen(false)}>Products</a><a href="#services" onClick={() => setMenuOpen(false)}>Services</a><a href="#about" onClick={() => setMenuOpen(false)}>About</a><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        <a className="nav-cta" href="#quote">Get a Quote <ArrowRight size={15}/></a>
      </nav>
    </header>
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span></span> PREMIUM METAL PRINTING STUDIO</div>
        <h1>Make your<br/><em>mark</em> in metal.</h1>
        <p className="hero-lead">Premium custom metal printing for industries, businesses and spaces that deserve to stand out.</p>
        <div className="hero-actions"><a className="button primary" href="#quote">Request a Quote <ArrowRight size={17}/></a><a className="text-link" href="#products">Explore capabilities <ArrowRight size={16}/></a></div>
        <div className="hero-proof"><div><strong>01</strong><span>Custom designs</span></div><div><strong>02</strong><span>Business & bulk orders</span></div><div><strong>03</strong><span>Coimbatore based</span></div></div>
      </div>
      <div className="hero-visual"><div className="visual-frame"><img src="https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1400&q=90" alt="Precision metal workshop"/></div><div className="visual-label"><span>METALORA / 001</span><b>Ideas, made tangible.</b></div><div className="round-stamp">METAL<br/>PRINT<br/>STUDIO</div></div>
    </section>
    <section className="trust-strip"><div><Layers3/><span>Custom metal surfaces</span></div><div><ShieldCheck/><span>Quality-focused process</span></div><div><Factory/><span>Industrial & retail orders</span></div><div><Sparkles/><span>Made for your design</span></div></section>
    <section id="products" className="section products">
      <div className="section-head"><div><div className="eyebrow">WHAT WE CREATE</div><h2>Printing possibilities.<br/><em>Metal precision.</em></h2></div><p>From functional industrial plates to expressive decorative pieces, explore what METALORA can create for your project.</p></div>
      <div className="product-grid">{products.map((p,i)=><article className="product-card" key={p.title}><div className="product-img"><img src={p.img} alt={p.title}/><span>0{i+1}</span></div><div className="product-info"><label>{p.tag}</label><h3>{p.title}</h3><p>{p.desc}</p><a href="#quote" onClick={()=>setForm(f=>({...f,product:p.title}))}>Enquire about this <ArrowRight size={15}/></a></div></article>)}</div>
      <p className="note">Material compatibility, finish and print durability are confirmed after reviewing your metal surface and sample requirements.</p>
    </section>
    <section id="services" className="service-band"><div className="service-image"><img src="https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1200&q=85" alt="Metal fabrication and workshop"/></div><div className="service-copy"><div className="eyebrow">BUILT AROUND YOUR BRIEF</div><h2>One idea.<br/><em>Made your way.</em></h2><p>Share your artwork, dimensions and intended use. We’ll review the requirement and recommend a suitable metal surface, print approach and finish.</p><ul><li>Single pieces and bulk enquiries</li><li>Artwork and logo-based printing</li><li>Industrial, commercial and decorative applications</li><li>Custom quotation before production</li></ul><a className="button light" href="#quote">Start your project <ArrowRight size={17}/></a></div></section>
    <section id="about" className="about section"><div><div className="eyebrow">THE METALORA APPROACH</div><h2>Designed with intent.<br/><em>Printed with precision.</em></h2></div><p>METALORA is a Coimbatore-based metal printing brand concept focused on helping businesses and individuals turn designs into distinctive metal products. Every project begins with understanding the surface, purpose, size and finish you need.</p></section>
    <section id="quote" className="quote-section"><div className="quote-intro"><div className="eyebrow">LET'S MAKE SOMETHING</div><h2>Tell us what<br/><em>you have in mind.</em></h2><p>Send your requirement. We’ll follow up to understand the material, dimensions, quantity and delivery expectations.</p><div className="contact-line"><MessageCircle/><span>WhatsApp quotation request</span></div><div className="contact-line"><MapPin/><span>Coimbatore, Tamil Nadu, India</span></div></div>
      <form className="quote-form" onSubmit={submit}><h3>Request a quotation</h3><p>Share a few details to get started.</p><div className="field-row"><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name"/></label><label>Phone number<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+91"/></label></div><label>What do you need?<select value={form.product} onChange={e=>setForm({...form,product:e.target.value})}>{products.map(p=><option key={p.title}>{p.title}</option>)}</select></label><label>Approx. size / quantity<input value={form.size} onChange={e=>setForm({...form,size:e.target.value})} placeholder="e.g. 10 plates, 150 × 100 mm"/></label><label>Project details<textarea rows={4} value={form.details} onChange={e=>setForm({...form,details:e.target.value})} placeholder="Metal type, design, finish, deadline..."/></label><label className="upload"> <UploadCloud/> <span>{fileName || "Choose artwork / reference file"}</span><input type="file" accept="image/*,.pdf" onChange={e=>setFileName(e.target.files?.[0]?.name || "")}/></label><button className="button primary submit" type="submit">Send enquiry on WhatsApp <ArrowRight size={17}/></button><small>Demo form: connect your actual business WhatsApp number before publishing.</small></form>
    </section>
    <footer id="contact"><div className="footer-brand"><div className="footer-name">METALORA</div><span>METAL PRINTING & DESIGN</span><p>Premium metal printing for ideas that deserve to last.</p></div><div><b>Explore</b><a href="#products">Products</a><a href="#services">Services</a><a href="#about">About us</a></div><div><b>Contact</b><span>Coimbatore, Tamil Nadu</span><a href="#quote">Request a quote</a><a href="mailto:hello@metalora.in"><Mail size={14}/> hello@metalora.in</a></div><div className="footer-bottom">© {new Date().getFullYear()} METALORA. Brand concept website. All rights reserved. <span>Designed for precision.</span></div></footer>
    <a className="whatsapp-float" href="https://wa.me/919000000000?text=Hello%20METALORA%2C%20I%20need%20a%20quotation." target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle/></a>
  </main>;
}
