import { Mail, MapPin, Phone } from 'lucide-react';
import PublicContactForm from './PublicContactForm';
import PageIntro from '@/app/components/ui/PageIntro';
import GlowCard from '@/app/components/motion/GlowCard';
import Reveal from '@/app/components/motion/Reveal';
import { createMessage } from '@/actions/contactActions';

const CONTACT_CARDS = [
  {
    icon: MapPin,
    title: 'مقرنا',
    lines: ['طريق المهدية كم 6 نهج مكة المكرمة ساقية الدائر-صفاقس'],
  },
  {
    icon: Phone,
    title: 'ارقام الهاتف',
    lines: ['29214150 216+', '52778107 216+'],
  },
  {
    icon: Mail,
    title: 'حساب الالكتروني',
    lines: ['alkalimah.attaybah@gmail.com'],
  },
];

export default function Contact() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-12 lg:px-8" dir="rtl">
      <PageIntro
        eyebrow="تواصل معنا"
        title="اتصل بنا"
        description="يسعدنا تواصلك معنا للاستفسار عن مشاريعنا أو الانخراط في أنشطة الجمعية."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {CONTACT_CARDS.map(({ icon: Icon, title, lines }, index) => (
          <Reveal key={title} delay={index * 0.09} className="h-full">
            <GlowCard>
              <div className="p-6 text-center">
                <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-gold-200/70 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </span>
                <h2 className="mb-2 text-lg font-bold text-brand-900">{title}</h2>
                {lines.map((line) => (
                  <p key={line} className="text-sm leading-relaxed text-muted">
                    {line}
                  </p>
                ))}
              </div>
            </GlowCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="mx-auto max-w-xl">
        <div className="rounded-3xl border border-line bg-white p-6 shadow-soft ring-1 ring-gold-100 sm:p-8">
          <h2 className="mb-6 text-center text-2xl font-bold text-brand-900">تواصل معنا</h2>
          <PublicContactForm createMessageAction={createMessage} />
        </div>
      </Reveal>
    </div>
  );
}
