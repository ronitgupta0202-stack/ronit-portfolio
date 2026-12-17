import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  ArrowRight,
  AlertCircle,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import SocialButton from './SocialButton';
import { personalInfo } from '../data/resumeData';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personalInfo.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);
    setErrorMessage('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSubmitStatus('error');
      setErrorMessage('Please fill in all required fields (Name, Email, and Message).');
      return;
    }

    if (!accessKey || accessKey.trim().length === 0) {
      setSubmitStatus('error');
      setErrorMessage('Web3Forms access key is missing from configuration.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          subject: formData.subject || `Portfolio Contact Message from ${formData.name}`,
          message: formData.message,
          to_email: 'roniitgupta0202@gmail.com'
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus('error');
        setErrorMessage(data.message || 'Failed to send message. Please try again.');
      }
    } catch {
      setSubmitStatus('error');
      setErrorMessage('Network error occurred. Please check your internet connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 md:py-28 bg-[#1B1F24] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 text-left">
          <div className="w-12 h-[3px] bg-[#075FE4] mb-5" />
          <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#9BA4B0] mb-2">
            Get In Touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight">
            Let&apos;s Work Together
          </h2>
          <p className="mt-3 text-[#9BA4B0] text-sm sm:text-base max-w-2xl">
            Open to Software Engineering, Applied AI, and Web Development internships or full-time opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5 w-full text-left">
            <div className="dev-card rounded-2xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-display text-xl font-bold text-white mb-1">
                  Contact Information
                </h3>
                <p className="text-xs sm:text-sm text-[#9BA4B0]">
                  Reach out directly via email, phone, or social profiles.
                </p>
              </div>

              <div className="space-y-3.5">
                {/* Email Item */}
                <div className="p-4 rounded-xl bg-[#1B1F24] border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 rounded-lg bg-[#232830] text-[#075FE4] shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase text-[#9BA4B0] block">Email</span>
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="text-xs sm:text-sm font-medium text-white hover:text-[#66A3FF] transition-colors truncate block"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-[#232830] hover:bg-[#2E3540] text-[#B4BCC6] hover:text-white transition-colors shrink-0 ml-2 cursor-pointer"
                    title="Copy Email"
                    aria-label="Copy email to clipboard"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone Item */}
                <div className="p-4 rounded-xl bg-[#1B1F24] border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 rounded-lg bg-[#232830] text-[#075FE4] shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase text-[#9BA4B0] block">Phone</span>
                      <a
                        href={`tel:${personalInfo.phone}`}
                        className="text-xs sm:text-sm font-medium text-white hover:text-[#66A3FF] transition-colors truncate block"
                      >
                        +91 {personalInfo.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyPhone}
                    className="p-2 rounded-lg bg-[#232830] hover:bg-[#2E3540] text-[#B4BCC6] hover:text-white transition-colors shrink-0 ml-2 cursor-pointer"
                    title="Copy Phone Number"
                    aria-label="Copy phone number to clipboard"
                  >
                    {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Location Item */}
                <div className="p-4 rounded-xl bg-[#1B1F24] border border-white/10 flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#232830] text-[#075FE4] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-[#9BA4B0] block">Location</span>
                    <span className="text-xs sm:text-sm font-medium text-white">
                      {personalInfo.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-3">
                <SocialButton
                  type="github"
                  url={personalInfo.githubUrl}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#1B1F24] hover:bg-[#2E3540] border border-white/10 text-white text-xs font-mono font-medium transition-colors"
                />
                <SocialButton
                  type="linkedin"
                  url={personalInfo.linkedinUrl}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#1B1F24] hover:bg-[#2E3540] border border-white/10 text-white text-xs font-mono font-medium transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Web3Forms Contact Form */}
          <div className="lg:col-span-7 w-full text-left">
            <form onSubmit={handleSubmit} className="dev-card rounded-2xl p-6 sm:p-8 space-y-5">
              <div>
                <h3 className="font-display text-xl font-bold text-white mb-1">
                  Send a Message
                </h3>
                <p className="text-xs sm:text-sm text-[#9BA4B0]">
                  Messages are forwarded straight to <span className="text-white font-mono">roniitgupta0202@gmail.com</span>.
                </p>
              </div>

              {submitStatus === 'success' && (
                <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-700/70 text-emerald-200 text-xs font-mono flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Message delivered successfully. I will get back to you shortly.</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-700/70 text-rose-200 text-xs font-mono flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#9BA4B0] mb-2">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full px-4 py-3 rounded-xl bg-[#1B1F24] border border-white/10 text-white text-sm placeholder:text-[#6B7482] focus:outline-none focus:border-[#075FE4] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#9BA4B0] mb-2">
                    Your Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. sarah@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#1B1F24] border border-white/10 text-white text-sm placeholder:text-[#6B7482] focus:outline-none focus:border-[#075FE4] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#9BA4B0] mb-2">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Software Engineering Internship Opportunity"
                  className="w-full px-4 py-3 rounded-xl bg-[#1B1F24] border border-white/10 text-white text-sm placeholder:text-[#6B7482] focus:outline-none focus:border-[#075FE4] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#9BA4B0] mb-2">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Type your message here..."
                  className="w-full px-4 py-3 rounded-xl bg-[#1B1F24] border border-white/10 text-white text-sm placeholder:text-[#6B7482] focus:outline-none focus:border-[#075FE4] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#075FE4] hover:bg-[#146EF5] text-white font-semibold text-sm transition-colors disabled:opacity-50 cursor-pointer shadow-lg shadow-[#075FE4]/20"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
