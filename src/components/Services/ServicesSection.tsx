import { motion } from "framer-motion";
import ServicesSlider from "./ServicesSlider.tsx";
import ServiceCard from "./ServiceCard.tsx";
import type { ServiceData } from "./types.ts";
import { scrollToSection } from "../../utils/scrollToSection.ts";

// ── Service images ──────────────────────────────────────────
import imgBridalMakeup from "../../assets/services/BridalMakeup.webp";
import imgHairStyling from "../../assets/services/HairStyling.webp";
import imgHairColoring from "../../assets/services/HairColoring.webp";
import imgLuxuryFacial from "../../assets/services/LuxuryFacial.webp";
import imgSpaTheraphy from "../../assets/services/SpaTheraphy.webp";
import imgNailArt from "../../assets/services/NailArt.webp";
import imgSkinTreatment from "../../assets/services/SkinTreatment.webp";
import imgKeratinTreatment from "../../assets/services/KeratinTreatment.webp";
import imgAromaTheraphy from "../../assets/services/AromaTheraphy.webp";
import imgHairSpa from "../../assets/services/HairSpa.webp";

/* ─────────────────────────────────────────────
   Service data — real photos + gradient overlays
───────────────────────────────────────────── */
const SERVICES: ServiceData[] = [
  {
    id: 1,
    title: "Bridal Makeup",
    tagline: "Timeless Bridal Radiance",
    price: "₹8,500",
    duration: "3–4 hours",
    description: "A couture artistry experience sculpted around your unique beauty — from dramatic sunset eyes to the softest candlelit glow.",
    features: ["HD & Airbrush Finish", "Long-Wear Formulas", "Trial Session Included", "Bridal Consultation"],
    badge: "Most Booked",
    image: imgBridalMakeup,
  },
  {
    id: 2,
    title: "Hair Styling",
    tagline: "Editorial Hair Architecture",
    price: "₹1,800",
    duration: "1–2 hours",
    description: "From deconstructed waves to architectural updos — hair shaped with the precision of a couture runway.",
    features: ["Blowout & Texture", "Braid Artistry", "Heat Styling", "Finishing Serums"],
    badge: "Trending",
    image: imgHairStyling,
  },
  {
    id: 3,
    title: "Hair Coloring",
    tagline: "Chromatic Transformation",
    price: "₹3,500",
    duration: "2–5 hours",
    description: "Bespoke color narratives painted strand by strand — balayage, highlights, or full global color in rare couture tones.",
    features: ["Balayage & Highlights", "Root Touch-Up", "Toning & Gloss", "Ammonia-Free Options"],
    image: imgHairColoring,
  },
  {
    id: 4,
    title: "Luxury Facial",
    tagline: "Skin Haute Couture",
    price: "₹4,200",
    duration: "75–90 min",
    description: "A sensory journey through rare botanical actives and clinical-grade technology, leaving skin luminous beyond imagination.",
    features: ["Deep Cleanse & Exfoliation", "Serum Infusion", "Gold Leaf Mask", "Lymphatic Drainage"],
    badge: "Premium",
    image: imgLuxuryFacial,
  },
  {
    id: 5,
    title: "Spa Therapy",
    tagline: "Sanctuary of Serenity",
    price: "₹5,500",
    duration: "2–3 hours",
    description: "A holistic immersion — warm oil rituals, stone therapy, and botanical wraps that dissolve tension into pure euphoria.",
    features: ["Hot Stone Massage", "Aromatherapy Oils", "Body Scrub & Wrap", "Scalp Ritual"],
    image: imgSpaTheraphy,
  },
  {
    id: 6,
    title: "Nail Art",
    tagline: "Fingertip Masterpieces",
    price: "₹1,200",
    duration: "45–90 min",
    description: "Hand-painted micro-artistry — from minimalist French couture to baroque floral statements sealed in enduring gel.",
    features: ["Gel & Acrylic Extensions", "3D Embellishments", "Ombre & Chrome", "Cuticle Care"],
    badge: "New",
    image: imgNailArt,
  },
  {
    id: 7,
    title: "Skin Treatment",
    tagline: "Advanced Dermal Science",
    price: "₹3,800",
    duration: "60–90 min",
    description: "Clinical-grade skin correction fused with luxurious ritual — targeting hyperpigmentation, texture, and radiance.",
    features: ["Chemical Peel Options", "LED Phototherapy", "Hyaluronic Boosters", "Post-Care Protocol"],
    image: imgSkinTreatment,
  },
  {
    id: 8,
    title: "Keratin Treatment",
    tagline: "Silken Transformation",
    price: "₹6,500",
    duration: "3–4 hours",
    description: "Brazilian-grade keratin infusion that erases frizz, amplifies shine, and leaves hair impossibly silk-smooth for months.",
    features: ["Frizz Elimination", "Intense Shine Boost", "Formaldehyde-Free", "Longevity 3–5 Months"],
    image: imgKeratinTreatment,
  },
  {
    id: 9,
    title: "Aromatherapy",
    tagline: "Sensory Alchemy",
    price: "₹2,800",
    duration: "60 min",
    description: "Pure essential oil blends choreographed to your emotional state — calming, uplifting, or restoring with every breath.",
    features: ["Bespoke Oil Blending", "Full-Body Massage", "Chakra Balancing", "Take-Home Blend"],
    image: imgAromaTheraphy,
  },
  {
    id: 10,
    title: "Hair Spa",
    tagline: "Deep Restoration Ritual",
    price: "₹2,200",
    duration: "75 min",
    description: "A restorative sanctuary for damaged strands — protein repair, deep moisture infusion, and scalp detox in one ritual.",
    features: ["Protein Reconstruction", "Steam Therapy", "Scalp Exfoliation", "Shine Serum Finish"],
    image: imgHairSpa,
  },
];

