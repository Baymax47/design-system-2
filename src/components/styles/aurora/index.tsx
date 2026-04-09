import React, { useState, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, ShoppingCart, Star, Search, Eye, EyeOff, X, ChevronDown,
  ChevronLeft, ChevronRight, Check, Share2, Bookmark, Bell, User,
  Mail, Menu, Zap, Fingerprint
} from 'lucide-react';

/* ==========================================================================
   AURORA / GRADIENT MESH STYLE - PRODUCTION DEPLOYMENT
   Ethereal, glowing, blurred gradients moving in the background, combined
   with translucent glass interfaces. It feels like holographic UI.
   ========================================================================== */

const tokens = {
  // We use dark mode as base for Aurora to make gradients pop
  bg: 'bg-black',
  
  // The glass panels sitting on top of the auroras
  glass: 'bg-white/5 border border-white/20 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]',
  glassHover: 'hover:bg-white/10 hover:border-white/30 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(31,38,135,0.7)] transition-all duration-300',
  glassActive: 'active:bg-white/5 active:translate-y-0 active:scale-[0.98]',
  
  text: 'text-white',
  textMuted: 'text-white/60',
  
  focus: 'focus-visible:outline-none focus-visible:ring-[2px] focus-visible:ring-[#ff00ff]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black',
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

export const AuroraBtn = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary', size = 'md', isLoading, className, children, disabled, ...props
}, ref) => {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm rounded-full',
    md: 'px-6 py-3 text-base rounded-full',
    lg: 'px-10 py-4 text-lg rounded-full',
    icon: 'p-3 rounded-full'
  };

  const isInteractive = !disabled && !isLoading;
  const { onAnimationStart, onDrag, onDragStart, onDragEnd, ...restProps } = props as any;

  let vClass = "";
  if (variant === 'primary') {
    vClass = "bg-gradient-to-r from-[#ff00a0]/80 via-[#7a00ff]/80 to-[#00f0ff]/80 text-white font-bold border border-white/40 shadow-[0_0_20px_rgba(255,0,255,0.5)] hover:shadow-[0_0_30px_rgba(0,240,255,0.7)] bg-[size:200%_auto] hover:bg-[position:right_center] transition-all duration-500 hover:-translate-y-1 active:scale-95";
  } else if (variant === 'danger') {
    vClass = "bg-gradient-to-r from-red-600/80 to-purple-600/80 text-white font-bold border border-white/40 shadow-[0_0_20px_rgba(255,0,0,0.5)]";
  } else {
    vClass = `${tokens.glass} ${isInteractive ? tokens.glassHover + ' ' + tokens.glassActive : ''} text-white font-medium`;
  }

  return (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      aria-disabled={disabled || isLoading}
      className={cn(
        'relative inline-flex items-center justify-center tracking-wide overflow-hidden',
        tokens.focus, sizeClasses[size], vClass,
        disabled && 'opacity-50 cursor-not-allowed transform-none shadow-none',
        className
      )}
      {...restProps}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {isLoading ? <div className="w-5 h-5 rounded-full border-2 border-white/50 border-t-white animate-spin" /> : children}
      </span>
    </button>
  );
});
AuroraBtn.displayName = 'AuroraBtn';


