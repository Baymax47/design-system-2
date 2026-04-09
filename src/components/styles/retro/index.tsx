import React, { useState, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, ShoppingCart, Star, Search, Eye, EyeOff, X, ChevronDown,
  ChevronLeft, ChevronRight, Check, Share2, Bookmark, Bell, User,
  Mail, Menu, Zap, Play, SkipForward, SkipBack, Monitor
} from 'lucide-react';

/* ==========================================================================
   RETRO / VAPORWAVE STYLE - PRODUCTION DEPLOYMENT
   Aesthetic: 80s/90s nostalgia, neon pastels, scanlines, chrome gradients,
   and glitch effects. High contrast meets dithered textures.
   ========================================================================== */

const tokens = {
  bg: 'bg-[#120458]', // Deep indigo/black
  text: 'text-[#ff71ce]', // Neon Pink
  accent: 'bg-[#01cdfe]', // Neon Cyan
  purple: 'bg-[#b967ff]', // Soft Purple
  green: 'bg-[#05ffa1]', // Matrix Green
  
  // CRT / Scanline feel
  scanlines: "before:content-[''] before:absolute before:inset-0 before:bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] before:z-[10] before:pointer-events-none before:bg-[length:100%_2px,3px_100%]",
  
  // Retro Borders (Double/Inset)
  retroBorder: "border-[3px] border-[#ff71ce] shadow-[4px_4px_0px_#01cdfe]",
  retroBorderHover: "hover:shadow-[6px_6px_0px_#b967ff,10px_10px_0px_#01cdfe]",
  retroBorderActive: "active:translate-x-[4px] active:translate-y-[4px] active:shadow-none",

  focus: 'focus-visible:outline-none focus-visible:ring-[4px] focus-visible:ring-[#05ffa1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#120458]',
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

// ============================================================================
// 1. PRIMITIVE COMPONENTS
// ============================================================================

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'icon';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
}

export const RetroBtn = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary', size = 'md', isLoading, className, children, disabled, ...props
}, ref) => {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base font-bold italic uppercase',
    lg: 'px-10 py-5 text-xl font-black italic uppercase',
    icon: 'p-3'
  };

  const isInteractive = !disabled && !isLoading;
  const { onAnimationStart, onDrag, onDragStart, onDragEnd, ...restProps } = props as any;

  let vClass = "";
  if (variant === 'primary') vClass = `bg-transparent text-[#ff71ce] ${tokens.retroBorder} ${isInteractive ? tokens.retroBorderHover + ' ' + tokens.retroBorderActive : ''}`;
  else if (variant === 'secondary') vClass = `bg-[#01cdfe] text-[#120458] border-[3px] border-[#120458] shadow-[4px_4px_0px_#ff71ce] ${isInteractive ? 'hover:bg-[#b967ff] hover:shadow-[6px_6px_0px_#05ffa1] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none' : ''}`;
  else if (variant === 'danger') vClass = "bg-red-500 text-white border-[3px] border-[#120458] shadow-[4px_4px_0px_#ff71ce]";
  else if (variant === 'ghost') vClass = "bg-transparent text-[#05ffa1] border-[3px] border-transparent hover:border-[#05ffa1]";

  return (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      aria-disabled={disabled || isLoading}
      className={cn(
        'relative inline-flex items-center justify-center transition-all duration-100',
        tokens.focus, sizeClasses[size], vClass,
        disabled && 'opacity-40 grayscale cursor-not-allowed transform-none shadow-none',
        className
      )}
      {...restProps}
    >
      <span className="relative z-20 flex items-center justify-center gap-2">
        {isLoading ? <div className="w-5 h-5 border-2 border-current border-t-transparent animate-spin" /> : children}
      </span>
    </button>
  );
});
RetroBtn.displayName = 'RetroBtn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const RetroInput = forwardRef<HTMLInputElement, InputProps>(({
  error, leftIcon, rightIcon, className, disabled, ...props
}, ref) => {
  return (
    <div className="w-full flex flex-col gap-2 text-left relative">
      <div className={cn("relative flex items-center bg-[#120458] border-[3px] border-[#ff71ce] shadow-[4px_4px_0px_#01cdfe] transition-all", error ? "border-red-500 shadow-[4px_4px_0px_white]" : "focus-within:shadow-[6px_6px_0px_#b967ff]")}>
        {leftIcon && <div className={cn("pl-4 pr-1", disabled ? "text-gray-500" : "text-[#05ffa1]")}>{leftIcon}</div>}
        <input
          ref={ref}
          disabled={disabled}
          className={cn(
            'w-full py-4 bg-transparent text-[#01cdfe] font-bold outline-none placeholder:text-[#ff71ce]/40 font-mono',
            leftIcon ? "pl-0" : "pl-4", rightIcon && 'pr-12',
            disabled && 'cursor-not-allowed',
            className
          )}
          {...props}
        />
        {rightIcon && <div className="absolute right-4 text-[#05ffa1]">{rightIcon}</div>}
      </div>
      <AnimatePresence>
        {error && (
           <motion.span initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}} exit={{opacity:0}} className="text-xs font-black uppercase text-red-400 mt-1 italic">
              ERROR: {error}
           </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
});
RetroInput.displayName = 'RetroInput';

