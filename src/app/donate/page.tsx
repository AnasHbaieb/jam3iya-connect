'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CheckCircle2, HandHeart } from 'lucide-react';
import PageIntro from '@/app/components/ui/PageIntro';
import Reveal from '@/app/components/motion/Reveal';
import { Button } from '@/app/components/ui/Button';
import { PageSkeleton } from '@/app/components/ui/PageStates';

interface DonationProject {
  id: number;
  name: string;
}

export default function DonatePageWrapper() {
  return (
    <Suspense fallback={<PageSkeleton cards={1} />}>
      <DonatePage />
    </Suspense>
  );
}

function DonatePage() {
  const [success, setSuccess] = useState(false);
  const [projects, setProjects] = useState<DonationProject[]>([]);
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialProject = searchParams.get('project')?.trim() || '';
  const initialAmount = searchParams.get('amount') || '';

  const [selectedProject, setSelectedProject] = useState(initialProject);
  const [amount, setAmount] = useState(initialAmount);

  useEffect(() => {
    const project = searchParams.get('project')?.trim() || '';
    const amountParam = searchParams.get('amount') || '';
    setSelectedProject(project);
    setAmount(amountParam);
  }, [searchParams]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('/api/products');
        setProjects(response.ok ? await response.json() : []);
      } catch {
        setProjects([]);
      }
    };
    fetchProjects();
  }, []);

  const matchedProject = projects.find((p) => p.name.trim() === selectedProject.trim());

  useEffect(() => {
    if (projects.length === 0) return;
    if (!matchedProject && initialProject) {
      setSelectedProject('');
    }
  }, [matchedProject, initialProject, projects.length]);

  const redirectToLogin = () => {
    const params = new URLSearchParams();
    if (selectedProject) params.append('project', selectedProject);
    if (amount) params.append('amount', amount.toString());
    const redirectUrl = `/donate?${params.toString()}`;
    router.push(`/login?redirect=${encodeURIComponent(redirectUrl)}`);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/me');
      if (!response.ok) {
        redirectToLogin();
        return;
      }
    } catch {
      redirectToLogin();
      return;
    }

    setSuccess(true);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8 px-4 py-8 sm:px-6 sm:py-12" dir="rtl">
      <PageIntro
        eyebrow="مساهمتك تصنع الفرق"
        title="صفحة التبرع"
        description="شارك في الخير وكن سببًا في تغيير حياة شخص محتاج"
      />

      <Reveal>
      <div className="rounded-3xl border border-line bg-white p-6 shadow-soft ring-1 ring-gold-100 sm:p-10">
        {success ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-brand-50 px-6 py-10 text-center ring-1 ring-brand-200">
            <CheckCircle2 className="h-12 w-12 text-brand-600" />
            <h2 className="text-2xl font-bold text-brand-900">شكراً لك على تبرعك!</h2>
            <p className="text-sm text-muted">
              مساهمتك تتحول إلى أثر ملموس في حياة المستفيدين من مشاريع الجمعية.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="amount" className="form-label">
                المبلغ (د.ت)
              </label>
              <input
                id="amount"
                type="number"
                min={1}
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="form-input text-lg font-bold"
                placeholder="أدخل المبلغ"
              />
            </div>

            <div>
              <label htmlFor="project" className="form-label">
                المشروع
              </label>
              <select
                id="project"
                required
                value={matchedProject ? selectedProject : ''}
                onChange={(e) => setSelectedProject(e.target.value)}
                className="form-input"
              >
                <option value="">اختر المشروع</option>
                {projects.map((project) => (
                  <option key={project.id} value={project.name.trim()}>
                    {project.name.trim()}
                  </option>
                ))}
              </select>
            </div>

            <Button type="submit" size="lg" variant="gold" className="w-full">
              <HandHeart className="h-5 w-5" />
              تبرع الآن
            </Button>
          </form>
        )}
      </div>
      </Reveal>
    </div>
  );
}
