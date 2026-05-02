'use client';

import { useCallback, useRef, useState } from 'react';
import { Upload, FileText } from 'lucide-react';
import { parseCSV } from '@/lib/parseCSV';
import { Transaction } from '@/types';

interface CSVUploaderProps {
  onTransactions: (transactions: Transaction[]) => void;
  onError: (msg: string) => void;
}

export default function CSVUploader({ onTransactions, onError }: CSVUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback(async (file: File) => {
    if (!file.name.endsWith('.csv')) {
      onError("We couldn't read this format. Try the sample data.");
      return;
    }
    setFileName(file.name);
    setIsProcessing(true);
    try {
      const txns = await parseCSV(file);
      onTransactions(txns);
    } catch (e: unknown) {
      const err = e instanceof Error ? e.message : '';
      if (err === 'NOT_ENOUGH_DATA') {
        onError('Not enough data for predictions. Try sample data.');
      } else {
        onError("We couldn't read this format. Try the sample data.");
      }
    } finally {
      setIsProcessing(false);
    }
  }, [onTransactions, onError]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, [processFile]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  return (
    <div
      id="csv-upload-zone"
      className={`upload-zone ${isDragging ? 'upload-zone-active' : ''}`}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      style={{ cursor: 'pointer' }}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".csv"
        onChange={handleChange}
        style={{ display: 'none' }}
        id="csv-file-input"
      />

      {isProcessing ? (
        <div style={{ textAlign: 'center' }}>
          <div className="spinner" style={{ margin: '0 auto 16px' }} />
          <p style={{ color: 'var(--accent-green)', fontFamily: 'var(--font-mono)', fontSize: '14px' }}>
            Analyzing {fileName}...
          </p>
        </div>
      ) : fileName ? (
        <div style={{ textAlign: 'center' }}>
          <FileText size={32} color="var(--accent-green)" style={{ margin: '0 auto 12px' }} />
          <p style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', fontSize: '14px' }}>
            {fileName}
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '12px', marginTop: '4px' }}>
            Click to change file
          </p>
        </div>
      ) : (
        <div style={{ textAlign: 'center' }}>
          <Upload size={36} color={isDragging ? 'var(--accent-green)' : 'var(--text-tertiary)'} style={{ margin: '0 auto 16px', display: 'block', transition: 'color 0.2s' }} />
          <p style={{ color: 'var(--text-primary)', fontSize: '16px', marginBottom: '8px' }}>
            Drop your bank CSV here
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '12px', fontFamily: 'var(--font-mono)' }}>
            Supports SBI, HDFC, ICICI, Axis formats
          </p>
        </div>
      )}
    </div>
  );
}
