import { PageSkeleton } from '@/app/components/ui/PageStates';

export default function Loading() {
  return <PageSkeleton cards={6} />;
}
