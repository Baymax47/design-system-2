import React, { useState, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, ShoppingCart, Star, Search, Eye, EyeOff, X, ChevronDown,
  ChevronLeft, ChevronRight, Check, Share2, Bookmark, Bell, User,
  Mail, Menu, Leaf, Sprout, Wind, Droplets
} from 'lucide-react';

/* ==========================================================================
   ORGANIC / BIOMORPHIC STYLE - PRODUCTION DEPLOYMENT
   Aesthetic: Flowing curves, natural asymmetry, earthy palettes, 
   and soft blurred shapes. Rejection of rigid grids in favor of life-like lines.
   ========================================================================== */

const tokens = {
  bg: 'bg-[#fdfcf5]', // Warm off-white
  text: 'text-[#2d4a22]', // Forest Green
  primary: 'bg-[#7ba05b]', // Sage Green
  secondary: 'bg-[#d8c9a3]', // Sand
  accent: 'bg-[#e07a5f]', // Terracotta
  
  // Soft, asymmetric curves
  radius: 'rounded-[30%_70%_70%_30%/30%_30%_70%_70%]',
  radiusAlt: 'rounded-[60%_40%_30%_70%/60%_30%_70%_40%]',
  
  // Natural shadows
  bloom: 'shadow-[0_10px_40px_rgba(45,74,34,0.1)] hover:shadow-[0_15px_60px_rgba(45,74,34,0.15)]',
  
  focus: 'focus-visible:outline-none focus-visible:ring-[4px] focus-visible:ring-[#7ba05b]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fdfcf5]',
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

export const OrganicBtn = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary', size = 'md', isLoading, className, children, disabled, ...props
}, ref) => {
  const sizeClasses = {
    sm: 'px-6 py-2.5 text-sm rounded-[24px_12px_24px_12px]',
    md: 'px-8 py-4 text-base font-semibold rounded-[32px_16px_32px_16px]',
    lg: 'px-12 py-6 text-xl font-bold rounded-[48px_24px_48px_24px]',
    icon: 'p-4 rounded-full'
  };

  const isInteractive = !disabled && !isLoading;
  const { onAnimationStart, onDrag, onDragStart, onDragEnd, ...restProps } = props as any;

  let vClass = "";
  if (variant === 'primary') vClass = "bg-[#7ba05b] text-[#fdfcf5] hover:bg-[#6c8d50] shadow-lg shadow-[#7ba05b]/20";
  else if (variant === 'secondary') vClass = "bg-[#d8c9a3] text-[#2d4a22] hover:bg-[#c9b78d]";
  else if (variant === 'danger') vClass = "bg-[#e07a5f] text-white hover:bg-[#d46a4d]";
  else if (variant === 'ghost') vClass = "bg-transparent text-[#7ba05b] hover:bg-[#7ba05b]/10";

  return (
    <motion.button
      whileHover={isInteractive ? { scale: 1.05, rotate: 1 } : {}}
      whileTap={isInteractive ? { scale: 0.95, rotate: -1 } : {}}
      ref={ref as any}
      disabled={disabled || isLoading}
      aria-disabled={disabled || isLoading}
      className={cn(
        'relative inline-flex items-center justify-center transition-all duration-300',
        tokens.focus, sizeClasses[size], vClass,
        disabled && 'opacity-40 cursor-not-allowed grayscale transform-none',
        className
      )}
      {...restProps}
    >
      <span className="flex items-center justify-center gap-3">
        {isLoading ? <div className="w-5 h-5 border-3 border-current border-t-transparent animate-spin rounded-full" /> : children}
      </span>
    </motion.button>
  );
});
OrganicBtn.displayName = 'OrganicBtn';


