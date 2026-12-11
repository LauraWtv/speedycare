import { useState } from "react";
import "./Contact.css";
import MapView from "../../components/MapView/MapView";

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSubmitting(true);
    setSubmitted(false);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mbgygove", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      const result = await response.json();

      if (response.ok) {
        setSubmitted(true);
        form.reset();
      } else {
        console.error("Formspree error:", result);

        setError(
          result.errors
            ?.map((e: { message: string }) => e.message)
            .join(", ") || "Er ging iets mis. Probeer het later opnieuw.",
        );
      }
    } catch (err) {
      console.error("Verzendfout:", err);

      setError("Er kon geen verbinding worden gemaakt. Probeer opnieuw.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="content contact-page">
      <div className="contact-layout">
        {/* Linkerkolom: contactgegevens en kaart */}
        <div className="contact-info">
          <div className="contact-card">
            <h3>E-mail</h3>
            <a href="mailto:Speedycarecontact@gmail.com">
              Speedycarecontact@gmail.com
            </a>
          </div>

          <div className="contact-card">
            <h3>Telefoon</h3>
            <a href="tel:+32493697964">+32 493 69 79 64</a>
          </div>

          <div className="contact-card map-card">
            <h3>Ons adres</h3>
            <p>Kapellestraat 29, 9890 Asper</p>
            <MapView />
          </div>
        </div>

        {/* Rechterkolom: contactformulier */}
        <div className="contact-form-card">
          <h2>Stuur ons een bericht</h2>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Naam *</label>
              <input type="text" id="name" name="name" required />
            </div>

            <div className="form-group">
              <label htmlFor="email">E-mail *</label>
              <input type="email" id="email" name="email" required />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Telefoon (optioneel)</label>
              <input type="tel" id="phone" name="phone" />
            </div>

            <div className="form-group">
              <label htmlFor="message">Bericht *</label>
              <textarea id="message" name="message" rows={5} required />
            </div>

            {/* spam security */}
            <input
              type="text"
              name="_gotcha"
              style={{ display: "none" }}
              tabIndex={-1}
              autoComplete="off"
            />

            <input
              type="hidden"
              name="_subject"
              value="Nieuw contactbericht - SpeedyCare"
            />

            {/* Security notification */}
            {submitted && (
              <div className="form-success" role="status">
                <span>✓</span>
                Je bericht werd succesvol verzonden!
              </div>
            )}

            {/* Error notification */}
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="contact-submit"
              disabled={submitting}
            >
              {submitting ? "Verzenden..." : "Verstuur bericht"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
