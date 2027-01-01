import ActivityPage from '@/components/ActivityPage';
import { activity } from '@/lib/activities';
import { pageMetadata } from '@/lib/seo';

const a = activity('solutions');

export const metadata = pageMetadata({ title: a.name, description: a.intro, path: a.path });

export default function Page() {
  return <ActivityPage a={a} />;
}
