'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { ChatMessage } from './ChatMessage';
import { useSwmsForm, type FormStep } from '@/hooks/useSwmsForm';
import { TRADES } from '@/lib/constants/trades';
import { AUSTRALIAN_STATES, STATE_INFO } from '@/lib/constants/states';
import type { AustralianState } from '@/types/swms';

interface Message {
  id: string;
  type: 'bot' | 'user';
  text: string;
}

function nextId() {
  return crypto.randomUUID();
}

const BOT_QUESTIONS: Record<string, string> = {
  greeting: "G'day! 👋 I'm here to help you create a WHS-compliant SWMS. What trade are you in?",
  description: "Nice one! Now describe the job in plain English — the more detail, the better your SWMS will be. What work are you doing?",
  state: "Got it. Which Australian state is the work in? I'll reference the exact WHS legislation.",
  address: "Almost done — what's the job site address? It goes on the document header.",
  generating: "On it! Generating your SWMS now. Claude is analysing the job and checking all 18 HRCW categories. This takes 15–30 seconds…",
};

export function ChatFlow() {
  const router = useRouter();
  const form = useSwmsForm();
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const addressRef = useRef<HTMLInputElement>(null);

  const [messages, setMessages] = useState<Message[]>([
    { id: nextId(), type: 'bot', text: BOT_QUESTIONS.greeting },
  ]);
  const [inputStep, setInputStep] = useState<FormStep>('trade');
  const [descText, setDescText] = useState('');
  const [addrText, setAddrText] = useState('');

  useEffect(() => {
    if (form.currentStep === 'done' && form.result) {
      router.push(`/preview/${form.result.id}`);
    }
  }, [form.currentStep, form.result, router]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const addBot = useCallback((text: string, delay = 400) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setMessages((prev) => [...prev, { id: nextId(), type: 'bot', text }]);
        resolve();
      }, delay);
    });
  }, []);

  const addUser = useCallback((text: string) => {
    setMessages((prev) => [...prev, { id: nextId(), type: 'user', text }]);
  }, []);

  const handleTradeSelect = useCallback(
    async (tradeId: string, tradeLabel: string) => {
      addUser(tradeLabel);
      form.setTrade(tradeId);
      setInputStep('generating');
      await addBot(BOT_QUESTIONS.description);
      setInputStep('description');
      setTimeout(() => textareaRef.current?.focus(), 100);
    },
    [addUser, addBot, form]
  );

  const handleDescriptionSubmit = useCallback(async () => {
    const trimmed = descText.trim();
    if (trimmed.length < 20) return;
    addUser(trimmed.length > 80 ? trimmed.slice(0, 80) + '…' : trimmed);
    form.setDescription(trimmed);
    setDescText('');
    setInputStep('generating');
    await addBot(BOT_QUESTIONS.state);
    setInputStep('state');
  }, [descText, addUser, addBot, form]);

  const handleStateSelect = useCallback(
    async (state: AustralianState) => {
      addUser(`${state} — ${STATE_INFO[state].name}`);
      form.setAustralianState(state);
      setInputStep('generating');
      await addBot(BOT_QUESTIONS.address);
      setInputStep('address');
      setTimeout(() => addressRef.current?.focus(), 100);
    },
    [addUser, addBot, form]
  );

  const handleAddressSubmit = useCallback(async () => {
    const trimmed = addrText.trim();
    if (trimmed.length < 5) return;
    addUser(trimmed);
    form.setSiteAddress(trimmed);
    setAddrText('');
    setInputStep('generating');
    await addBot(BOT_QUESTIONS.generating, 200);
    form.submitForGeneration(trimmed);
  }, [addrText, addUser, addBot, form]);

  useEffect(() => {
    if (form.error && form.currentStep === 'address') {
      addBot(`Something went wrong: ${form.error} You can try again below.`);
      setInputStep('address');
    }
  }, [form.error, form.currentStep, addBot]);

  const isGenerating = form.isGenerating || inputStep === 'generating';

  return (
    <div className="flex flex-col h-full">
      {/* Message history */}
      <div className="flex-1 overflow-y-auto chat-scroll px-4 py-5 space-y-4">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} type={msg.type}>
            {msg.text}
          </ChatMessage>
        ))}

        {/* Thinking dots */}
        {isGenerating && inputStep === 'generating' && form.currentStep !== 'generating' && (
          <ChatMessage type="bot" animate>
            <span className="flex gap-1 items-center py-0.5">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-2 h-2 rounded-full bg-teal-500 animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </span>
          </ChatMessage>
        )}

        {/* API generating */}
        {form.currentStep === 'generating' && (
          <ChatMessage type="bot" animate>
            <span className="flex items-center gap-2.5">
              <svg className="animate-spin h-4 w-4 text-teal-600 flex-shrink-0" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Generating your SWMS… this takes 15–30 seconds.
            </span>
          </ChatMessage>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      {inputStep !== 'generating' && form.currentStep !== 'generating' && form.currentStep !== 'done' && (
        <div className="border-t border-stone-200 bg-white px-4 pb-4">

          {/* Trade grid */}
          {inputStep === 'trade' && (
            <div className="pt-4">
              <div className="grid grid-cols-3 gap-2">
                {TRADES.filter((t) => t.id !== 'other').map((trade) => (
                  <button
                    key={trade.id}
                    onClick={() => handleTradeSelect(trade.id, trade.label)}
                    className="flex flex-col items-center gap-1.5 p-3 rounded-lg bg-white border border-stone-200 hover:border-teal-300 hover:bg-teal-50 active:bg-teal-100 transition-colors"
                  >
                    <span className="text-xl">{trade.emoji}</span>
                    <span className="text-xs text-stone-600 text-center leading-tight font-medium">{trade.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Job description */}
          {inputStep === 'description' && (
            <div className="pt-3 flex gap-2 items-end">
              <div className="flex-1">
                <textarea
                  ref={textareaRef}
                  value={descText}
                  onChange={(e) => {
                    setDescText(e.target.value);
                    e.target.style.height = 'auto';
                    e.target.style.height = Math.min(e.target.scrollHeight, 160) + 'px';
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey && descText.trim().length >= 20) {
                      e.preventDefault();
                      handleDescriptionSubmit();
                    }
                  }}
                  placeholder="E.g. Rewiring a 3-bedroom house in Parramatta — replacing switchboard and all circuits…"
                  rows={2}
                  maxLength={2000}
                  className="w-full bg-white border border-stone-200 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 rounded-lg px-3.5 py-3 text-sm text-stone-900 placeholder:text-stone-400 resize-none outline-none transition-colors"
                />
                <div className="flex justify-between mt-1 px-0.5">
                  {descText.length > 0 && descText.trim().length < 20 && (
                    <span className="text-xs text-stone-400">
                      {20 - descText.trim().length} more characters needed
                    </span>
                  )}
                  <span className={`text-xs ml-auto ${descText.length > 1800 ? 'text-amber-700' : 'text-stone-400'}`}>
                    {descText.length}/2000
                  </span>
                </div>
              </div>
              <button
                onClick={handleDescriptionSubmit}
                disabled={descText.trim().length < 20}
                className="flex-shrink-0 mb-6 w-10 h-10 rounded-lg bg-teal-700 hover:bg-teal-800 disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center transition-colors"
                aria-label="Send"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </button>
            </div>
          )}

          {/* State list */}
          {inputStep === 'state' && (
            <div className="pt-3 flex flex-col gap-1.5">
              {AUSTRALIAN_STATES.map((state) => (
                <button
                  key={state}
                  onClick={() => handleStateSelect(state)}
                  className="flex items-center justify-between px-4 py-3 rounded-lg bg-white border border-stone-200 hover:border-teal-300 hover:bg-teal-50 active:bg-teal-100 transition-colors text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-teal-700 w-9 text-sm">{state}</span>
                    <span className="text-sm text-stone-700">{STATE_INFO[state].name}</span>
                  </div>
                  <span className="text-xs text-stone-400 hidden sm:block">
                    {STATE_INFO[state].whsAct.split(' ').slice(0, 4).join(' ')}…
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Address */}
          {inputStep === 'address' && (
            <div className="pt-3 flex gap-2 items-center">
              <input
                ref={addressRef}
                type="text"
                value={addrText}
                onChange={(e) => setAddrText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && addrText.trim().length >= 5) {
                    handleAddressSubmit();
                  }
                }}
                placeholder="42 Smith Street, Parramatta NSW 2150"
                className="flex-1 bg-white border border-stone-200 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 rounded-lg px-3.5 py-3 text-sm text-stone-900 placeholder:text-stone-400 outline-none transition-colors"
              />
              <button
                onClick={handleAddressSubmit}
                disabled={addrText.trim().length < 5}
                className="flex-shrink-0 h-10 px-4 rounded-lg bg-teal-700 hover:bg-teal-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium transition-colors whitespace-nowrap"
              >
                Generate →
              </button>
            </div>
          )}

        </div>
      )}
    </div>
  );
}