const RetroWrapper = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={cn("p-12 w-full flex items-center justify-center bg-[#2d0244] relative overflow-hidden", className)}>
     {/* Grid background */}
     <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ff71ce1a_1px,transparent_1px),linear-gradient(to_bottom,#ff71ce1a_1px,transparent_1px)] bg-[size:40px_40px] [perspective:500px]">
        <div className="absolute inset-0 bg-gradient-to-t from-[#2d0244] via-transparent to-transparent z-[1]" />
     </div>
     
     <div className="relative z-10 w-full flex justify-center items-center gap-8 flex-wrap">
       {children}
     </div>
  </div>
);

// ============================================================================
// 2. SHOWCASE EXPORTS
// ============================================================================

export function RetroPrimaryButton() {
  const [loading, setLoading] = useState(false);
  return (
    <RetroWrapper>
      <RetroBtn>Insert Coin</RetroBtn>
      <RetroBtn variant="secondary" isLoading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}>Loading...</RetroBtn>
      <RetroBtn disabled>Game Over</RetroBtn>
    </RetroWrapper>
  );
}

export function RetroSecondaryButton() {
  return (
    <RetroWrapper>
      <RetroBtn variant="secondary">Power Up</RetroBtn>
      <RetroBtn variant="ghost" className="gap-2 italic">
        <Zap size={18} /> Overdrive
      </RetroBtn>
    </RetroWrapper>
  );
}

export function RetroIconButton() {
  const [liked, setLiked] = useState(false);
  return (
    <RetroWrapper>
      <RetroBtn size="icon" variant="primary" aria-label="Like" onClick={() => setLiked(!liked)}>
        <Heart size={24} className={cn("transition-colors", liked ? 'fill-[#ff71ce] text-[#ff71ce] animate-pulse' : 'text-white')} />
      </RetroBtn>
      <RetroBtn size="icon" variant="secondary" aria-label="Play"><Play size={24} fill="currentColor" /></RetroBtn>
    </RetroWrapper>
  );
}

export function RetroCard() {
  return (
    <RetroWrapper>
      <div className={cn("max-w-sm flex flex-col p-8 bg-[#120458] border-[3px] border-[#ff71ce] shadow-[8px_8px_0px_#01cdfe] relative group hover:shadow-[12px_12px_0px_#b967ff] transition-all", tokens.scanlines)}>
        <div className="w-16 h-16 bg-[#b967ff] border-2 border-white flex items-center justify-center mb-6 text-white rotate-3 group-hover:rotate-12 transition-transform">
           <Monitor size={32} />
        </div>
        <h3 className="text-3xl font-black italic uppercase text-[#01cdfe] mb-3 tracking-tighter">Vaporware UI</h3>
        <p className="text-[#ff71ce] font-bold leading-tight font-mono">
          Nostalgic 80s aesthetics with neon pastels, chrome gradients, and digital scanlines. High contrast meets dithered textures.
        </p>
      </div>
    </RetroWrapper>
  );
}

export function RetroProductCard() {
  const [added, setAdded] = useState(false);
  return (
    <RetroWrapper>
      <div className={cn("p-0 max-w-[280px] flex flex-col border-[4px] border-[#ff71ce] bg-black", tokens.scanlines)}>
        <div className="w-full h-48 bg-gradient-to-t from-[#2d0244] to-[#ff71ce] p-4 flex items-center justify-center relative overflow-hidden">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30" />
           <span className="text-8xl relative z-10 drop-shadow-[0_0_10px_white]">📼</span>
        </div>
        <div className="p-5 text-left">
           <h3 className="text-xl font-black italic uppercase text-[#01cdfe] mb-1">Retro Cassette</h3>
           <span className="text-[#05ffa1] font-mono font-bold block mb-6">$19.84</span>
           <RetroBtn 
             variant={added ? 'ghost' : 'secondary'} 
             className="w-full"
             onClick={() => setAdded(!added)}
           >
             {added ? 'EQUIPPED' : 'BUY NOW'}
           </RetroBtn>
        </div>
      </div>
    </RetroWrapper>
  );
}

export function RetroProfileCard() {
  return (
    <RetroWrapper>
      <div className={cn("max-w-xs flex flex-col bg-[#120458] border-[4px] border-[#ff71ce] shadow-[10px_10px_0px_#01cdfe] w-full relative overflow-hidden")}>
        <div className="h-20 bg-gradient-to-r from-[#ff71ce] via-[#b967ff] to-[#01cdfe]" />
        <div className="px-8 pb-8 flex flex-col items-center">
          <div className="w-24 h-24 mt-[-48px] border-[4px] border-white bg-black z-10 flex items-center justify-center text-4xl text-[#ff71ce] font-black italic">
             M
          </div>
          <h3 className="mt-4 text-2xl font-black italic uppercase text-[#01cdfe] tracking-tighter">MAX HEADROOM</h3>
          <span className="text-[#ff71ce] font-mono text-sm mt-1 mb-8 uppercase">&lt;AI ENTITY&gt;</span>
          <div className="flex gap-4 w-full">
             <RetroBtn variant="primary" size="icon" className="w-14 h-14"><Mail size={22}/></RetroBtn>
             <RetroBtn variant="secondary" className="flex-1">MESSAGE</RetroBtn>
          </div>
        </div>
      </div>
    </RetroWrapper>
  );
}

