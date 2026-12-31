import { EmptyState } from '../components/EmptyState';
import { PageHeading } from '../components/PageHeading';

export function ClassroomsScreen() {
  return (
    <>
      <PageHeading
        eyebrow="LEARNING"
        title="Classrooms"
        description="Your campus learning spaces."
      />
      <EmptyState
        title="No classrooms yet"
        description="Your classrooms will appear here when they are available."
      />
    </>
  );
}