export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const AuroraInput = forwardRef<HTMLInputElement, InputProps>(({
  error, leftIcon, rightIcon, className, disabled, ...props
}, ref) => {
  return (
    <div className="w-full flex flex-col gap-2 text-left relative">
      <div className={cn("relative flex items-center rounded-2xl transition-all", tokens.glass, "hover:bg-white/10", error ? "border-red-400/80 shadow-[0_0_15px_rgba(255,0,0,0.4)]" : "focus-within:border-[#00f0ff] focus-within:bg-white/10 focus-within:shadow-[0_0_25px_rgba(0,240,255,0.4)]")}>
        {leftIcon && <div className={cn("pl-4 pr-2", disabled ? "text-white/30" : "text-white/70")}>{leftIcon}</div>}
        <input
          ref={ref}
          disabled={disabled}
          className={cn(
            'w-full py-4 bg-transparent text-white outline-none placeholder:text-white/40 font-medium',
            leftIcon ? "pl-0" : "pl-4", rightIcon && 'pr-12',
            disabled && 'cursor-not-allowed opacity-60',
            className
          )}
          {...props}
        />
        {rightIcon && <div className="absolute right-4 text-white/70">{rightIcon}</div>}
      </div>
      <AnimatePresence>
        {error && (
           <motion.span initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="text-sm text-red-300 font-medium ml-2 drop-shadow-md">
              {error}
           </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
});
AuroraInput.displayName = 'AuroraInput';

// This wrapper contains the animated gradient mesh blobs
const AuroraWrapper = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={cn("p-10 w-full flex items-center justify-center bg-black relative overflow-hidden", className)}>
     
     {/* Aurora background layer */}
     <div className="absolute inset-0 z-0 overflow-hidden mix-blend-screen pointer-events-none opacity-80">
        <motion.div 
           animate={{
              scale: [1, 1.2, 1], rotate: [0, 90, 0], borderRadius: ["20%", "50%", "20%"]
           }}
           transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
           className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-[#ff00a0] blur-[100px] opacity-60"
        />
        <motion.div 
           animate={{
              scale: [1, 1.5, 1], rotate: [0, -90, 0], x: [0, 100, 0]
           }}
           transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
           className="absolute bottom-[-10%] right-[-10%] w-[80%] h-[80%] bg-[#00f0ff] blur-[120px] opacity-50"
        />
        <motion.div 
           animate={{
              scale: [1.2, 1, 1.2], y: [0, -50, 0]
           }}
           transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
           className="absolute top-[20%] left-[20%] w-[50%] h-[50%] bg-[#7a00ff] blur-[90px] opacity-70"
        />
        {/* Adds grain for realism */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay" />
     </div>

     <div className="relative z-10 w-full flex justify-center items-center gap-8 flex-wrap">
       {children}
     </div>
  </div>
);

// ============================================================================
// 2. SHOWCASE EXPORTS
// ============================================================================

export function AuroraPrimaryButton() {
  const [loading, setLoading] = useState(false);
  return (
    <AuroraWrapper>
      <AuroraBtn>Engage Warp</AuroraBtn>
      <AuroraBtn variant="danger" isLoading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}>Eject</AuroraBtn>
      <AuroraBtn disabled>Offline</AuroraBtn>
    </AuroraWrapper>
  );
}

export function AuroraSecondaryButton() {
  return (
    <AuroraWrapper>
      <AuroraBtn variant="secondary">Hologram Info</AuroraBtn>
      <AuroraBtn variant="secondary" className="gap-2">
        <Zap size={20} /> Plasma Cannon
      </AuroraBtn>
    </AuroraWrapper>
  );
}

export function AuroraIconButton() {
  const [liked, setLiked] = useState(false);
  return (
    <AuroraWrapper>
      <AuroraBtn size="icon" variant="secondary" aria-label="Like" onClick={() => setLiked(!liked)}>
        <Heart size={24} className={cn("transition-colors", liked ? 'fill-[#ff00a0] text-[#ff00a0] drop-shadow-[0_0_8px_#ff00a0]' : 'text-white')} />
      </AuroraBtn>
      <AuroraBtn size="icon" variant="primary" aria-label="Scan"><Fingerprint size={24} /></AuroraBtn>
    </AuroraWrapper>
  );
}

export function AuroraCard() {
  return (
    <AuroraWrapper>
      <div className={cn("max-w-sm flex flex-col p-8 rounded-3xl relative overflow-hidden", tokens.glass)}>
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
        <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-6 text-white backdrop-blur-md shadow-lg">
           <Star size={32} />
        </div>
        <h3 className="text-2xl font-bold text-white mb-3 tracking-tight drop-shadow-md">Aurora UI</h3>
        <p className="text-white/80 font-medium leading-relaxed drop-shadow-sm">
          A design style characterized by glowing, blurred gradients acting as the light source beneath translucent frosted glass elements.
        </p>
      </div>
    </AuroraWrapper>
  );
}

export function AuroraProductCard() {
  const [added, setAdded] = useState(false);
  return (
    <AuroraWrapper>
      <div className={cn("p-6 max-w-[280px] flex flex-col rounded-[32px]", tokens.glass)}>
        <div className="w-full aspect-square rounded-[24px] bg-black/20 flex items-center justify-center mb-6 text-7xl shadow-inner border border-white/10 relative overflow-hidden">
           <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 20, ease: 'linear' }} className="absolute inset-0 bg-gradient-conic from-[#ff00a0]/30 via-[#00f0ff]/30 to-[#ff00a0]/30 blur-xl" />
           <span className="relative z-10 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">🔮</span>
        </div>
        <div className="text-center">
           <h3 className="text-xl font-bold text-white mb-1">Plasma Orb</h3>
           <span className="text-[#00f0ff] font-bold block mb-6 text-lg drop-shadow-[0_0_5px_rgba(0,240,255,0.8)]">5,000 Credits</span>
           <AuroraBtn 
             variant={added ? 'secondary' : 'primary'} 
             className="w-full"
             onClick={() => setAdded(!added)}
           >
             {added ? 'Stored' : 'Equip Core'}
           </AuroraBtn>
        </div>
      </div>
    </AuroraWrapper>
  );
}

export function AuroraProfileCard() {
  return (
    <AuroraWrapper>
      <div className={cn("max-w-xs p-8 flex flex-col items-center w-full rounded-[32px] relative overflow-hidden", tokens.glass)}>
        <div className="absolute top-0 inset-x-0 h-32 bg-white/5 border-b border-white/10" />
        <div className="w-28 h-28 rounded-full bg-black/40 shadow-xl border-2 border-white/50 text-white mb-6 flex items-center justify-center relative z-10 overflow-hidden backdrop-blur-md">
           <motion.img 
             initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 1 }}
             src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80" 
             className="w-full h-full object-cover mix-blend-luminosity opacity-80" 
           />
           <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]" />
        </div>
        <h3 className="text-2xl font-bold text-white tracking-widest uppercase">Zeta-9</h3>
        <span className="text-[#00f0ff] font-bold tracking-widest text-xs mt-2 mb-8 drop-shadow-[0_0_5px_rgba(0,240,255,0.8)]">Navigator Class</span>
        <div className="flex gap-4 w-full">
           <AuroraBtn variant="secondary" size="icon" className="w-14 h-14"><Mail size={22}/></AuroraBtn>
           <AuroraBtn className="flex-1">Comm Link</AuroraBtn>
        </div>
      </div>
    </AuroraWrapper>
  );
}