export function RetroTextInput() {
  const [val, setVal] = useState('');
  return (
    <RetroWrapper>
      <div className="w-full max-w-sm space-y-2">
        <label className="font-black italic uppercase text-[#ff71ce] tracking-widest text-lg">System ID:</label>
        <RetroInput value={val} onChange={e=>setVal(e.target.value)} leftIcon={<User size={20}/>} placeholder="USER_NAME" />
      </div>
    </RetroWrapper>
  );
}

export function RetroPasswordInput() {
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState('');
  return (
    <RetroWrapper>
      <div className="w-full max-w-sm flex flex-col gap-2">
        <label className="font-black italic uppercase text-[#01cdfe] tracking-widest text-lg">Cipher Key:</label>
        <RetroInput 
          type={show ? 'text' : 'password'} value={pw} onChange={e=>setPw(e.target.value)}
          placeholder="********"
          rightIcon={<button onClick={() => setShow(!show)} className="hover:text-[#ff71ce] transition-colors">{show ? <EyeOff size={20}/> : <Eye size={20}/>}</button>}
        />
      </div>
    </RetroWrapper>
  );
}

export function RetroSearchInput() {
  const [q, setQ] = useState('');
  return (
    <RetroWrapper>
      <div className="w-full max-w-sm">
        <RetroInput 
           value={q} onChange={e=>setQ(e.target.value)}
           leftIcon={<Search size={20}/>}
           placeholder="SEARCH DATABASE..."
        />
      </div>
    </RetroWrapper>
  );
}

export function RetroDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('ARCADE');
  const opts = ['ARCADE', 'CINEMA', 'SYNTH', 'PIXELS'];
  
  return (
    <RetroWrapper>
      <div className="relative max-w-[260px] w-full z-10">
        <button
          onClick={() => setOpen(!open)}
          className={cn("w-full flex items-center justify-between px-6 py-4 text-xl font-black italic uppercase outline-none bg-[#120458] border-[3px] border-[#ff71ce] text-[#01cdfe] shadow-[4px_4px_0px_#01cdfe]", tokens.focus, "active:shadow-none hover:shadow-[6px_6px_0px_white]")}
        >
          {selected}
          <ChevronDown size={24} className={cn('transition-transform duration-300', open && 'rotate-180')} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
              className={cn("absolute top-full left-0 right-0 mt-4 overflow-hidden z-50 flex flex-col bg-[#120458] border-[3px] border-[#ff71ce] shadow-[8px_8px_0px_#b967ff]")}
            >
              {opts.map((opt) => (
                <button
                  key={opt}
                  onClick={() => { setSelected(opt); setOpen(false); }}
                  className={cn(
                    'w-full text-left px-5 py-4 text-base font-black italic uppercase transition-colors outline-none',
                    selected === opt ? 'bg-[#ff71ce] text-white' : 'text-[#ff71ce] bg-[#120458] hover:bg-[#01cdfe] hover:text-[#120458]'
                  )}
                >
                  {opt}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </RetroWrapper>
  );
}

export function RetroCheckbox() {
  const [on, setOn] = useState(false);
  return (
    <RetroWrapper>
      <label className={cn("flex items-center gap-6 cursor-pointer group p-4 border-[3px] border-transparent hover:border-[#01cdfe]", tokens.scanlines)}>
        <div className={cn('w-10 h-10 border-[3px] flex items-center justify-center transition-all', on ? 'bg-[#ff71ce] border-white' : 'bg-[#120458] border-[#ff71ce]')}>
          <input type="checkbox" className="sr-only peer" checked={on} onChange={e => setOn(e.target.checked)} />
          <AnimatePresence>
             {on && <motion.div initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }}><Check strokeWidth={5} size={24} className="text-white" /></motion.div>}
          </AnimatePresence>
        </div>
        <span className="font-black italic uppercase text-[#01cdfe] text-xl pt-1">AUTOSAVE</span>
      </label>
    </RetroWrapper>
  );
}

export function RetroRadioButton() {
  const [val, setVal] = useState('64KB');
  return (
    <RetroWrapper className="flex-col pb-8">
      <div className="flex gap-4 w-full max-w-sm">
        {['64KB', '128KB', '256KB'].map(opt => (
          <label key={opt} className="flex-1 cursor-pointer">
             <input type="radio" value={opt} checked={val === opt} onChange={() => setVal(opt)} className="sr-only" />
             <div className={cn("w-full py-4 text-center border-[3px] font-black italic uppercase transition-all text-lg", val===opt ? "bg-[#ff71ce] border-white text-white shadow-[4px_4px_0_#01cdfe]" : "bg-black border-[#ff71ce] text-[#ff71ce]")}>
                {opt}
             </div>
          </label>
        ))}
      </div>
    </RetroWrapper>
  );
}

