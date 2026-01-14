
import { Suspense } from 'react';
import KontaktPageComponent from './kontakt-page-component';

export default function KontaktPage() {
  return (
    <Suspense fallback={<div>Wird geladen...</div>}>
      <KontaktPageComponent />
    </Suspense>
  );
}
