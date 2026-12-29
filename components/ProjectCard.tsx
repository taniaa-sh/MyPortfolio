"use client";

import {
  CodeBracketIcon,
  EyeIcon,
  PlayIcon,
  ArrowUpRightIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useState } from "react";
import VideoModal from "./VideoModal";
import PictureModal from "./PictureModal";
import Image from "next/image";

interface ProjectCardProps {
  imgUrl: string;
  title: string;
  description: string;
  gitUrl?: string;
  previewUrl?: string;
  hasVideo?: boolean;
  videoSrc?: string;
  previewModal?: boolean;
  id: number;
}

const ProjectCard = ({
  imgUrl,
  title,
  description,
  gitUrl,
  previewUrl,
  hasVideo = false,
  videoSrc,
  previewModal,
  id,
}: ProjectCardProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pictureModal, setPictureModal] = useState(false);
  const [pictureModal2, setPictureModal2] = useState(false);
  const [pictureModal3, setPictureModal3] = useState(false);
  const [pictureModal4, setPictureModal4] = useState(false);

  const iconButtonClass =
    "flex items-center justify-center w-11 h-11 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white hover:bg-purple-600 hover:border-purple-400 hover:scale-110 transition-all duration-300";

  return (
    <>
      {/* Video preview */}
      {hasVideo && videoSrc && (
        <VideoModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          videoSrc={videoSrc}
        />
      )}

      {/* Image previews */}
      {pictureModal && (
        <PictureModal
          onClose={() => setPictureModal(false)}
          isOpen={pictureModal}
        />
      )}

      {pictureModal2 && (
        <PictureModal
          onClose={() => setPictureModal2(false)}
          isOpen={pictureModal2}
          isPanel
        />
      )}

      {pictureModal3 && (
        <PictureModal
          onClose={() => setPictureModal3(false)}
          isOpen={pictureModal3}
          isPanelEghtesad
        />
      )}

      {pictureModal4 && (
        <PictureModal
          onClose={() => setPictureModal4(false)}
          isOpen={pictureModal4}
          isBankyar
        />
      )}

      <article className="group relative h-full rounded-2xl overflow-hidden bg-[#171222] border border-white/[0.08] hover:border-purple-400/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(124,58,237,0.12)]">

        {/* Project image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-[#21182F]">
          <Image
            src={imgUrl}
            alt={`${title} project preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Image overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0912]/80 via-[#0B0912]/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Project number */}
          <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-black/40 backdrop-blur-md border border-white/10">
            <span className="text-xs tracking-widest text-white">
              PROJECT / {String(id).padStart(2, "0")}
            </span>
          </div>

          {/* Project actions */}
          <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300">

            {(id === 3 || id === 5 || id === 7 || id === 8) && (
              <button
                type="button"
                aria-label="View project screenshots !cursor-pointer"
                onClick={() => {
                  if (id === 3) setPictureModal(true);
                  if (id === 5) setPictureModal2(true);
                  if (id === 7) setPictureModal3(true);
                  if (id === 8) setPictureModal4(true);
                }}
                className={iconButtonClass}
              >
                <EyeIcon className="w-5 h-5 cursor-pointer" />
              </button>
            )}

            {gitUrl && (
              <Link
                target="_blank"
                rel="noopener noreferrer"
                href={gitUrl}
                aria-label="View GitHub repository"
                className={iconButtonClass}
              >
                <CodeBracketIcon className="w-5 h-5" />
              </Link>
            )}

            {hasVideo && videoSrc && (
              <button
                type="button"
                aria-label="Play project video"
                onClick={() => setIsModalOpen(true)}
                className={iconButtonClass}
              >
                <PlayIcon className="w-5 h-5" />
              </button>
            )}

            {previewUrl && (
              <Link
                target="_blank"
                rel="noopener noreferrer"
                href={previewUrl}
                aria-label="Open live project"
                className={iconButtonClass}
              >
                <ArrowUpRightIcon className="w-5 h-5" />
              </Link>
            )}
          </div>

          {/* Bottom category */}
          <div className="absolute bottom-4 left-4">
            <span className="text-xs font-medium tracking-wider text-purple-200 bg-purple-500/20 border border-purple-400/20 rounded-full px-3 py-1.5 backdrop-blur-md">
              Web Application
            </span>
          </div>
        </div>

        {/* Project details */}
        <div className="p-6 sm:p-7">

          <div className="flex items-start justify-between gap-4">
            <h3 className="text-xl font-semibold text-white group-hover:text-purple-300 transition-colors duration-300">
              {title}
            </h3>

            <span className="text-purple-400 text-xl group-hover:text-pink-400 transition-colors">
              ↗
            </span>
          </div>

          <p className="text-sm text-gray-400 leading-7 mt-3 min-h-[72px]">
            {description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between gap-3 mt-6 pt-5 border-t border-white/[0.08]">
            <span className="text-xs text-gray-500 tracking-wider uppercase">
              Featured project
            </span>

            <div className="flex items-center gap-4">
              {previewUrl && (
                <Link
                  href={previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm text-purple-300 hover:text-pink-400 transition-colors"
                >
                  Live Preview ↗
                </Link>
              )}

              {previewModal && (
                <button
                  type="button"
                  onClick={() => {
                    if (id === 3) setPictureModal(true);
                    if (id === 5) setPictureModal2(true);
                    if (id === 7) setPictureModal3(true);
                    if (id === 8) setPictureModal4(true);
                  }}
                  className="text-xs sm:text-sm text-pink-300 hover:text-white transition-colors"
                >
                  Screenshots <EyeIcon className="inline w-4 h-4 ml-1" />
                </button>
              )}
            </div>
          </div>
        </div>
      </article>
    </>
  );
};

export default ProjectCard;