export function RetroToggleSwitch() {
  const [on, setOn] = useState(false);
  return (
    <RetroWrapper>
      <label className="flex items-center gap-6 cursor-pointer opacity-90 hover:opacity-100 transition-opacity">
        <span className="font-black italic uppercase text-[#ff71ce] text-xl w-24 text-right">{on ? 'CYBER' : 'RETRO'}</span>
        <button
          role="switch"
          aria-checked={on}
          onClick={() => setOn(!on)}
          className={cn('relative w-24 h-12 transition-all duration-200 outline-none border-[3px] border-[#ff71ce] bg-black shadow-[4px_4px_0_#01cdfe]', tokens.focus, on && 'border-[#01cdfe] shadow-[4px_4px_0_#ff71ce]')}
        >
          <motion.div animate={{ x: on ? 48 : 0, backgroundColor: on ? '#01cdfe' : '#ff71ce' }} transition={{ type: "spring", stiffness: 400, damping: 30 }} className="w-9 h-full bg-[#ff71ce] border-r-[3px] border-[#ff71ce]" />
        </button>
      </label>
    </RetroWrapper>
  );
}

export function RetroSlider() {
  const [val, setVal] = useState(70);
  return (
    <RetroWrapper className="flex-col pb-12">
      <div className={cn("w-full max-w-sm bg-black border-[3px] border-[#ff71ce] p-10 flex flex-col relative", tokens.scanlines)}>
        <h3 className="text-xl font-black italic uppercase text-[#01cdfe] mb-4 tracking-widest">VOLUME: {val}</h3>
        <div className="w-full h-4 bg-[#120458] relative border-[2px] border-[#ff71ce]">
          <motion.div className="absolute top-0 left-0 bottom-0 bg-[#01cdfe]" style={{ width: `${val}%` }} />
          <input 
            type="range" min="0" max="100" value={val} onChange={e => setVal(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <motion.div 
            animate={{ left: `calc(${val}% - 14px)` }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="absolute top-1/2 -translate-y-1/2 w-8 h-12 bg-white z-20 pointer-events-none border-[3px] border-black shadow-[2px_2px_0_#ff71ce]"
          />
        </div>
      </div>
    </RetroWrapper>
  );
}

export function RetroModal() {
  const [open, setOpen] = useState(false);
  return (
    <RetroWrapper>
      <RetroBtn onClick={() => setOpen(true)}>Initialize...</RetroBtn>
      <AnimatePresence>
        {open && (
           <motion.div
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
             className="fixed inset-0 z-50 bg-[#2d0244]/80 backdrop-blur-sm flex items-center justify-center p-6"
           >
             <motion.div
               role="dialog" aria-modal="true"
               initial={{ scale: 0.5, rotateX: 90, opacity: 0 }} animate={{ scale: 1, rotateX: 0, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }}
               transition={{ type: 'spring', damping: 15, stiffness: 200 }}
               className={cn("w-full max-w-lg bg-black border-[4px] border-[#ff71ce] shadow-[20px_20px_0px_#01cdfe] p-1 pt-0 flex flex-col relative", tokens.scanlines)}
             >
                 <div className="bg-[#ff71ce] p-2 flex justify-between items-center mb-6">
                    <span className="font-black italic uppercase text-white tracking-widest">SYSTEM_NOTICE v1.0</span>
                    <button onClick={() => setOpen(false)} className="bg-black text-[#ff71ce] px-3 py-1 font-black border-2 border-transparent hover:border-black transition-colors">X</button>
                 </div>
                 <div className="p-8 pt-0">
                    <h2 className="text-[3.5rem] leading-[0.9] font-black italic uppercase tracking-tighter text-[#01cdfe] mb-6 drop-shadow-[4px_4px_0_#b967ff]">ERROR 404</h2>
                    <div className="w-full h-[3px] bg-[#ff71ce] mb-6" />
                    <p className="text-[#05ffa1] font-mono font-bold text-lg mb-10 leading-relaxed">
                       ESTABLISHED_LINK_FAILURE. <br/>
                       THE_DIGITAL_HORIZON_HAS_BEEN_BREACHED. <br/>
                       PLEASE_REBOOT_YOUR_CONSCIOUSNESS.
                    </p>
                    <div className="flex gap-4">
                       <RetroBtn className="flex-1" onClick={() => setOpen(false)}>RETREAT</RetroBtn>
                       <RetroBtn variant="secondary" className="flex-1" onClick={() => setOpen(false)}>REBOOT</RetroBtn>
                    </div>
                 </div>
             </motion.div>
           </motion.div>
        )}
      </AnimatePresence>
    </RetroWrapper>
  );
}

export function RetroDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <RetroWrapper>
      <RetroBtn variant="secondary" onClick={() => setOpen(true)} className="gap-4"><Menu size={24}/> DIRECTORY</RetroBtn>
      <AnimatePresence>
        {open && (
           <>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-black/70 backdrop-blur-md" onClick={() => setOpen(false)} />
             <motion.div role="dialog" aria-modal="true" initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -100, opacity: 0 }}
               className={cn("fixed top-4 left-4 bottom-4 w-[340px] z-50 flex flex-col bg-black border-[4px] border-[#01cdfe] shadow-[10px_10px_0px_#ff71ce]", tokens.scanlines)}
             >
               <div className="flex justify-between items-center p-6 border-b-[4px] border-[#01cdfe] bg-[#120458]">
                  <span className="text-2xl font-black italic uppercase text-[#ff71ce] tracking-tighter pt-1">NAV_PANEL</span>
                  <RetroBtn size="icon" variant="ghost" onClick={() => setOpen(false)} className="w-10 h-10 p-0 border-transparent"><X size={24} /></RetroBtn>
               </div>
               <div className="flex-1 flex flex-col p-6 gap-3 overflow-y-auto">
                 {['HOME_WORLD', 'COMM_STATION', 'NEON_GRID', 'NULL_SECTOR'].map((link, i) => (
                   <button key={i} className="group w-full text-left px-5 py-5 text-xl font-black italic uppercase text-[#01cdfe] outline-none border-[3px] border-transparent hover:border-[#ff71ce] hover:bg-[#ff71ce]/10 transition-all flex justify-between items-center">
                     {link}
                     <ArrowRight className="opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
                   </button>
                 ))}
               </div>
             </motion.div>
           </>
        )}
      </AnimatePresence>
    </RetroWrapper>
  );
}