export function AuroraTextInput() {
  const [val, setVal] = useState('');
  return (
    <AuroraWrapper>
      <div className="w-full max-w-sm space-y-3">
        <label className="font-medium text-white/80 ml-2 tracking-wide uppercase text-xs">Target Coordinates</label>
        <AuroraInput value={val} onChange={e=>setVal(e.target.value)} leftIcon={<Search size={20}/>} placeholder="Sector 7G" />
      </div>
    </AuroraWrapper>
  );
}

export function AuroraPasswordInput() {
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState('');
  return (
    <AuroraWrapper>
      <div className="w-full max-w-sm flex flex-col gap-3">
        <label className="font-medium text-white/80 ml-2 tracking-wide uppercase text-xs">Encryption Key</label>
        <AuroraInput 
          type={show ? 'text' : 'password'} value={pw} onChange={e=>setPw(e.target.value)}
          placeholder="Enter cipher..."
          rightIcon={<button onClick={() => setShow(!show)} className="hover:text-white transition-colors">{show ? <EyeOff size={18}/> : <Eye size={18}/>}</button>}
        />
      </div>
    </AuroraWrapper>
  );
}

export function AuroraSearchInput() {
  const [q, setQ] = useState('');
  return (
    <AuroraWrapper>
      <div className="w-full max-w-sm">
        <AuroraInput 
           value={q} onChange={e=>setQ(e.target.value)}
           leftIcon={<Search size={20}/>}
           placeholder="Search network..."
        />
      </div>
    </AuroraWrapper>
  );
}

