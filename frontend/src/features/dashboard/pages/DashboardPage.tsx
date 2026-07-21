import { CalendarDays, CheckCircle2, FolderKanban, Sparkles } from 'lucide-react';
import { StatCard } from '@/shared/components/ui/StatCard';
import { SectionCard } from '@/shared/components/ui/SectionCard';
import { WorkspaceHeader } from '@/shared/components/ui/WorkspaceHeader';
import { ProjectListItem } from '@/shared/components/ui/ProjectListItem';
import { TaskItem } from '@/shared/components/ui/TaskItem';

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <WorkspaceHeader title="Overview" subtitle="A calm workspace for planning, delivery, and team coordination." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Active projects" value="12" hint="Across product and design" icon={<FolderKanban className="h-4 w-4" />} />
        <StatCard title="Tasks due" value="48" hint="This week" icon={<CalendarDays className="h-4 w-4" />} />
        <StatCard title="Completed" value="86%" hint="Delivery health" icon={<CheckCircle2 className="h-4 w-4" />} />
        <StatCard title="Focus time" value="7.2h" hint="Tracked this week" icon={<Sparkles className="h-4 w-4" />} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <SectionCard title="Projects" subtitle="A structured view of your current workstreams." action={<span className="text-sm text-blue-600">View all</span>}>
          <div className="space-y-3">
            <ProjectListItem name="Platform refresh" meta="Product • 6 milestones" status="In review" />
            <ProjectListItem name="Client onboarding" meta="Operations • 4 milestones" status="On track" />
            <ProjectListItem name="Mobile release" meta="Engineering • 8 milestones" status="Planning" />
          </div>
        </SectionCard>

        <SectionCard title="Today’s priorities" subtitle="A lightweight task board ready to scale.">
          <div className="space-y-3">
            <TaskItem title="Finalize sprint brief" assignee="Mina" due="09:30" />
            <TaskItem title="Review feedback thread" assignee="Aiden" due="13:00" />
            <TaskItem title="Schedule design sync" assignee="Sara" due="16:00" />
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