const ArrowRight = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="square" strokeLinejoin="miter">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

export function RetroToast() {
  const [toasts, setToasts] = useState<{id:number; msg:string}[]>([]);
  return (
    <RetroWrapper>
      <RetroBtn onClick={() => setToasts(p => [...p, { id: Date.now(), msg: 'TRANSMISSION_RECV' }])}>Ping Grid</RetroBtn>
      <div className="fixed top-10 right-10 z-50 flex flex-col gap-4 pointer-events-none">
         <AnimatePresence>
            {toasts.map(t => (
               <motion.div key={t.id} layout initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, scale: 0.5 }} 
                 className={cn("p-4 bg-black border-[3px] border-[#05ffa1] shadow-[8px_8px_0_#ff71ce] pointer-events-auto min-w-[280px] flex justify-between items-center", tokens.scanlines)}
               >
                 <span className="font-black italic text-lg uppercase text-[#05ffa1] tracking-tighter pt-1">
                    {t.msg}
                 </span>
                 <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className="text-white hover:text-[#ff71ce] transition-colors"><X size={20} /></button>
               </motion.div>
            ))}
         </AnimatePresence>
      </div>
    </RetroWrapper>
  );
}

export function RetroTooltip() {
  const [hover, setHover] = useState(false);
  return (
    <RetroWrapper>
      <div className="relative inline-flex">
        <button onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} className={cn("px-10 py-5 font-black italic uppercase text-xl", tokens.retroBorder, "bg-black text-[#05ffa1] shadow-[6px_6px_0_#ff71ce]")}>
           SCAN ME
        </button>
        <AnimatePresence>
           {hover && (
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                className={cn("absolute bottom-full mb-6 left-1/2 -translate-x-1/2 px-6 py-3 font-black italic uppercase text-base z-50 whitespace-nowrap pointer-events-none bg-[#120458] border-[3px] border-white text-white shadow-[6px_6px_0_#01cdfe]")}
              >
                INFECTED_DATA
                <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-[3px] w-4 h-4 bg-white transform rotate-45" />
              </motion.div>
           )}
        </AnimatePresence>
      </div>
    </RetroWrapper>
  );
}

export function RetroBadge() {
  return (
    <RetroWrapper className="gap-6">
      <span className="px-5 py-2 text-sm font-black italic uppercase bg-[#ff71ce] text-white border-[2px] border-white shadow-[3px_3px_0_black]">Beta</span>
      <span className="px-5 py-2 text-sm font-black italic uppercase bg-[#01cdfe] text-[#120458] border-[2px] border-[#120458] shadow-[3px_3px_0_#ff71ce]">Live</span>
      <span className="px-5 py-2 text-sm font-black italic uppercase bg-white text-black border-[2px] border-black shadow-[3px_3px_0_#05ffa1]">Hot</span>
    </RetroWrapper>
  );
}

export function RetroAvatar() {
  return (
    <RetroWrapper className="gap-8">
       {[ {n:'VR', c:'from-pink-500 to-purple-600'}, {n:'CP', c:'from-cyan-400 to-blue-600'} ].map((u, i) => (
         <div key={i} className={cn("w-20 h-20 flex items-center justify-center text-3xl font-black italic uppercase border-[4px] border-white bg-gradient-to-br shadow-[6px_6px_0_#ff71ce]", u.c)}>
            <div className="absolute inset-0 bg-black/10 mix-blend-overlay" />
            <span className="relative z-10 text-white drop-shadow-[2px_2px_0_black]">{u.n}</span>
         </div>
       ))}
    </RetroWrapper>
  );
}

