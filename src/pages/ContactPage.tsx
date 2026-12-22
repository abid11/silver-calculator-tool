import { FormEvent, useState } from 'react';
import { Mail } from 'lucide-react';

export function ContactPage() {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleOpenMailto = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Silver Calculator Inquiry from ${name.trim() || 'Visitor'}`
    );
    const mailBody = encodeURIComponent(
      `${name.trim() ? `Name: ${name.trim()}\n\n` : ''}${message.trim()}`
    );
    window.location.href = `mailto:m.huzaifa1abid@gmail.com?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8">
      <section className="space-y-3 border-b border-[#22304A] pb-6">
        <p className="text-xs font-semibold text-[#94A3B8]">Contact</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
          Contact Silver Calculator
        </h1>
        <p className="text-base text-[#CBD5E1] leading-relaxed">
          Report a formula question, suggest a silver hallmark guide, or send general feedback directly by email.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-5 rounded-lg border border-[#22304A] bg-[#111A2C] p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">Direct Email</h2>
            <p className="text-sm text-[#94A3B8]">
              Because this app has no backend server, all messages are sent directly through your email client.
            </p>
          </div>
          <a
            href="mailto:m.huzaifa1abid@gmail.com"
            className="inline-flex items-center gap-2 text-sm font-mono-num font-semibold text-[#F8FAFC] hover:text-[#CBD5E1] underline underline-offset-4 break-all"
          >
            <Mail size={16} className="shrink-0 text-[#94A3B8]" />
            <span>m.huzaifa1abid@gmail.com</span>
          </a>
        </div>

        <form
          onSubmit={handleOpenMailto}
          className="md:col-span-7 rounded-lg border border-[#22304A] bg-[#111A2C] p-6 space-y-4"
        >
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            Compose Email Draft
          </h2>
          <div className="space-y-1.5">
            <label htmlFor="contact-name" className="block text-xs font-medium text-[#CBD5E1]">
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Optional"
              className="w-full px-3.5 py-2.5 text-sm bg-[#080E1A] border border-[#22304A] focus:border-[#CBD5E1] focus:outline-none rounded-md text-[#F8FAFC] placeholder:text-[#64748B]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-subject" className="block text-xs font-medium text-[#CBD5E1]">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Feedback or question"
              className="w-full px-3.5 py-2.5 text-sm bg-[#080E1A] border border-[#22304A] focus:border-[#CBD5E1] focus:outline-none rounded-md text-[#F8FAFC] placeholder:text-[#64748B]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="block text-xs font-medium text-[#CBD5E1]">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your question or feedback..."
              className="w-full px-3.5 py-2.5 text-sm bg-[#080E1A] border border-[#22304A] focus:border-[#CBD5E1] focus:outline-none rounded-md text-[#F8FAFC] placeholder:text-[#64748B]"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 text-sm font-semibold text-[#080E1A] bg-[#CBD5E1] hover:bg-[#F8FAFC] rounded-md transition-colors cursor-pointer"
          >
            Open in Email App
          </button>
        </form>
      </div>
    </div>
  );
}
