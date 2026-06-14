"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Anchor } from "lucide-react";
import { ASSISTANT_QA } from "@/lib/constants";

export function YachtAssistant() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "bot" | "user"; text: string }[]>([
    {
      role: "bot",
      text: "Salam! Mən Yaxta köməkçisiyəm. Qiymətlər, tədbirlər və rezervasiya haqqında sual verə bilərsiniz.",
    },
  ]);
  const [input, setInput] = useState("");

  const findAnswer = (question: string): string => {
    const q = question.toLowerCase();
    for (const qa of ASSISTANT_QA) {
      if (qa.keywords.some((k) => q.includes(k))) return qa.answer;
    }
    return "Bu suala cavab tapa bilmədim. Rezervasiya formasını doldurmağı tövsiyə edirəm və ya WhatsApp ilə əlaqə saxlayın.";
  };

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text: findAnswer(text) }]);
    }, 500);
  };

  const quickQuestions = [
    "Qiymətlər necədir?",
    "1 saat neçəyədir?",
    "Tədbir etmək olar?",
    "Boş tarix necə yoxlanılır?",
  ];

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-36 left-4 z-40 flex items-center gap-2 rounded-full bg-ocean px-4 py-3 text-sm font-semibold shadow-lg shadow-ocean/30 transition-transform hover:scale-105 md:bottom-6"
      >
        <Anchor className="h-5 w-5" />
        <span className="hidden sm:inline">Yaxta köməkçisi</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-36 left-4 z-50 flex h-[420px] w-[340px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-navy-light shadow-2xl md:bottom-20"
          >
            <div className="flex items-center justify-between bg-ocean px-4 py-3">
              <div className="flex items-center gap-2">
                <Anchor className="h-5 w-5 text-cyan-soft" />
                <span className="font-semibold">Yaxta köməkçisi</span>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${
                    msg.role === "bot"
                      ? "bg-white/10 text-white/90"
                      : "ml-auto bg-orange text-white"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 p-3">
              <div className="mb-2 flex flex-wrap gap-1">
                {quickQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="rounded-full bg-white/10 px-2 py-1 text-[10px] hover:bg-white/20"
                  >
                    {q}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                  placeholder="Sualınızı yazın..."
                  className="!py-2 text-sm"
                />
                <button onClick={() => sendMessage(input)} className="rounded-xl bg-orange p-2">
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <Link
                href="/rezervasiya"
                className="mt-2 flex items-center justify-center gap-1 text-xs text-cyan-soft hover:underline"
              >
                <MessageCircle className="h-3 w-3" />
                Rezervasiya formasına keç
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
