import { cn } from "../../lib/utils";

export default function AnimatedGradientText({ children, className }) {
  return (
    <div className={cn("animated-gradient-container", className)}>
      <span className="animated-gradient-text">{children}</span>
      <style jsx>{`
        .animated-gradient-container {
          display: inline-block;
          padding: 0.5rem 1.5rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .animated-gradient-text {
          background: linear-gradient(
            90deg,
            #4a90e2 0%,
            #7b68ee 25%,
            #ff6b35 50%,
            #7b68ee 75%,
            #4a90e2 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradient-animation 3s linear infinite;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: -0.2px;
        }

        @keyframes gradient-animation {
          0% {
            background-position: 0% center;
          }
          100% {
            background-position: 200% center;
          }
        }
      `}</style>
    </div>
  );
}
