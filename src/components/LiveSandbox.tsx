/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Terminal, 
  Table, 
  MessageSquare, 
  Smartphone, 
  Search, 
  Check, 
  AlertCircle, 
  RotateCcw, 
  ArrowRight, 
  Cpu, 
  Sparkles,
  MapPin,
  TrendingUp,
  Database
} from 'lucide-react';

interface LogLine {
  text: string;
  type: 'system' | 'success' | 'warning' | 'info';
  timestamp: string;
}

export default function LiveSandbox() {
  const [activeTab, setActiveTab] = useState<'scraping' | 'whatsapp' | 'seo'>('scraping');
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [progress, setProgress] = useState(0);
  const [showResult, setShowResult] = useState(false);
  
  // Scraper demo state
  const [scrapingNiche, setScrapingNiche] = useState('Real Estate Riyadh');
  const [scrapedData, setScrapedData] = useState<any[]>([]);

  // WhatsApp demo state
  const [leadName, setLeadName] = useState('Sarah Al-Jamil');
  const [leadService, setLeadService] = useState('E-commerce Web App');
  const [receivedMessage, setReceivedMessage] = useState(false);

  // SEO demo state
  const [seoKeyword, setSeoKeyword] = useState('Dentists in Al Olaya');
  const [seoRank, setSeoRank] = useState<number | null>(null);

  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Handle resetting the simulation when switching tabs
  const handleTabChange = (tab: 'scraping' | 'whatsapp' | 'seo') => {
    setActiveTab(tab);
    setIsRunning(false);
    setLogs([]);
    setProgress(0);
    setShowResult(false);
    setReceivedMessage(false);
    setSeoRank(null);
  };

  const addLog = (text: string, type: 'system' | 'success' | 'warning' | 'info' = 'info') => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setLogs(prev => [...prev, { text, type, timestamp: time }]);
  };

  // 1. RUN SCRAPER SIMULATION
  const runScraperDemo = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setLogs([]);
    setProgress(0);
    setShowResult(false);
    setScrapedData([]);

    const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

    addLog(`Initializing Playwright crawler process...`, 'system');
    await delay(600);
    setProgress(15);
    addLog(`Allocating dynamic IP residential proxies for Riyadh, AST region...`, 'system');
    await delay(700);
    setProgress(30);
    addLog(`Proxy tunnel verified. Navigating to maps directory search for "${scrapingNiche}"...`, 'info');
    await delay(800);
    setProgress(50);
    
    // Simulate finding results
    addLog(`Target listing hub loaded. Starting ethical node extraction...`, 'info');
    await delay(600);
    
    const item1 = { name: 'Al Olaya Elite Properties', category: 'Real Estate Broker', email: 'contact@olayaelite.sa', phone: '+966 51 042 3922', status: 'Verified' };
    setScrapedData(prev => [item1]);
    addLog(`[Extracted] Found 1st prospect: "${item1.name}" (Email: ${item1.email})`, 'success');
    setProgress(65);
    await delay(700);

    const item2 = { name: 'Riyadh Homes & Villas', category: 'Real Estate Agency', email: 'sales@riyadhhomes.com', phone: '+966 59 833 2110', status: 'Verified' };
    setScrapedData(prev => [...prev, item2]);
    addLog(`[Extracted] Found 2nd prospect: "${item2.name}" (Phone: ${item2.phone})`, 'success');
    setProgress(80);
    await delay(600);

    const item3 = { name: 'Najd Modern Real Estate', category: 'Property Management', email: 'info@najdprop.com.sa', phone: '+966 54 991 1042', status: 'Verified' };
    setScrapedData(prev => [...prev, item3]);
    addLog(`[Extracted] Found 3rd prospect: "${item3.name}"`, 'success');
    setProgress(95);
    await delay(800);

    addLog(`Crawl complete. Normalizing fields and cleaning duplicates...`, 'system');
    await delay(500);
    setProgress(100);
    addLog(`Success! Streamed 3 sanitized leads straight to target Google Sheet & Client CRM database.`, 'success');
    setIsRunning(false);
    setShowResult(true);
  };

  // 2. RUN WHATSAPP LEAD FLOW SIMULATION
  const runWhatsAppDemo = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setLogs([]);
    setProgress(0);
    setShowResult(false);
    setReceivedMessage(false);

    const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

    addLog(`Simulating customer form submission: "${leadName}" requesting "${leadService}"...`, 'system');
    await delay(800);
    setProgress(25);
    addLog(`Web API Listener triggered. Parsed incoming webhook payload.`, 'info');
    await delay(700);
    setProgress(50);
    addLog(`Dispatching payload downstream to Zapier/Make connection router...`, 'system');
    await delay(800);
    setProgress(75);
    addLog(`Syncing client profile with pipeline CRM...`, 'info');
    await delay(600);
    addLog(`Preparing Twilio API WhatsApp message packet for +966 59 204 5088...`, 'system');
    await delay(700);
    setProgress(100);
    addLog(`Message successfully transmitted via AST carrier route!`, 'success');
    
    setIsRunning(false);
    setShowResult(true);
    setReceivedMessage(true);
  };

  // 3. RUN SEO MAP AUDIT SIMULATION
  const runSeoDemo = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setLogs([]);
    setProgress(0);
    setShowResult(false);
    setSeoRank(null);

    const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

    addLog(`Starting Google Maps geo-coordinate search for query "${seoKeyword}"...`, 'system');
    await delay(700);
    setProgress(20);
    addLog(`Analyzing SERP listings for latitude 24.7136, longitude 46.6753 (Riyadh Hub)...`, 'info');
    await delay(800);
    setProgress(45);
    addLog(`Checking competitor directory metadata and backlink depth profiles...`, 'info');
    await delay(700);
    setProgress(65);
    addLog(`Evaluating local business listing validation & review velocities...`, 'system');
    await delay(800);
    setProgress(85);
    addLog(`Warning: Found missing schema.org local business structured data on your site.`, 'warning');
    await delay(600);
    setProgress(100);
    
    addLog(`Audit finished. Diagnostic scorecard successfully compiled!`, 'success');
    setIsRunning(false);
    setShowResult(true);
    setSeoRank(4); // Simulated rank before optimizing
  };

  return (
    <section className="py-24 bg-slate-950 border-t border-slate-900 relative overflow-hidden" id="sandbox">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Component Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 mb-4">
            <Cpu className="h-3.5 w-3.5 text-indigo-400 animate-pulse" />
            <span className="font-mono text-[10px] font-bold text-slate-300 uppercase tracking-widest">
              Live Interactive Lab
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Interactive{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
              Engine Playground
            </span>
          </h2>
          <p className="font-sans text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            Experience our customized automation scripts first-hand. Select an action below, modify parameters, and run the simulator to see how we bypass legacy friction.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          <button
            onClick={() => handleTabChange('scraping')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-mono text-xs font-bold border transition-all duration-300 cursor-pointer ${
              activeTab === 'scraping'
                ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-400 shadow-lg shadow-emerald-950/20'
                : 'bg-slate-900/40 border-slate-900 text-slate-400 hover:bg-slate-900/60'
            }`}
          >
            <Database className="h-4 w-4" />
            Lead Scraping Pipeline
          </button>
          <button
            onClick={() => handleTabChange('whatsapp')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-mono text-xs font-bold border transition-all duration-300 cursor-pointer ${
              activeTab === 'whatsapp'
                ? 'bg-indigo-950/20 border-indigo-500/40 text-indigo-400 shadow-lg shadow-indigo-950/20'
                : 'bg-slate-900/40 border-slate-900 text-slate-400 hover:bg-slate-900/60'
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            WhatsApp Flow Webhook
          </button>
          <button
            onClick={() => handleTabChange('seo')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-mono text-xs font-bold border transition-all duration-300 cursor-pointer ${
              activeTab === 'seo'
                ? 'bg-amber-950/20 border-amber-500/40 text-amber-400 shadow-lg shadow-amber-950/20'
                : 'bg-slate-900/40 border-slate-900 text-slate-400 hover:bg-slate-900/60'
            }`}
          >
            <TrendingUp className="h-4 w-4" />
            Google Map SEO Audit
          </button>
        </div>

        {/* Simulator Core Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Input & Trigger Panel (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 bg-slate-900/30 border border-slate-900 rounded-[2rem] shadow-2xl">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider text-left">
                  {activeTab === 'scraping' && 'Configure Crawler'}
                  {activeTab === 'whatsapp' && 'Simulate Inbound Lead'}
                  {activeTab === 'seo' && 'Geo Map Analyzer'}
                </h3>
              </div>

              {/* Scraping options */}
              {activeTab === 'scraping' && (
                <div className="space-y-4">
                  <p className="font-sans text-slate-400 text-xs sm:text-sm leading-relaxed text-left">
                    Our customized web scrapers query local maps directory API vectors, extract company emails, verify mobile lines, and stream sanitized prospects directly to your spreadsheets.
                  </p>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2 text-left">Target Search Term</label>
                    <input
                      type="text"
                      value={scrapingNiche}
                      onChange={(e) => setScrapingNiche(e.target.value)}
                      placeholder="e.g. Dentists in Riyadh"
                      disabled={isRunning}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-700 focus:outline-none focus:border-emerald-500/50 disabled:opacity-50"
                    />
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-900 text-left">
                    <span className="block text-[10px] font-mono text-emerald-400 uppercase tracking-wider mb-1 font-bold">TUNNEL REGION</span>
                    <p className="text-slate-400 text-xs font-medium">Riyadh AST Proxy Tunnel (Ethical Rate Limits)</p>
                  </div>
                </div>
              )}

              {/* WhatsApp options */}
              {activeTab === 'whatsapp' && (
                <div className="space-y-4">
                  <p className="font-sans text-slate-400 text-xs sm:text-sm leading-relaxed text-left">
                    Whenever a lead fills out your website form, our automated system dispatches an AST notification alert instantly to the sales office WhatsApp, ensuring reply times under 15 minutes.
                  </p>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2 text-left">Simulator Contact Name</label>
                    <input
                      type="text"
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder="e.g. Khalid Al-Fahad"
                      disabled={isRunning}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-700 focus:outline-none focus:border-indigo-500/50 disabled:opacity-50"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2 text-left">Requested Project Service</label>
                    <select
                      value={leadService}
                      onChange={(e) => setLeadService(e.target.value)}
                      disabled={isRunning}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-indigo-500/50 disabled:opacity-50"
                    >
                      <option value="Blazing Web Development">Blazing Web Development</option>
                      <option value="Custom iOS / Android App">Custom iOS / Android App</option>
                      <option value="Workflow Automation Hub">Workflow Automation Hub</option>
                      <option value="B2B Leads Web Scraper">B2B Leads Web Scraper</option>
                    </select>
                  </div>
                </div>
              )}

              {/* SEO options */}
              {activeTab === 'seo' && (
                <div className="space-y-4">
                  <p className="font-sans text-slate-400 text-xs sm:text-sm leading-relaxed text-left">
                    Enter any search phrase. The SEO diagnostic system reviews target Google Map Pack coordinates in Riyadh, measuring review counts and comparing ranking coordinates.
                  </p>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2 text-left">Target Local Keyword</label>
                    <input
                      type="text"
                      value={seoKeyword}
                      onChange={(e) => setSeoKeyword(e.target.value)}
                      placeholder="e.g. Plumbers in Riyadh"
                      disabled={isRunning}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-700 focus:outline-none focus:border-amber-500/50 disabled:opacity-50"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-left">
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-900">
                      <span className="block text-[9px] font-mono text-amber-400 uppercase">LATITUDE</span>
                      <span className="text-xs text-slate-300 font-bold font-mono">24.7136° N</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-900">
                      <span className="block text-[9px] font-mono text-amber-400 uppercase">LONGITUDE</span>
                      <span className="text-xs text-slate-300 font-bold font-mono">46.6753° E</span>
                    </div>
                  </div>
                </div>
              )}

            </div>

            <div className="mt-8 pt-6 border-t border-slate-900">
              <button
                onClick={() => {
                  if (activeTab === 'scraping') runScraperDemo();
                  if (activeTab === 'whatsapp') runWhatsAppDemo();
                  if (activeTab === 'seo') runSeoDemo();
                }}
                disabled={isRunning}
                className={`w-full flex items-center justify-center gap-2.5 py-4 px-5 rounded-2xl text-xs sm:text-sm font-semibold text-white transition-all duration-300 shadow-lg cursor-pointer ${
                  isRunning 
                    ? 'bg-slate-800 border border-slate-700 opacity-60 cursor-not-allowed'
                    : activeTab === 'scraping'
                    ? 'bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 active:scale-95 shadow-emerald-950/20'
                    : activeTab === 'whatsapp'
                    ? 'bg-gradient-to-r from-indigo-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 active:scale-95 shadow-indigo-950/20'
                    : 'bg-gradient-to-r from-amber-600 to-indigo-600 hover:from-amber-500 hover:to-indigo-500 active:scale-95 shadow-amber-950/20'
                }`}
              >
                {isRunning ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Executing Pipeline...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 fill-current" />
                    Run Engine Pipeline
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Simulated Developer IDE & Log Terminal Output (7 cols) */}
          <div className="lg:col-span-7 flex flex-col bg-slate-950 border border-slate-900 rounded-[2rem] overflow-hidden shadow-2xl relative min-h-[400px] lg:min-h-0">
            {/* Terminal Header bar */}
            <div className="px-5 py-3.5 bg-slate-900/60 border-b border-slate-900 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <div className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="h-4 w-[1px] bg-slate-800 mx-1" />
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-indigo-400" />
                  <span className="font-mono text-[10px] uppercase font-bold tracking-widest">
                    swift_engine_console.sh
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 font-mono text-[9px] text-slate-500">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                AST ZONE
              </div>
            </div>

            {/* Terminal screen */}
            <div className="flex-1 p-5 font-mono text-[11px] sm:text-xs text-left overflow-y-auto space-y-2 max-h-[300px] lg:max-h-[360px] bg-slate-950/90 select-none">
              {logs.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-600 text-center py-12">
                  <Terminal className="h-10 w-10 text-slate-800 mb-2" />
                  <p className="font-bold">System Status: Idle</p>
                  <p className="text-[10px] mt-1 max-w-xs">Configure the parameter script on the left and hit "Run Engine Pipeline" to begin.</p>
                </div>
              ) : (
                logs.map((log, index) => (
                  <div key={index} className="flex items-start gap-2.5">
                    <span className="text-slate-700 shrink-0">[{log.timestamp}]</span>
                    <span className={`leading-relaxed break-all ${
                      log.type === 'system' ? 'text-indigo-400 font-semibold' :
                      log.type === 'success' ? 'text-emerald-400 font-semibold' :
                      log.type === 'warning' ? 'text-amber-400 font-semibold' :
                      'text-slate-300'
                    }`}>
                      {log.type === 'success' && '✓ '}
                      {log.type === 'warning' && '⚠ '}
                      {log.text}
                    </span>
                  </div>
                ))
              )}
              <div ref={logsEndRef} />
            </div>

            {/* Progress bar */}
            {isRunning && (
              <div className="h-1.5 w-full bg-slate-900 relative">
                <motion.div 
                  className={`h-full ${
                    activeTab === 'scraping' ? 'bg-emerald-500' :
                    activeTab === 'whatsapp' ? 'bg-indigo-500' :
                    'bg-amber-500'
                  }`}
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "easeInOut" }}
                />
              </div>
            )}

            {/* Simulated Live Visual Output Screen */}
            <AnimatePresence>
              {showResult && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="p-5 bg-slate-900 border-t border-slate-900"
                >
                  
                  {/* SCRAPING OUTPUT */}
                  {activeTab === 'scraping' && scrapedData.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-emerald-400 uppercase tracking-wider font-extrabold flex items-center gap-1.5">
                          <Table className="h-3.5 w-3.5" /> LIVE COMPILED SHEET FEED
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">Format: .csv</span>
                      </div>
                      <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
                        <table className="w-full text-left font-mono text-[10px] border-collapse">
                          <thead>
                            <tr className="bg-slate-900 text-slate-400 border-b border-slate-800">
                              <th className="p-2 border-r border-slate-800">Company Name</th>
                              <th className="p-2 border-r border-slate-800">Category</th>
                              <th className="p-2 border-r border-slate-800">Email Address</th>
                              <th className="p-2">Contact Number</th>
                            </tr>
                          </thead>
                          <tbody>
                            {scrapedData.map((row, i) => (
                              <tr key={i} className="border-b border-slate-900 hover:bg-slate-900/30">
                                <td className="p-2 border-r border-slate-800 text-white font-bold">{row.name}</td>
                                <td className="p-2 border-r border-slate-800 text-slate-400">{row.category}</td>
                                <td className="p-2 border-r border-slate-800 text-emerald-400 hover:underline cursor-pointer">{row.email}</td>
                                <td className="p-2 text-slate-300 font-semibold">{row.phone}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* WHATSAPP OUTPUT */}
                  {activeTab === 'whatsapp' && receivedMessage && (
                    <div className="flex flex-col items-center">
                      <div className="w-full max-w-sm bg-slate-950 border border-slate-800 rounded-3xl p-4 shadow-xl flex items-start gap-3">
                        <div className="h-10 w-10 shrink-0 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
                          WA
                        </div>
                        <div className="flex-1 text-left">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-mono text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Swift Automation Alert</span>
                            <span className="text-[9px] text-slate-500 font-mono">Just Now</span>
                          </div>
                          <div className="p-3 rounded-2xl bg-slate-900 text-xs text-slate-300 font-sans border border-slate-800 leading-normal">
                            🔔 <strong className="text-white">New Lead Received!</strong><br/>
                            👤 <strong>Client:</strong> {leadName}<br/>
                            🎯 <strong>Service:</strong> {leadService}<br/>
                            🕒 <strong>Submitted AST:</strong> {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}<br/>
                            🚀 <em>SLA Response clock initiated (15m limit).</em>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SEO OUTPUT */}
                  {activeTab === 'seo' && seoRank && (
                    <div className="space-y-3 text-left">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-amber-400 uppercase tracking-wider font-extrabold flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" /> LOCAL MAP PACK POSITIONS (RIYADH)
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">Live audit</span>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* Map Grid view */}
                        <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl font-mono text-[10px] space-y-1.5">
                          <div className="flex justify-between items-center text-slate-500 font-bold border-b border-slate-900 pb-1">
                            <span>SERP Placement</span>
                            <span>Rank Pos</span>
                          </div>
                          <div className="flex justify-between items-center py-0.5">
                            <span className="text-slate-300">1. Riyadh Elite Flow Co.</span>
                            <span className="px-1.5 py-0.5 rounded bg-emerald-950/40 text-emerald-400 font-bold">#1</span>
                          </div>
                          <div className="flex justify-between items-center py-0.5">
                            <span className="text-slate-300">2. Olaya Plumbing Masters</span>
                            <span className="px-1.5 py-0.5 rounded bg-emerald-950/40 text-emerald-400 font-bold">#2</span>
                          </div>
                          <div className="flex justify-between items-center py-0.5">
                            <span className="text-slate-300">3. Gulf Core Services</span>
                            <span className="px-1.5 py-0.5 rounded bg-emerald-950/40 text-emerald-400 font-bold">#3</span>
                          </div>
                          <div className="flex justify-between items-center py-0.5 border-t border-slate-900/80 pt-1 text-rose-400 font-bold">
                            <span>4. Your Business Listing</span>
                            <span className="px-1.5 py-0.5 rounded bg-rose-950/40 text-rose-400">#4</span>
                          </div>
                        </div>

                        {/* Audit checklist */}
                        <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                          <span className="block font-mono text-[9px] text-slate-500 uppercase font-bold">Required Optimization Actions</span>
                          <div className="flex items-start gap-1.5 text-[10.5px]">
                            <AlertCircle className="h-3.5 w-3.5 text-rose-400 shrink-0 mt-0.5" />
                            <p className="text-slate-300 leading-normal font-sans"><strong className="text-white">Structured Schema:</strong> Add localized latitude/longitude JSON-LD tags.</p>
                          </div>
                          <div className="flex items-start gap-1.5 text-[10.5px]">
                            <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <p className="text-slate-400 leading-normal font-sans"><strong className="text-slate-300">Site Speed Audit:</strong> React server-side optimization is already passing (99/100).</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