export function RetroNavbar() {
  return (
    <RetroWrapper className="p-0 py-10">
      <nav className={cn("w-[90%] mx-auto bg-black border-[4px] border-[#ff71ce] shadow-[10px_10px_0_#01cdfe] flex flex-col md:flex-row items-stretch", tokens.scanlines)}>
         <div className="px-8 py-5 border-b-[4px] md:border-b-0 md:border-r-[4px] border-[#ff71ce] bg-[#120458] flex items-center gap-4">
            <Monitor className="text-[#01cdfe] opacity-80" />
            <span className="text-3xl font-black italic uppercase text-[#01cdfe] tracking-tighter">OS-VAPOR</span>
         </div>
         <div className="flex-1 flex flex-col md:flex-row">
            {['DATA', 'COMMS', 'LINK'].map((l, i) => (
               <a href="#" key={l} className={cn("px-10 py-5 text-xl font-black italic uppercase tracking-tighter transition-all outline-none border-b-[4px] md:border-b-0 md:border-r-[4px] border-[#ff71ce] last:border-0", i===0 ? "text-white bg-[#ff71ce]" : "text-[#ff71ce] hover:bg-[#ff71ce] hover:text-white")}>
                 {l}
               </a>
            ))}
         </div>
      </nav>
    </RetroWrapper>
  );
}

export function RetroTabs() {
  const [act, setAct] = useState(0);
  const tabs = ['SIGNAL', 'NOISE', 'STATIC'];
  return (
    <RetroWrapper className="flex-col pb-4">
       <div className="flex w-full max-w-md border-[4px] border-[#ff71ce] bg-black shadow-[8px_8px_0_#01cdfe]" role="tablist">
          {tabs.map((t, i) => (
             <button key={t} role="tab" aria-selected={act===i} onClick={()=>setAct(i)} 
               className={cn("flex-1 py-5 text-xl font-black italic uppercase tracking-widest outline-none border-r-[4px] border-[#ff71ce] last:border-r-0 transition-all", act===i ? "bg-[#ff71ce] text-white" : "text-[#ff71ce] hover:bg-white/10")}
             >
                {t}
             </button>
          ))}
       </div>
       <div className={cn("w-full max-w-md p-10 mt-8 bg-[#120458] border-[4px] border-[#ff71ce] shadow-[8px_8px_0_#b967ff]", tokens.scanlines)}>
          <h4 className="text-3xl font-black italic uppercase text-white mb-4 tracking-widest">WAVE_FORM_{act}</h4>
          <p className="text-[#05ffa1] font-mono font-bold text-lg leading-relaxed">
            CHANNEL_OUTPUT: {tabs[act]} ACTIVE. SYNCING_CONSCIOUSNESS_TO_GRID.
          </p>
       </div>
    </RetroWrapper>
  );
}

export function RetroAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <RetroWrapper>
      <div className="w-full max-w-xl flex flex-col gap-6">
        {[1, 2].map(i => (
          <div key={i} className={cn("w-full border-[4px] border-[#ff71ce] bg-black shadow-[8px_8px_0_#b967ff]", tokens.scanlines)}>
            <button onClick={() => setOpen(open === i ? null : i)} className={cn("w-full flex justify-between items-center px-8 py-6 text-left font-black italic uppercase text-xl outline-none transition-all", open===i ? "bg-[#ff71ce] text-white" : "text-[#ff71ce] hover:bg-white/5")}>
               PROTOCOL_ABSOLUTE_0{i} 
               <ChevronDown className={cn("transition-transform duration-300", open === i && "rotate-180")} size={28} strokeWidth={4} />
            </button>
            <AnimatePresence>
               {open === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden bg-[#120458]">
                     <div className="p-8 text-[#01cdfe] font-mono font-bold text-lg leading-relaxed border-t-[4px] border-[#ff71ce]">
                       THIS_IS_A_TRANSMISSION_FROM_THE_PAST_FUTURE. <br/>
                       THE_GRID_IS_ALL_ENCOMPASSING. <br/>
                       DO_NOT_RESIST_THE_AESTHETIC.
                     </div>
                  </motion.div>
               )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </RetroWrapper>
  );
}

export function RetroProgressBar() {
  return (
    <RetroWrapper className="flex-col">
      <div className="w-full max-w-lg bg-[#120458] border-[4px] border-[#ff71ce] p-10 shadow-[10px_10px_0_#01cdfe]">
         <div className="flex justify-between font-black italic uppercase text-2xl text-[#ff71ce] mb-6 tracking-widest">
            <span>UPLOADING_VOICE...</span>
            <span className="text-[#05ffa1] animate-pulse">80%</span>
         </div>
         <div className="w-full h-10 bg-black border-[3px] border-[#ff71ce] p-1 relative">
            <motion.div initial={{ width: 0 }} animate={{ width: '80%' }} transition={{ duration: 1, ease: 'linear' }} className="h-full bg-gradient-to-r from-[#ff71ce] via-[#b967ff] to-[#01cdfe] shadow-[0_0_15px_#ff71ce]" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_50%,rgba(0,0,0,0.2)_50%)] bg-[size:4px_100%] z-10" />
         </div>
      </div>
    </RetroWrapper>
  );
}

