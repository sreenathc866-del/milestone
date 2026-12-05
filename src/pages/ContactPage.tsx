import { useState, FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { COMPANY } from '../data/siteData';

const AREAS_OF_INTEREST = [
  'Child Development',
  'Healthcare & Rehabilitation',
  'Senior Care',
  'Education',
  'Social Sector & CSR',
  'Institutional Development',
  'Other',
];

interface FormState {
  fullName: string;
  organisationName: string;
  email: string;
  phone: string;
  areaOfInterest: string;
  projectDescription: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  areaOfInterest?: string;
  projectDescription?: string;
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    organisationName: '',
    email: '',
    phone: '',
    areaOfInterest: '',
    projectDescription: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!form.areaOfInterest) {
      newErrors.areaOfInterest = 'Please select an area of interest.';
    }
    if (!form.projectDescription.trim()) {
      newErrors.projectDescription = 'Please provide a brief description of your project.';
    }
    return newErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    // INTEGRATION POINT: Connect this form submission to your backend API or email service
    // (e.g., fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })).
    setSubmitted(true);
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#063B3A] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-white/70 uppercase">
            Let&apos;s Build Together
          </p>
          <h1 className="mt-4 max-w-4xl text-3xl font-bold leading-tight text-white sm:text-5xl">
            Vision · Structure · Action · Impact · Sustainability
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            We welcome conversations with any organisation seeking to build, strengthen or transform
            an institution.
          </p>
        </div>
      </section>

      {/* Contact Details + Enquiry Form */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left: Institutional Profile Contact Table */}
            <div className="lg:col-span-5">
              <div className="bg-[#063B3A] p-8 text-white sm:p-10">
                <h2 className="text-xl font-bold text-white">Office &amp; Contact</h2>
                <p className="mt-2 text-sm text-white/75">{COMPANY.name}</p>

                <dl className="mt-8 divide-y divide-white/15 border-y border-white/15 text-sm">
                  <div className="py-4">
                    <dt className="text-xs font-semibold tracking-wider text-white/60 uppercase">
                      Office
                    </dt>
                    <dd className="mt-1 text-white">
                      {COMPANY.location} · {COMPANY.addressPlaceholder}
                    </dd>
                  </div>
                  <div className="py-4">
                    <dt className="text-xs font-semibold tracking-wider text-white/60 uppercase">
                      Contact
                    </dt>
                    <dd className="mt-1 text-white">Mithun Mathew · Johns Augustine</dd>
                  </div>
                  <div className="py-4">
                    <dt className="text-xs font-semibold tracking-wider text-white/60 uppercase">
                      Phone
                    </dt>
                    <dd className="mt-1 text-white/85">{COMPANY.phonePlaceholder}</dd>
                  </div>
                  <div className="py-4">
                    <dt className="text-xs font-semibold tracking-wider text-white/60 uppercase">
                      Email
                    </dt>
                    <dd className="mt-1 text-white/85">{COMPANY.emailPlaceholder}</dd>
                  </div>
                  <div className="py-4">
                    <dt className="text-xs font-semibold tracking-wider text-white/60 uppercase">
                      Web
                    </dt>
                    <dd className="mt-1 text-white/85">{COMPANY.websitePlaceholder}</dd>
                  </div>
                </dl>

                <div className="mt-8 bg-white p-5">
                  <img
                    src="/Milestones_Logo_PNG.png"
                    alt={COMPANY.name}
                    className="h-10 w-auto object-contain"
                  />
                  <p className="mt-3 text-xs font-semibold text-[#063B3A]">
                    {COMPANY.closingTagline}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Project Enquiry Form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="border border-[#2E6B34]/30 bg-[#F3F6F6] p-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#2E6B34]/15 text-[#2E6B34]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 text-2xl font-bold text-[#0F1E22]">Enquiry Received</h2>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#4A5D63]">
                    Thank you, {form.fullName}. Your enquiry regarding{' '}
                    <span className="font-semibold text-[#0F1E22]">{form.areaOfInterest}</span> has
                    been recorded. Our leadership team will review your project details and respond
                    shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        fullName: '',
                        organisationName: '',
                        email: '',
                        phone: '',
                        areaOfInterest: '',
                        projectDescription: '',
                      });
                    }}
                    className="mt-6 border border-[#063B3A] bg-white px-5 py-2.5 text-sm font-semibold text-[#063B3A] hover:bg-[#F3F6F6]"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="border border-[#DDE4E5] bg-white p-8 sm:p-10"
                >
                  <h2 className="text-2xl font-bold text-[#0F1E22]">Project Enquiry</h2>
                  <p className="mt-2 text-sm text-[#4A5D63]">
                    Share your institutional requirements and we will arrange an initial
                    consultation.
                  </p>

                  <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-medium text-[#0F1E22]"
                      >
                        Full Name <span className="text-[#C8232C]">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className="mt-2 block w-full border border-[#DDE4E5] px-4 py-3 text-sm text-[#0F1E22] focus:border-[#063B3A] focus:outline-none"
                        placeholder="Your full name"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-[#C8232C]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="organisationName"
                        className="block text-sm font-medium text-[#0F1E22]"
                      >
                        Organisation Name
                      </label>
                      <input
                        id="organisationName"
                        type="text"
                        value={form.organisationName}
                        onChange={(e) => setForm({ ...form, organisationName: e.target.value })}
                        className="mt-2 block w-full border border-[#DDE4E5] px-4 py-3 text-sm text-[#0F1E22] focus:border-[#063B3A] focus:outline-none"
                        placeholder="Trust, NGO, Hospital, Diocese, or CSR Foundation"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-[#0F1E22]">
                        Email Address <span className="text-[#C8232C]">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="mt-2 block w-full border border-[#DDE4E5] px-4 py-3 text-sm text-[#0F1E22] focus:border-[#063B3A] focus:outline-none"
                        placeholder="name@organisation.org"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#C8232C]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-[#0F1E22]">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="mt-2 block w-full border border-[#DDE4E5] px-4 py-3 text-sm text-[#0F1E22] focus:border-[#063B3A] focus:outline-none"
                        placeholder="+91 ..."
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="areaOfInterest"
                        className="block text-sm font-medium text-[#0F1E22]"
                      >
                        Area of Interest <span className="text-[#C8232C]">*</span>
                      </label>
                      <select
                        id="areaOfInterest"
                        value={form.areaOfInterest}
                        onChange={(e) => setForm({ ...form, areaOfInterest: e.target.value })}
                        className="mt-2 block w-full border border-[#DDE4E5] bg-white px-4 py-3 text-sm text-[#0F1E22] focus:border-[#063B3A] focus:outline-none"
                      >
                        <option value="">Select an area of interest</option>
                        {AREAS_OF_INTEREST.map((area) => (
                          <option key={area} value={area}>
                            {area}
                          </option>
                        ))}
                      </select>
                      {errors.areaOfInterest && (
                        <p className="mt-1.5 text-xs text-[#C8232C]">{errors.areaOfInterest}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="projectDescription"
                        className="block text-sm font-medium text-[#0F1E22]"
                      >
                        Project Description <span className="text-[#C8232C]">*</span>
                      </label>
                      <textarea
                        id="projectDescription"
                        rows={5}
                        value={form.projectDescription}
                        onChange={(e) => setForm({ ...form, projectDescription: e.target.value })}
                        className="mt-2 block w-full border border-[#DDE4E5] px-4 py-3 text-sm text-[#0F1E22] focus:border-[#063B3A] focus:outline-none"
                        placeholder="Briefly describe your institution, location, current stage, and how we can help."
                      />
                      {errors.projectDescription && (
                        <p className="mt-1.5 text-xs text-[#C8232C]">{errors.projectDescription}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-8">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center bg-[#063B3A] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#094E4D] sm:w-auto"
                    >
                      Submit Enquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
