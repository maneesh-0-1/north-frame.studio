"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import BlueprintGrid from "@/components/BlueprintGrid";
import { Terminal } from "lucide-react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus("loading");
    
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        throw new Error("Failed to subscribe");
      }

      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("idle"); // In a real app you might want to show an error state
      alert("Something went wrong. Please try again.");
    }
  };

  const words = "Digital Experiences Engineered for Impact.".split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const wordVariants = {
    hidden: { y: 20, opacity: 0, filter: "blur(4px)" },
    visible: { 
      y: 0, 
      opacity: 1, 
      filter: "blur(0px)",
      transition: { type: "spring" as const, stiffness: 200, damping: 20 } 
    },
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      <BlueprintGrid />

      {/* Main Container Container */}
      <div className="z-10 w-full max-w-4xl px-6 relative">
        {/* Central Hero Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative bg-white/5 backdrop-blur-md border border-white/10 p-8 md:p-12 rounded-2xl"
        >
          {/* Header Micro-Copy */}
          <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center mb-12 font-mono text-xs text-white/60 tracking-wider">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Terminal size={14} />
              <span>Project: Northframe Digital</span>
            </div>
            <div className="flex items-center gap-3 border border-white/10 bg-white/5 px-3 py-1.5 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span>STATUS: CRAFTING DIGITAL EXPERIENCES</span>
            </div>
          </div>

          {/* Main Content */}
          <div className="mb-10">
            <motion.h1 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight"
            >
              {words.map((word, index) => (
                <motion.span 
                  key={index} 
                  variants={wordVariants}
                  className="inline-block mr-3 md:mr-4"
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="text-lg md:text-xl text-white/70 max-w-2xl leading-relaxed"
            >
              We are refining our craft. Northframe is returning as the premier partner for UI/UX Design, Web Development, and Social Media Strategy.
            </motion.p>
          </div>

          {/* Functional Elements */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="space-y-8"
          >
            {/* System Hydration */}
            <div className="space-y-3">
              <div className="font-mono text-[10px] text-white/50 tracking-widest uppercase">
                [LOADING CREATIVE EXCELLENCE: 85%]
              </div>
              <div className="h-[2px] w-full bg-white/10 relative overflow-hidden">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: "85%" }}
                  transition={{ delay: 1.8, duration: 2, ease: "circOut" }}
                  className="absolute top-0 left-0 h-full bg-white"
                />
              </div>
            </div>

            {/* Lead Capture */}
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 pt-4">
              {status === "success" ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full bg-white/10 border border-green-500/30 px-4 py-4 text-sm font-mono text-green-400 rounded-xl flex items-center justify-center"
                >
                  ACCESS REQUEST RECEIVED. WE WILL BE IN TOUCH.
                </motion.div>
              ) : (
                <>
                  <div className="relative flex-grow">
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      disabled={status === "loading"}
                      placeholder="JOIN THE WAITLIST (EMAIL)" 
                      className="w-full bg-transparent border border-white/20 px-4 py-4 text-sm font-mono text-white placeholder-white/30 focus:outline-none focus:border-white transition-colors rounded-xl disabled:opacity-50"
                    />
                    <motion.div 
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-2 h-4 bg-white/80 pointer-events-none hidden sm:block"
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={status === "loading"}
                    className="bg-white text-black border border-white px-8 py-4 font-mono text-sm font-bold tracking-wider hover:bg-transparent hover:text-white transition-all shrink-0 cursor-pointer uppercase rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === "loading" ? "[PROCESSING...]" : "[GET EARLY ACCESS]"}
                  </button>
                </>
              )}
            </form>
          </motion.div>
        </motion.div>
      </div>

      {/* Technical Footer Ticker */}
      <div className="fixed bottom-0 left-0 w-full border-t border-white/10 bg-black/50 backdrop-blur-md overflow-hidden z-20">
        <div className="flex whitespace-nowrap py-2 font-mono text-[10px] tracking-widest text-white/50 w-full overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              repeat: Infinity, 
              ease: "linear", 
              duration: 25 
            }}
            className="flex w-max"
          >
            <div className="flex gap-8 px-4">
              <span>UI/UX DESIGN // WEB DEVELOPMENT // BRAND IDENTITY // SOCIAL MEDIA // DIGITAL STRATEGY // ESTIMATED LAUNCH: Q3 2026.</span>
              <span>UI/UX DESIGN // WEB DEVELOPMENT // BRAND IDENTITY // SOCIAL MEDIA // DIGITAL STRATEGY // ESTIMATED LAUNCH: Q3 2026.</span>
            </div>
            <div className="flex gap-8 px-4">
              <span>UI/UX DESIGN // WEB DEVELOPMENT // BRAND IDENTITY // SOCIAL MEDIA // DIGITAL STRATEGY // ESTIMATED LAUNCH: Q3 2026.</span>
              <span>UI/UX DESIGN // WEB DEVELOPMENT // BRAND IDENTITY // SOCIAL MEDIA // DIGITAL STRATEGY // ESTIMATED LAUNCH: Q3 2026.</span>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
