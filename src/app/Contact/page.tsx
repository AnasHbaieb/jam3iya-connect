import { Mail, MapPin, Phone } from 'lucide-react';
import PublicContactForm from './PublicContactForm';
import PageIntro from '@/app/components/ui/PageIntro';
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
        {CONTACT_CARDS.map(({ icon: Icon, title, lines }) => (
          <div
            key={title}
            className="group rounded-2xl border border-line bg-white p-6 text-center shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
          >
            <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-transform duration-200 group-hover:scale-105">
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="mb-2 text-lg font-bold text-brand-900">{title}</h3>
            {lines.map((line) => (
              <p key={line} className="text-sm leading-relaxed text-muted">
                {line}
              </p>
            ))}
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-xl rounded-3xl border border-line bg-white p-6 shadow-soft sm:p-8">
        <h2 className="mb-6 text-center text-2xl font-bold text-brand-900">تواصل معنا</h2>
        <PublicContactForm createMessageAction={createMessage} />
      </div>
    </div>
  );
}