export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const OrganicInput = forwardRef<HTMLInputElement, InputProps>(({
  error, leftIcon, rightIcon, className, disabled, ...props
}, ref) => {
  return (
    <div className="w-full flex flex-col gap-2 text-left relative">
      <div className={cn("relative flex items-center bg-[#fdfcf5] border-2 border-transparent transition-all overflow-hidden rounded-[20px_40px_20px_40px]", tokens.bloom, "focus-within:border-[#7ba05b]/30 focus-within:bg-white focus-within:shadow-[0_8px_30px_rgba(123,160,91,0.15)]", error ? "border-[#e07a5f]/50" : "")}>
        {leftIcon && <div className={cn("pl-5 pr-1", disabled ? "text-gray-400" : "text-[#7ba05b]")}>{leftIcon}</div>}
        <input
          ref={ref}
          disabled={disabled}
          className={cn(
            'w-full py-4 bg-transparent text-[#2d4a22] font-medium outline-none placeholder:text-[#2d4a22]/30',
            leftIcon ? "pl-0" : "pl-6", rightIcon && 'pr-12',
            disabled && 'cursor-not-allowed',
            className
          )}
          {...props}
        />
        {rightIcon && <div className="absolute right-5 text-[#7ba05b]">{rightIcon}</div>}
      </div>
      <AnimatePresence>
        {error && (
           <motion.span initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} exit={{opacity:0}} className="text-sm font-medium text-[#e07a5f] ml-4 italic">
              * {error}
           </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
});
OrganicInput.displayName = 'OrganicInput';

const OrganicWrapper = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={cn("p-12 w-full flex items-center justify-center bg-[#fdfcf5] relative", className)}>
     {/* Subtle organic background blobs */}
     <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <motion.div animate={{ rotate: 360, x: [0, 50, 0] }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} className="absolute -top-20 -left-20 w-80 h-80 bg-[#7ba05b] blur-[120px] rounded-full" />
        <motion.div animate={{ rotate: -360, y: [0, 50, 0] }} transition={{ duration: 50, repeat: Infinity, ease: 'linear' }} className="absolute -bottom-20 -right-20 w-96 h-96 bg-[#d8c9a3] blur-[100px] rounded-full" />
     </div>
     
     <div className="relative z-10 w-full flex justify-center items-center gap-8 flex-wrap">
       {children}
     </div>
  </div>
);

// ============================================================================
// 2. SHOWCASE EXPORTS
// ============================================================================

export function OrganicPrimaryButton() {
  const [loading, setLoading] = useState(false);
  return (
    <OrganicWrapper>
      <OrganicBtn>Grow Now</OrganicBtn>
      <OrganicBtn variant="secondary" isLoading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}>Cultivate</OrganicBtn>
      <OrganicBtn disabled>Sleeping</OrganicBtn>
    </OrganicWrapper>
  );
}

export function OrganicSecondaryButton() {
  return (
    <OrganicWrapper>
      <OrganicBtn size="lg" variant="secondary" className="gap-3">Explore Nature <Leaf size={24} /></OrganicBtn>
      <OrganicBtn variant="ghost">Our Roots</OrganicBtn>
    </OrganicWrapper>
  );
}

export function OrganicIconButton() {
  const [liked, setLiked] = useState(false);
  return (
    <OrganicWrapper>
      <OrganicBtn size="icon" variant="primary" aria-label="Like" onClick={() => setLiked(!liked)}>
        <Sprout size={24} className={cn("transition-colors", liked ? 'text-[#e07a5f] animate-bounce' : 'text-white')} />
      </OrganicBtn>
      <OrganicBtn size="icon" variant="secondary" aria-label="Drop"><Droplets size={24} /></OrganicBtn>
    </OrganicWrapper>
  );
}

export function OrganicCard() {
  return (
    <OrganicWrapper>
      <div className={cn("max-w-sm flex flex-col p-10 bg-white border border-[#7ba05b]/10 relative transition-all duration-700", tokens.bloom, tokens.radiusAlt)}>
        <div className="w-16 h-16 bg-[#fdfcf5] border border-[#d8c9a3] flex items-center justify-center mb-6 text-[#7ba05b] rounded-[40%_60%_70%_30%]">
           <Wind size={32} />
        </div>
        <h3 className="text-2xl font-bold text-[#2d4a22] mb-3">Biomorphic UI</h3>
        <p className="text-[#2d4a22]/70 font-medium leading-relaxed">
          Inspired by the natural world. This style utilizes asymmetrical layouts, organic curves, and soft, blooming shadows to create a sense of life.
        </p>
      </div>
    </OrganicWrapper>
  );
}

export function OrganicProductCard() {
  const [added, setAdded] = useState(false);
  return (
    <OrganicWrapper>
      <div className={cn("p-6 max-w-[280px] flex flex-col bg-white border border-[#d8c9a3]/30", tokens.radius, tokens.bloom)}>
        <div className="w-full aspect-square bg-[#fdfcf5] flex items-center justify-center mb-6 text-7xl rounded-[40%_60%_30%_70%] overflow-hidden relative group">
           <motion.div whileHover={{ scale: 1.1, rotate: 5 }} transition={{ type: 'spring', stiffness: 300 }}>🌿</motion.div>
        </div>
        <div className="text-center">
           <h3 className="text-xl font-bold text-[#2d4a22] mb-1">Sage Seeds</h3>
           <span className="text-[#7ba05b] font-bold block mb-6 text-lg">$12.50</span>
           <OrganicBtn 
             variant={added ? 'ghost' : 'primary'} 
             className="w-full"
             onClick={() => setAdded(!added)}
           >
             {added ? 'In Garden' : 'Plant Seed'}
           </OrganicBtn>
        </div>
      </div>
    </OrganicWrapper>
  );
}

