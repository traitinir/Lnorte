import { useState } from "react";
import { ArrowUpRight, MessageCircleMore, Plus } from "lucide-react";
import { faqs } from "../../data/faqs";
import { waLink, waMessages } from "../../lib/whatsapp";
import { ActionLink } from "../ui/ActionLink";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="preguntas"
      className="section faq animations-paused"
      aria-labelledby="faq-title"
    >
      <div className="container faq__grid">
        <div className="faq__aside">
          <Reveal>
            <SectionHeading
              index="08"
              eyebrow="Preguntas frecuentes"
              title={<span id="faq-title">Antes de conectarte</span>}
              subtitle="Resolvemos las dudas más comunes sobre nuestros servicios, cobertura y planes."
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="faq__help">
              <div className="faq__help-icon" aria-hidden="true">
                <MessageCircleMore size={23} />
              </div>
              <span className="faq__help-label">¿Tienes otra pregunta?</span>
              <h3>Hablemos por WhatsApp.</h3>
              <p>
                Cuéntanos tu caso y consulta con nuestro equipo la disponibilidad para tu ubicación.
              </p>
              <ActionLink
                href={waLink(waMessages.general)}
                variant="secondary"
                leadingIcon={<WhatsAppIcon size={18} />}
                trailingIcon={<ArrowUpRight size={16} />}
                className="faq__help-cta"
              >
                Escribir a LNORTE
              </ActionLink>
            </div>
          </Reveal>
        </div>

        <div className="faq__list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={faq.question} delay={index * 0.035} amount={0.1}>
                <div className={`faq-item ${isOpen ? "is-open" : ""}`.trim()}>
                  <h3 className="faq-item__heading">
                    <button
                      type="button"
                      className="faq-item__button"
                      id={`faq-trigger-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                    >
                      <span className="faq-item__number" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="faq-item__question">{faq.question}</span>
                      <span className="faq-item__icon" aria-hidden="true">
                        <Plus size={18} />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${index}`}
                    aria-hidden={!isOpen}
                    className={`faq-item__panel ${isOpen ? "is-open" : ""}`.trim()}
                  >
                    <div className="faq-item__panel-inner">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
