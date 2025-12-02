import { useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { cn } from "../../lib/utils";
import { ShineBorder } from "@/components/ui/shine-border";

export default function HeroVideoDialog({ videoSrc, thumbnailSrc, className }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className={cn("hero-video-wrapper", className)}>
        <div className="video-thumbnail" onClick={() => setIsOpen(true)}>
          <ShineBorder 
            shineColor={["#4A90E2", "#7B68EE"]} 
            duration={10} 
            borderWidth={2}
          />
          <img src={thumbnailSrc} alt="Video thumbnail" />
          <div className="play-button">
            <svg
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <polygon points="10 8 16 12 10 16 10 8"></polygon>
            </svg>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <Motion.div
              className="video-modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            >
              <Motion.div
                className="video-modal-content"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="modal-close-btn"
                  onClick={() => setIsOpen(false)}
                >
                  ✕
                </button>
                <iframe
                  src={videoSrc}
                  title="Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </Motion.div>
            </Motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx>{`
        .hero-video-wrapper {
          width: 100%;
          max-width: 1000px;
          margin: 0 auto;
        }

        .video-thumbnail {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          border-radius: 20px;
          overflow: hidden;
          cursor: pointer;
          background: rgba(20, 20, 30, 0.8);
          backdrop-filter: blur(20px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5),
            0 0 100px rgba(74, 144, 226, 0.2);
          transition: all 0.3s ease;
        }

        .video-thumbnail:hover {
          transform: translateY(-5px);
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.6),
            0 0 120px rgba(74, 144, 226, 0.3);
        }

        .video-thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .play-button {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 80px;
          height: 80px;
          background: rgba(74, 144, 226, 0.9);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          transition: all 0.3s ease;
          box-shadow: 0 10px 40px rgba(74, 144, 226, 0.5);
        }

        .video-thumbnail:hover .play-button {
          transform: translate(-50%, -50%) scale(1.1);
          background: rgba(74, 144, 226, 1);
          box-shadow: 0 15px 50px rgba(74, 144, 226, 0.7);
        }

        .video-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.9);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        .video-modal-content {
          position: relative;
          width: 100%;
          max-width: 1200px;
          aspect-ratio: 16 / 9;
          border-radius: 12px;
          overflow: hidden;
        }

        .video-modal-content iframe {
          width: 100%;
          height: 100%;
          border: none;
        }

        .modal-close-btn {
          position: absolute;
          top: -50px;
          right: 0;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: white;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 20px;
          transition: all 0.3s ease;
        }

        .modal-close-btn:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: rotate(90deg);
        }

        @media (max-width: 768px) {
          .play-button {
            width: 60px;
            height: 60px;
          }

          .play-button svg {
            width: 40px;
            height: 40px;
          }
        }
      `}</style>
    </>
  );
}