export function RetroSkeletonLoader() {
  return (
    <RetroWrapper>
      <div className={cn("max-w-md w-full p-10 bg-black border-[4px] border-[#ff71ce] flex flex-col gap-10", tokens.scanlines)}>
         <div className="flex items-center gap-8">
            <div className="w-20 h-20 bg-[#ff71ce]/20 border-[3px] border-[#ff71ce] animate-pulse" />
            <div className="flex-1 flex flex-col gap-4">
               <div className="w-full h-6 bg-[#01cdfe]/20 border-[2px] border-[#01cdfe] animate-pulse" />
               <div className="w-2/3 h-6 bg-[#ff71ce]/10 animate-pulse" />
            </div>
         </div>
         <div className="w-full h-32 bg-[#b967ff]/10 border-[3px] border-dotted border-[#ff71ce] animate-pulse" />
      </div>
    </RetroWrapper>
  );
}

export function RetroBreadcrumb() {
  return (
    <RetroWrapper>
      <nav aria-label="Breadcrumb" className="bg-[#120458] px-8 py-5 border-[3px] border-[#ff71ce] shadow-[6px_6px_0_#01cdfe] inline-block">
        <ol className="flex items-center gap-4 text-lg font-black italic uppercase leading-none">
          <li><a href="#" className="text-white hover:text-[#05ffa1] transition-colors">ROOT</a></li>
          <li className="text-[#ff71ce]">&gt;</li>
          <li><a href="#" className="text-white hover:text-[#05ffa1] transition-colors">SECTOR_B</a></li>
          <li className="text-[#ff71ce]">&gt;</li>
          <li aria-current="page" className="text-[#01cdfe] underline decoration-[3px] underline-offset-4">CORE_SYS</li>
        </ol>
      </nav>
    </RetroWrapper>
  );
}

export function RetroPagination() {
  const [p, setP] = useState(2);
  return (
    <RetroWrapper>
      <div className="flex gap-4 border-[3px] border-[#ff71ce] p-3 bg-black shadow-[8px_8px_0_#b967ff]">
        <RetroBtn variant="ghost" size="icon" disabled={p===1} onClick={()=>setP(p-1)} className="w-12 h-12 !p-0 border-[#ff71ce]"><ChevronLeft size={24}/></RetroBtn>
        {[1,2,3].map(n => (
           <button key={n} onClick={()=>setP(n)} className={cn("w-14 h-14 text-2xl font-black italic pt-1 outline-none transition-all", p===n ? "bg-[#ff71ce] text-white rotate-6" : "text-[#ff71ce] hover:bg-[#01cdfe]/20 hover:text-white")}>{n}</button>
        ))}
        <RetroBtn variant="ghost" size="icon" disabled={p===3} onClick={()=>setP(p+1)} className="w-12 h-12 !p-0 border-[#ff71ce]"><ChevronRight size={24}/></RetroBtn>
      </div>
    </RetroWrapper>
  );
}

export function RetroDataTable() {
  return (
    <RetroWrapper>
      <div className={cn("w-full max-w-3xl border-[4px] border-[#ff71ce] bg-black overflow-hidden shadow-[12px_12px_0_#01cdfe]", tokens.scanlines)}>
        <table className="w-full text-left font-mono font-bold text-lg">
           <thead className="border-b-[4px] border-[#ff71ce] bg-[#120458] text-[#01cdfe]">
             <tr className="font-black italic uppercase text-xl">
                <th className="px-8 py-6">ID_HASH</th>
                <th className="px-8 py-6">NODE_ADDR</th>
                <th className="px-8 py-6 text-right text-[#05ffa1]">SIG_LVL</th>
             </tr>
           </thead>
           <tbody className="divide-y-[3px] divide-[#ff71ce]/40">
             {[ {s:'0x4F2', n:'NEON_VALLEY_01', p:'MAX'}, {s:'0x9A1', n:'SYNTH_WAVE_08', p:'MED'}].map((row, i) => (
               <tr key={i} className="text-[#ff71ce] hover:bg-[#ff71ce]/10 transition-colors">
                 <td className="px-8 py-6 font-mono font-black">{row.s}</td>
                 <td className="px-8 py-6">{row.n}</td>
                 <td className="px-8 py-6 text-right font-black italic">{row.p}</td>
               </tr>
             ))}
           </tbody>
        </table>
      </div>
    </RetroWrapper>
  );
}

