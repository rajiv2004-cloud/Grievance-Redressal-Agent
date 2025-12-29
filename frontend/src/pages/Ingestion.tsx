import { useState } from 'react';
import { uploadIngestion } from '../services/api';
import { UploadCloud, CheckCircle, AlertTriangle, FileText, Loader2 } from 'lucide-react';
import clsx from 'clsx';
import { useMutation, useQueryClient } from '@tanstack/react-query';

const Ingestion = () => {
  const [file, setFile] = useState<File | null>(null);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: uploadIngestion,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
      setFile(null);
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (file) mutation.mutate(file);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Data Ingestion</h2>
        <p className="text-muted-foreground">Upload CSV files to bulk ingest grievances.</p>
      </div>

      <div className="bg-card border border-border/50 rounded-xl p-8 shadow-sm text-center">
        <div className="border-2 border-dashed border-border rounded-xl p-10 flex flex-col items-center justify-center hover:bg-secondary/20 transition-colors">
          <UploadCloud size={48} className="text-primary mb-4" />
          <h3 className="text-lg font-semibold mb-2">Drag and drop your CSV here</h3>
          <p className="text-muted-foreground mb-6 text-sm">Or click to browse files</p>
          
          <input 
            type="file" 
            accept=".csv" 
            onChange={handleFileChange} 
            className="hidden" 
            id="file-upload"
          />
          <label 
            htmlFor="file-upload" 
            className="px-6 py-2 bg-primary text-primary-foreground rounded-full cursor-pointer hover:bg-primary/90 transition-colors font-medium shadow-lg shadow-primary/25"
          >
            Select File
          </label>
        </div>

        {file && (
          <div className="mt-6 p-4 bg-secondary/30 rounded-lg flex items-center justify-between animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center gap-3">
              <FileText className="text-primary" size={24} />
              <div className="text-left">
                <p className="font-medium text-sm">{file.name}</p>
                <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(2)} KB</p>
              </div>
            </div>
            <button 
              onClick={handleUpload}
              disabled={mutation.isPending}
              className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 disabled:opacity-50 flex items-center gap-2"
            >
              {mutation.isPending ? <Loader2 className="animate-spin" size={16} /> : 'Process'}
            </button>
          </div>
        )}
      </div>

      {mutation.isSuccess && (
        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center gap-3 text-green-700">
          <CheckCircle size={20} />
          <span>Ingestion successful! {mutation.data?.message}</span>
        </div>
      )}

      {mutation.isError && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-3 text-red-700">
          <AlertTriangle size={20} />
          <span>Error processing file: {(mutation.error as any).response?.data?.error || mutation.error.message}</span>
        </div>
      )}
      
      <div className="bg-card border border-border/50 rounded-xl p-6">
        <h3 className="font-semibold mb-2">CSV Format Guidelines</h3>
        <p className="text-sm text-muted-foreground mb-4">Your CSV file should include the following columns:</p>
        <code className="block bg-secondary p-3 rounded-md text-xs font-mono">
          description, source, location, author
        </code>
      </div>
    </div>
  );
};

export default Ingestion;