export function OrganicProfileCard() {
  return (
    <OrganicWrapper>
      <div className={cn("max-w-xs p-10 flex flex-col items-center w-full bg-white border border-[#7ba05b]/5", tokens.radiusAlt, tokens.bloom)}>
        <div className="w-32 h-32 rounded-[50%_50%_30%_70%] bg-[#d8c9a3]/20 flex items-center justify-center text-4xl text-[#7ba05b] font-bold border-2 border-[#d8c9a3]/40 overflow-hidden mb-6">
           <img 
             src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80" 
             className="w-full h-full object-cover rounded-[50%_50%_30%_70%]" 
           />
        </div>
        <h3 className="text-2xl font-bold text-[#2d4a22]">Gaia Rivers</h3>
        <span className="text-[#7ba05b] font-medium tracking-wide mt-1 mb-8">Florist</span>
        <div className="flex gap-4 w-full">
           <OrganicBtn variant="secondary" size="icon" className="w-14 h-14"><Mail size={22}/></OrganicBtn>
           <OrganicBtn variant="primary" className="flex-1">Connect</OrganicBtn>
        </div>
      </div>
    </OrganicWrapper>
  );
}

export function OrganicTextInput() {
  const [val, setVal] = useState('');
  return (
    <OrganicWrapper>
      <div className="w-full max-w-sm space-y-2">
        <label className="font-semibold text-[#2d4a22] ml-2 text-lg">Preferred Name</label>
        <OrganicInput value={val} onChange={e=>setVal(e.target.value)} leftIcon={<User size={20}/>} placeholder="Fern..." />
      </div>
    </OrganicWrapper>
  );
}

export function OrganicPasswordInput() {
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState('');
  return (
    <OrganicWrapper>
      <div className="w-full max-w-sm flex flex-col gap-2">
        <label className="font-semibold text-[#2d4a22] ml-2 text-lg">Safe Code</label>
        <OrganicInput 
          type={show ? 'text' : 'password'} value={pw} onChange={e=>setPw(e.target.value)}
          placeholder="Tap to type..."
          rightIcon={<button onClick={() => setShow(!show)} className="hover:text-[#7ba05b] transition-colors">{show ? <EyeOff size={18}/> : <Eye size={18}/>}</button>}
        />
      </div>
    </OrganicWrapper>
  );
}

export function OrganicSearchInput() {
  const [q, setQ] = useState('');
  return (
    <OrganicWrapper>
      <div className="w-full max-w-sm">
        <OrganicInput 
           value={q} onChange={e=>setQ(e.target.value)}
           leftIcon={<Search size={20}/>}
           placeholder="Search the woods..."
           className="rounded-full"
        />
      </div>
    </OrganicWrapper>
  );
}