/* ─────────────────────────────────────────────
   Section header — one gentle reveal, no libraries
───────────────────────────────────────────── */
function SectionHeader() {
  return (
    <motion.div
      className="svc-header"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="svc-rule" />
      <p className="svc-kicker">Our Services</p>
      <h2 id="services-heading" className="svc-h2">
        Beauty Experiences
        <span className="svc-h2-accent">Crafted For Perfection</span>
      </h2>
      <p className="svc-sub">
        Salon, spa and bridal treatments designed around you. Slide through, pick what you love,
        and book in one tap on WhatsApp.
      </p>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   Main export
───────────────────────────────────────────── */
export default function ServicesSection() {
  return (
    <section className="svc-section" aria-labelledby="services-heading">
      <SectionHeader />

      <div className="svc-wrap">
        <ServicesSlider label="Beauty services">
          {SERVICES.map((svc, i) => (
            <ServiceCard key={svc.id} service={svc} priority={i < 2} />
          ))}
        </ServicesSlider>

        <div className="svc-more">
          <button type="button" onClick={() => scrollToSection("pricing")}>
            See packages &amp; pricing
          </button>
        </div>
      </div>

      <style>{`
        .svc-section {
          position: relative; z-index: 1; overflow: hidden;
          padding-bottom: clamp(64px, 8vw, 110px);
          /* static atmosphere: two soft glows painted by the background itself, zero animation */
          background:
            radial-gradient(ellipse 60% 40% at 90% 0%,  rgba(231,84,128,.13), transparent 70%),
            radial-gradient(ellipse 55% 40% at 5% 100%, rgba(212,175,55,.09), transparent 70%),
            linear-gradient(175deg, #0c0810 0%, #180c14 40%, #130b10 70%, #0a0810 100%);
        }

        /* header */
        .svc-header { max-width: 1300px; margin: 0 auto; padding: clamp(72px,9vw,128px) clamp(1.25rem,5vw,4rem) clamp(2rem,4vw,3.5rem); }
        .svc-rule { height: 1px; margin-bottom: 2.5rem; background: linear-gradient(90deg, transparent, rgba(231,84,128,.5), rgba(212,175,55,.4), transparent); }
        .svc-kicker { font-family: 'Montserrat', sans-serif; font-weight: 300; font-size: .72rem; letter-spacing: .3em; text-transform: uppercase; color: rgba(212,175,185,.7); margin-bottom: 1.2rem; }
        .svc-h2 { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(2.2rem, 5vw, 4rem); line-height: 1.05; color: #FDF6F0; letter-spacing: -.01em; margin-bottom: 1.4rem; }
        .svc-h2-accent { display: block; font-style: italic; font-weight: 400; background: linear-gradient(135deg, #E8889E 0%, #D4AFB9 45%, #D4AF37 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; padding-bottom: .1em; }
        .svc-sub { font-family: 'Jost', sans-serif; font-weight: 300; font-size: clamp(.95rem, 1.4vw, 1.05rem); line-height: 1.8; color: rgba(253,246,240,.62); max-width: 540px; }

        .svc-wrap { max-width: 1300px; margin: 0 auto; padding: 0 clamp(1.25rem,5vw,4rem); }

        /* slide card */
        .svc-card {
          position: relative; overflow: hidden; isolation: isolate;
          height: clamp(560px, 152vw, 610px);
          border-radius: 26px;
          background: #1a0d14;
          border: 1px solid rgba(212,175,185,.14);
          box-shadow: 0 18px 50px rgba(0,0,0,.45);
        }
        @media (min-width: 640px) { .svc-card { height: 600px; } }

        .svc-card-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center top; transition: transform .9s cubic-bezier(.22,1,.36,1); z-index: -2; pointer-events: none; }
        @media (hover: hover) { .svc-card:hover .svc-card-img { transform: scale(1.05); } }
        .svc-card-shade { position: absolute; inset: 0; z-index: -1; background: linear-gradient(180deg, rgba(12,5,10,0) 0%, rgba(12,5,10,.05) 34%, rgba(12,5,10,.86) 62%, rgba(10,4,8,.97) 100%); }

        .svc-card-badge { position: absolute; top: 18px; left: 18px; font-family: 'Jost', sans-serif; font-weight: 500; font-size: .72rem; letter-spacing: .06em; color: #1b0d14; background: linear-gradient(135deg, #E8889E, #D4AF37); padding: 6px 14px; border-radius: 99px; }

        .svc-card-body { position: absolute; left: 0; right: 0; bottom: 0; padding: 0 22px 22px; display: flex; flex-direction: column; }
        .svc-card-title { font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: clamp(1.8rem, 2.6vw, 2.15rem); line-height: 1.05; color: #FDF6F0; margin-bottom: 4px; }
        .svc-card-tagline { font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 1.05rem; color: #E8A5B5; margin-bottom: 10px; }
        .svc-card-desc { font-family: 'Jost', sans-serif; font-weight: 300; font-size: .9rem; line-height: 1.6; color: rgba(253,246,240,.78); margin-bottom: 14px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; min-height: calc(2 * 1.6em); }

        .svc-card-chips { list-style: none; padding: 0; margin: 0 0 16px; display: flex; flex-wrap: wrap; gap: 6px; }
        .svc-card-chips li { font-family: 'Jost', sans-serif; font-size: .74rem; color: rgba(253,246,240,.85); padding: 4px 11px; border-radius: 99px; background: rgba(253,246,240,.08); border: 1px solid rgba(212,175,185,.2); }

        .svc-card-meta { display: flex; align-items: baseline; justify-content: space-between; padding-top: 14px; margin-bottom: 14px; border-top: 1px solid rgba(212,175,185,.18); }
        .svc-card-price { display: flex; align-items: baseline; gap: 7px; }
        .svc-card-from { font-family: 'Jost', sans-serif; font-size: .78rem; color: rgba(253,246,240,.6); }
        .svc-card-amount { font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 1.7rem; color: #E8C45A; line-height: 1; }
        .svc-card-time { display: inline-flex; align-items: center; gap: 6px; font-family: 'Jost', sans-serif; font-size: .8rem; color: rgba(253,246,240,.7); }

        .svc-card-cta { display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; border-radius: 14px; text-decoration: none; font-family: 'Jost', sans-serif; font-weight: 500; font-size: .92rem; letter-spacing: .02em; color: #fff; background: linear-gradient(135deg, #E75480, #C93D6B); box-shadow: 0 8px 24px rgba(231,84,128,.32); transition: transform .25s, box-shadow .25s; }
        @media (hover: hover) { .svc-card-cta:hover { transform: translateY(-2px); box-shadow: 0 12px 30px rgba(231,84,128,.45); } }
        .svc-card-cta:focus-visible { outline: 2px solid #D4AF37; outline-offset: 3px; }

        .svc-more { display: flex; justify-content: center; margin-top: 30px; }
        .svc-more button { font-family: 'Jost', sans-serif; font-size: .9rem; color: rgba(253,246,240,.8); background: none; border: 0; border-bottom: 1px solid rgba(212,175,55,.5); padding: 4px 2px; cursor: pointer; transition: color .25s, border-color .25s; }
        .svc-more button:hover { color: #E8C45A; border-color: #E8C45A; }
        .svc-more button:focus-visible { outline: 2px solid #E75480; outline-offset: 4px; }
      `}</style>
    </section>
  );
}
