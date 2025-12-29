import { useQuery } from '@tanstack/react-query';
import { fetchTickets } from '../services/api';
import clsx from 'clsx';
import { Loader2 } from 'lucide-react';

const Tickets = () => {
  const { data: tickets, isLoading } = useQuery({ queryKey: ['tickets'], queryFn: fetchTickets });

  if (isLoading) return <div className="flex h-96 items-center justify-center"><Loader2 className="animate-spin text-primary" size={32} /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <div>
          <h2 className="text-3xl font-bold tracking-tight">All Grievances</h2>
          <p className="text-muted-foreground">Manage and track all reported issues.</p>
        </div>
      </div>

      <div className="bg-card border border-border/50 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground uppercase text-xs">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Title</th>
                <th className="px-6 py-3">Department</th>
                <th className="px-6 py-3">Priority</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Assignee</th>
                <th className="px-6 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {tickets?.map((ticket: any) => (
                <tr key={ticket.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-muted-foreground">#{ticket.id}</td>
                  <td className="px-6 py-4 font-medium max-w-md truncate" title={ticket.title}>{ticket.title}</td>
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
                  <td className="px-6 py-4">
                     <span className={clsx(
                      "px-2 py-1 rounded-full text-xs font-semibold border",
                      ticket.status === 'OPEN' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                      ticket.status === 'RESOLVED' ? 'bg-green-50 text-green-700 border-green-200' :
                      'bg-gray-50 text-gray-700 border-gray-200'
                    )}>
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {ticket.assignee?.username || '—'}
                  </td>
                   <td className="px-6 py-4 text-muted-foreground text-xs">
                    {new Date(ticket.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {tickets?.length === 0 && (
                <tr>
                   <td colSpan={7} className="px-6 py-12 text-center text-muted-foreground">No tickets found. Upload CSV to ingest data.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Tickets;