export function OrganicDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('Maple Tree');
  const opts = ['Maple Tree', 'Silver Fern', 'Wild Rose', 'Oak Root'];
  
  return (
    <OrganicWrapper>
      <div className="relative max-w-[280px] w-full z-10">
        <button
          onClick={() => setOpen(!open)}
          className={cn("w-full flex items-center justify-between px-8 py-5 text-lg font-bold outline-none border border-[#7ba05b]/10 bg-white transition-all", tokens.radius, tokens.bloom, tokens.focus)}
        >
          {selected}
          <div className="bg-[#fdfcf5] p-1.5 rounded-full border border-[#d8c9a3]">
             <ChevronDown size={20} className={cn('transition-transform duration-500', open && 'rotate-180 text-[#7ba05b]')} />
          </div>
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className={cn("absolute top-full left-0 right-0 mt-4 overflow-hidden z-50 flex flex-col p-2 bg-white border border-[#7ba05b]/10", tokens.radiusAlt, "shadow-2xl")}
            >
              {opts.map((opt) => (
                <button
                  key={opt}
                  onClick={() => { setSelected(opt); setOpen(false); }}
                  className={cn(
                    'w-full text-left px-6 py-4 text-base font-semibold transition-all outline-none rounded-[16px_8px_16px_8px]',
                    selected === opt ? 'bg-[#7ba05b] text-white' : 'text-[#2d4a22] hover:bg-[#fdfcf5]'
                  )}
                >
                  {opt}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </OrganicWrapper>
  );
}

export function OrganicCheckbox() {
  const [on, setOn] = useState(false);
  return (
    <OrganicWrapper>
      <label className={cn("flex items-center gap-6 cursor-pointer group p-5 bg-white border border-transparent hover:border-[#7ba05b]/20 transition-all", tokens.radius)}>
        <div className={cn('w-10 h-10 border-2 rounded-[12px_6px_10px_4px] flex items-center justify-center transition-all', on ? 'bg-[#7ba05b] border-[#7ba05b]' : 'bg-[#fdfcf5] border-[#d8c9a3]')}>
          <input type="checkbox" className="sr-only peer" checked={on} onChange={e => setOn(e.target.checked)} />
          <AnimatePresence>
             {on && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Check strokeWidth={4} size={20} className="text-white" /></motion.div>}
          </AnimatePresence>
        </div>
        <span className="font-bold text-[#2d4a22] text-xl pt-1">Eco-friendly</span>
      </label>
    </OrganicWrapper>
  );
}

export function OrganicRadioButton() {
  const [val, setVal] = useState('Ground');
  return (
    <OrganicWrapper className="flex-col pb-8">
      <div className="flex gap-6 w-full max-w-sm justify-center">
        {['Ground', 'Air'].map(opt => (
          <label key={opt} className="cursor-pointer group">
             <div className="flex flex-col items-center gap-3">
                <div className={cn('w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all p-1', val === opt ? 'border-[#7ba05b]' : 'border-[#d8c9a3]/40 bg-[#fdfcf5] hover:border-[#7ba05b]/50')}>
                  <input type="radio" value={opt} checked={val === opt} onChange={() => setVal(opt)} className="sr-only peer" />
                  <AnimatePresence>
                     {val === opt && <motion.div initial={{scale:0}} animate={{scale:1}} exit={{scale:0}} className={cn("w-full h-full bg-[#7ba05b]", tokens.radiusAlt)} />}
                  </AnimatePresence>
                </div>
                <span className="font-bold text-[#2d4a22]">{opt}</span>
             </div>
          </label>
        ))}
      </div>
    </OrganicWrapper>
  );
}

export function OrganicToggleSwitch() {
  const [on, setOn] = useState(false);
  return (
    <OrganicWrapper>
      <label className={cn("flex items-center gap-6 cursor-pointer p-6 bg-white", tokens.radius)}>
        <button
          role="switch"
          aria-checked={on}
          onClick={() => setOn(!on)}
          className={cn('relative w-16 h-8 rounded-full transition-all duration-500 outline-none', on ? "bg-[#7ba05b]" : "bg-[#d8c9a3]")}
        >
          <motion.div animate={{ x: on ? 32 : 4 }} transition={{ type: "spring", stiffness: 200, damping: 20 }} className="w-6 h-6 rounded-[40%_60%_70%_30%] bg-white absolute top-1 flex items-center justify-center p-1 shadow-md">
             <div className="w-full h-full rounded-full bg-gray-100/50" />
          </motion.div>
        </button>
        <span className="font-bold text-[#2d4a22] uppercase tracking-widest text-xs w-16">{on ? 'STREAMING' : 'CALM'}</span>
      </label>
    </OrganicWrapper>
  );
}

export function OrganicSlider() {
  const [val, setVal] = useState(40);
  return (
    <OrganicWrapper className="flex-col pb-12">
      <div className={cn("w-full max-w-sm bg-white p-10 flex flex-col relative", tokens.radiusAlt, tokens.bloom)}>
        <div className="w-full h-4 bg-[#fdfcf5] relative rounded-full border border-[#7ba05b]/10 p-0.5">
          <motion.div className="absolute top-0.5 left-0.5 bottom-0.5 bg-[#7ba05b] rounded-full" style={{ width: `calc(${val}% - 4px)` }} />
          <input 
            type="range" min="0" max="100" value={val} onChange={e => setVal(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <motion.div 
            animate={{ left: `calc(${val}% - 16px)` }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className={cn("absolute top-1/2 -translate-y-1/2 w-8 h-8 bg-[#e07a5f] z-20 pointer-events-none shadow-lg border-2 border-white", tokens.radius)}
          />
        </div>
        <div className="mt-6 flex justify-between text-[#2d4a22] font-bold text-sm tracking-widest italic uppercase">
           <span>ROOT</span>
           <span>BLOOM</span>
        </div>
      </div>
    </OrganicWrapper>
  );
}

export function OrganicModal() {
  const [open, setOpen] = useState(false);
  return (
    <OrganicWrapper>
      <OrganicBtn onClick={() => setOpen(true)}>Breathe In</OrganicBtn>
      <AnimatePresence>
        {open && (
           <motion.div
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
             className="fixed inset-0 z-50 bg-[#2d4a22]/20 backdrop-blur-xl flex items-center justify-center p-6"
           >
             <motion.div
               role="dialog" aria-modal="true"
               initial={{ opacity: 0, scale: 0.8, rotate: -5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.8, rotate: 5 }}
               transition={{ type: 'spring', damping: 25, stiffness: 200 }}
               className={cn("w-full max-w-md bg-white p-12 relative overflow-hidden", tokens.radiusAlt, "shadow-[0_20px_100px_rgba(45,74,34,0.2)]")}
             >
                 {/* Internal organic shape decoration */}
                 <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#7ba05b]/5 rounded-full pointer-events-none" />
                 
                 <div className="flex justify-between items-center mb-8">
                    <div className="w-14 h-14 bg-[#7ba05b]/10 text-[#ac6b5a] flex items-center justify-center rounded-[30%_70%_70%_30%]"><Leaf size={28}/></div>
                    <button onClick={() => setOpen(false)} className="bg-[#fdfcf5] p-2 rounded-full border border-[#d8c9a3]/50 hover:bg-[#e07a5f] hover:text-white transition-colors"><X size={20} /></button>
                 </div>
                 <h2 className="text-3xl font-bold text-[#2d4a22] mb-4">Pure Inspiration</h2>
                 <p className="text-[#2d4a22]/70 font-medium text-lg leading-relaxed mb-10">
                    Organic design reflects the harmony found in natural environments. There are no straight lines in nature.
                 </p>
                 <div className="flex flex-col gap-4">
                    <OrganicBtn className="w-full" onClick={() => setOpen(false)}>Exhale</OrganicBtn>
                 </div>
             </motion.div>
           </motion.div>
        )}
      </AnimatePresence>
    </OrganicWrapper>
  );
}

export function OrganicDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <OrganicWrapper>
      <OrganicBtn variant="secondary" onClick={() => setOpen(true)} className="gap-3"><Menu size={24}/> Arboretum</OrganicBtn>
      <AnimatePresence>
        {open && (
           <>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-[#2d4a22]/10 backdrop-blur-md" onClick={() => setOpen(false)} />
             <motion.div role="dialog" aria-modal="true" initial={{ x: -400 }} animate={{ x: 0 }} exit={{ x: -400 }} transition={{ type: 'spring', damping: 25, stiffness: 150 }}
               className={cn("fixed top-4 left-4 bottom-4 w-[320px] z-50 flex flex-col bg-white p-8", tokens.radiusAlt, "shadow-2xl")}
             >
               <div className="flex justify-between items-center mb-10">
                  <span className="text-2xl font-bold text-[#2d4a22]">Forest Guide</span>
                  <OrganicBtn size="icon" variant="ghost" onClick={() => setOpen(false)} className="w-10 h-10 p-0 rounded-full"><X size={20} /></OrganicBtn>
               </div>
               <div className="flex-1 flex flex-col gap-3 overflow-y-auto">
                 {['Canopy View', 'Root System', 'Lichen Layer', 'Mist Meadows'].map((link, i) => (
                   <button key={i} className={cn("w-full text-left px-6 py-5 text-lg font-bold text-[#2d4a22] outline-none rounded-[20px_10px_20px_10px] transition-all hover:bg-[#7ba05b]/10 hover:translate-x-3")}>
                     {link}
                   </button>
                 ))}
               </div>
             </motion.div>
           </>
        )}
      </AnimatePresence>
    </OrganicWrapper>
  );
}

export function OrganicToast() {
  const [toasts, setToasts] = useState<{id:number; msg:string}[]>([]);
  return (
    <OrganicWrapper>
      <OrganicBtn onClick={() => setToasts(p => [...p, { id: Date.now(), msg: 'Sprout emerging' }])}>Plant Life</OrganicBtn>
      <div className="fixed bottom-10 inset-x-0 mx-auto z-50 flex flex-col items-center gap-4 pointer-events-none">
         <AnimatePresence>
            {toasts.map(t => (
               <motion.div key={t.id} layout initial={{ opacity: 0, y: 50, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} 
                 className={cn("px-8 py-5 bg-white border border-[#7ba05b]/20 shadow-2xl pointer-events-auto min-w-[300px] flex justify-between items-center", tokens.radiusAlt)}
               >
                 <span className="font-bold text-[#2d4a22] text-lg flex items-center gap-4 pt-1">
                    <Sprout size={24} className="text-[#ac6b5a]" /> {t.msg}
                 </span>
                 <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className="text-gray-400 hover:text-[#e07a5f] transition-colors"><X size={20} /></button>
               </motion.div>
            ))}
         </AnimatePresence>
      </div>
    </OrganicWrapper>
  );
}

export function OrganicTooltip() {
  const [hover, setHover] = useState(false);
  return (
    <OrganicWrapper>
      <div className="relative inline-flex">
        <button onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} className={cn("px-10 py-5 font-bold text-[#2d4a22] text-xl bg-white border border-[#d8c9a3]/40", tokens.radius, tokens.bloom)}>
           Gentle Breeze
        </button>
        <AnimatePresence>
           {hover && (
              <motion.div initial={{ opacity: 0, scale: 0.9, y: -10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ type: 'spring', damping: 20 }}
                className={cn("absolute bottom-full mb-6 left-1/2 -translate-x-1/2 px-6 py-3 font-bold text-sm z-50 whitespace-nowrap pointer-events-none bg-[#ac6b5a] text-white shadow-xl", tokens.radiusAlt)}
              >
                Nature's Whisper
                <div className="absolute top-[80%] left-1/2 -translate-x-1/2 w-6 h-6 bg-[#ac6b5a] transform rotate-45 -z-10 rounded-br-full" />
              </motion.div>
           )}
        </AnimatePresence>
      </div>
    </OrganicWrapper>
  );
}

export function OrganicBadge() {
  return (
    <OrganicWrapper className="gap-6">
      <span className={cn("px-5 py-2 text-xs font-bold uppercase tracking-widest bg-[#7ba05b] text-white pt-2.5", tokens.radius)}>Native</span>
      <span className={cn("px-5 py-2 text-xs font-bold uppercase tracking-widest bg-[#d8c9a3] text-[#2d4a22] pt-2.5", tokens.radiusAlt)}>Earthy</span>
      <span className={cn("px-5 py-2 text-xs font-bold uppercase tracking-widest bg-[#e07a5f] text-white pt-2.5 shadow-md shadow-[#e07a5f]/30", tokens.radius)}>Wild</span>
    </OrganicWrapper>
  );
}

export function OrganicAvatar() {
  return (
    <OrganicWrapper className="gap-10">
       {[ {n:'FL', c:'bg-[#7ba05b] text-white'}, {n:'RW', c:'bg-[#ac6b5a] text-white'} ].map((u, i) => (
         <div key={i} className={cn("w-20 h-20 flex items-center justify-center text-3xl font-bold border-4 border-white shadow-xl", tokens.radiusAlt, u.c)}>
            {u.n}
         </div>
       ))}
    </OrganicWrapper>
  );
}

export function OrganicNavbar() {
  return (
    <OrganicWrapper className="p-0 py-12">
      <nav className={cn("w-[90%] max-w-4xl mx-auto bg-white/80 border border-white/50 backdrop-blur-xl px-10 py-5 flex items-center justify-between z-10", tokens.radius, tokens.bloom)}>
         <div className="flex items-center gap-4 pt-1">
            <div className="w-12 h-12 bg-[#7ba05b] text-white flex items-center justify-center rounded-[40%_60%_70%_30%]">
               <Leaf size={24} fill="currentColor"/>
            </div>
            <span className="text-2xl font-bold text-[#2d4a22] tracking-tight">Willow</span>
         </div>
         <div className="hidden md:flex gap-10">
            {['Forest', 'River', 'Peak'].map((l, i) => (
               <a href="#" key={l} className={cn("px-2 py-1 font-bold text-lg transition-all outline-none border-b-4 border-transparent pt-3", i===0 ? "text-[#7ba05b] border-[#7ba05b]" : "text-[#2d4a22]/50 hover:text-[#2d4a22]")}>{l}</a>
            ))}
         </div>
         <OrganicBtn size="sm" variant="secondary" className="hidden md:flex">Join Flock</OrganicBtn>
      </nav>
    </OrganicWrapper>
  );
}

export function OrganicTabs() {
  const [act, setAct] = useState(0);
  const tabs = ['Sunrise', 'Twilight', 'Midnight'];
  return (
    <OrganicWrapper className="flex-col pb-4">
       <div className={cn("flex p-2 w-full max-w-md mb-10 bg-white border border-[#7ba05b]/10", tokens.radiusAlt, tokens.bloom)} role="tablist">
          {tabs.map((t, i) => (
             <button key={t} role="tab" aria-selected={act===i} onClick={()=>setAct(i)} 
               className={cn("flex-1 py-4 text-base font-bold transition-all outline-none rounded-[16px_8px_16px_8px]", act===i ? "bg-[#7ba05b] text-white shadow-lg" : "text-[#2d4a22]/40 hover:text-[#2d4a22]")}
             >
                {t}
             </button>
          ))}
       </div>
       <div className={cn("w-full max-w-md p-12 bg-white border border-[#7ba05b]/5", tokens.radius, tokens.bloom)}>
          <h4 className="text-2xl font-bold text-[#2d4a22] mb-4">The {tabs[act]} Cycle</h4>
          <p className="text-[#2d4a22]/60 font-medium leading-relaxed italic text-lg">
            Flowing between states with effortless grace. Organic design never stops evolving.
          </p>
       </div>
    </OrganicWrapper>
  );
}

export function OrganicAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <OrganicWrapper>
      <div className="w-full max-w-2xl flex flex-col gap-6">
        {[1, 2].map(i => (
          <div key={i} className={cn("w-full overflow-hidden transition-all duration-500", tokens.radius, tokens.bloom, open===i ? "bg-[#7ba05b]/5 border-[#7ba05b]/20" : "bg-white border-transparent")}>
            <button onClick={() => setOpen(open === i ? null : i)} className={cn("w-full flex justify-between items-center px-10 py-7 text-left font-bold text-[#2d4a22] text-xl outline-none transition-all")}>
               <span>Adaptive Growth Principle 0{i}</span>
               <div className={cn("w-10 h-10 flex items-center justify-center rounded-full transition-all duration-500", open===i ? "bg-[#7ba05b] text-white rotate-180" : "bg-[#fdfcf5] text-[#7ba05b] border border-[#d8c9a3]/30")}>
                  <ChevronDown size={20} strokeWidth={3} />
               </div>
            </button>
            <AnimatePresence>
               {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5 }}>
                     <div className="px-10 pb-10 pt-2 text-[#2d4a22]/70 font-medium text-lg leading-relaxed border-t border-[#7ba05b]/10 pt-6">
                       Biomorphic structures are self-regulating. They expand to meet requirements while maintaining their inherent aesthetic integrity.
                     </div>
                  </motion.div>
               )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </OrganicWrapper>
  );
}

export function OrganicProgressBar() {
  return (
    <OrganicWrapper className="flex-col">
      <div className={cn("w-full max-w-lg bg-white p-10", tokens.radiusAlt, tokens.bloom)}>
         <div className="flex justify-between font-bold text-[#2d4a22] mb-5 tracking-tight text-lg italic">
            <span>Rooting...</span>
            <span className="text-[#a66251]">62%</span>
         </div>
         <div className="w-full h-8 bg-[#fdfcf5] rounded-full border border-[#d8c9a3]/30 p-1.5 overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: '62%' }} transition={{ duration: 2, ease: 'easeInOut' }} className={cn("h-full bg-gradient-to-r from-[#7ba05b] to-[#ac6b5a] shadow-[0_0_15px_rgba(123,160,91,0.3)]", tokens.radius)} />
         </div>
      </div>
    </OrganicWrapper>
  );
}

export function OrganicSkeletonLoader() {
  return (
    <OrganicWrapper>
      <div className={cn("max-w-md w-full p-10 bg-white border border-[#7ba05b]/5 flex flex-col gap-10", tokens.radius, tokens.bloom)}>
         <div className="flex items-center gap-8">
            <div className="w-24 h-24 bg-[#7ba05b]/5 animate-pulse rounded-[40%_60%_30%_70%]" />
            <div className="flex-1 flex flex-col gap-4">
               <div className="w-full h-8 bg-[#d8c9a3]/20 animate-pulse rounded-[20px_10px_20px_10px]" />
               <div className="w-1/2 h-4 bg-[#7ba05b]/10 animate-pulse rounded-full" />
            </div>
         </div>
         <div className="w-full h-24 bg-[#7ba05b]/5 animate-pulse rounded-[40%_20%_60%_30%]" />
      </div>
    </OrganicWrapper>
  );
}

export function OrganicBreadcrumb() {
  return (
    <OrganicWrapper>
      <nav aria-label="Breadcrumb" className={cn("bg-white px-8 py-5 border border-[#7ba05b]/10 shadow-lg inline-block", tokens.radiusAlt)}>
        <ol className="flex items-center gap-5 text-base font-bold text-[#2d4a22]">
          <li><a href="#" className="text-[#7ba05b]/60 hover:text-[#7ba05b] transition-all pt-1">Earth</a></li>
          <li className="text-[#d8c9a3]/50">/</li>
          <li><a href="#" className="text-[#7ba05b]/60 hover:text-[#7ba05b] transition-all pt-1">Grove</a></li>
          <li className="text-[#d8c9a3]/50">/</li>
          <li aria-current="page" className="text-[#ac6b5a] italic pt-1 underline decoration-dotted underline-offset-8">Fern</li>
        </ol>
      </nav>
    </OrganicWrapper>
  );
}

export function OrganicPagination() {
  const [p, setP] = useState(2);
  return (
    <OrganicWrapper>
      <div className={cn("flex gap-4 p-3 bg-white border border-[#7ba05b]/10 items-center", tokens.radiusAlt, tokens.bloom)}>
        <OrganicBtn variant="ghost" size="icon" disabled={p===1} onClick={()=>setP(p-1)} className="w-12 h-12 !p-0"><ChevronLeft size={24}/></OrganicBtn>
        {[1,2,3].map(n => (
           <button key={n} onClick={()=>setP(n)} className={cn("w-14 h-14 text-xl font-bold transition-all outline-none pt-1", p===n ? "bg-[#7ba05b] text-white" : "text-[#7ba05b]/50 hover:text-[#7ba05b] hover:bg-[#7ba05b]/5", tokens.radius)}>
              {n}
           </button>
        ))}
        <OrganicBtn variant="ghost" size="icon" disabled={p===3} onClick={()=>setP(p+1)} className="w-12 h-12 !p-0"><ChevronRight size={24}/></OrganicBtn>
      </div>
    </OrganicWrapper>
  );
}

export function OrganicDataTable() {
  return (
    <OrganicWrapper>
      <div className={cn("w-full max-w-3xl bg-white p-2 border border-[#7ba05b]/10 overflow-hidden", tokens.radiusAlt, tokens.bloom)}>
        <table className="w-full text-left font-medium text-lg">
           <thead className="bg-[#7ba05b]/5 text-[#7ba05b]">
             <tr className="font-bold lowercase italic text-xl">
                <th className="px-10 py-7">Species</th>
                <th className="px-10 py-7">Habitat</th>
                <th className="px-10 py-7 text-right">Vigor</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-[#7ba05b]/10 text-[#2d4a22]">
             {[ {s:'Climbing Moss', h:'Cloud Forest', p:'High'}, {s:'Desert Sage', h:'Rocky Gulch', p:'Low'}].map((row, i) => (
               <tr key={i} className="hover:bg-[#fdfcf5] transition-colors">
                 <td className="px-10 py-7 font-bold italic">{row.s}</td>
                 <td className="px-10 py-7 transition-all opacity-70 group-hover:opacity-100">{row.h}</td>
                 <td className="px-10 py-7 text-right">
                    <span className={cn("px-4 py-1.5 text-xs font-bold uppercase rounded-full border", row.p === 'High' ? "bg-[#7ba05b]/10 border-[#7ba05b] text-[#7ba05b]" : "bg-[#ac6b5a]/10 border-[#ac6b5a] text-[#ac6b5a]")}>{row.p}</span>
                 </td>
               </tr>
             ))}
           </tbody>
        </table>
      </div>
    </OrganicWrapper>
  );
}

export function OrganicColorPicker() {
  const [c, setC] = useState('#7ba05b');
  const cols = ['#7ba05b', '#ac6b5a', '#d8c9a3', '#2d4a22', '#e07a5f'];
  return (
    <OrganicWrapper>
      <div className={cn("p-6 bg-white border border-[#7ba05b]/10 flex gap-6 max-w-fit", tokens.radius, tokens.bloom)}>
         {cols.map(hex => (
            <button key={hex} onClick={() => setC(hex)} className={cn("w-14 h-14 transition-all outline-none", c===hex ? "scale-110 shadow-2xl ring-4 ring-white" : "hover:rotate-12 hover:-translate-y-2")} style={{backgroundColor: hex, borderRadius: hex === c ? '20% 50%' : '50% 20%'}} aria-label={`Select ${hex}`} />
         ))}
      </div>
    </OrganicWrapper>
  );
}

export function OrganicDatePicker() {
  return (
    <OrganicWrapper>
       <div className={cn("w-full max-w-[340px] bg-white border border-[#7ba05b]/10 p-8 flex flex-col", tokens.radiusAlt, tokens.bloom)}>
         <div className="flex justify-between items-center mb-8">
            <OrganicBtn size="icon" variant="ghost" className="w-10 h-10 !p-0"><ChevronLeft size={24}/></OrganicBtn>
            <span className="font-bold text-xl text-[#2d4a22] italic tracking-tight pt-1">Season Of / 2026</span>
            <OrganicBtn size="icon" variant="ghost" className="w-10 h-10 !p-0"><ChevronRight size={24}/></OrganicBtn>
         </div>
         <div className="grid grid-cols-7 gap-3 mb-6 text-center text-xs font-bold uppercase tracking-widest text-[#7ba05b]/40">
            {['S','M','T','W','T','F','S'].map((d,i)=><div key={i}>{d}</div>)}
         </div>
         <div className="grid grid-cols-7 gap-2">
            {Array.from({length:31}).map((_, i) => (
               <button key={i} className={cn("w-10 h-10 mx-auto transition-all outline-none flex items-center justify-center font-bold text-lg pt-1", i===14 ? "bg-[#7ba05b] text-white shadow-lg" : "text-[#2d4a22] hover:bg-[#7ba05b]/10 hover:translate-y-[-2px]", tokens.radius)}>
                  {i+1}
               </button>
            ))}
         </div>
      </div>
    </OrganicWrapper>
  );
}

// ── Export Map ───────────────────────────────────────────────────────────
export const OrganicComponents = {
  'primary-button': { Component: OrganicPrimaryButton, name: 'Primary Button' },
  'secondary-button': { Component: OrganicSecondaryButton, name: 'Secondary Button' },
  'icon-button': { Component: OrganicIconButton, name: 'Icon Button' },
  'card': { Component: OrganicCard, name: 'Card' },
  'product-card': { Component: OrganicProductCard, name: 'Product Card' },
  'profile-card': { Component: OrganicProfileCard, name: 'Profile Card' },
  'text-input': { Component: OrganicTextInput, name: 'Text Input' },
  'password-input': { Component: OrganicPasswordInput, name: 'Password Input' },
  'search-input': { Component: OrganicSearchInput, name: 'Search Input' },
  'dropdown': { Component: OrganicDropdown, name: 'Dropdown / Select' },
  'checkbox': { Component: OrganicCheckbox, name: 'Checkbox' },
  'radio-button': { Component: OrganicRadioButton, name: 'Radio Button' },
  'toggle-switch': { Component: OrganicToggleSwitch, name: 'Toggle Switch' },
  'slider': { Component: OrganicSlider, name: 'Slider / Range' },
  'modal': { Component: OrganicModal, name: 'Modal / Dialog' },
  'drawer': { Component: OrganicDrawer, name: 'Drawer / Side Panel' },
  'toast': { Component: OrganicToast, name: 'Toast / Notification' },
  'tooltip': { Component: OrganicTooltip, name: 'Tooltip' },
  'badge': { Component: OrganicBadge, name: 'Badge / Tag' },
  'avatar': { Component: OrganicAvatar, name: 'Avatar' },
  'navbar': { Component: OrganicNavbar, name: 'Navigation Bar' },
  'tabs': { Component: OrganicTabs, name: 'Tabs' },
  'accordion': { Component: OrganicAccordion, name: 'Accordion / FAQ' },
  'progress-bar': { Component: OrganicProgressBar, name: 'Progress Bar' },
  'skeleton-loader': { Component: OrganicSkeletonLoader, name: 'Skeleton Loader' },
  'breadcrumb': { Component: OrganicBreadcrumb, name: 'Breadcrumb' },
  'pagination': { Component: OrganicPagination, name: 'Pagination' },
  'data-table': { Component: OrganicDataTable, name: 'Data Table' },
  'color-picker': { Component: OrganicColorPicker, name: 'Color Picker' },
  'date-picker': { Component: OrganicDatePicker, name: 'Date Picker / Calendar' },
};
