import { cn } from "../../lib/utils";

export default function AuroraText({ children, className }) {
  return (
    <div className={cn("relative inline-block", className)}>
      <div className="aurora-bg"></div>
      <h1 className="aurora-text">{children}</h1>
      <style jsx>{`
        .aurora-bg {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            rgba(74, 144, 226, 0.3) 0%,
            rgba(123, 104, 238, 0.3) 50%,
            rgba(255, 107, 53, 0.3) 100%
          );
          filter: blur(60px);
          opacity: 0.6;
          animation: aurora 8s ease-in-out infinite;
        }

        @keyframes aurora {
          0%,
          100% {
            opacity: 0.6;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.1);
          }
        }

        .aurora-text {
          position: relative;
          z-index: 1;
          font-family: 'Space Grotesk', 'Inter', sans-serif;
          font-size: 64px;
          font-weight: 700;
          background: linear-gradient(
            135deg,
            #ffffff 0%,
            #4a90e2 30%,
            #7b68ee 60%,
            #ffffff 100%
          );
          background-size: 200% 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradient-shift 6s ease infinite;
          letter-spacing: -2px;
        }

        @keyframes gradient-shift {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @media (max-width: 768px) {
          .aurora-text {
            font-size: 40px;
          }
        }
      `}</style>
    </div>
  );
}
