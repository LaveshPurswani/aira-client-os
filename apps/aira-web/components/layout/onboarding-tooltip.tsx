'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useLocalStorage } from '@/hooks';

const TOOLTIP_KEY = 'aira_onboarding_tooltip_seen';

export function OnboardingTooltip() {
  const [hasSeenTooltip, setHasSeenTooltip] = useLocalStorage(TOOLTIP_KEY, false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show if not seen before, and delay slightly for smooth entrance
    if (!hasSeenTooltip) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, [hasSeenTooltip]);

  const handleDismiss = () => {
    setIsVisible(false);
    // Wait for exit animation to finish before persisting state
    setTimeout(() => setHasSeenTooltip(true), 300);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="fixed bottom-24 md:bottom-28 left-0 right-0 mx-auto w-fit z-50 pointer-events-none"
        >
          <div className="bg-primary text-primary-foreground px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 pointer-events-auto max-w-[90vw] md:max-w-md">
            <div className="flex flex-col">
              <span className="font-semibold text-sm">Welcome to Workspace!</span>
              <span className="text-xs opacity-90">Tap here to manage your connectors and rules.</span>
            </div>
            <button 
              onClick={handleDismiss}
              className="p-1 hover:bg-primary-foreground/20 rounded-full transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
            
            {/* Arrow pointing down */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-primary rotate-45 transform" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
