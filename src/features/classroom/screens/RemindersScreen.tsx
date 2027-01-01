import { EmptyState } from '../components/EmptyState';
import { PageHeading } from '../components/PageHeading';

export function RemindersScreen() {
  return (
    <>
      <PageHeading
        eyebrow="TASKS"
        title="Reminders"
        description="Stay on top of upcoming deadlines and alerts."
      />
      <EmptyState
        title="No reminders yet"
        description="Your assignment deadlines and class reminders will appear here."
        iconName={{ ios: 'alarm', android: 'alarm', web: 'alarm' }}
      />
    </>
  );
}
