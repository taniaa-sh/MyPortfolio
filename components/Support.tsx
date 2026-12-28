"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

interface Message {
  id: string;
  persianDate: string;
  type: "AI" | "USER";
  content: string;
}

interface ChatResponse {
  choices?: {
    message?: {
      content?: string;
    };
  }[];
  message?: string;
}

const formatDate = () => {
  const now = new Date();

  return (
    now.toTimeString().slice(0, 5) +
    " - " +
    now.toLocaleDateString("fa-IR")
  );
};

const Support = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [isTyping, setIsTyping] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    setMessages([
      {
        id: crypto.randomUUID(),
        persianDate: formatDate(),
        type: "AI",
        content: "Hi 👋 How could I help you?",
      },
    ]);
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isTyping]);

  const sendGPTMessage = async (message: string): Promise<string> => {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    if (!res.ok) {
      throw new Error("Failed to get response");
    }

    const data: ChatResponse = await res.json();

    return (
      data?.choices?.[0]?.message?.content ||
      data?.message ||
      "No response received."
    );
  };

  const sendMessage = async () => {
    const trimmed = message.trim();

    if (!trimmed || trimmed.length > 100 || isTyping) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      persianDate: formatDate(),
      type: "USER",
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setIsTyping(true);

    try {
      const reply = await sendGPTMessage(trimmed);

      const botMessage: Message = {
        id: crypto.randomUUID(),
        persianDate: formatDate(),
        type: "AI",
        content: reply,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          persianDate: formatDate(),
          type: "AI",
          content:
            "Sorry, something went wrong. Please try again later.",
        },
      ]);
    } finally {
      setIsTyping(false);
      inputRef.current?.focus();
    }
  };

  return (
    <div className="w-full min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-10 text-white">

      {/* Chat Container */}
      <div
        className="
          relative w-full max-w-[650px]
          rounded-[24px] overflow-hidden
          border border-purple-400/20
          bg-[#110D1B]
          shadow-[0_20px_80px_rgba(0,0,0,0.4)]
        "
      >
        {/* Background Glow */}
        <div className="absolute -top-32 -right-20 w-72 h-72 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

        {/* Header */}
        <div
          className="
            relative flex items-center justify-between
            px-5 sm:px-7 py-5
            border-b border-white/[0.07]
            bg-white/[0.02]
          "
        >
          <div className="flex items-center gap-3">

            <div
              className="
                relative flex items-center justify-center
                w-12 h-12 rounded-2xl
                bg-gradient-to-br from-purple-500/20 to-pink-500/10
                border border-purple-400/20
              "
            >
              <Image
                src="/images/chatBot.png"
                width={28}
                height={28}
                alt="AI assistant"
              />

              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-400 border-2 border-[#110D1B]" />
            </div>

            <div className="flex flex-col gap-1">
              <h1 className="text-lg font-bold text-white">
                Support Assistant
              </h1>

              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className="text-xs text-gray-400">
                  Online and ready to help
                </span>
              </div>
            </div>
          </div>

          <div
            className="
              hidden sm:flex items-center gap-2
              px-3 py-1.5 rounded-full
              bg-purple-500/10 border border-purple-400/15
            "
          >
            <span className="text-xs text-purple-300">
              AI Powered
            </span>
          </div>
        </div>

        {/* Chat Body */}
        <div className="relative p-4 sm:p-6">

          {/* Messages */}
          <div
            ref={containerRef}
            className="
              w-full h-[400px] sm:h-[450px]
              flex flex-col gap-5
              overflow-y-auto
              px-1 sm:px-2 py-3
              scrollbar-thin scrollbar-thumb-purple-500/30
            "
          >
            {messages.map((item) => {
              const isUser = item.type === "USER";

              return (
                <div
                  key={item.id}
                  className={`
                    w-full flex flex-col gap-2
                    ${isUser ? "items-end" : "items-start"}
                  `}
                >
                  {/* Message Header */}
                  <div
                    className={`
                      flex items-center gap-2
                      ${isUser ? "flex-row-reverse" : "flex-row"}
                    `}
                  >
                    {!isUser && (
                      <div className="w-6 h-6 rounded-lg bg-purple-500/15 flex items-center justify-center">
                        <Image
                          src="/images/chatBot.png"
                          width={15}
                          height={15}
                          alt="AI"
                        />
                      </div>
                    )}

                    <span className="text-xs text-gray-500">
                      {isUser ? "You" : "Assistant"}
                    </span>
                  </div>

                  {/* Message Bubble */}
                  <div
                    className={`
                      max-w-[88%] sm:max-w-[80%]
                      px-4 py-3
                      text-sm leading-7 break-words whitespace-pre-wrap
                      ${isUser
                        ? `
                            bg-gradient-to-br from-purple-600 to-purple-700
                            text-white
                            rounded-2xl rounded-br-sm
                            shadow-[0_4px_20px_rgba(139,92,246,0.15)]
                          `
                        : `
                            bg-white/[0.045]
                            border border-white/[0.07]
                            text-gray-200
                            rounded-2xl rounded-bl-sm
                          `
                      }
                    `}
                  >
                    {item.content}
                  </div>

                  {/* Message Time */}
                  <span className="text-[10px] text-gray-500 px-1">
                    {item.persianDate}
                  </span>
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex flex-col items-start gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-purple-500/15 flex items-center justify-center">
                    <Image
                      src="/images/chatBot.png"
                      width={15}
                      height={15}
                      alt="AI"
                    />
                  </div>

                  <span className="text-xs text-gray-500">
                    Assistant is typing
                  </span>
                </div>

                <div className="
                  flex items-center gap-1.5
                  px-5 py-4 rounded-2xl rounded-bl-sm
                  bg-white/[0.045] border border-white/[0.07]
                ">
                  {[0, 1, 2].map((item) => (
                    <span
                      key={item}
                      className="w-2 h-2 rounded-full bg-purple-400 animate-bounce"
                      style={{
                        animationDelay: `${item * 150}ms`,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input Section */}
          <div className="
            mt-5 p-2
            flex items-center gap-3
            rounded-2xl
            bg-white/[0.04]
            border border-white/[0.09]
            focus-within:border-purple-400/40
            focus-within:bg-purple-500/[0.04]
            transition-all duration-300
          ">
            <input
              ref={inputRef}
              type="text"
              placeholder="Write your message..."
              maxLength={100}
              disabled={isTyping}
              className="
                flex-1 min-w-0
                px-3 py-2
                text-sm text-white
                bg-transparent
                placeholder:text-gray-500
                focus:outline-none
                disabled:opacity-50
              "
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
            />

            {/* Character Counter */}
            <span className="hidden sm:block text-[10px] text-gray-500 shrink-0">
              {message.length}/100
            </span>

            {/* Send Button */}
            <button
              type="button"
              disabled={!message.trim() || isTyping}
              onClick={sendMessage}
              aria-label="Send message"
              className="
                flex items-center justify-center
                w-11 h-11 shrink-0 rounded-xl
                bg-gradient-to-br from-purple-600 to-purple-500
                text-white
                shadow-[0_4px_15px_rgba(139,92,246,0.2)]
                hover:from-purple-500 hover:to-pink-500
                hover:shadow-[0_4px_20px_rgba(236,72,153,0.25)]
                disabled:opacity-30 disabled:cursor-not-allowed
                transition-all duration-300
                cursor-pointer
              "
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 2 11 13" />
                <path d="m22 2-7 20-4-9-9-4Z" />
              </svg>
            </button>
          </div>

          {/* Footer */}
          <p className="mt-4 text-center text-[11px] text-gray-500">
            Powered by AI · Feel free to ask anything
          </p>
        </div>
      </div>
    </div>
  );
};

export default Support;