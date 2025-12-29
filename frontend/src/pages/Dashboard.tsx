import { useQuery } from '@tanstack/react-query';
import { fetchTickets } from '../services/api';
import { BarChart3, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import clsx from 'clsx';

const StatCard = ({ title, value, icon: Icon, color }: any) => (
  <div className="bg-card text-card-foreground p-6 rounded-xl border border-border/50 shadow-sm hover:shadow-md transition-all">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
      <div className={clsx("p-2 rounded-full bg-opacity-10", color)}>
        <Icon size={20} className={color.replace("bg-", "text-")} />
      </div>
    </div>
    <div className="text-3xl font-bold tracking-tight">{value}</div>
  </div>
);

const Dashboard = () => {
  const { data: tickets, isLoading, isError } = useQuery({
    queryKey: ['tickets'],
    queryFn: fetchTickets,
  });

  if (isLoading) return <div className="p-10 text-center animate-pulse">Loading dashboard...</div>;
  if (isError) return <div className="p-10 text-red-500">Failed to load data. Ensure backend is running.</div>;

  const total = tickets?.length || 0;
  const open = tickets?.filter((t: any) => t.status === 'OPEN').length || 0;
  const inProgress = tickets?.filter((t: any) => t.status === 'IN_PROGRESS').length || 0;
  const resolved = tickets?.filter((t: any) => t.status === 'RESOLVED').length || 0;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Overview</h2>
        <p className="text-muted-foreground">Real-time insights into city grievances.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Grievances" value={total} icon={BarChart3} color="bg-blue-500 text-blue-500" />
        <StatCard title="Open Issues" value={open} icon={AlertCircle} color="bg-red-500 text-red-500" />
        <StatCard title="In Progress" value={inProgress} icon={Clock} color="bg-yellow-500 text-yellow-500" />
        <StatCard title="Resolved" value={resolved} icon={CheckCircle2} color="bg-green-500 text-green-500" />
      </div>

      <div className="bg-card border border-border/50 rounded-xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-border/50">
          <h3 className="text-lg font-semibold">Recent Grievances</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground uppercase text-xs">
              <tr>
                <th className="px-6 py-3">Title</th>
                <th className="px-6 py-3">Department</th>
                <th className="px-6 py-3">Priority</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Assignee</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {tickets?.slice(0, 5).map((ticket: any) => (
                <tr key={ticket.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-medium">{ticket.title}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-secondary rounded-md text-xs font-semibold">
                      {ticket.department?.name || 'Unassigned'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={clsx(
                      "px-2 py-1 rounded-full text-xs font-bold",
                      ticket.priority === 'HIGH' ? 'bg-red-100 text-red-700' :
                      ticket.priority === 'MEDIUM' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    )}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4">{ticket.status}</td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {ticket.assignee?.username || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
