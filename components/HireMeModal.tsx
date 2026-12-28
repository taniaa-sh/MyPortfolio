"use client";

import { useEffect, useRef, useState } from "react";

type PropsType = {
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
};

const HireMeModal = ({ setShowModal }: PropsType) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const enterTimer = setTimeout(() => {
      setIsVisible(true);
    }, 10);

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
      clearTimeout(enterTimer);

      if (closeTimer.current) {
        clearTimeout(closeTimer.current);
      }
    };
  }, []);

  const handleClose = () => {
    if (isClosing) return;

    setIsClosing(true);
    setIsVisible(false);

    closeTimer.current = setTimeout(() => {
      setShowModal(false);
    }, 300);
  };

  const contactItems = [
    {
      label: "Email",
      value: "taniashafiee78@gmail.com",
      href: "https://mail.google.com/mail/?view=cm&to=taniashafiee78@gmail.com",
      icon: "✉",
      external: true,
    },
    {
      label: "Phone",
      value: "09332080083",
      href: "tel:09332080083",
      icon: "⌕",
      external: false,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/tania-shafiee",
      href: "https://linkedin.com/in/tania-shafiee",
      icon: "in",
      external: true,
    },
  ];

  return (
    <div
      className={`
        fixed inset-0 z-[100] flex items-end md:items-center
        justify-center p-0 md:p-4
        bg-black/60 backdrop-blur-md
        transition-all duration-300
        ${isVisible ? "opacity-100" : "opacity-0"}
      `}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      aria-modal="true"
      role="dialog"
      aria-labelledby="hire-me-title"
    >
      <div
        className={`
          relative w-full md:max-w-[480px]
          overflow-hidden
          rounded-t-[28px] md:rounded-[24px]
          border border-white/[0.09]
          bg-[#110D1B]
          shadow-[0_25px_100px_rgba(0,0,0,0.6)]
          transition-all duration-300 ease-out
          ${isVisible
            ? "translate-y-0 scale-100"
            : "translate-y-10 md:translate-y-4 scale-[0.98]"
          }
        `}
      >
        {/* Gradient Accent */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500" />

        {/* Decorative Background */}
        <div className="absolute -top-32 -right-24 w-64 h-64 bg-purple-600/10 rounded-full blur-[90px] pointer-events-none" />

        <div className="relative p-6 sm:p-8">

          {/* Header */}
          <div className="flex items-start justify-between mb-8">

            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_10px_#EC4899]" />
                <span className="text-xs tracking-[3px] uppercase text-purple-300">
                  Get in touch
                </span>
              </div>

              <h2
                id="hire-me-title"
                className="text-2xl sm:text-3xl font-bold text-[#F5F0FF]"
              >
                Let&apos;s work{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                  together.
                </span>
              </h2>

              <p className="text-sm text-[#A49AAF] mt-2">
                Have a project in mind? I&apos;d love to hear from you.
              </p>
            </div>

            <button
              onClick={handleClose}
              aria-label="Close modal"
              className="
                flex items-center justify-center shrink-0
                w-9 h-9 rounded-xl
                border border-white/[0.08]
                bg-white/[0.04]
                text-gray-400
                hover:text-white hover:bg-white/10
                hover:border-purple-400/30
                transition-all duration-200
                cursor-pointer
              "
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col gap-3">
            {contactItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="
                  group flex items-center gap-4
                  p-4 rounded-2xl
                  border border-white/[0.07]
                  bg-white/[0.025]
                  hover:bg-purple-500/[0.07]
                  hover:border-purple-400/30
                  transition-all duration-300
                "
              >
                {/* Icon */}
                <div
                  className="
                    flex items-center justify-center
                    w-11 h-11 shrink-0 rounded-xl
                    bg-gradient-to-br from-purple-500/20 to-pink-500/10
                    border border-purple-400/15
                    text-purple-300
                    font-semibold text-sm
                    group-hover:from-purple-500/30
                    group-hover:to-pink-500/20
                    transition-all duration-300
                  "
                >
                  {item.icon}
                </div>

                {/* Text */}
                <div className="flex flex-col gap-1 min-w-0 flex-1">
                  <span className="text-xs text-[#A49AAF]">
                    {item.label}
                  </span>

                  <span className="text-sm font-medium text-[#F5F0FF] truncate group-hover:text-purple-300 transition-colors">
                    {item.value}
                  </span>
                </div>

                {/* Arrow */}
                <svg
                  className="shrink-0 text-gray-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>
              </a>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-7 pt-5 border-t border-white/[0.07] flex items-center justify-between gap-3">
            <p className="text-xs text-[#A49AAF]">
              Looking forward to connecting!
            </p>

            <button
              onClick={handleClose}
              className="
                cursor-pointer px-5 py-2.5 rounded-xl
                text-sm font-medium text-white
                bg-gradient-to-r from-purple-600 to-purple-500
                hover:from-purple-500 hover:to-pink-500
                shadow-[0_4px_20px_rgba(139,92,246,0.2)]
                hover:shadow-[0_4px_25px_rgba(236,72,153,0.25)]
                transition-all duration-300
              "
            >
              Got it
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HireMeModal;