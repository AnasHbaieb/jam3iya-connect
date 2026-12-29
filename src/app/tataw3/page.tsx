'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, Check, HeartHandshake } from 'lucide-react';
import PageIntro from '@/app/components/ui/PageIntro';
import Reveal from '@/app/components/motion/Reveal';
import { Button } from '@/app/components/ui/Button';

const INTEREST_AREAS = [
  { value: 'activitiesCampaigns', label: 'الفعاليات والحملات' },
  { value: 'transportDelivery', label: 'النقل والتوصيل' },
  { value: 'mediaDocumentation', label: 'الإعلام والتوثيق' },
  { value: 'consultationsExchange', label: 'الاستشارات وتبادل الآراء' },
  { value: 'administrativeOfficeWork', label: 'العمل الإداري والمكتبي' },
  { value: 'supportFunding', label: 'الدعم والتمويل' },
  { value: 'fieldSurveys', label: 'المعاينات الميدانية' },
  { value: 'other', label: 'مجالات أخرى' },
];

const VolunteerFormPage = () => {
  const [fullName, setFullName] = useState('');
  const [ageCategory, setAgeCategory] = useState('');
  const [gender, setGender] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [educationLevel, setEducationLevel] = useState('');
  const [hasPreviousExperience, setHasPreviousExperience] = useState('no');
  const [previousExperience, setPreviousExperience] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [interestAreas, setInterestAreas] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleCheckboxChange = (value: string, checked: boolean) => {
    setInterestAreas((prev) =>
      checked ? [...prev, value] : prev.filter((area) => area !== value)
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setIsSubmitting(true);

    const formData = {
      fullName,
      ageCategory,
      gender,
      phone,
      email,
      educationLevel,
      previousExperience: hasPreviousExperience === 'yes' ? previousExperience : null,
      organizationName: hasPreviousExperience === 'yes' ? organizationName : null,
      interestAreas,
    };

    try {
      const res = await fetch('/api/volunteer-applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push('/');
      } else {
        const errorData = await res.json();
        setMessage(`فشل الإرسال: ${errorData.error || 'خطأ غير معروف'}`);
        setIsSubmitting(false);
      }
    } catch (error: unknown) {
      setMessage(
        `خطأ في الاتصال: ${error instanceof Error ? error.message : 'الرجاء المحاولة لاحقاً.'}`
      );
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6 sm:py-12" dir="rtl">
      <PageIntro
        eyebrow="انخرط معنا"
        title="استمارة تطوع"
        description="شارك بوقتك وخبرتك وساعد في تحسين حياة الأطفال والأسر في الجمعية الخيرية الكلمة الطيبة."
      />

      <Reveal>
        <form
          onSubmit={handleSubmit}
          className="space-y-8 overflow-hidden rounded-3xl border border-line bg-white p-6 shadow-soft ring-1 ring-gold-100 sm:p-10"
        >
          <div aria-hidden className="-mx-6 -mt-6 mb-8 h-1 bg-gradient-to-l from-brand-600 via-gold-300 to-gold-400 sm:-mx-10 sm:-mt-10" />
        <div className="space-y-5">
          <h2 className="flex items-center gap-2 border-b border-line pb-3 text-xl font-bold text-brand-900">
            <span className="h-6 w-1.5 rounded-full bg-gold-400" />
            المعلومات الشخصية
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className="form-label">
                الاسم واللقب:<span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="form-input"
                required
              />
            </div>

            <div>
              <label htmlFor="ageCategory" className="form-label">
                الفئة العمرية:<span className="text-red-600">*</span>
              </label>
              <select
                id="ageCategory"
                value={ageCategory}
                onChange={(e) => setAgeCategory(e.target.value)}
                className="form-input"
                required
              >
                <option value="">اختر فئة العمر</option>
                <option value="under16">دون 16 سنة</option>
                <option value="16-35">بين 16 و 35 سنة</option>
                <option value="over35">فوق 35 سنة</option>
              </select>
            </div>

            <div>
              <label htmlFor="phone" className="form-label">
                الهاتف:<span className="text-red-600">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="form-input"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="form-label">
                البريد الالكتروني:<span className="text-red-600">*</span>
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                required
              />
            </div>

            <div>
              <label htmlFor="educationLevel" className="form-label">
                المستوى الدراسي:<span className="text-red-600">*</span>
              </label>
              <select
                id="educationLevel"
                value={educationLevel}
                onChange={(e) => setEducationLevel(e.target.value)}
                className="form-input"
                required
              >
                <option value="">اختر مستوى التعليم</option>
                <option value="middle">دون الثانوي</option>
                <option value="secondary">ثانوي</option>
                <option value="university">جامعي</option>
                <option value="other">آخر</option>
              </select>
            </div>

            <fieldset className="space-y-2">
              <legend className="form-label">
                الجنس:<span className="text-red-600">*</span>
              </legend>
              <div className="flex flex-wrap gap-3 pt-1">
                {[
                  { value: 'male', label: 'ذكر' },
                  { value: 'female', label: 'أنثى' },
                ].map((option) => (
                  <label
                    key={option.value}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ring-1 transition ${
                      gender === option.value
                        ? 'bg-brand-700 text-white ring-brand-700'
                        : 'bg-cream text-brand-800 ring-line hover:bg-brand-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="gender"
                      value={option.value}
                      checked={gender === option.value}
                      onChange={(e) => setGender(e.target.value)}
                      required
                      className="sr-only"
                    />
                    {gender === option.value && <Check className="h-4 w-4" />}
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </div>

        <div className="space-y-5">
          <h2 className="flex items-center gap-2 border-b border-line pb-3 text-xl font-bold text-brand-900">
            <span className="h-6 w-1.5 rounded-full bg-gold-400" />
            الخبرات التطوعية والاهتمامات
          </h2>

          <fieldset className="space-y-2">
            <legend className="form-label">هل لديك خبرة سابقة في العمل التطوعي؟ (نعم/لا)</legend>
            <div className="flex flex-wrap gap-3 pt-1">
              {[
                { value: 'yes', label: 'نعم' },
                { value: 'no', label: 'لا' },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ring-1 transition ${
                    hasPreviousExperience === option.value
                      ? 'bg-brand-700 text-white ring-brand-700'
                      : 'bg-cream text-brand-800 ring-line hover:bg-brand-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="hasPreviousExperience"
                    value={option.value}
                    checked={hasPreviousExperience === option.value}
                    onChange={(e) => {
                      setHasPreviousExperience(e.target.value);
                      if (e.target.value === 'no') {
                        setPreviousExperience('');
                        setOrganizationName('');
                      }
                    }}
                    className="sr-only"
                  />
                  {hasPreviousExperience === option.value && <Check className="h-4 w-4" />}
                  {option.label}
                </label>
              ))}
            </div>
          </fieldset>

          {hasPreviousExperience === 'yes' && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="previousExperience" className="form-label">
                  إذا كانت الإجابة نعم نرجو منك تحديد طبيعة العمل التطوعي:
                </label>
                <textarea
                  id="previousExperience"
                  value={previousExperience}
                  onChange={(e) => setPreviousExperience(e.target.value)}
                  className="form-input min-h-24 resize-y"
                  rows={3}
                />
              </div>
              <div>
                <label htmlFor="organizationName" className="form-label">
                  اذكر الجمعية أو المنظمة التي نشطت معها:
                </label>
                <input
                  type="text"
                  id="organizationName"
                  value={organizationName}
                  onChange={(e) => setOrganizationName(e.target.value)}
                  className="form-input"
                />
              </div>
            </div>
          )}

          <fieldset className="space-y-3">
            <legend className="form-label">ما هي المجالات التي ترغب في التطوع فيها؟</legend>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {INTEREST_AREAS.map((area) => {
                const checked = interestAreas.includes(area.value);
                return (
                  <label
                    key={area.value}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold ring-1 transition ${
                      checked
                        ? 'bg-brand-50 text-brand-900 ring-brand-300'
                        : 'bg-cream text-ink ring-line hover:bg-brand-50/60'
                    }`}
                  >
                    <input
                      type="checkbox"
                      value={area.value}
                      checked={checked}
                      onChange={(e) => handleCheckboxChange(area.value, e.target.checked)}
                      className="h-4 w-4 shrink-0 accent-brand-600"
                    />
                    {area.label}
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>

        {message && (
          <div
            role="alert"
            className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700 ring-1 ring-red-200"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            {message}
          </div>
        )}

        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
          <HeartHandshake className="h-5 w-5" />
          {isSubmitting ? 'جار الإرسال...' : 'إرسال طلب التطوع'}
        </Button>
        </form>
      </Reveal>
    </div>
  );
};

export default VolunteerFormPage;
