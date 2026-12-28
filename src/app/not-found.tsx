import { ButtonLink } from './components/ui/Button';
import PageIntro from './components/ui/PageIntro';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl space-y-8 px-4 py-16 text-center" dir="rtl">
      <PageIntro
        eyebrow="404"
        title="الصفحة غير موجودة"
        description="عذرًا، لم نتمكن من العثور على الصفحة التي تبحث عنها. قد تكون الصفحة تحت الإنشاء أو حدث خطأ ما."
      />
      <ButtonLink href="/" size="lg">
        العودة إلى الصفحة الرئيسية
      </ButtonLink>
    </div>
  );
}
