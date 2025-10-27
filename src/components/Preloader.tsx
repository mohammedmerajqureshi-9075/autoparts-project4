import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const tireRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(preloaderRef.current, {
          y: '-100%',
          duration: 0.8,
          ease: 'power3.inOut',
          onComplete,
        });
      },
    });

    tl.to(tireRef.current, {
      rotation: 720,
      duration: 2,
      ease: 'power2.inOut',
    })
      .to(
        progressRef.current,
        {
          width: '100%',
          duration: 2,
          ease: 'power2.inOut',
        },
        0
      );
  }, [onComplete]);

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0d0d0d]"
    >
      <div ref={tireRef} className="relative w-24 h-24 mb-8">
        <div className="absolute inset-0 border-8 border-[#2e2e2e] border-t-[#e50914] rounded-full"></div>
        <div className="absolute inset-4 border-4 border-[#2e2e2e] border-t-[#e50914] rounded-full"></div>
      </div>
      <div className="w-64 h-2 bg-[#2e2e2e] rounded-full overflow-hidden">
        <div
          ref={progressRef}
          className="h-full bg-gradient-to-r from-[#e50914] to-[#b00710] w-0"
        ></div>
      </div>
      <p className="mt-4 text-sm tracking-widest text-gray-400">LOADING...</p>
    </div>
  );
};

export default Preloader;
