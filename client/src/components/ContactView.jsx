import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';

export default function ContactView({ config }) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    department: config.contact.departments[0].name,
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedInquiry, setSubmittedInquiry] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSubmitting(true);

    try {
      const response = await fetch(config.api.endpoints.contact, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrorMessage(data.error || 'Unable to send inquiry.');
      } else {
        setSubmittedInquiry(data.inquiry);
      }
    } catch {
      setErrorMessage('Network error while connecting to the curatorial desk.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
      <header className="p-6 sm:p-10 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] border-t-2 border-t-[#CA8A04] shadow-quest">
        <p className="font-display text-xs uppercase tracking-[0.12em] text-[#CA8A04]">
          Institutional Correspondence
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F5E6D3]">
          Contact Us
        </h1>
        <p className="mt-2 text-base text-[#BFA98A] max-w-2xl">
          {config.contact.intro}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Information */}
        <section
          id="contact-information"
          className="lg:col-span-5 space-y-6"
        >
          <div className="p-6 sm:p-8 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] space-y-5">
            <h2 className="font-display text-xl font-semibold text-[#F5E6D3]">
              Contact Information
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#CA8A04] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-display text-xs uppercase tracking-wider text-[#CA8A04]">
                    Museum Address
                  </p>
                  <p className="text-[#F5E6D3] mt-0.5">{config.brand.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#CA8A04] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-display text-xs uppercase tracking-wider text-[#CA8A04]">
                    Telephone Desk
                  </p>
                  <p className="font-mono-tabular text-[#F5E6D3] mt-0.5">{config.brand.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#CA8A04] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-display text-xs uppercase tracking-wider text-[#CA8A04]">
                    General Archive Email
                  </p>
                  <p className="text-[#F5E6D3] mt-0.5">{config.brand.email}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] space-y-4">
            <h3 className="font-display text-base font-semibold text-[#F5E6D3]">
              Department Desks
            </h3>
            <ul className="divide-y divide-[#3D2517]">
              {config.contact.departments.map((dept) => (
                <li key={dept.name} className="py-3 space-y-1">
                  <p className="font-display text-sm text-[#F5E6D3]">{dept.name}</p>
                  <p className="text-xs text-[#CA8A04]">{dept.email}</p>
                  <p className="font-mono-tabular text-xs text-[#BFA98A]">{dept.hours}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Inquiry Form */}
        <section className="lg:col-span-7 p-6 sm:p-8 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] border-t-2 border-t-[#CA8A04] shadow-quest-md space-y-6">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.12em] text-[#CA8A04]">
              Direct Dispatch
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#F5E6D3]">
              Send an Inquiry
            </h2>
          </div>

          {submittedInquiry ? (
            <div className="p-6 rounded-[4px] bg-[#22C55E]/10 border border-[#22C55E]/40 space-y-4">
              <div className="flex items-center gap-2 text-[#22C55E]">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="font-display text-sm font-semibold uppercase tracking-wider">
                  Inquiry Received
                </span>
              </div>
              <p className="text-sm text-[#F5E6D3] leading-relaxed">
                Thank you, {submittedInquiry.name}. Your correspondence to{' '}
                <span className="text-[#CA8A04]">{submittedInquiry.department}</span> has been recorded under reference{' '}
                <span className="font-mono-tabular font-semibold">{submittedInquiry.reference}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedInquiry(null);
                  setFormState((s) => ({ ...s, subject: '', message: '' }));
                }}
                className="px-5 py-2.5 border border-[#CA8A04] text-[#CA8A04] rounded-[4px] font-display text-xs uppercase tracking-wider hover:bg-[#CA8A04]/10 transition-colors cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contactName"
                    className="block text-sm font-medium text-[#F5E6D3] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contactName"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder="Marcus Aurelius"
                    className="w-full h-10 px-3 rounded-[4px] bg-[#1A0F0A] border border-[#5C3D2E] text-sm text-[#F5E6D3] placeholder:text-[#BFA98A]/60 hover:border-[#CA8A04] focus:outline-none focus:border-2 focus:border-[#CA8A04]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contactEmail"
                    className="block text-sm font-medium text-[#F5E6D3] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contactEmail"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    placeholder="marcus@example.org"
                    className="w-full h-10 px-3 rounded-[4px] bg-[#1A0F0A] border border-[#5C3D2E] text-sm text-[#F5E6D3] placeholder:text-[#BFA98A]/60 hover:border-[#CA8A04] focus:outline-none focus:border-2 focus:border-[#CA8A04]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="department"
                    className="block text-sm font-medium text-[#F5E6D3] mb-1.5"
                  >
                    Department
                  </label>
                  <select
                    id="department"
                    value={formState.department}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, department: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-[4px] bg-[#1A0F0A] border border-[#5C3D2E] text-sm text-[#F5E6D3] hover:border-[#CA8A04] focus:outline-none focus:border-2 focus:border-[#CA8A04]"
                  >
                    {config.contact.departments.map((dept) => (
                      <option key={dept.name} value={dept.name}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-[#F5E6D3] mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    required
                    value={formState.subject}
                    onChange={(e) => setFormState((s) => ({ ...s, subject: e.target.value }))}
                    placeholder="Archival Research Request"
                    className="w-full h-10 px-3 rounded-[4px] bg-[#1A0F0A] border border-[#5C3D2E] text-sm text-[#F5E6D3] placeholder:text-[#BFA98A]/60 hover:border-[#CA8A04] focus:outline-none focus:border-2 focus:border-[#CA8A04]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-[#F5E6D3] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                  placeholder="Share details of your study visit, exhibition question, or group tour..."
                  className="w-full p-3 rounded-[4px] bg-[#1A0F0A] border border-[#5C3D2E] text-sm text-[#F5E6D3] placeholder:text-[#BFA98A]/60 hover:border-[#CA8A04] focus:outline-none focus:border-2 focus:border-[#CA8A04]"
                />
              </div>

              {errorMessage ? (
                <p
                  role="alert"
                  className="p-3 rounded-[4px] bg-[#991B1B]/20 border border-[#991B1B] text-xs text-[#F5E6D3]"
                >
                  {errorMessage}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 bg-[#CA8A04] text-[#1A0F0A] border border-[#DAA520] rounded-[4px] font-display text-xs font-semibold uppercase tracking-wider shadow-quest-sm hover:bg-[#DAA520] disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                {submitting ? 'Sending Correspondence...' : 'Submit Inquiry'}
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