export function AuroraDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('Nebula Alpha');
  const opts = ['Nebula Alpha', 'Void Sector', 'Pulsar Core'];
  
  return (
    <AuroraWrapper>
      <div className="relative max-w-[260px] w-full z-10">
        <button
          onClick={() => setOpen(!open)}
          className={cn("w-full flex items-center justify-between px-6 py-4 text-base font-medium outline-none rounded-2xl", tokens.glass, tokens.glassHover, tokens.focus)}
        >
          {selected}
          <ChevronDown size={20} className={cn('transition-transform duration-300', open && 'rotate-180 text-[#00f0ff]')} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
              className={cn("absolute top-full left-0 right-0 mt-2 overflow-hidden z-50 flex flex-col p-2 rounded-2xl backdrop-blur-3xl bg-black/40 border border-white/20")}
            >
              {opts.map((opt) => (
                <button
                  key={opt}
                  onClick={() => { setSelected(opt); setOpen(false); }}
                  className={cn(
                    'w-full text-left px-4 py-3 text-sm font-medium transition-all outline-none rounded-xl',
                    selected === opt ? 'bg-gradient-to-r from-[#ff00a0]/40 to-[#7a00ff]/40 text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'
                  )}
                >
                  {opt}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AuroraWrapper>
  );
}

export function AuroraCheckbox() {
  const [on, setOn] = useState(false);
  return (
    <AuroraWrapper>
      <label className={cn("flex items-center gap-5 cursor-pointer group p-4 pr-6 rounded-2xl", tokens.glass, tokens.glassHover)}>
        <div className={cn('w-8 h-8 rounded-[8px] flex items-center justify-center transition-all border border-white/20', on ? 'bg-gradient-to-br from-[#00f0ff] to-[#7a00ff]' : 'bg-black/20 group-hover:border-white/40')}>
          <input type="checkbox" className="sr-only peer" checked={on} onChange={e => setOn(e.target.checked)} />
          <AnimatePresence>
             {on && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="text-white drop-shadow-md"><Check strokeWidth={4} size={16} /></motion.div>}
          </AnimatePresence>
        </div>
        <span className="font-medium text-white tracking-wide">Sync Neural Link</span>
      </label>
    </AuroraWrapper>
  );
}

export function AuroraRadioButton() {
  const [val, setVal] = useState('Holo');
  return (
    <AuroraWrapper className="flex-col gap-4">
      <div className={cn("p-6 flex flex-col gap-5 w-full max-w-sm rounded-[24px]", tokens.glass)}>
        {['Holo', 'Physical'].map(opt => (
          <label key={opt} className={"flex items-center gap-4 cursor-pointer group"}>
             <div className={cn('w-6 h-6 rounded-full flex items-center justify-center transition-all border border-white/20', val === opt ? '' : 'bg-black/20 group-hover:border-white/40')}>
               <input type="radio" value={opt} checked={val === opt} onChange={() => setVal(opt)} className="sr-only peer" />
               <AnimatePresence>
                  {val === opt && <motion.div initial={{scale:0}} animate={{scale:1}} exit={{scale:0}} className="w-full h-full rounded-full bg-gradient-to-r from-[#ff00a0] to-[#00f0ff] shadow-[0_0_10px_#00f0ff]" />}
               </AnimatePresence>
             </div>
             <span className="font-medium text-white tracking-wide">{opt} Interface</span>
          </label>
        ))}
      </div>
    </AuroraWrapper>
  );
}

export function AuroraToggleSwitch() {
  const [on, setOn] = useState(false);
  return (
    <AuroraWrapper>
      <label className={cn("flex items-center gap-6 cursor-pointer p-5 rounded-2xl", tokens.glass)}>
        <span className="font-medium text-white uppercase tracking-wider text-xs w-16">{on ? 'ONLINE' : 'OFFLINE'}</span>
        <button
          role="switch"
          aria-checked={on}
          onClick={() => setOn(!on)}
          className={cn('relative w-[60px] h-8 rounded-full transition-all duration-300 outline-none border', tokens.focus, on ? "border-transparent bg-[#ff00a0]/20 shadow-[0_0_15px_rgba(255,0,160,0.4)]" : "border-white/20 bg-black/40")}
        >
          <motion.div animate={{ x: on ? 30 : 2 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} className={cn("w-6 h-6 rounded-full mt-[-12px] flex items-center justify-center absolute top-1/2 shadow-lg", on ? "bg-gradient-to-br from-[#ff00a0] to-[#7a00ff]" : "bg-white/50")} />
        </button>
      </label>
    </AuroraWrapper>
  );
}

export function AuroraSlider() {
  const [val, setVal] = useState(60);
  return (
    <AuroraWrapper className="flex-col pb-12">
      <div className={cn("w-full max-w-sm p-8 rounded-3xl", tokens.glass)}>
        <div className="w-full h-3 rounded-full bg-black/40 border border-white/10 relative">
          <motion.div className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-[#00f0ff] to-[#ff00a0] rounded-full shadow-[0_0_15px_rgba(255,0,160,0.6)]" style={{ width: `${val}%` }} />
          <input 
            type="range" min="0" max="100" value={val} onChange={e => setVal(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <motion.div 
            animate={{ left: `calc(${val}% - 12px)` }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white z-20 pointer-events-none shadow-[0_0_10px_white] flex items-center justify-center border-2 border-[#ff00a0]"
          />
        </div>
      </div>
    </AuroraWrapper>
  );
}

export function AuroraModal() {
  const [open, setOpen] = useState(false);
  return (
    <AuroraWrapper>
      <AuroraBtn onClick={() => setOpen(true)}>Initialize Sequence</AuroraBtn>
      <AnimatePresence>
        {open && (
           <motion.div
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
             className="fixed inset-0 z-50 bg-black/60 backdrop-blur-lg flex items-center justify-center p-6"
           >
             <motion.div
               role="dialog" aria-modal="true"
               initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
               transition={{ type: 'spring', damping: 25, stiffness: 200 }}
               className={cn("w-full max-w-sm flex flex-col p-8 rounded-[32px] border border-white/20 bg-black/40 shadow-[0_0_50px_rgba(122,0,255,0.3)] relative overflow-hidden")}
             >
                 {/* Internal glow */}
                 <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#00f0ff] blur-[60px] opacity-40 mix-blend-screen pointer-events-none" />
                 
                 <div className="flex justify-between items-center mb-6 relative z-10">
                    <span className="text-sm uppercase tracking-widest text-[#00f0ff] font-bold">System Alert</span>
                    <AuroraBtn size="icon" variant="ghost" onClick={() => setOpen(false)} className="w-8 h-8 !p-0"><X size={18} /></AuroraBtn>
                 </div>
                 <h2 className="text-2xl font-bold text-white mb-4 relative z-10">Sequence Ready</h2>
                 <p className="text-white/70 font-medium leading-relaxed mb-8 text-sm relative z-10">
                    Gradients are used extensively in modern UI to imply energy, depth, and futurism. Will you proceed with the activation?
                 </p>
                 <div className="flex gap-4 relative z-10">
                    <AuroraBtn className="flex-1" onClick={() => setOpen(false)}>Proceed</AuroraBtn>
                 </div>
             </motion.div>
           </motion.div>
        )}
      </AnimatePresence>
    </AuroraWrapper>
  );
}

export function AuroraDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <AuroraWrapper>
      <AuroraBtn variant="secondary" onClick={() => setOpen(true)} className="gap-2"><Menu size={18}/> Menu</AuroraBtn>
      <AnimatePresence>
        {open && (
           <>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
             <motion.div role="dialog" aria-modal="true" initial={{ x: -400 }} animate={{ x: 0 }} exit={{ x: -400 }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
               className={cn("fixed top-0 left-0 bottom-0 w-[300px] z-50 flex flex-col p-6 bg-black/60 border-r border-white/10 backdrop-blur-3xl overflow-hidden")}
             >
               <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#7a00ff]/20 to-transparent pointer-events-none" />
               <div className="flex justify-between items-center mb-8 relative z-10 pt-4">
                  <span className="text-xl font-bold text-white tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Terminal</span>
                  <AuroraBtn size="icon" variant="ghost" onClick={() => setOpen(false)} className="w-10 h-10 !p-0"><X size={18} /></AuroraBtn>
               </div>
               <div className="flex-1 flex flex-col gap-2 overflow-y-auto relative z-10">
                 {['Dashboard', 'Diagnostics', 'Network', 'Permissions'].map((link, i) => (
                   <button key={i} className={cn("w-full text-left px-5 py-4 text-sm font-medium tracking-wide outline-none rounded-2xl transition-all", tokens.glassHover, "hover:bg-white/10 text-white/80 hover:text-white")}>
                     {link}
                   </button>
                 ))}
               </div>
             </motion.div>
           </>
        )}
      </AnimatePresence>
    </AuroraWrapper>
  );
}

export function AuroraToast() {
  const [toasts, setToasts] = useState<{id:number; msg:string}[]>([]);
  return (
    <AuroraWrapper>
      <AuroraBtn onClick={() => setToasts(p => [...p, { id: Date.now(), msg: 'Connection Established.' }])}>Ping Server</AuroraBtn>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4 pointer-events-none">
         <AnimatePresence>
            {toasts.map(t => (
               <motion.div key={t.id} layout initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, scale: 0.9 }} 
                 className={cn("p-1 rounded-2xl pointer-events-auto min-w-[300px] bg-gradient-to-r from-[#00f0ff] to-[#7a00ff] shadow-[0_10px_30px_rgba(0,0,0,0.5)]")}
               >
                 <div className="bg-black/80 backdrop-blur-xl px-5 py-4 rounded-[14px] flex justify-between items-center w-full h-full border border-white/10">
                   <span className="font-medium text-sm text-white tracking-wide">
                      {t.msg}
                   </span>
                   <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className="text-white/50 hover:text-white transition-colors"><X size={16} /></button>
                 </div>
               </motion.div>
            ))}
         </AnimatePresence>
      </div>
    </AuroraWrapper>
  );
}

export function AuroraTooltip() {
  const [hover, setHover] = useState(false);
  return (
    <AuroraWrapper>
      <div className="relative inline-flex">
        <button onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)} aria-describedby="a-tt" className={cn("px-6 py-3 font-medium text-sm rounded-full", tokens.glass, tokens.glassHover)}>
           Scan Sector
        </button>
        <AnimatePresence>
           {hover && (
              <motion.div id="a-tt" role="tooltip" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ type: "spring", damping: 20 }}
                className={cn("absolute bottom-full mb-3 left-1/2 -translate-x-1/2 px-4 py-2 text-xs font-bold z-50 whitespace-nowrap pointer-events-none text-white tracking-widest uppercase rounded-lg border border-[#00f0ff]/50 bg-black/60 backdrop-blur-md shadow-[0_0_15px_rgba(0,240,255,0.3)]")}
              >
                Area is clear
              </motion.div>
           )}
        </AnimatePresence>
      </div>
    </AuroraWrapper>
  );
}

export function AuroraBadge() {
  return (
    <AuroraWrapper className="gap-6">
      <span className="px-4 py-1.5 text-xs font-bold uppercase tracking-widest bg-white/10 border border-white/20 text-white rounded-full backdrop-blur-md shadow-[0_0_10px_rgba(255,255,255,0.1)]">Online</span>
      <span className="px-4 py-1.5 text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-[#ff00a0]/30 to-[#7a00ff]/30 border border-[#ff00a0]/50 text-[#ffb3ec] rounded-full backdrop-blur-md shadow-[0_0_15px_rgba(255,0,160,0.3)]">Active</span>
    </AuroraWrapper>
  );
}

export function AuroraAvatar() {
  return (
    <AuroraWrapper className="gap-8">
       {[ {n:'OP', c:'from-[#00f0ff] to-[#7a00ff]'}, {n:'XX', c:'from-[#ff00a0] to-[#ff6600]'} ].map((u, i) => (
         <div key={i} className={cn("w-16 h-16 rounded-2xl flex items-center justify-center text-lg font-bold text-white shadow-xl bg-gradient-to-br", u.c)}>
            <div className="w-[calc(100%-4px)] h-[calc(100%-4px)] bg-black/40 backdrop-blur-sm rounded-[14px] flex items-center justify-center border border-white/20">
               {u.n}
            </div>
         </div>
       ))}
    </AuroraWrapper>
  );
}

export function AuroraNavbar() {
  return (
    <AuroraWrapper className="p-0 py-8">
      <nav className={cn("w-[90%] max-w-4xl mx-auto px-6 py-4 flex items-center justify-between z-10 rounded-[28px]", tokens.glass)}>
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00f0ff] to-[#ff00a0] flex items-center justify-center text-white shadow-[0_0_15px_rgba(0,240,255,0.5)]">
               <Zap size={20} fill="currentColor"/>
            </div>
            <span className="text-xl font-bold text-white tracking-widest uppercase">Nexus</span>
         </div>
         <div className="hidden md:flex gap-6">
            {['Grid', 'Nodes', 'Link'].map((l, i) => (
               <a href="#" key={l} className={cn("px-3 py-1.5 text-xs font-bold uppercase tracking-widest transition-colors outline-none", i===0 ? "text-[#00f0ff]" : "text-white/60 hover:text-white")}>{l}</a>
            ))}
         </div>
         <AuroraBtn size="sm" className="hidden md:flex">Connect</AuroraBtn>
      </nav>
    </AuroraWrapper>
  );
}

export function AuroraTabs() {
  const [act, setAct] = useState(0);
  const tabs = ['Spectrum', 'Hologram', 'Quantum'];
  return (
    <AuroraWrapper className="flex-col pb-4">
       <div className={cn("flex p-1.5 w-full max-w-md mb-8 rounded-[24px]", tokens.glass)} role="tablist">
          {tabs.map((t, i) => (
             <button key={t} role="tab" aria-selected={act===i} onClick={()=>setAct(i)} 
               className={cn("flex-1 py-3 text-xs font-bold uppercase tracking-widest transition-all outline-none rounded-[18px]", act===i ? "bg-white/20 text-white shadow-md border border-white/20" : "bg-transparent text-white/50 hover:text-white")}
             >
                {t}
             </button>
          ))}
       </div>
       <div className={cn("w-full max-w-md p-8 rounded-[32px] relative overflow-hidden", tokens.glass)}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff00a0] blur-[50px] opacity-20 pointer-events-none" />
          <h4 className="text-xl font-bold text-white mb-4 tracking-widest uppercase">{tabs[act]}</h4>
          <p className="text-white/70 font-medium leading-relaxed text-sm">
            Interfaces in Aurora feel light and airy, suspended above dynamic, flowing light sources that react to user engagement.
          </p>
       </div>
    </AuroraWrapper>
  );
}

