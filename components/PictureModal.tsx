"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeftIcon, XMarkIcon } from "@heroicons/react/24/outline";
import {
  TransformWrapper,
  TransformComponent,
} from "react-zoom-pan-pinch";

interface PictureModalProps {
  setShowModal?: (show: boolean) => void;
  isPanel?: boolean;
  onClose: () => void;
  isPanelEghtesad?: boolean;
  isOpen: boolean;
  isBankyar?: boolean;
}

const PictureModal = ({
  setShowModal,
  isPanel = false,
  onClose,
  isPanelEghtesad = false,
  isOpen,
  isBankyar
}: PictureModalProps) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images: string[] = isPanel
    ? [
      "/images/setPanel1.png",
      "/images/setPanel2.png",
      "/images/setPanel3.png",
      "/images/setPanel4.png",
      "/images/setPanel5.png",
      "/images/setPanel6.png",
      "/images/setPanel7.png",
    ]
    : isPanelEghtesad
      ? [
        "/images/eghtesad.png",
        "/images/eghtesad1.png",
        "/images/eghtesad2.png",
        "/images/eghtesad3.png",
        "/images/eghtesad4.png",
        "/images/eghtesad5.png",
      ]
      : isBankyar ? [
        "/images/bankyar1.png",
        "/images/bankyar2.png",
        "/images/bankyar3.png",
      ] : [
        "/images/cartable.png",
        "/images/cartable1.png",
        "/images/cartable2.png",
        "/images/cartable3.png",
      ];

  const closeModal = () => {
    setSelectedImage(null);
    setShowModal?.(false);
    onClose();
  };

  const handleBackdropClick = (
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    if (e.target !== e.currentTarget) return;

    if (selectedImage) {
      setSelectedImage(null);
    } else {
      closeModal();
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflowY = "hidden";
    } else {
      document.body.style.overflowY = "auto";
      setSelectedImage(null);
    }

    return () => {
      document.body.style.overflowY = "auto";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-5"
          onClick={handleBackdropClick}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.div
            className="relative flex max-h-[90vh] w-full max-w-[850px] flex-col overflow-hidden rounded-2xl border border-purple-400/20 bg-[#100D19] shadow-[0_0_60px_rgba(168,85,247,0.15)]"
            initial={{ scale: 0.94, opacity: 0, y: 25 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 25 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-3">
                {selectedImage && (
                  <button
                    type="button"
                    onClick={() => setSelectedImage(null)}
                    aria-label="Back to gallery"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition hover:border-purple-400/40 hover:bg-purple-500/15 hover:text-white"
                  >
                    <ArrowLeftIcon className="h-5 w-5" />
                  </button>
                )}

                <div>
                  <h3 className="text-sm font-semibold text-white sm:text-base">
                    {selectedImage ? "Image Preview" : "Project Gallery"}
                  </h3>
                  <p className="mt-0.5 text-xs text-gray-500">
                    {selectedImage
                      ? "Zoom and explore the image"
                      : `${images.length} project screenshots`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close gallery"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition hover:border-pink-400/40 hover:bg-pink-500/15 hover:text-pink-300"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>

            {/* Gallery */}
            {!selectedImage ? (
              <div className="custom-scrollbar grid max-h-[75vh] grid-cols-1 gap-4 overflow-y-auto overflow-x-hidden p-4 sm:grid-cols-2 sm:p-5 md:grid-cols-3">
                {images.map((src, index) => (
                  <motion.button
                    key={src}
                    type="button"
                    onClick={() => setSelectedImage(src)}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.97 }}
                    className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#1A1525] text-left transition-colors hover:border-purple-400/50"
                  >
                    <div className="relative h-[150px] w-full overflow-hidden sm:h-[165px]">
                      <Image
                        alt={`Project screenshot ${index + 1}`}
                        src={src}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70 transition group-hover:opacity-100" />

                      <div className="absolute bottom-3 left-3 flex items-center gap-2">
                        <span className="flex h-6 min-w-6 items-center justify-center rounded-md bg-purple-500/80 px-1.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-xs font-medium text-white">
                          View screenshot
                        </span>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            ) : (
              <div className="flex min-h-[35vh] flex-1 items-center justify-center overflow-hidden bg-black/20 p-3 sm:min-h-[50vh] sm:p-5">
                <TransformWrapper
                  wheel={{ step: 50 }}
                  doubleClick={{ disabled: false }}
                  pinch={{ step: 5 }}
                  zoomAnimation={{ animationTime: 300 }}
                  panning={{ velocityDisabled: true }}
                >
                  <TransformComponent
                    wrapperClass="!max-w-full !max-h-[70vh]"
                    contentClass="flex items-center justify-center"
                  >
                    <Image
                      alt="Selected project screenshot"
                      src={selectedImage}
                      width={1200}
                      height={900}
                      className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain"
                    />
                  </TransformComponent>
                </TransformWrapper>
              </div>
            )}

            {/* Footer */}
            {!selectedImage && (
              <div className="border-t border-white/10 px-4 py-3 text-center">
                <p className="text-xs text-gray-500">
                  Select an image to view it in full size
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PictureModal;