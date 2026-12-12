import type { Metadata } from "next";
import { CONTACT_CARDS } from "@/data/content";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact Commandery 1016 or Laux 881 | Joint Website",
  description:
    "Contact Commandery 1016 or Laux 881 directly, or send a general enquiry to the joint website team.",
  openGraph: {
    title: "Contact Commandery 1016 or Laux 881 | Joint Website",
    description:
      "Contact Commandery 1016 or Laux 881 directly, or send a general enquiry to the joint website team.",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        headingLines={[
          [{ text: "We’d love to" }, { text: "hear from you.", italic: true }],
        ]}
        lead="Enquiries about the Order, the work of either unit, charitable activities, public events, and membership are all welcome."
      />

      <section className="section">
        <div className="container">
          <div className="grid grid-3" data-stagger="120">
            {CONTACT_CARDS.map((card) => (
              <article className="contact-card" key={card.title} data-reveal="">
                <div className="contact-card-head">
                  <span className={`unit-badge ${card.badgeClass}`}>
                    {card.badgeLabel}
                  </span>
                  {card.emblemSrc && (
                    <img
                      className="contact-card-emblem"
                      src={card.emblemSrc}
                      alt={card.emblemAlt}
                      width={40}
                      height={40}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </div>
                <h3 className="h3">{card.title}</h3>
                <dl>
                  <div>
                    <dt>Email</dt>
                    <dd className="tbc">{card.email}</dd>
                  </div>
                  <div>
                    <dt>Telephone / WhatsApp</dt>
                    <dd className="tbc">{card.phone}</dd>
                  </div>
                  <div>
                    <dt>Address</dt>
                    <dd>
                      {card.addressPending ? (
                        <span className="tbc">{card.address}</span>
                      ) : (
                        card.address
                      )}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container split split--top">
          <div>
            <span className="eyebrow" data-reveal="">
              Send a Message
            </span>
            <h2 className="h2" data-reveal="">
              Not sure who to contact?
            </h2>
            <p className="lead" style={{ marginTop: 22 }} data-reveal="">
              Send us a message and the joint website team will route it to the
              right unit.
            </p>
          </div>
          <div className="form-card" data-reveal="">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
