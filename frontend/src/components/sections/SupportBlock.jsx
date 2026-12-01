import { COMPANY, CONTACT } from '@/lib/config/constants';
import { EXTERNAL_LINKS } from '@/lib/config/links';
import { card, cn, eyebrow } from '@/lib/styles';

const FAQS = [
  {
    q: 'How do I create my app?',
    a: 'Open the SETU app, tap "Create My App", enter your business name and upload your logo. Your app is ready in 2–5 minutes.',
  },
  {
    q: "I can't log in. What should I do?",
    a: 'Check your mobile number and OTP. If the problem continues, email or call our support team.',
  },
  {
    q: 'Is my data safe with SETU?',
    a: (
      <>
        Yes. Your business and personal information is used only to run your app and provide our services. We do not sell your
        data. For more details, please read our{' '}
        <a href={EXTERNAL_LINKS.privacyPolicy} target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-2 underline">
          Privacy Policy
        </a>
        .
      </>
    ),
  },
];

const row = 'flex flex-col gap-[2px]';
const label = 'text-[12px] text-sub-2 tracking-[0.04em]';
const anchor = 'text-gold hover:text-gold-2 break-words';

/** Plain, always-visible support details (no animation/toggle gating) so App Store
 * reviewers see them immediately. FAQ answers use native <details>. */
export default function SupportBlock() {
  return (
    <div id="support" className={cn(card, 'p-[32px] mobile:p-[20px]! border-line-2 scroll-mt-[90px]')}>
      <div className={eyebrow}>Support</div>
      <h2 className="font-display text-[30px] mobile:text-[24px] leading-[1.25] font-bold text-gold-2 mt-[8px] mb-[8px]">
        SETU App – Help &amp; Support
      </h2>
      <p className="text-[15px] text-sub leading-[1.7] m-0 mb-[22px] max-w-[760px]">
        Using the SETU app and need help? Have a question about your account, login, orders or payments? Contact our support team.
      </p>

      <div className="grid grid-cols-2 tablet:grid-cols-2 mobile:grid-cols-1 gap-[18px] text-[14.5px] text-ink">
        <div className={row}>
          <span className={label}>Support Email</span>
          <a href={`mailto:${CONTACT.supportEmail}`} className={anchor}>{CONTACT.supportEmail}</a>
        </div>
        <div className={row}>
          <span className={label}>Support Phone</span>
          <a href={CONTACT.phoneNumberTel} className={anchor}>{CONTACT.phoneNumberDisplay}</a>
        </div>
        <div className={row}>
          <span className={label}>WhatsApp</span>
          <a href={EXTERNAL_LINKS.whatsappDirect} className={anchor} target="_blank" rel="noopener noreferrer">+91 84472 47138</a>
        </div>
        <div className={row}>
          <span className={label}>Support Hours</span>
          <span>Monday – Saturday, 10:00 AM – 6:00 PM IST</span>
        </div>
        <div className={row}>
          <span className={label}>Company</span>
          <span>{COMPANY.name}</span>
        </div>
        <div className={row}>
          <span className={label}>Address</span>
          <span>{COMPANY.address}</span>
        </div>
      </div>

      <h3 className="font-display text-[20px] font-bold text-gold-2 mt-[28px] mb-[10px]">Frequently asked questions</h3>
      <div className="flex flex-col gap-[8px]">
        {FAQS.map((f) => (
          <details key={f.q} className="rounded-[12px] border border-line px-[16px] py-[12px] bg-[rgba(255,255,255,0.02)]">
            <summary className="cursor-pointer font-semibold text-[14.5px] text-ink">{f.q}</summary>
            <p className="text-[14px] text-sub leading-[1.7] m-0 mt-[8px]">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
