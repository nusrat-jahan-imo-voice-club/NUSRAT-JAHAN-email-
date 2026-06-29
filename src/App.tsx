/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  X, 
  Camera, 
  Send, 
  Smartphone, 
  CheckCircle, 
  RotateCcw, 
  Edit3, 
  Mail, 
  Settings, 
  ArrowLeft, 
  HelpCircle, 
  ExternalLink,
  ChevronRight,
  Info,
  Check
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Predefined fallback/alternative emails
const DEFAULT_EMAIL = "nusratjahan9629991@gmail.com";
const ALTERNATE_EMAIL = "shimakhatun00990@gmail.com";

export default function App() {
  // Application parameters (Fully customizable)
  const [recipientEmail, setRecipientEmail] = useState<string>(DEFAULT_EMAIL);
  const [subject, setSubject] = useState<string>("ইমুতে যুক্ত হওয়ার অনুরোধ");
  const [body, setBody] = useState<string>(
    "হ্যালো,\n\nআমি আপনার সাথে ইমুতে যুক্ত হতে চাই। দয়া করে আমাকে আপনার ইমুতে যুক্ত করে নিন।\n\nধন্যবাদ।"
  );
  const [profileName, setProfileName] = useState<string>("Nusrat Jahan");
  
  // App UI states
  const [showSimulation, setShowSimulation] = useState<boolean>(false);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [isMailTriggered, setIsMailTriggered] = useState<boolean>(false);
  const [simStep, setSimStep] = useState<number>(0);
  const [pulseCount, setPulseCount] = useState<number>(0);

  // Avatar path from generated asset
  const avatarPath = "/src/assets/images/nusrat_jahan_avatar_1782741756715.jpg";

  // Simulate animated steps for Gmail instructions
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (showSimulation) {
      interval = setInterval(() => {
        setSimStep((prev) => (prev + 1) % 3);
      }, 3500);
    } else {
      setSimStep(0);
    }
    return () => clearInterval(interval);
  }, [showSimulation]);

  // Click counter to trigger ripple effects in simulation
  useEffect(() => {
    const pulseInterval = setInterval(() => {
      setPulseCount((prev) => prev + 1);
    }, 2000);
    return () => clearInterval(pulseInterval);
  }, []);

  // Handle the action of sending mail
  const handleSendMail = () => {
    // Generate mailto link
    const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Redirect user to their email client
    window.location.href = mailtoUrl;
    
    // Switch view to the Guidance & Animation screen
    setShowSimulation(true);
    setIsMailTriggered(true);
  };

  // Reset customization to defaults
  const resetToDefaults = () => {
    setRecipientEmail(DEFAULT_EMAIL);
    setSubject("ইমুতে যুক্ত হওয়ার অনুরোধ");
    setBody("হ্যালো,\n\nআমি আপনার সাথে ইমুতে যুক্ত হতে চাই। দয়া করে আমাকে আপনার ইমুতে যুক্ত করে নিন।\n\nধন্যবাদ।");
    setProfileName("Nusrat Jahan");
    setShowSettings(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center p-4 md:p-6 font-sans overflow-x-hidden relative">
      {/* Background ambient lighting */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Header Actions / Title */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-20 pointer-events-none">
        <div className="bg-slate-800/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-slate-700/50 flex items-center gap-2 pointer-events-auto">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[11px] font-semibold text-slate-300">ইমুতে যুক্ত হোন অ্যাপ</span>
        </div>

        <div className="flex gap-2 pointer-events-auto">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="flex items-center justify-center w-9 h-9 bg-slate-800/80 backdrop-blur-md hover:bg-slate-700 active:bg-slate-750 text-slate-200 border border-slate-700/50 rounded-full transition-all shadow-md cursor-pointer"
            title="মেইল ডাটা পরিবর্তন করুন"
          >
            <Settings size={15} className="animate-spin-slow text-slate-300" />
          </button>
          
          {recipientEmail !== DEFAULT_EMAIL && (
            <button
              onClick={resetToDefaults}
              className="flex items-center justify-center w-9 h-9 bg-slate-800/80 backdrop-blur-md hover:bg-slate-700 text-rose-400 border border-rose-500/20 rounded-full transition-all cursor-pointer"
              title="ডিফল্ট রিসেট"
            >
              <RotateCcw size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Center Device Container */}
      <div className="w-full max-w-md flex justify-center items-center py-8 z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="relative w-full max-w-[365px] aspect-[9/19] bg-[#121212] rounded-[52px] p-3.5 border-[6px] border-slate-700/85 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] ring-1 ring-slate-800"
        >
          {/* Device Speaker & Camera Notch */}
          <div className="absolute top-5 left-1/2 transform -translate-x-1/2 w-28 h-6 bg-black rounded-full z-40 flex items-center justify-between px-3">
            <div className="w-1.5 h-1.5 bg-neutral-800 rounded-full"></div>
            <div className="w-12 h-1 bg-neutral-900 rounded-full"></div>
            <div className="w-2.5 h-2.5 bg-blue-900/40 rounded-full border border-blue-900/30 flex items-center justify-center">
              <div className="w-1 h-1 bg-cyan-400/80 rounded-full"></div>
            </div>
          </div>

          {/* Inner Phone Screen */}
          <div className="relative w-full h-full bg-white rounded-[38px] overflow-hidden flex flex-col text-slate-800 z-30 select-none">
            
            {/* Phone Status Bar */}
            <div className="w-full h-11 bg-transparent px-6 pt-2 flex justify-between items-center text-[11px] font-semibold text-zinc-800 z-40">
              <span>09:41</span>
              <div className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.79-1.79C9.09 19.64 10.51 20 12 20c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 15c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/>
                </svg>
                <div className="w-5 h-2.5 border border-zinc-700 rounded-sm p-[1px] flex items-center">
                  <div className="w-3 h-full bg-zinc-700 rounded-2xs"></div>
                </div>
              </div>
            </div>

            {/* View Container with Transitions */}
            <div className="flex-1 flex flex-col relative overflow-hidden bg-zinc-50">
              <AnimatePresence mode="wait">
                
                {/* SCREEN 1: Profile View */}
                {!showSimulation ? (
                  <motion.div
                    key="profile-screen"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.3 }}
                    className="flex-1 flex flex-col"
                  >
                    {/* Top Bar matching screenshot */}
                    <div className="flex justify-between items-center px-4 py-3 border-b border-zinc-100 bg-white">
                      <div className="text-[12px] font-medium text-zinc-600 truncate max-w-[200px]" title={recipientEmail}>
                        {recipientEmail}
                      </div>
                      <button 
                        className="p-1 rounded-full hover:bg-zinc-100 transition-colors text-zinc-500 hover:text-zinc-800 cursor-pointer"
                        onClick={() => alert("মেনু কাস্টমাইজ করতে উপরের ডানদিকের সেটিংস বাটন ক্লিক করুন।")}
                      >
                        <X size={18} />
                      </button>
                    </div>

                    {/* Main Profile Info Card Area */}
                    <div className="flex-1 flex flex-col items-center justify-center px-6 py-6 text-center">
                      
                      {/* Profile Image with Camera badge */}
                      <div className="relative mb-6 group">
                        <motion.div 
                          whileHover={{ scale: 1.03 }}
                          className="w-32 h-32 rounded-full overflow-hidden border-2 border-white shadow-md bg-zinc-100 relative"
                        >
                          <img 
                            src={avatarPath} 
                            alt="Nusrat Jahan" 
                            className="w-full h-full object-cover object-top"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              e.currentTarget.src = `https://picsum.photos/seed/nusrat/300/300`;
                            }}
                          />
                        </motion.div>
                        
                        {/* Floating Camera Button as in screenshot */}
                        <motion.div 
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setShowSettings(true)}
                          className="absolute bottom-0 right-1 bg-white hover:bg-zinc-100 border border-zinc-200 text-zinc-600 p-2 rounded-full shadow-md cursor-pointer flex items-center justify-center"
                          title="প্রোফাইল ইমেজ কাস্টমাইজ করুন"
                        >
                          <Camera size={15} />
                        </motion.div>
                      </div>

                      {/* Heading: Hi, Nusrat Jahan! */}
                      <h2 className="text-2xl font-bold text-zinc-800 tracking-tight mb-2">
                        Hi, {profileName}!
                      </h2>
                      
                      <p className="text-[13px] text-zinc-500 max-w-xs mb-8 leading-relaxed">
                        আপনাকে সরাসরি মেসেজের মাধ্যমে ইমুতে অ্যাড করতে নিচের বাটনটিতে ক্লিক করুন।
                      </p>

                      {/* Action Button: Replaced with "Nusrat Jahan কে মেসেজে পাঠান" */}
                      <motion.button
                        onClick={handleSendMail}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-3.5 px-5 bg-transparent border-[1.5px] border-zinc-400 hover:border-emerald-600 hover:bg-emerald-50/20 active:bg-emerald-100/30 text-[#137333] hover:text-[#0f5b28] font-semibold text-[15px] rounded-full transition-all duration-200 shadow-sm cursor-pointer flex items-center justify-center gap-2 relative overflow-hidden"
                      >
                        <span className="truncate">{profileName} কে মেসেজে পাঠান</span>
                        <span className="flex h-2.5 w-2.5 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                        </span>
                      </motion.button>

                      {/* Helpful tips indicator */}
                      <div className="mt-8 flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-[11px]">
                        <Info size={13} className="flex-shrink-0" />
                        <span>মেসেজ বডি স্বয়ংক্রিয়ভাবে টাইপ করা থাকবে</span>
                      </div>
                    </div>

                    {/* Google footer representation */}
                    <div className="p-4 bg-zinc-100 border-t border-zinc-200 text-[11px] text-zinc-500 flex justify-between items-center">
                      <span>ইমুতে যুক্ত হোন অ্যাপ</span>
                      <div className="flex gap-2">
                        <span className="hover:underline cursor-pointer">গোপনীয়তা</span>
                        <span>•</span>
                        <span className="hover:underline cursor-pointer">শর্তাবলী</span>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="simulation-screen"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.3 }}
                    className="flex-1 flex flex-col bg-zinc-100"
                  >
                    {/* Top Bar for Simulator Screen */}
                    <div className="flex items-center justify-between px-3 py-2 bg-slate-900 text-white shadow-sm">
                      <button 
                        onClick={() => {
                          setShowSimulation(false);
                          setIsMailTriggered(false);
                        }}
                        className="flex items-center gap-1 text-[12px] text-slate-300 hover:text-white p-1 cursor-pointer"
                      >
                        <ArrowLeft size={16} />
                        <span>পিছনে</span>
                      </button>
                      <span className="text-[12px] font-bold text-slate-100">জিমেইল এনিমেশন নির্দেশিকা</span>
                      <div className="w-8"></div>
                    </div>

                    {/* Simulated Android Gmail App Enclosure */}
                    <div className="flex-1 p-3 flex flex-col justify-between">
                      
                      {/* The Gmail App Mockup Box */}
                      <div className="bg-white rounded-2xl shadow-md border border-zinc-200 overflow-hidden flex flex-col h-[240px] relative">
                        
                        {/* Gmail Composer Header */}
                        <div className="flex items-center justify-between px-3 py-2.5 bg-zinc-50 border-b border-zinc-200">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                            <span className="text-xs font-bold text-zinc-700">জিমেইল কম্পোজ</span>
                          </div>
                          
                          {/* Animated Send Button inside the mockup */}
                          <div className="flex items-center gap-3">
                            <svg className="w-4 h-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                            </svg>
                            
                            {/* Blue Send Paper Airplane Button */}
                            <div className="relative">
                              <button className="p-1.5 bg-blue-600 text-white rounded-full flex items-center justify-center cursor-default z-10">
                                <Send size={12} className="transform rotate-45 -translate-x-[1px] translate-y-[1px]" />
                              </button>
                              
                              {/* Target Click Ring animation directly on the button */}
                              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 z-20 pointer-events-none">
                                <span className="pulsing-click-target"></span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Gmail Fields inside Mockup */}
                        <div className="p-2 text-[11px] space-y-1.5 border-b border-zinc-100">
                          <div className="flex border-b border-zinc-100 pb-1">
                            <span className="text-zinc-400 w-9">From:</span>
                            <span className="text-blue-600 font-semibold truncate flex items-center gap-1">
                              আপনার সক্রিয় জিমেইল অ্যাকাউন্ট 
                              <span className="text-[9px] bg-blue-50 text-blue-600 border border-blue-100 px-1 rounded-sm font-normal">স্বয়ংক্রিয় বসবে</span>
                            </span>
                          </div>
                          <div className="flex border-b border-zinc-100 pb-1">
                            <span className="text-zinc-400 w-9">To:</span>
                            <span className="text-zinc-700 font-medium truncate">{recipientEmail}</span>
                          </div>
                          <div className="flex border-b border-zinc-100 pb-1">
                            <span className="text-zinc-400 w-9">Subject:</span>
                            <span className="text-zinc-700 font-medium truncate">{subject}</span>
                          </div>
                        </div>

                        {/* Email Body Preview inside Mockup */}
                        <div className="flex-1 p-2.5 bg-zinc-50/50 text-[11px] text-zinc-600 overflow-y-auto leading-relaxed select-none">
                          <p className="whitespace-pre-line text-zinc-500">{body}</p>
                        </div>

                        {/* Animated Clicking Finger Pointer */}
                        <motion.div
                          animate={{
                            x: [240, 290, 290, 240],
                            y: [160, 22, 22, 160],
                            scale: [1, 1, 0.85, 1],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                            times: [0, 0.4, 0.6, 1],
                          }}
                          className="absolute pointer-events-none z-30"
                          style={{ left: 10, top: 10 }}
                        >
                          <div className="flex flex-col items-center">
                            {/* Cursor / Pointer Finger SVG */}
                            <svg className="w-7 h-7 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] text-blue-500 fill-current" viewBox="0 0 24 24">
                              <path d="M9 11.24V7.5a2.5 2.5 0 0 1 5 0v3.74c1.21-.81 2-2.18 2-3.74C16 4.46 13.54 2 10.5 2S5 4.46 5 7.5c0 1.56.79 2.93 2 3.74zm9.84 4.63l-4.54-2.26a1.5 1.5 0 0 0-1.39.05L11 14.8V9.5a1.5 1.5 0 0 0-3 0v10.37l-3.32-.7a1.51 1.51 0 0 0-1.57.85c-.29.62-.07 1.34.49 1.71l4.73 3.16c.46.3.99.46 1.54.46h6.73a3 3 0 0 0 3-3V17.5a1.5 1.5 0 0 0-1.16-1.63z" />
                            </svg>
                            <div className="text-[9px] bg-blue-600 text-white font-bold py-0.5 px-1.5 rounded-md mt-1 scale-90 whitespace-nowrap shadow-sm">
                              এখানে চাপুন
                            </div>
                          </div>
                        </motion.div>
                      </div>

                      {/* Explanation Box underneath */}
                      <div className="bg-white rounded-2xl p-4 border border-zinc-200 shadow-sm flex-1 flex flex-col justify-center">
                        <h3 className="text-[14px] font-bold text-zinc-800 flex items-center gap-1.5 mb-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block animate-ping"></span>
                          <span>১টি শেষ কাজ বাকি!</span>
                        </h3>
                        
                        <p className="text-[12px] text-zinc-600 leading-relaxed mb-3">
                          আপনার ফোনের জিমেইল অ্যাপ ইতিমধ্যে ওপেন হয়েছে। উপরে এনিমেশনের মতো, জিমেইলের উপরে ডানদিকের কোণায় থাকা নীল রঙের <strong className="text-zinc-800">সেন্ড বাটন</strong> চাপুন।
                        </p>

                        <div className="bg-amber-50 border border-amber-200/50 rounded-xl p-2.5 text-[11px] text-amber-800 mb-4 leading-normal flex flex-col gap-1.5">
                          <div className="flex items-start gap-1.5">
                            <Info size={14} className="flex-shrink-0 mt-0.5 text-amber-600" />
                            <span>আপনার জিমেইল অ্যাপে যে অ্যাকাউন্টটি সক্রিয় আছে, <strong className="text-amber-900">From</strong> এর জায়গায় স্বয়ংক্রিয়ভাবে সেটিই বসে যাবে।</span>
                          </div>
                          <div className="pl-5 text-[10px] text-amber-700">
                            (নিরাপত্তাজনিত কারণে কোনো ওয়েবসাইট সরাসরি আপনার জিমেইল অ্যাকাউন্টের ভেতর হস্তক্ষেপ করতে পারে না; এটি জিমেইল অ্যাপ নিজেই সুরক্ষিত উপায়ে পরিচালনা করে থাকে)।
                          </div>
                        </div>

                        {/* Direct Actions inside Simulator Screen */}
                        <div className="space-y-2">
                          <motion.button
                            whileTap={{ scale: 0.97 }}
                            onClick={handleSendMail}
                            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-[13px] rounded-xl flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                          >
                            <Mail size={14} />
                            <span>জিমেইল অ্যাপ পুনরায় ওপেন করুন</span>
                          </motion.button>

                          <button
                            onClick={() => {
                              setShowSimulation(false);
                              setIsMailTriggered(false);
                            }}
                            className="w-full py-2 hover:bg-zinc-100 text-zinc-500 hover:text-zinc-700 font-semibold text-[12px] rounded-xl text-center cursor-pointer transition-colors"
                          >
                            প্রোফাইলে ফিরে যান
                          </button>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Phone Bar Home Indicator */}
            <div className="w-full h-5 bg-transparent flex justify-center items-center z-40">
              <div className="w-32 h-1 bg-zinc-800/80 rounded-full"></div>
            </div>

          </div>
        </motion.div>
      </div>

      {/* Slide-out Customization Panel / Drawer */}
      <AnimatePresence>
        {showSettings && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSettings(false)}
              className="fixed inset-0 bg-black z-40 cursor-pointer"
            />

            {/* Config Drawer */}
            <motion.div 
              initial={{ y: "100%", opacity: 0.5 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0.5 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-slate-900 border-t border-slate-800 rounded-t-[32px] shadow-2xl p-6 z-50 text-slate-100 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center pb-4 border-b border-slate-800 mb-5">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Edit3 size={18} className="text-emerald-400" />
                    মেইল ডাটা এডিট করুন
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">আপনার পছন্দমত ডাটা দিয়ে জিমেইল লিংক কাস্টমাইজ করুন</p>
                </div>
                <button 
                  onClick={() => setShowSettings(false)}
                  className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors text-slate-400 hover:text-white cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-4">
                {/* Preset Fast Switch */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5">দ্রুত মেইল ঠিক করুন</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setRecipientEmail(DEFAULT_EMAIL)}
                      className={`py-2 px-3 text-xs rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        recipientEmail === DEFAULT_EMAIL 
                          ? "bg-emerald-500/10 border-emerald-500/50 text-emerald-400" 
                          : "bg-slate-800/50 border-slate-800 hover:bg-slate-800 text-slate-300"
                      }`}
                    >
                      <div className="truncate">
                        <span className="block font-bold">Nusrat Jahan</span>
                        <span className="text-[10px] opacity-70 truncate block">{DEFAULT_EMAIL}</span>
                      </div>
                      {recipientEmail === DEFAULT_EMAIL && <Check size={14} className="flex-shrink-0" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setRecipientEmail(ALTERNATE_EMAIL)}
                      className={`py-2 px-3 text-xs rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        recipientEmail === ALTERNATE_EMAIL 
                          ? "bg-emerald-500/10 border-emerald-500/50 text-emerald-400" 
                          : "bg-slate-800/50 border-slate-800 hover:bg-slate-800 text-slate-300"
                      }`}
                    >
                      <div className="truncate">
                        <span className="block font-bold">HTML Default</span>
                        <span className="text-[10px] opacity-70 truncate block">{ALTERNATE_EMAIL}</span>
                      </div>
                      {recipientEmail === ALTERNATE_EMAIL && <Check size={14} className="flex-shrink-0" />}
                    </button>
                  </div>
                </div>

                {/* Profile Name Field */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5">প্রোফাইল নাম (Profile Name)</label>
                  <input
                    type="text"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 hover:border-slate-600 focus:border-emerald-500 rounded-xl px-3 py-2 text-sm text-slate-100 outline-none transition-colors"
                  />
                </div>

                {/* Recipient Email Address Input */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5">প্রাপকের ইমেইল (To Email)</label>
                  <input
                    type="email"
                    value={recipientEmail}
                    onChange={(e) => setRecipientEmail(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 hover:border-slate-600 focus:border-emerald-500 rounded-xl px-3 py-2 text-sm text-slate-100 outline-none transition-colors"
                    placeholder="email@example.com"
                  />
                </div>

                {/* Email Subject Input */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5">ইমেইল বিষয় (Subject)</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 hover:border-slate-600 focus:border-emerald-500 rounded-xl px-3 py-2 text-sm text-slate-100 outline-none transition-colors"
                  />
                </div>

                {/* Email Body TextArea Input */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5">ইমেইল বার্তা (Email Body)</label>
                  <textarea
                    value={body}
                    rows={4}
                    onChange={(e) => setBody(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 hover:border-slate-600 focus:border-emerald-500 rounded-xl px-3 py-2 text-sm text-slate-100 outline-none transition-colors resize-none leading-relaxed"
                  />
                </div>

                {/* Actions inside drawer */}
                <div className="pt-4 grid grid-cols-2 gap-3 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={resetToDefaults}
                    className="py-2.5 px-4 bg-slate-800 hover:bg-slate-750 text-slate-300 font-semibold text-xs rounded-xl border border-slate-700 hover:border-slate-600 cursor-pointer transition-colors"
                  >
                    ডিফল্ট রিসেট করুন
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSettings(false)}
                    className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer transition-colors text-center"
                  >
                    কাস্টমাইজেশন সেভ করুন
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

