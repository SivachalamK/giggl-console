/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect } from 'react';
import { Terminal, Trash2, Database, Router, ShieldAlert, Sparkles, TerminalSquare } from 'lucide-react';
import { DevLog } from '../types';

interface TerminalLogsProps {
  logs: DevLog[];
  onClear: () => void;
}

export const TerminalLogs: React.FC<TerminalLogsProps> = ({ logs, onClear }) => {
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of logs
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const getLogStyle = (type: DevLog['type']) => {
    switch (type) {
      case 'SUCCESS':
        return 'text-emerald-400 font-bold';
      case 'WARNING':
        return 'text-rose-400 font-bold';
      case 'DATABASE':
        return 'text-cyan-400 font-mono';
      case 'ROUTER':
        return 'text-purple-400';
      default:
        return 'text-slate-300';
    }
  };

  const getLogBadgeStyle = (type: DevLog['type']) => {
    switch (type) {
      case 'SUCCESS':
        return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      case 'WARNING':
        return 'bg-rose-500/10 text-rose-400 border border-rose-500/20';
      case 'DATABASE':
        return 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20';
      case 'ROUTER':
        return 'bg-purple-500/10 text-purple-400 border border-purple-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border border-slate-500/20';
    }
  };

  return (
    <div className="bg-black border border-slate-800 rounded-xl overflow-hidden flex flex-col h-44 shadow-inner">
      {/* Header bar */}
      <div className="px-4 py-2 bg-slate-950 border-b border-slate-900 flex justify-between items-center text-xs">
        <div className="flex items-center gap-2 text-slate-300 font-mono">
          <TerminalSquare className="w-4 h-4 text-amber-500" />
          <span>Giggl Mobile Dev-Console • Realtime logs</span>
        </div>
        
        <button
          onClick={onClear}
          className="text-[10px] text-slate-500 hover:text-red-400 flex items-center gap-1 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear Console
        </button>
      </div>

      {/* Terminal lines list */}
      <div className="flex-1 p-3.5 overflow-y-auto space-y-1.5 font-mono text-[11px] leading-relaxed scrollbar-thin select-text">
        {logs.length === 0 ? (
          <div className="h-full flex items-center justify-center text-slate-600 gap-1.5">
            <Terminal className="w-4 h-4 text-slate-700" />
            <span>Console idle. Perform interactions inside the smartphone simulator to trigger live database events...</span>
          </div>
        ) : (
          <>
            {logs.map((log) => (
              <div key={log.id} className="flex items-start gap-2.5 hover:bg-slate-950/40 py-0.5 rounded">
                <span className="text-slate-600 font-mono text-[10px] shrink-0">
                  [{log.timestamp}]
                </span>
                
                <span className={`text-[9px] px-1 py-0.2 rounded shrink-0 font-bold uppercase ${getLogBadgeStyle(log.type)}`}>
                  {log.type}
                </span>

                <p className={`flex-1 break-all ${getLogStyle(log.type)}`}>
                  {log.message}
                </p>
              </div>
            ))}
            <div ref={terminalEndRef} />
          </>
        )}
      </div>
    </div>
  );
};