export function AuroraAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <AuroraWrapper>
      <div className="w-full max-w-lg flex flex-col gap-4">
        {[1, 2].map(i => (
          <div key={i} className={cn("w-full rounded-2xl overflow-hidden backdrop-blur-md border", open===i ? "bg-white/10 border-white/30" : "bg-white/5 border-white/10 hover:bg-white/10")}>
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className={cn("w-full flex justify-between items-center px-6 py-5 text-left font-bold text-sm tracking-widest uppercase outline-none text-white")}>
               Encrypted Node {i} 
               <ChevronDown className={cn("transition-transform duration-300 text-[#00f0ff]", open === i && "rotate-180")} size={18} />
            </button>
            <AnimatePresence>
               {open === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                     <div className="px-6 pb-6 text-white/70 font-medium text-sm leading-relaxed border-t border-white/10 pt-4">
                       Data streams are protected natively via quantum interference patterns overlaid on the visual continuum.
                     </div>
                  </motion.div>
               )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </AuroraWrapper>
  );
}

export function AuroraProgressBar() {
  return (
    <AuroraWrapper className="flex-col pb-12">
      <div className={cn("w-full max-w-md p-6 rounded-[24px]", tokens.glass)}>
         <div className="flex justify-between font-bold text-white text-xs uppercase tracking-widest mb-4">
            <span>Compiling</span>
            <span className="text-[#00f0ff]">85%</span>
         </div>
         <div className="w-full h-2 rounded-full bg-black/50 border border-white/10 overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: '85%' }} transition={{ duration: 1.5, ease: 'easeOut' }} className="h-full bg-gradient-to-r from-[#7a00ff] via-[#ff00a0] to-[#00f0ff] shadow-[0_0_10px_#00f0ff]" />
         </div>
      </div>
    </AuroraWrapper>
  );
}

export function AuroraSkeletonLoader() {
  return (
    <AuroraWrapper>
      <div className={cn("max-w-md w-full p-8 flex flex-col gap-8 rounded-[32px]", tokens.glass)}>
         <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-[20px] bg-white/10 border border-white/20 animate-pulse relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
            </div>
            <div className="flex-1 flex flex-col gap-3">
               <div className="w-full h-4 rounded-full bg-white/10 animate-pulse" />
               <div className="w-2/3 h-3 rounded-full bg-white/10 animate-pulse" />
            </div>
         </div>
         <div className="w-full h-24 rounded-[20px] bg-white/10 animate-pulse" />
      </div>
    </AuroraWrapper>
  );
}

export function AuroraBreadcrumb() {
  return (
    <AuroraWrapper>
      <nav aria-label="Breadcrumb" className={cn("px-6 py-3 rounded-full inline-block", tokens.glass)}>
        <ol className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest">
          <li><a href="#" className="text-white/60 hover:text-white transition-colors">Sector 1</a></li>
          <li className="text-white/30">/</li>
          <li><a href="#" className="text-white/60 hover:text-white transition-colors">Grid</a></li>
          <li className="text-white/30">/</li>
          <li aria-current="page" className="text-[#00f0ff] drop-shadow-[0_0_8px_#00f0ff]">Node Beta</li>
        </ol>
      </nav>
    </AuroraWrapper>
  );
}

export function AuroraPagination() {
  const [p, setP] = useState(2);
  return (
    <AuroraWrapper>
      <div className={cn("flex gap-2 items-center p-2 rounded-full", tokens.glass)}>
        <AuroraBtn variant="ghost" size="icon" disabled={p===1} onClick={()=>setP(p-1)} className="w-10 h-10 !p-0"><ChevronLeft size={18}/></AuroraBtn>
        {[1,2,3].map(n => (
           <button key={n} onClick={()=>setP(n)} className={cn("w-10 h-10 rounded-full text-sm font-bold transition-all outline-none", p===n ? `bg-white/20 text-white shadow-[0_0_10px_rgba(255,255,255,0.3)] border border-white/30` : `bg-transparent text-white/50 hover:bg-white/10 hover:text-white`)}>{n}</button>
        ))}
        <AuroraBtn variant="ghost" size="icon" disabled={p===3} onClick={()=>setP(p+1)} className="w-10 h-10 !p-0"><ChevronRight size={18}/></AuroraBtn>
      </div>
    </AuroraWrapper>
  );
}

export function AuroraDataTable() {
  return (
    <AuroraWrapper>
      <div className={cn("w-full max-w-3xl rounded-[24px] overflow-hidden p-1", tokens.glass)}>
        <table className="w-full text-left font-medium text-sm">
           <thead>
             <tr className="border-b border-white/20 text-white/60 uppercase tracking-widest text-xs">
                <th className="px-6 py-5">Signal</th>
                <th className="px-6 py-5">Origin</th>
                <th className="px-6 py-5 text-right">Integrety</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-white/10">
             {[ {s:'Alpha-9', o:'Deep Space', p:'99.9%'}, {s:'Gamma-2', o:'Inner Rim', p:'84.2%'}].map((row, i) => (
               <tr key={i} className="text-white/90 hover:bg-white/5 transition-colors">
                 <td className="px-6 py-4 font-mono text-[#00f0ff]">{row.s}</td>
                 <td className="px-6 py-4">{row.o}</td>
                 <td className="px-6 py-4 text-right">{row.p}</td>
               </tr>
             ))}
           </tbody>
        </table>
      </div>
    </AuroraWrapper>
  );
}

export function AuroraColorPicker() {
  const [c, setC] = useState('#00f0ff');
  const cols = ['#ff00a0', '#00f0ff', '#7a00ff', '#ffeb3b', '#ccff00', '#ffffff'];
  return (
    <AuroraWrapper>
      <div className={cn("p-4 rounded-2xl flex gap-3", tokens.glass)}>
         {cols.map(hex => (
            <button key={hex} onClick={() => setC(hex)} className={cn("w-10 h-10 rounded-full transition-all outline-none", c===hex ? "scale-110 shadow-[0_0_15px_rgba(255,255,255,0.7)] border-2 border-white" : "border border-white/30 hover:scale-110")} style={{backgroundColor: hex}} aria-label={`Select ${hex}`} />
         ))}
      </div>
    </AuroraWrapper>
  );
}

export function AuroraDatePicker() {
  return (
    <AuroraWrapper>
      <div className={cn("w-full max-w-[320px] p-5 rounded-[32px] flex flex-col", tokens.glass)}>
         <div className="flex justify-between items-center mb-6">
            <AuroraBtn size="icon" variant="ghost" className="w-10 h-10 !p-0"><ChevronLeft size={18}/></AuroraBtn>
            <span className="font-bold text-sm uppercase tracking-widest text-white drop-shadow-md">2026.10</span>
            <AuroraBtn size="icon" variant="ghost" className="w-10 h-10 !p-0"><ChevronRight size={18}/></AuroraBtn>
         </div>
         <div className="grid grid-cols-7 gap-1 mb-2 text-center text-[10px] font-bold uppercase tracking-widest text-[#00f0ff]/70">
            {['S','M','T','W','T','F','S'].map((d,i)=><div key={i}>{d}</div>)}
         </div>
         <div className="grid grid-cols-7 gap-1 text-center">
            {Array.from({length:31}).map((_, i) => (
               <button key={i} className={cn("w-8 h-8 mx-auto rounded-xl flex items-center justify-center text-xs font-bold transition-all outline-none", i===14 ? "bg-gradient-to-br from-[#ff00a0] to-[#7a00ff] text-white shadow-[0_0_15px_rgba(255,0,160,0.5)] border border-white/30" : "text-white/80 hover:bg-white/20 hover:text-white")}>
                  {i+1}
               </button>
            ))}
         </div>
      </div>
    </AuroraWrapper>
  );
}

// ── Export Map ───────────────────────────────────────────────────────────
export const AuroraComponents = {
  'primary-button': { Component: AuroraPrimaryButton, name: 'Primary Button' },
  'secondary-button': { Component: AuroraSecondaryButton, name: 'Secondary Button' },
  'icon-button': { Component: AuroraIconButton, name: 'Icon Button' },
  'card': { Component: AuroraCard, name: 'Card' },
  'product-card': { Component: AuroraProductCard, name: 'Product Card' },
  'profile-card': { Component: AuroraProfileCard, name: 'Profile Card' },
  'text-input': { Component: AuroraTextInput, name: 'Text Input' },
  'password-input': { Component: AuroraPasswordInput, name: 'Password Input' },
  'search-input': { Component: AuroraSearchInput, name: 'Search Input' },
  'dropdown': { Component: AuroraDropdown, name: 'Dropdown / Select' },
  'checkbox': { Component: AuroraCheckbox, name: 'Checkbox' },
  'radio-button': { Component: AuroraRadioButton, name: 'Radio Button' },
  'toggle-switch': { Component: AuroraToggleSwitch, name: 'Toggle Switch' },
  'slider': { Component: AuroraSlider, name: 'Slider / Range' },
  'modal': { Component: AuroraModal, name: 'Modal / Dialog' },
  'drawer': { Component: AuroraDrawer, name: 'Drawer / Side Panel' },
  'toast': { Component: AuroraToast, name: 'Toast / Notification' },
  'tooltip': { Component: AuroraTooltip, name: 'Tooltip' },
  'badge': { Component: AuroraBadge, name: 'Badge / Tag' },
  'avatar': { Component: AuroraAvatar, name: 'Avatar' },
  'navbar': { Component: AuroraNavbar, name: 'Navigation Bar' },
  'tabs': { Component: AuroraTabs, name: 'Tabs' },
  'accordion': { Component: AuroraAccordion, name: 'Accordion / FAQ' },
  'progress-bar': { Component: AuroraProgressBar, name: 'Progress Bar' },
  'skeleton-loader': { Component: AuroraSkeletonLoader, name: 'Skeleton Loader' },
  'breadcrumb': { Component: AuroraBreadcrumb, name: 'Breadcrumb' },
  'pagination': { Component: AuroraPagination, name: 'Pagination' },
  'data-table': { Component: AuroraDataTable, name: 'Data Table' },
  'color-picker': { Component: AuroraColorPicker, name: 'Color Picker' },
  'date-picker': { Component: AuroraDatePicker, name: 'Date Picker / Calendar' },
};
