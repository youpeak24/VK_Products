import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { SeoHead } from '@/components/common/SeoHead';
import { PageHeroBanner } from '@/components/common/PageHeroBanner';
import { GoldHairline } from '@/components/animations/MotionPrimitives';
import { DisclaimerNotice } from '@/components/common/DisclaimerNotice';
import {
  getActiveSocialLinks,
  hasConfiguredContactDetails,
  siteConfig,
} from '@/config/siteConfig';
import { collectionProducts, featuredProduct } from '@/data/products';

const initialForm = {
  fullName: '',
  phone: '',
  email: '',
  subject: '',
  selectedPack: '',
  message: '',
  consent: false,
};

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(() => ({
    ...initialForm,
    selectedPack: searchParams.get('pack') || '',
  }));
  const [errors, setErrors] = useState({});
  const [preparedEnquiry, setPreparedEnquiry] = useState(null);
  const [copied, setCopied] = useState(false);

  const hasContactDetails = hasConfiguredContactDetails();
  const socialLinks = getActiveSocialLinks();

  useEffect(() => {
    const paramPack = searchParams.get('pack');
    if (paramPack) {
      setForm((prev) => ({ ...prev, selectedPack: paramPack }));
    }
  }, [searchParams]);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (!form.phone.trim() || digitsOnly.length < 7) {
      next.phone = 'Please enter a valid contact phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please specify a brief enquiry subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message =
        'Please share your product or general enquiry message (at least 10 characters).';
    }
    if (!form.consent) {
      next.consent =
        'Please confirm that you understand this enquiry is handled in accordance with our Privacy Policy.';
    }
    return next;
  };

  const handleChange = (field) => (e) => {
    const value = field === 'consent' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const buildFormattedMessage = (data) => {
    return [
      `VK Products — General Product Enquiry`,
      `Full Name: ${data.fullName.trim()}`,
      `Phone: ${data.phone.trim()}`,
      `Email: ${data.email.trim()}`,
      `Subject: ${data.subject.trim()}`,
      data.selectedPack ? `Selected Product: ${data.selectedPack}` : 'Selected Product: General / Not Specified',
      `Message:`,
      data.message.trim(),
    ].join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedEnquiry(null);
      return;
    }

    const formattedText = buildFormattedMessage(form);
    setPreparedEnquiry({
      subject: `[VK Products Enquiry] ${form.subject.trim()}`,
      body: formattedText,
    });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedEnquiry) return;
    try {
      await navigator.clipboard.writeText(preparedEnquiry.body);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoUrl =
    preparedEnquiry && siteConfig.contact.email
      ? `mailto:${encodeURIComponent(siteConfig.contact.email)}?subject=${encodeURIComponent(
          preparedEnquiry.subject
        )}&body=${encodeURIComponent(preparedEnquiry.body)}`
      : null;

  const whatsappUrl =
    preparedEnquiry && siteConfig.contact.whatsappNumber
      ? `https://wa.me/${siteConfig.contact.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
          preparedEnquiry.body
        )}`
      : null;

  return (
    <>
      <SeoHead
        title="Contact VK Products"
        description="Connect with VK Products for corporate enquiries and general product information about our herbal lehyam, purses, belts and cosmetics."
        canonicalPath="/contact"
      />

      <PageHeroBanner
        eyebrow="Corporate Enquiries"
        title="Contact VK Products"
        subtitle="Informational & General Enquiry Desk"
        description="Reach out for verified product documentation, or for general information about any of our products."
      />

      <section
        id="enquiry-form"
        className="bg-[#FFFFFF] text-[#17332B] py-16 md:py-24 scroll-mt-24"
      >
        <div className="vk-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Confirmed Contact Details */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="eyebrow-gold">Parent Company</p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#0B6E50]">
                  {siteConfig.contact.companyName}
                </h2>
                <GoldHairline leftAligned className="my-5 w-32" />
                <p className="text-sm sm:text-base leading-relaxed text-[#17332B]/80">
                  We welcome informational enquiries about VK Products and any product shown on this website.
                </p>
              </div>

              {hasContactDetails ? (
                <div className="space-y-4 border border-[#3CC9A3]/35 bg-[#F0FAF8]/70 p-6 sm:p-7 rounded-3xl">
                  {siteConfig.contact.officeAddress && (
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs text-accent font-semibold">
                          Office Address
                        </p>
                        <p className="mt-1 text-sm text-[#0B6E50]">
                          {siteConfig.contact.officeAddress}
                        </p>
                      </div>
                    </div>
                  )}

                  {siteConfig.contact.phone && (
                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs text-accent font-semibold">
                          Phone
                        </p>
                        <a
                          href={`tel:${siteConfig.contact.phone}`}
                          className="mt-1 block text-sm text-[#0B6E50] hover:text-accent"
                        >
                          {siteConfig.contact.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {siteConfig.contact.whatsappNumber && (
                    <div className="flex items-start gap-3">
                      <MessageSquare className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs text-accent font-semibold">
                          WhatsApp
                        </p>
                        <a
                          href={`https://wa.me/${siteConfig.contact.whatsappNumber.replace(/\D/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#0B6E50] hover:text-accent"
                        >
                          <span>{siteConfig.contact.whatsappNumber}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  )}

                  {siteConfig.contact.email && (
                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs text-accent font-semibold">
                          Email
                        </p>
                        <a
                          href={`mailto:${siteConfig.contact.email}`}
                          className="mt-1 block text-sm text-[#0B6E50] hover:text-accent break-all"
                        >
                          {siteConfig.contact.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {siteConfig.contact.businessHours && (
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs text-accent font-semibold">
                          Business Hours
                        </p>
                        <p className="mt-1 text-sm text-[#0B6E50]">
                          {siteConfig.contact.businessHours}
                        </p>
                      </div>
                    </div>
                  )}

                  {siteConfig.contact.googleMapsUrl && (
                    <div className="pt-2">
                      <a
                        href={siteConfig.contact.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B6E50] hover:text-accent"
                      >
                        <span>Open Google Maps Location</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <div className="border border-[#3CC9A3]/35 bg-[#F0FAF8]/70 p-6 space-y-2.5 text-sm leading-relaxed text-[#17332B]/80 rounded-3xl">
                  <p className="text-xs text-accent font-semibold">
                    Official Contact Channels
                  </p>
                  <p>
                    Verified direct phone, email, office address, and map details will
                    appear here once published in the site configuration by VK Products.
                  </p>
                  <p>
                    You may prepare and validate your structured product enquiry using the
                    form alongside.
                  </p>
                </div>
              )}

              {siteConfig.contact.googleMapsEmbedUrl && (
                <div className="border border-[#3CC9A3]/35 overflow-hidden aspect-[16/10] rounded-3xl">
                  <iframe
                    title="VK Products Office Location"
                    src={siteConfig.contact.googleMapsEmbedUrl}
                    loading="lazy"
                    className="h-full w-full border-0"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              )}

              {socialLinks.length > 0 && (
                <div className="space-y-3">
                  <p className="text-xs text-accent font-semibold">
                    Official Social Pages
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.platform}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 border border-[#0B6E50]/25 text-xs text-[#0B6E50] hover:border-[#3CC9A3] hover:text-accent transition-colors rounded-full"
                      >
                        {social.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <DisclaimerNotice />
            </div>

            {/* Right Column: Validated Client-Side Enquiry Builder */}
            <div className="lg:col-span-7">
              <div className="border border-[#3CC9A3]/40 bg-[#FFFFFF] p-7 sm:p-10 shadow-[0_24px_60px_-24px_rgba(7,80,60,0.14)] rounded-3xl">
                <p className="eyebrow-gold">General Product Enquiry</p>
                <h2 className="mt-2 font-display text-3xl text-[#0B6E50]">
                  Prepare Your Enquiry
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-[#17332B]/70">
                  Please share general product questions only. Do not enter private
                  medical histories or sensitive personal health records.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold text-[#0B6E50] mb-2"
                      >
                        Full Name <span className="text-accent">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={form.fullName}
                        onChange={handleChange('fullName')}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-err' : undefined}
                        placeholder="Your full name"
                        className="w-full border border-[#0B6E50]/25 bg-[#FFFFFF]/50 px-4 py-3 text-sm text-[#17332B] focus:border-[#3CC9A3] focus:bg-[#FFFFFF] rounded-xl"
                      />
                      {errors.fullName && (
                        <p id="fullName-err" className="mt-1.5 text-xs text-[#9E2A2B]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold text-[#0B6E50] mb-2"
                      >
                        Phone Number <span className="text-accent">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={handleChange('phone')}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-err' : undefined}
                        placeholder="Your telephone or mobile number"
                        className="w-full border border-[#0B6E50]/25 bg-[#FFFFFF]/50 px-4 py-3 text-sm text-[#17332B] focus:border-[#3CC9A3] focus:bg-[#FFFFFF] rounded-xl"
                      />
                      {errors.phone && (
                        <p id="phone-err" className="mt-1.5 text-xs text-[#9E2A2B]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-[#0B6E50] mb-2"
                      >
                        Email Address <span className="text-accent">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-err' : undefined}
                        placeholder="name@example.com"
                        className="w-full border border-[#0B6E50]/25 bg-[#FFFFFF]/50 px-4 py-3 text-sm text-[#17332B] focus:border-[#3CC9A3] focus:bg-[#FFFFFF] rounded-xl"
                      />
                      {errors.email && (
                        <p id="email-err" className="mt-1.5 text-xs text-[#9E2A2B]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Optional Selected Product */}
                    <div>
                      <label
                        htmlFor="selectedPack"
                        className="block text-xs font-semibold text-[#0B6E50] mb-2"
                      >
                        Product (Optional)
                      </label>
                      <select
                        id="selectedPack"
                        name="selectedPack"
                        value={form.selectedPack}
                        onChange={handleChange('selectedPack')}
                        className="w-full border border-[#0B6E50]/25 bg-[#FFFFFF]/50 px-4 py-3 text-sm text-[#17332B] focus:border-[#3CC9A3] focus:bg-[#FFFFFF] rounded-xl"
                      >
                        <option value="">General Enquiry (No Specific Product)</option>
                        {collectionProducts.map((item) => (
                          <option key={item.id} value={item.name}>
                            {item.name}
                          </option>
                        ))}
                        {featuredProduct.packs.map((pack) => {
                          const label = `${pack.name} (${pack.weight})`;
                          return (
                            <option key={pack.id} value={label}>
                              NAVJEEVAN — {label}
                            </option>
                          );
                        })}
                      </select>
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-xs font-semibold text-[#0B6E50] mb-2"
                    >
                      Enquiry Subject <span className="text-accent">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange('subject')}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'subject-err' : undefined}
                      placeholder="e.g., Product documentation request"
                      className="w-full border border-[#0B6E50]/25 bg-[#FFFFFF]/50 px-4 py-3 text-sm text-[#17332B] focus:border-[#3CC9A3] focus:bg-[#FFFFFF] rounded-xl"
                    />
                    {errors.subject && (
                      <p id="subject-err" className="mt-1.5 text-xs text-[#9E2A2B]">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold text-[#0B6E50] mb-2"
                    >
                      Message <span className="text-accent">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-err' : undefined}
                      placeholder="Write your general product or corporate enquiry..."
                      className="w-full border border-[#0B6E50]/25 bg-[#FFFFFF]/50 px-4 py-3 text-sm text-[#17332B] focus:border-[#3CC9A3] focus:bg-[#FFFFFF] rounded-xl"
                    />
                    {errors.message && (
                      <p id="message-err" className="mt-1.5 text-xs text-[#9E2A2B]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Privacy Consent */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.consent}
                        onChange={handleChange('consent')}
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={errors.consent ? 'consent-err' : undefined}
                        className="mt-1 h-4 w-4 accent-[#0B6E50]"
                      />
                      <span className="text-xs leading-relaxed text-[#17332B]/80">
                        I confirm that I am submitting a general enquiry without
                        sensitive personal medical information, and I agree to the{' '}
                        <Link
                          to="/privacy-policy"
                          className="underline text-[#0B6E50] hover:text-accent"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>
                    {errors.consent && (
                      <p id="consent-err" className="mt-1.5 text-xs text-[#9E2A2B]">
                        {errors.consent}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#0B6E50] text-[#FFFFFF] px-8 py-4 text-sm font-semibold hover:bg-[#1560AE] transition-colors rounded-full"
                  >
                    <Send className="h-4 w-4" />
                    <span>Prepare My Enquiry</span>
                  </button>
                </form>

                {/* Honest client-side summary (No false "submitted to backend" claim) */}
                {preparedEnquiry && (
                  <div
                    role="status"
                    className="mt-8 border border-[#3CC9A3] bg-[#FFFFFF] p-6 space-y-4 rounded-3xl"
                  >
                    <p className="text-xs text-accent font-semibold">
                      Your Enquiry Is Ready
                    </p>
                    <p className="text-sm leading-relaxed text-[#17332B]/85">
                      {mailtoUrl || whatsappUrl
                        ? 'Your enquiry has been formatted below. Choose a configured communication channel below to send your enquiry directly from your device:'
                        : 'This website is a showcase and cannot send messages by itself. Nothing has been sent. Please copy your enquiry below and use it once our contact details are published.'}
                    </p>

                    <pre className="whitespace-pre-wrap text-xs bg-[#F0FAF8] border border-[#0B6E50]/15 p-4 text-[#17332B] font-sans leading-relaxed rounded-3xl">
                      {preparedEnquiry.body}
                    </pre>

                    <div className="flex flex-wrap gap-3 pt-1">
                      {mailtoUrl && (
                        <a
                          href={mailtoUrl}
                          className="inline-flex items-center gap-2 bg-[#0B6E50] text-[#FFFFFF] px-5 py-3 text-sm font-semibold hover:bg-[#1560AE] transition-colors rounded-full"
                        >
                          <Mail className="h-4 w-4" />
                          <span>Send via Email Client</span>
                        </a>
                      )}
                      {whatsappUrl && (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-[#1F7A5A] text-[#FFFFFF] px-5 py-3 text-sm font-semibold hover:bg-[#0B6E50] transition-colors rounded-full"
                        >
                          <MessageSquare className="h-4 w-4" />
                          <span>Send via WhatsApp</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-2 border border-[#0B6E50]/30 text-[#0B6E50] px-5 py-3 text-sm font-semibold hover:border-[#3CC9A3] transition-colors rounded-full"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4 text-[#1F7A5A]" />
                            <span>Copied to Clipboard</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            <span>Copy Formatted Enquiry</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
