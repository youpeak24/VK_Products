import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MessageSquare, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { LUXURY_EASE } from '@/components/animations/MotionPrimitives';
import { siteConfig } from '@/config/siteConfig';

const INITIAL_ASSISTANT_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Welcome to VK Products. I can tell you about our herbal lehyam (NAVJEEVAN), ladies purses, gents leather purses, men\'s belts and cosmetics, or how to send an enquiry. This website is for showcase only.',
};

const QUICK_PROMPTS = [
  'What products do you show?',
  'What is NAVJEEVAN?',
  'Tell me about the purses and belts',
  'Do you have cosmetics?',
  'How can I send an enquiry?',
];

function getLocalFallbackResponse(question = '') {
  const q = question.toLowerCase();
  if (/\b(price|cost|mrp|buy|order|cart|checkout|discount|ship|shipping|delivery|deliver|pay|payment|sell|sale)\b/.test(q)) {
    return 'This website is for showcase only. We do not take orders, sell products, deliver anything or show prices here. You can send a general enquiry on the Contact Us page.';
  }
  if (/\b(purse|wallet|belt|belts|cosmetic|cosmetics|ladies|gents|bag)\b/.test(q)) {
    return 'VK Products also shows ladies purses, gents leather purses, men\'s belts and cosmetics on the Collections page. All visuals are demo only, and the actual product may vary slightly.';
  }
  if (/\b(pack|size|weight|250|750|1\s?kg|starter|standard|extended)\b/.test(q)) {
    return 'NAVJEEVAN is shown in three pack sizes: the 250 g Starter Pack, the 750 g Standard Pack and the 1 kg Extended Pack.';
  }
  if (/\b(cure|treat|prevent|heal|dose|dosage|medical|health)\b/.test(q)) {
    return 'We provide general product information only and do not offer medical advice, treatment claims, or dosage instructions. Please consult a qualified healthcare professional.';
  }
  return 'VK Products shows five products: NAVJEEVAN herbal lehyam, ladies purses, gents leather purses, men\'s belts and cosmetics. This website is for showcase only. You can see them all on the Home page.';
}

export function BrandChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_ASSISTANT_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const toggleBtnRef = useRef(null);
  const inputRef = useRef(null);
  const scrollEndRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 120);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInputValue('');
    setIsLoading(true);

    try {
      const apiMessages = nextHistory
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        throw new Error('Unavailable endpoint');
      }

      const data = await res.json();
      const replyText = data?.reply?.trim() || getLocalFallbackResponse(trimmed);

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: replyText,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: getLocalFallbackResponse(trimmed),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const handleReset = () => {
    if (isLoading) return;
    setMessages([INITIAL_ASSISTANT_MESSAGE]);
    setInputValue('');
    inputRef.current?.focus();
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-7 sm:right-7 z-[55] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            key="vk-chat-drawer"
            role="dialog"
            aria-label="VK Products Informational Concierge"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 16, scale: 0.97 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.97 }
            }
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[75svh] flex flex-col bg-[#FFFFFF] text-[#17332B] border border-[#3CC9A3]/60 shadow-[0_28px_64px_-16px_rgba(7,80,60,0.45)] overflow-hidden rounded-3xl"
          >
            {/* Header */}
            <div className="bg-vk-gradient text-[#FFFFFF] px-5 py-4 border-b border-[#3CC9A3]/35 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs text-accent font-semibold">
                  {siteConfig.brand.displayName}
                </p>
                <h2 className="font-display text-xl text-[#FFFFFF] leading-tight truncate">
                  VK Products Guide
                </h2>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  className="flex h-9 w-9 items-center justify-center border border-[#3CC9A3]/30 text-[#D3F8EA] hover:bg-[#3CC9A3]/15 transition-colors rounded-full"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    toggleBtnRef.current?.focus();
                  }}
                  aria-label="Close chat assistant"
                  className="flex h-9 w-9 items-center justify-center border border-[#3CC9A3]/30 text-[#FFFFFF] hover:bg-[#3CC9A3] hover:text-[#07503C] transition-colors rounded-full"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages Thread */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 min-h-[240px]">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[86%] rounded-2xl px-4 py-3 text-[13px] leading-relaxed ${
                        isUser
                          ? 'bg-[#0B6E50] text-[#FFFFFF] border border-[#0B6E50]'
                          : 'bg-[#FFFFFF] text-[#17332B] border border-[#3CC9A3]/35 shadow-sm'
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.content}</p>
                    </div>
                  </div>
                );
              })}

              {/* Quick Prompts on initial view */}
              {messages.length === 1 && !isLoading && (
                <div className="pt-1 flex flex-wrap gap-2">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="text-left text-[11px] px-3 py-1.5 bg-[#F0FAF8] border border-[#3CC9A3]/40 text-[#0B6E50] hover:bg-[#0B6E50] hover:text-[#FFFFFF] transition-colors rounded-full"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-[#FFFFFF] border border-[#3CC9A3]/35 px-4 py-2.5 text-xs text-[#0B6E50]/70">
                    Composing reply...
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Helpful Navigation Strip */}
            <div className="px-4 py-2 bg-[#F0FAF8]/80 border-t border-[#0B6E50]/10 flex items-center justify-between text-xs text-[#0B6E50]/75">
              <div className="flex items-center gap-3">
                <Link
                  to="/#all-products"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-accent transition-colors"
                >
                  Products
                </Link>
                <Link
                  to="/product-packs"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-accent transition-colors"
                >
                  Packs
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-accent transition-colors"
                >
                  Contact
                </Link>
              </div>
              <span className="text-[#1560AE]">Informational</span>
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="bg-[#FFFFFF] border-t border-[#0B6E50]/15 p-3 flex items-center gap-2"
            >
              <label htmlFor="vk-chat-input" className="sr-only">
                Ask a question about VK Products
              </label>
              <input
                ref={inputRef}
                id="vk-chat-input"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about any product..."
                maxLength={600}
                disabled={isLoading}
                className="flex-1 min-w-0 rounded-full bg-[#FFFFFF] border border-[#0B6E50]/20 px-3.5 py-2.5 text-xs sm:text-[13px] text-[#17332B] placeholder:text-[#17332B]/45 focus:border-[#3CC9A3] focus:bg-[#FFFFFF]"
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#0B6E50] text-[#FFFFFF] hover:bg-[#1560AE] disabled:opacity-45 transition-colors rounded-full"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

            {/* Micro-Disclaimer */}
            <p className="bg-vk-gradient text-[#FFFFFF] px-4 py-2 text-xs leading-snug text-center">
              Showcase only: no orders, delivery or prices. Not medical advice.
            </p>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        ref={toggleBtnRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close VK Products Guide chat' : 'Open VK Products Guide chat'}
        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
        className="group flex items-center gap-2.5 rounded-full bg-vk-gradient text-[#FFFFFF] border border-[#3CC9A3]/75 px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_18px_38px_-10px_rgba(7,80,60,0.55)] hover:border-[#8FE8CF] transition-colors min-h-[48px]"
      >
        {isOpen ? (
          <X className="h-4 w-4 text-[#D3F8EA]" aria-hidden="true" />
        ) : (
          <MessageSquare className="h-4 w-4 text-[#D3F8EA]" aria-hidden="true" />
        )}
        <span className="hidden sm:inline text-xs font-medium">
          {isOpen ? 'Close Guide' : 'Ask VK Products'}
        </span>
        {!isOpen && (
          <Sparkles className="hidden sm:inline h-3 w-3 text-accent" aria-hidden="true" />
        )}
      </motion.button>
    </div>
  );
}