export function RetroColorPicker() {
  const [c, setC] = useState('#ff71ce');
  const cols = ['#ff71ce', '#01cdfe', '#05ffa1', '#b967ff', '#ffffff'];
  return (
    <RetroWrapper>
      <div className="p-5 bg-black border-[4px] border-[#ff71ce] flex gap-5 max-w-fit shadow-[8px_8px_0_#01cdfe]">
         {cols.map(hex => (
            <button key={hex} onClick={() => setC(hex)} className={cn("w-14 h-14 transition-all outline-none border-[3px] border-white", c===hex ? "scale-110 rotate-45 shadow-[4px_4px_0_black]" : "hover:-translate-y-2 hover:rotate-12")} style={{backgroundColor: hex}} aria-label={`Select ${hex}`} />
         ))}
      </div>
    </RetroWrapper>
  );
}

export function RetroDatePicker() {
  return (
    <RetroWrapper>
       <div className={cn("w-full max-w-[340px] bg-black border-[4px] border-[#ff71ce] flex flex-col shadow-[12px_12px_0_#b967ff]", tokens.scanlines)}>
         <div className="border-b-[4px] border-[#ff71ce] bg-[#120458] p-6 flex justify-between items-center">
            <h3 className="font-black italic uppercase text-3xl text-[#01cdfe] tracking-tighter pt-1">OCT : 198X</h3>
            <div className="flex border-[2px] border-[#ff71ce]">
               <button className="px-3 py-1 hover:bg-[#ff71ce] hover:text-white transition-colors border-r-[2px] border-[#ff71ce]"><ChevronLeft size={24}/></button>
               <button className="px-3 py-1 hover:bg-[#ff71ce] hover:text-white transition-colors"><ChevronRight size={24}/></button>
            </div>
         </div>
         <div className="p-6">
            <div className="grid grid-cols-7 gap-2 mb-4 text-center text-xs font-black uppercase tracking-widest text-[#05ffa1]">
               {['SU','MO','TU','WE','TH','FR','SA'].map((d,i)=><div key={i}>{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-1">
               {Array.from({length:31}).map((_, i) => (
                  <button key={i} className={cn("w-10 h-10 mx-auto border-[2px] border-[#ff71ce] flex items-center justify-center text-base font-black italic transition-all outline-none", i===14 ? "bg-[#01cdfe] text-[#120458] border-white shadow-[0_0_15px_#01cdfe]" : "text-[#ff71ce] hover:bg-[#ff71ce] hover:text-white")}>
                     {i+1}
                  </button>
               ))}
            </div>
         </div>
      </div>
    </RetroWrapper>
  );
}

// ── Export Map ───────────────────────────────────────────────────────────
export const RetroComponents = {
  'primary-button': { Component: RetroPrimaryButton, name: 'Primary Button' },
  'secondary-button': { Component: RetroSecondaryButton, name: 'Secondary Button' },
  'icon-button': { Component: RetroIconButton, name: 'Icon Button' },
  'card': { Component: RetroCard, name: 'Card' },
  'product-card': { Component: RetroProductCard, name: 'Product Card' },
  'profile-card': { Component: RetroProfileCard, name: 'Profile Card' },
  'text-input': { Component: RetroTextInput, name: 'Text Input' },
  'password-input': { Component: RetroPasswordInput, name: 'Password Input' },
  'search-input': { Component: RetroSearchInput, name: 'Search Input' },
  'dropdown': { Component: RetroDropdown, name: 'Dropdown / Select' },
  'checkbox': { Component: RetroCheckbox, name: 'Checkbox' },
  'radio-button': { Component: RetroRadioButton, name: 'Radio Button' },
  'toggle-switch': { Component: RetroToggleSwitch, name: 'Toggle Switch' },
  'slider': { Component: RetroSlider, name: 'Slider / Range' },
  'modal': { Component: RetroModal, name: 'Modal / Dialog' },
  'drawer': { Component: RetroDrawer, name: 'Drawer / Side Panel' },
  'toast': { Component: RetroToast, name: 'Toast / Notification' },
  'tooltip': { Component: RetroTooltip, name: 'Tooltip' },
  'badge': { Component: RetroBadge, name: 'Badge / Tag' },
  'avatar': { Component: RetroAvatar, name: 'Avatar' },
  'navbar': { Component: RetroNavbar, name: 'Navigation Bar' },
  'tabs': { Component: RetroTabs, name: 'Tabs' },
  'accordion': { Component: RetroAccordion, name: 'Accordion / FAQ' },
  'progress-bar': { Component: RetroProgressBar, name: 'Progress Bar' },
  'skeleton-loader': { Component: RetroSkeletonLoader, name: 'Skeleton Loader' },
  'breadcrumb': { Component: RetroBreadcrumb, name: 'Breadcrumb' },
  'pagination': { Component: RetroPagination, name: 'Pagination' },
  'data-table': { Component: RetroDataTable, name: 'Data Table' },
  'color-picker': { Component: RetroColorPicker, name: 'Color Picker' },
  'date-picker': { Component: RetroDatePicker, name: 'Date Picker / Calendar' },
};
