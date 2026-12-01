import { Clock, MessageCircle } from "lucide-react";
import type { ServiceData } from "./types.ts";
import { whatsappLink, SITE } from "../../config/siteConfig.ts";

/**
 * One slide. Everything a visitor needs is visible at once (no hover needed),
 * so it works the same on a phone as on a desktop. Pure CSS — no per-card JS state.
 */
export default function ServiceCard({ service, priority = false }: { service: ServiceData; priority?: boolean }) {
  const message = `Hi ${SITE.brand}! I'd like to book ${service.title} (from ${service.price}). Could you share the available slots?`;

  return (
    <article className="svc-card">
      <img
        className="svc-card-img"
        src={service.image}
        alt={`${service.title} at ${SITE.brand}`}
        width={600}
        height={900}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
      />
      <div className="svc-card-shade" />

      {service.badge && <span className="svc-card-badge">{service.badge}</span>}

      <div className="svc-card-body">
        <h3 className="svc-card-title">{service.title}</h3>
        <p className="svc-card-tagline">{service.tagline}</p>
        <p className="svc-card-desc">{service.description}</p>

        <ul className="svc-card-chips">
          {service.features.slice(0, 2).map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>

        <div className="svc-card-meta">
          <div className="svc-card-price">
            <span className="svc-card-from">from</span>
            <span className="svc-card-amount">{service.price}</span>
          </div>
          <span className="svc-card-time">
            <Clock size={13} aria-hidden="true" /> {service.duration}
          </span>
        </div>

        <a
          className="svc-card-cta"
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={16} aria-hidden="true" />
          Book on WhatsApp
        </a>
      </div>
    </article>
  );
}
