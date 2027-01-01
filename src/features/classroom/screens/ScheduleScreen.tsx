import { EmptyState } from '../components/EmptyState';
import { PageHeading } from '../components/PageHeading';

export function ScheduleScreen() {
  return (
    <>
      <PageHeading
        eyebrow="YOUR DAY"
        title="Schedule"
        description="Keep track of classes and campus events."
      />
      <EmptyState
        title="Nothing scheduled"
        description="Your upcoming classes and campus events will appear here."
        iconName={{ ios: 'calendar', android: 'calendar_month', web: 'calendar_month' }}
      />
    </>
  );
}
