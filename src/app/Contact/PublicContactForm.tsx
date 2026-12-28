'use client';

import { useRef, useState, useTransition } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { Button } from '@/app/components/ui/Button';

interface PublicContactFormProps {
  createMessageAction: (formData: FormData) => Promise<{ success?: boolean; error?: string }>;
}

export default function PublicContactForm({ createMessageAction }: PublicContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setMessage(null);

    startTransition(async () => {
      const result = await createMessageAction(formData);
      if (result.success) {
        setMessage({ text: 'تم إرسال رسالتك بنجاح! شكرًا لتواصلك معنا.', type: 'success' });
        formRef.current?.reset();
      } else if (result.error) {
        setMessage({ text: result.error, type: 'error' });
      }
    });
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
      {message && (
        <div
          role="status"
          className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold ${
            message.type === 'success'
              ? 'bg-brand-50 text-brand-700 ring-1 ring-brand-200'
              : 'bg-red-50 text-red-700 ring-1 ring-red-200'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          {message.text}
        </div>
      )}

      <div>
        <label htmlFor="name" className="form-label">
          الاسم
        </label>
        <input
          id="name"
          type="text"
          name="name"
          required
          disabled={isPending}
          className="form-input"
          placeholder="ادخل اسمك"
        />
      </div>

      <div>
        <label htmlFor="email" className="form-label">
          البريد الالكتروني
        </label>
        <input
          id="email"
          type="email"
          name="email"
          required
          disabled={isPending}
          className="form-input"
          placeholder="ادخل البريد الالكتروني"
        />
      </div>

      <div>
        <label htmlFor="message" className="form-label">
          الرسالة
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          disabled={isPending}
          className="form-input resize-y"
          placeholder="ادخل رسالتك..."
        />
      </div>

      <Button type="submit" disabled={isPending} className="w-full">
        <Send className="h-4 w-4" />
        {isPending ? 'جار الإرسال...' : 'إرسال'}
      </Button>
    </form>
  );
}
