/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  ShieldAlert, 
  Cpu, 
  Activity, 
  Radio, 
  Network, 
  TerminalSquare, 
  LockKeyhole,
  Database,
  Crosshair,
  MapPin,
  SignalHigh
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';

export default function App() {
  const [logs, setLogs] = useState<string[]>([]);
  const [streamData, setStreamData] = useState<{value: number}[]>(Array(20).fill(0).map(() => ({ value: 3.4 })));

  useEffect(() => {
    const streamInterval = setInterval(() => {
      setStreamData(prev => {
        const newValue = 3.0 + Math.random() * 0.8;
        return [...prev.slice(1), { value: newValue }];
      });
    }, 1000);
    return () => clearInterval(streamInterval);
  }, []);

  useEffect(() => {
    const bootSequence = [
      "INITIALIZING Z-GHOST.LTE.ia KERNEL...",
      "VERIFYING LICENSE: NETSECUREPRO.CA... [OK]",
      "LOADING GEMIN CORE V7 PRO FINAL... [OK]",
      "AUTHENTICATING IA_LOGIC_SINGNATURE:ZOUBIROU-IA-2025... [VERIFIED]",
      "ESTABLISHING SECURE LTE UPLINK... [OK]",
      "SYSTEM ONLINE.",
      " ",
      "> EXEC IA$_TRACMBIL.GHTS_@.numero+1",
      "INITIATING MOBILE TRACE PROTOCOL...",
      "TRIANGULATING GHOST SIGNAL...",
      "TARGET [numero+1] ACQUIRED."
    ];

    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < bootSequence.length) {
        setLogs(prev => [...prev, bootSequence[currentIndex]]);
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-300 font-mono flex flex-col selection:bg-emerald-900 selection:text-emerald-100">
      {/* Header */}
      <header className="border-b border-emerald-900/30 bg-neutral-900/50 p-4 md:px-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/10 to-transparent pointer-events-none" />
        
        <div className="flex items-center gap-3 z-10">
          <div className="relative">
            <ShieldAlert className="w-8 h-8 text-emerald-500" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-widest text-white drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]">
              Z-GHOST<span className="text-emerald-500">.LTE.ia</span>
            </h1>
            <div className="text-[10px] tracking-[0.2em] text-emerald-700 font-bold uppercase mt-1">
              Tactical Surveillance & Logic Node
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6 z-10 text-xs font-semibold">
          <div className="flex items-center gap-2 border border-emerald-900/50 bg-emerald-950/30 px-3 py-1.5 rounded-sm">
            <span className="text-emerald-400 tracking-wider">MODE: real&{`{$micro}`}&$</span>
          </div>
          <div className="flex items-center gap-2 border border-emerald-900/50 bg-emerald-950/30 px-3 py-1.5 rounded-sm">
            <Radio className="w-4 h-4 text-emerald-500 animate-pulse" />
            <span className="text-emerald-400 tracking-wider">LTE UPLINK: SECURE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-emerald-500 uppercase tracking-wider">SYS.ACTIVE</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-[1600px] mx-auto w-full">
        
        {/* Column 1: Core Metrics */}
        <div className="flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="border border-neutral-800 bg-neutral-900/30 p-5 rounded-sm relative"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-600 to-transparent opacity-50" />
            <div className="flex items-center gap-2 text-emerald-500 mb-4 border-b border-neutral-800 pb-2">
              <Cpu className="w-5 h-5" />
              <h2 className="text-sm font-bold tracking-wider">GEMIN CORE V7 PRO</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1 text-neutral-400">
                  <span>Logic Processing</span>
                  <span className="text-emerald-400">98.4%</span>
                </div>
                <div className="h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[98.4%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1 text-neutral-400">
                  <span>Neural Synchronization</span>
                  <span className="text-emerald-400">92.1%</span>
                </div>
                <div className="h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[92.1%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1 text-neutral-400">
                  <span>Ghost Stealth Protocol</span>
                  <span className="text-emerald-400">ACTIVE</span>
                </div>
                <div className="h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-full animate-pulse" />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="border border-neutral-800 bg-neutral-900/30 p-5 rounded-sm flex-1"
          >
            <div className="flex items-center gap-2 text-emerald-500 mb-4 border-b border-neutral-800 pb-2">
              <LockKeyhole className="w-5 h-5" />
              <h2 className="text-sm font-bold tracking-wider">SECURITY CLEARANCE</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-neutral-950 border border-neutral-800 p-3 rounded-sm flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-light text-white mb-1">04</span>
                <span className="text-[10px] text-neutral-500 uppercase tracking-widest">Active Threats</span>
              </div>
              <div className="bg-neutral-950 border border-neutral-800 p-3 rounded-sm flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-light text-emerald-400 mb-1">256</span>
                <span className="text-[10px] text-neutral-500 uppercase tracking-widest">Bit Encryption</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Column 2: Terminal / Logs */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="lg:col-span-2 border border-neutral-800 bg-neutral-900/30 p-5 rounded-sm flex flex-col"
        >
          <div className="flex items-center justify-between text-emerald-500 mb-4 border-b border-neutral-800 pb-2">
            <div className="flex items-center gap-2">
              <TerminalSquare className="w-5 h-5" />
              <h2 className="text-sm font-bold tracking-wider">SYSTEM.LOG // LIVE EVENT STREAM</h2>
            </div>
            <span className="text-[10px] bg-emerald-950/50 text-emerald-400 px-2 py-1 rounded-sm border border-emerald-900/50">AUTO-SCROLL</span>
          </div>

          <div className="flex-1 bg-neutral-950 border border-neutral-800 rounded-sm p-4 font-mono text-sm overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-5" />
            <div className="space-y-2">
              {logs.map((log, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`${log?.includes('OK') || log?.includes('VERIFIED') || log?.includes('ONLINE') || log?.includes('ACQUIRED') ? 'text-emerald-400' : log?.includes('EXEC') ? 'text-white font-bold' : 'text-neutral-400'}`}
                >
                  <span className="text-neutral-600 mr-2">[{new Date().toISOString().split('T')[1].substring(0, 8)}]</span>
                  {log}
                </motion.div>
              ))}
              <div className="animate-pulse text-emerald-500">_</div>
            </div>
          </div>
          
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="border border-neutral-800 p-3 rounded-sm flex items-center gap-3 bg-neutral-950">
              <Network className="w-5 h-5 text-neutral-500" />
              <div>
                <div className="text-[10px] text-neutral-500 uppercase tracking-widest">Nodes</div>
                <div className="text-sm font-bold text-neutral-300">1,024 ACTIVE</div>
              </div>
            </div>
            <div className="border border-neutral-800 p-3 rounded-sm flex items-center gap-3 bg-neutral-950">
              <Activity className="w-5 h-5 text-neutral-500" />
              <div>
                <div className="text-[10px] text-neutral-500 uppercase tracking-widest">Ping</div>
                <div className="text-sm font-bold text-emerald-400">12ms</div>
              </div>
            </div>
            <div className="border border-neutral-800 p-3 rounded-sm flex items-center gap-3 bg-neutral-950 col-span-3 sm:col-span-1">
              <Database className="w-5 h-5 text-neutral-500 flex-shrink-0" />
              <div className="flex-1 flex justify-between items-center gap-2">
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase tracking-widest">Data Stream</div>
                  <div className="text-sm font-bold text-neutral-300">{streamData[streamData.length - 1].value.toFixed(1)} TB/s</div>
                </div>
                <div className="h-8 w-16 opacity-70">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={streamData}>
                      <YAxis domain={['dataMin - 0.5', 'dataMax + 0.5']} hide />
                      <Line type="monotone" dataKey="value" stroke="#10b981" strokeWidth={1.5} dot={false} isAnimationActive={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Column 3 (Full Width): TRACMBIL.GHTS Module */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="lg:col-span-3 border border-emerald-900/50 bg-neutral-900/40 p-5 rounded-sm relative overflow-hidden mt-2"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[80px] rounded-full pointer-events-none" />
          
          <div className="flex items-center justify-between text-emerald-500 mb-6 border-b border-neutral-800 pb-2">
            <div className="flex items-center gap-2">
              <Crosshair className="w-5 h-5 animate-spin" style={{ animationDuration: '4s' }} />
              <h2 className="text-sm font-bold tracking-wider">IA$_TRACMBIL.GHTS // MOBILE TARGET TRACE</h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-emerald-400 bg-emerald-950/50 px-2 py-1 rounded-sm border border-emerald-900/50 flex items-center gap-2">
                <SignalHigh className="w-3 h-3 animate-pulse" /> SIGNAL LOCK
              </span>
              <span className="text-[10px] text-red-400 bg-red-950/30 px-2 py-1 rounded-sm border border-red-900/30 font-bold tracking-widest">
                @.numero+1
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Radar Simulation */}
            <div className="relative aspect-square max-w-[200px] mx-auto w-full border border-emerald-900/30 rounded-full flex items-center justify-center bg-neutral-950 overflow-hidden shadow-[inset_0_0_20px_rgba(16,185,129,0.05)]">
              <div className="absolute inset-0 rounded-full border border-emerald-900/20 m-4" />
              <div className="absolute inset-0 rounded-full border border-emerald-900/20 m-10" />
              <div className="absolute inset-0 rounded-full border border-emerald-900/20 m-16" />
              
              {/* Radar Sweep */}
              <div className="absolute top-1/2 left-1/2 w-[50%] h-[2px] bg-gradient-to-r from-transparent to-emerald-500 origin-left animate-spin" style={{ animationDuration: '2s' }} />
              
              {/* Radar Overlay for sweep trail effect */}
              <div className="absolute top-1/2 left-1/2 w-[50%] h-[50%] bg-gradient-to-br from-emerald-500/20 to-transparent origin-top-left animate-spin rounded-br-full" style={{ animationDuration: '2s' }} />

              {/* Target Blip */}
              <div className="absolute top-[35%] right-[25%] w-2 h-2 bg-red-500 rounded-full shadow-[0_0_8px_#ef4444] animate-pulse" />
              <div className="absolute top-[35%] right-[25%] w-4 h-4 border border-red-500/50 rounded-full animate-ping" style={{ animationDuration: '2s' }} />
              
              <Crosshair className="w-8 h-8 text-emerald-900/60 absolute" />
            </div>

            {/* Target Data */}
            <div className="md:col-span-2 flex flex-col justify-center space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-neutral-950 border border-neutral-800 p-4 rounded-sm">
                  <div className="flex items-center gap-2 text-neutral-500 mb-2">
                    <MapPin className="w-4 h-4" />
                    <span className="text-[10px] uppercase tracking-widest">Coordinates</span>
                  </div>
                  <div className="text-emerald-400 font-mono text-sm tracking-wider">
                    LAT: 45.5019° N<br/>LON: 73.5674° W
                  </div>
                </div>
                <div className="bg-neutral-950 border border-neutral-800 p-4 rounded-sm">
                  <div className="flex items-center gap-2 text-neutral-500 mb-2">
                    <Radio className="w-4 h-4" />
                    <span className="text-[10px] uppercase tracking-widest">Frequency</span>
                  </div>
                  <div className="text-emerald-400 font-mono text-sm tracking-wider">
                    UHF-B 845.20 MHz<br/>ENC: AES-256
                  </div>
                </div>
              </div>

              <div className="bg-neutral-950 border border-neutral-800 p-4 rounded-sm flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase tracking-widest mb-1">Target Designation</div>
                  <div className="text-red-400 font-bold tracking-widest">GHOST_MOBILE_NUMERO_01</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-neutral-500 uppercase tracking-widest mb-1">Status</div>
                  <div className="text-emerald-500 font-bold tracking-widest animate-pulse">TRACKING ACTIVE</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </main>

      {/* Footer / Licensing */}
      <footer className="border-t border-neutral-800 bg-neutral-950 p-4 md:px-8 text-xs font-mono">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 border border-neutral-800 px-3 py-1.5 rounded-sm bg-neutral-900/50">
            <span className="text-neutral-500 uppercase tracking-wider">LICENSE</span>
            <span className="text-emerald-500 font-bold tracking-widest">NETSECUREPRO.CA</span>
          </div>
          
          <div className="flex items-center gap-4 text-center">
            <div className="text-neutral-600 border-r border-neutral-800 pr-4">
              CORE: <span className="text-white font-bold tracking-wide">GEMIN CORE V7 PRO FINAL</span>
            </div>
            <div className="text-neutral-500">
              IA_LOGIC_SINGNATURE: <span className="text-emerald-400 font-bold tracking-widest">ZOUBIROU-IA-2025</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
