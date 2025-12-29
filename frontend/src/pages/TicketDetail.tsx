import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../lib/axios';
import { Loader2, ArrowLeft, User, Building, AlertCircle, CheckCircle2 } from 'lucide-react';
import clsx from 'clsx';

const TicketDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: ticket, isLoading } = useQuery({
    queryKey: ['ticket', id],
    queryFn: async () => {
      const res = await api.get(`/tickets/${id}/`);
      return res.data;
    }
  });

  if (isLoading) return <div className="p-10 flex justify-center"><Loader2 className="animate-spin" /></div>;
  if (!ticket) return <div className="p-10">Ticket not found</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button onClick={() => navigate(-1)} className="flex items-center text-muted-foreground hover:text-foreground">
        <ArrowLeft size={16} className="mr-2" /> Back
      </button>

      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">{ticket.title}</h1>
          <div className="flex items-center gap-3 mt-2">
             <span className="text-sm font-mono text-muted-foreground">#{ticket.id}</span>
             <span className={clsx(
                "px-2 py-0.5 rounded-full text-xs font-bold",
                ticket.priority === 'HIGH' ? 'bg-red-100 text-red-700' :
                ticket.priority === 'MEDIUM' ? 'bg-yellow-100 text-yellow-700' :
                'bg-green-100 text-green-700'
              )}>
                {ticket.priority}
              </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <span className={clsx(
                "px-3 py-1 rounded-full text-sm font-semibold border",
                ticket.status === 'OPEN' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                ticket.status === 'RESOLVED' ? 'bg-green-50 text-green-700 border-green-200' :
                'bg-gray-50 text-gray-700 border-gray-200'
              )}>
            {ticket.status}
          </span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-card border border-border/50 rounded-xl p-6">
            <h3 className="font-semibold mb-4 text-lg">Description</h3>
            <p className="whitespace-pre-wrap text-muted-foreground leading-relaxed">
              {ticket.description}
            </p>
          </div>
          
           <div className="bg-card border border-border/50 rounded-xl p-6">
            <h3 className="font-semibold mb-4 text-lg">AI Insights</h3>
            <div className="p-4 bg-indigo-50/50 dark:bg-indigo-900/10 rounded-lg border border-indigo-100 dark:border-indigo-800">
               <p className="text-sm text-indigo-800 dark:text-indigo-200">
                 Categorized as <strong>{ticket.department?.name}</strong> based on keywords found in the description. 
                 Priority set to <strong>{ticket.priority}</strong>.
               </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-card border border-border/50 rounded-xl p-6 space-y-4">
             <div className="flex items-center gap-3">
               <Building className="text-muted-foreground" size={20} />
               <div>
                 <p className="text-xs text-muted-foreground">Department</p>
                 <p className="font-medium">{ticket.department?.name || 'Unassigned'}</p>
               </div>
             </div>
             <div className="flex items-center gap-3">
               <User className="text-muted-foreground" size={20} />
               <div>
                 <p className="text-xs text-muted-foreground">Assignee</p>
                 <p className="font-medium">{ticket.assignee?.username || 'Unassigned'}</p>
               </div>
             </div>
              <div className="flex items-center gap-3">
               <CheckCircle2 className="text-muted-foreground" size={20} />
               <div>
                 <p className="text-xs text-muted-foreground">Created</p>
                 <p className="font-medium">{new Date(ticket.created_at).toLocaleDateString()}</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketDetail;
