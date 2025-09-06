
'use client';
import { Suspense } from 'react';
import RoadmapPage from '../roadmap/page';

// This component is now deprecated and just forwards to the new roadmap page.
// This is to ensure old bookmarks or links don't break.
// We can remove this file in the future.
export default function TimelinePage() {
  return (
    <Suspense>
      <RoadmapPage />
    </Suspense>
  );
}
