import { redirect } from 'next/navigation';
import { CONFIG } from '@/global-config';

export default function Page() {
  return redirect(CONFIG.routes.clusterValidator.home);
}
