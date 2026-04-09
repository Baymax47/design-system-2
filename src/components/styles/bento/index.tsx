import React, { useState, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, ShoppingCart, Star, Search, Eye, EyeOff, X, ChevronDown,
  ChevronLeft, ChevronRight, Check, Share2, Bookmark, Bell, User,
  Mail, Menu, LayoutGrid, Box, Cpu, HardDrive
} from 'lucide-react';

/* ==========================================================================
   BENTO GRID STYLE - PRODUCTION DEPLOYMENT
   Aesthetic: Modular, rounded compartments (cells) of varying sizes. 
   Apple-inspired, clean, organized, and structurally balanced.
   Focuses on high-quality contrast, subtle borders, and depth.
   ========================================================================== */

const tokens = {
  bg: 'bg-[#f5f5f7]', // Apple Silicon Gray
  surface: 'bg-white',
  text: 'text-[#1d1d1f]',
  accent: 'bg-[#0071e3]', // Apple Blue
  
  // Clean, modern rounded corners
  radius: 'rounded-[24px]',
  radiusInner: 'rounded-[16px]',
  
  // Depth & Interaction
  card: 'bg-white border border-[#d2d2d7]/50 shadow-[0_2px_8px_rgba(0,0,0,0.04)]',
  cardHover: 'hover:shadow-[0_12px_24px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-400',
  
  focus: 'focus-visible:outline-none focus-visible:ring-[4px] focus-visible:ring-[#0071e3]/30 focus-visible:ring-offset-2',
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

export const BentoBtn = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary', size = 'md', isLoading, className, children, disabled, ...props
}, ref) => {
  const sizeClasses = {
    sm: 'px-5 py-2 text-sm font-medium',
    md: 'px-6 py-3 text-base font-semibold',
    lg: 'px-10 py-4 text-lg font-bold',
    icon: 'p-3'
  };

  const isInteractive = !disabled && !isLoading;
  const { onAnimationStart, onDrag, onDragStart, onDragEnd, ...restProps } = props as any;

  let vClass = "";
  if (variant === 'primary') vClass = "bg-[#0071e3] text-white hover:bg-[#0077ed] shadow-md shadow-blue-500/10";
  else if (variant === 'secondary') vClass = "bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]";
  else if (variant === 'danger') vClass = "bg-[#ff3b30] text-white hover:bg-[#ff453a]";
  else if (variant === 'ghost') vClass = "bg-transparent text-[#0071e3] hover:bg-[#f5f5f7]";

  return (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      aria-disabled={disabled || isLoading}
      className={cn(
        'relative inline-flex items-center justify-center transition-all duration-200',
        tokens.radius, tokens.focus, sizeClasses[size], vClass,
        disabled && 'opacity-40 cursor-not-allowed grayscale',
        className
      )}
      {...restProps}
    >
      <span className="flex items-center justify-center gap-2">
        {isLoading ? <div className="w-5 h-5 border-2 border-current border-t-transparent animate-spin rounded-full" /> : children}
      </span>
    </button>
  );
});
BentoBtn.displayName = 'BentoBtn';


export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const BentoInput = forwardRef<HTMLInputElement, InputProps>(({
  error, leftIcon, rightIcon, className, disabled, ...props
}, ref) => {
  return (
    <div className="w-full flex flex-col gap-2 text-left relative">
      <div className={cn("relative flex items-center bg-[#f5f5f7] border border-transparent transition-all", tokens.radiusInner, "focus-within:bg-white focus-within:border-[#0071e3] focus-within:ring-4 ring-blue-500/10", error ? "border-[#ff3b30]" : "")}>
        {leftIcon && <div className={cn("pl-4 pr-1", disabled ? "text-gray-400" : "text-[#86868b]")}>{leftIcon}</div>}
        <input
          ref={ref}
          disabled={disabled}
          className={cn(
            'w-full py-3.5 bg-transparent text-[#1d1d1f] font-medium outline-none placeholder:text-[#86868b]',
            leftIcon ? "pl-0" : "pl-5", rightIcon && 'pr-12',
            disabled && 'cursor-not-allowed',
            className
          )}
          {...props}
        />
        {rightIcon && <div className="absolute right-4 text-[#86868b]">{rightIcon}</div>}
      </div>
      <AnimatePresence>
        {error && (
           <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} exit={{opacity:0}} className="text-xs font-semibold text-[#ff3b30] ml-2 mt-1">
              {error}
           </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
});
BentoInput.displayName = 'BentoInput';

const BentoWrapper = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={cn("p-12 w-full flex items-center justify-center bg-[#f5f5f7]", className)}>
     <div className="w-full flex justify-center items-center gap-8 flex-wrap">
       {children}
     </div>
  </div>
);

// ============================================================================
// 2. SHOWCASE EXPORTS
// ============================================================================

export function BentoPrimaryButton() {
  const [loading, setLoading] = useState(false);
  return (
    <BentoWrapper>
      <BentoBtn>Action</BentoBtn>
      <BentoBtn variant="secondary" isLoading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}>Loading</BentoBtn>
      <BentoBtn disabled>Disabled</BentoBtn>
    </BentoWrapper>
  );
}

export function BentoSecondaryButton() {
  return (
    <BentoWrapper>
      <BentoBtn variant="secondary" className="gap-2">Archive</BentoBtn>
      <BentoBtn variant="ghost">Learn More</BentoBtn>
    </BentoWrapper>
  );
}

export function BentoIconButton() {
  const [liked, setLiked] = useState(false);
  return (
    <BentoWrapper>
      <BentoBtn size="icon" variant="secondary" aria-label="Like" onClick={() => setLiked(!liked)}>
        <Heart size={20} className={cn("transition-colors", liked ? 'fill-[#ff3b30] text-[#ff3b30]' : 'text-[#86868b]')} />
      </BentoBtn>
      <BentoBtn size="icon" variant="primary" aria-label="Add"><Star size={20} fill="currentColor" /></BentoBtn>
    </BentoWrapper>
  );
}

export function BentoCard() {
  return (
    <BentoWrapper>
      <div className={cn("max-w-md w-full flex flex-col p-8", tokens.card, tokens.radius, tokens.cardHover)}>
        <div className="w-12 h-12 bg-[#0071e3]/10 text-[#0071e3] flex items-center justify-center mb-6 rounded-xl">
           <LayoutGrid size={24} />
        </div>
        <h3 className="text-2xl font-bold text-[#1d1d1f] mb-3">Bento Grid</h3>
        <p className="text-[#86868b] font-medium leading-relaxed">
          The ultimate layout for organizing complex information. Modular cells of varying sizes create a balanced, modern visual hierarchy.
        </p>
      </div>
    </BentoWrapper>
  );
}

export function BentoProductCard() {
  const [added, setAdded] = useState(false);
  return (
    <BentoWrapper>
      <div className={cn("p-0 w-[280px] flex flex-col overflow-hidden", tokens.card, tokens.radius, tokens.cardHover)}>
        <div className="w-full aspect-[4/3] bg-[#f5f5f7] flex items-center justify-center text-7xl group">
           <motion.div whileHover={{ scale: 1.05 }} transition={{ type: 'spring' }}>💻</motion.div>
        </div>
        <div className="p-6 text-center">
           <h3 className="text-xl font-bold text-[#1d1d1f] mb-1">Modern Laptop</h3>
           <span className="text-[#86868b] font-semibold block mb-6 text-lg">$1,299</span>
           <BentoBtn 
             variant={added ? 'secondary' : 'primary'} 
             className="w-full"
             onClick={() => setAdded(!added)}
           >
             {added ? 'In Cart' : 'Buy Now'}
           </BentoBtn>
        </div>
      </div>
    </BentoWrapper>
  );
}

export function BentoProfileCard() {
  return (
    <BentoWrapper>
      <div className={cn("max-w-xs p-8 flex flex-col items-center w-full", tokens.card, tokens.radius, tokens.cardHover)}>
        <div className="w-24 h-24 rounded-full bg-[#f5f5f7] border border-[#d2d2d7]/30 flex items-center justify-center text-3xl text-[#1d1d1f] font-bold overflow-hidden mb-6">
           <img 
             src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=200&q=80" 
             className="w-full h-full object-cover" 
           />
        </div>
        <h3 className="text-xl font-bold text-[#1d1d1f]">Johnathan Bento</h3>
        <span className="text-[#86868b] font-medium text-sm mt-1 mb-8">Lead Designer</span>
        <div className="flex gap-3 w-full">
           <BentoBtn variant="secondary" size="icon" className="w-12 h-12"><Mail size={20}/></BentoBtn>
           <BentoBtn variant="primary" className="flex-1">Message</BentoBtn>
        </div>
      </div>
    </BentoWrapper>
  );
}

export function BentoTextInput() {
  const [val, setVal] = useState('');
  return (
    <BentoWrapper>
      <div className="w-full max-w-sm space-y-2">
        <label className="font-bold text-[#1d1d1f] ml-1 text-sm uppercase tracking-wider text-[#86868b]">Username</label>
        <BentoInput value={val} onChange={e=>setVal(e.target.value)} leftIcon={<User size={18}/>} placeholder="Enter your name" />
      </div>
    </BentoWrapper>
  );
}

export function BentoPasswordInput() {
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState('');
  return (
    <BentoWrapper>
      <div className="w-full max-w-sm flex flex-col gap-2">
        <label className="font-bold ml-1 text-sm uppercase tracking-wider text-[#86868b]">Password</label>
        <BentoInput 
          type={show ? 'text' : 'password'} value={pw} onChange={e=>setPw(e.target.value)}
          placeholder="Required"
          rightIcon={<button onClick={() => setShow(!show)} className="hover:text-[#1d1d1f] transition-colors">{show ? <EyeOff size={18}/> : <Eye size={18}/>}</button>}
        />
      </div>
    </BentoWrapper>
  );
}

export function BentoSearchInput() {
  const [q, setQ] = useState('');
  return (
    <BentoWrapper>
      <div className="w-full max-w-sm">
        <BentoInput 
           value={q} onChange={e=>setQ(e.target.value)}
           leftIcon={<Search size={18}/>}
           placeholder="Search files..."
           className="rounded-full"
        />
      </div>
    </BentoWrapper>
  );
}

export function BentoDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('Workspace A');
  const opts = ['Workspace A', 'Workspace B', 'Internal Projects', 'Personal'];
  
  return (
    <BentoWrapper>
      <div className="relative max-w-[280px] w-full z-10">
        <button
          onClick={() => setOpen(!open)}
          className={cn("w-full flex items-center justify-between px-6 py-3.5 text-base font-semibold outline-none", tokens.card, tokens.radiusInner, tokens.focus)}
        >
          {selected}
          <ChevronDown size={18} className={cn('transition-transform duration-200 text-[#86868b]', open && 'rotate-180')} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
              className={cn("absolute top-full left-0 right-0 mt-2 overflow-hidden z-50 flex flex-col p-2 bg-white/80 backdrop-blur-xl border border-[#d2d2d7]/50", tokens.radiusInner, "shadow-2xl")}
            >
              {opts.map((opt) => (
                <button
                  key={opt}
                  onClick={() => { setSelected(opt); setOpen(false); }}
                  className={cn(
                    'w-full text-left px-4 py-3 text-sm font-medium transition-all outline-none rounded-xl',
                    selected === opt ? 'bg-[#0071e3] text-white' : 'text-[#1d1d1f] hover:bg-[#f5f5f7]'
                  )}
                >
                  {opt}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </BentoWrapper>
  );
}

export function BentoCheckbox() {
  const [on, setOn] = useState(false);
  return (
    <BentoWrapper>
      <label className={cn("flex items-center gap-4 cursor-pointer group p-4 bg-white border border-transparent hover:border-[#d2d2d7]/50 transition-all", tokens.radiusInner)}>
        <div className={cn('w-6 h-6 border-2 rounded-[6px] flex items-center justify-center transition-all', on ? 'bg-[#0071e3] border-[#0071e3]' : 'bg-[#f5f5f7] border-[#d2d2d7]')}>
          <input type="checkbox" className="sr-only peer" checked={on} onChange={e => setOn(e.target.checked)} />
          <AnimatePresence>
             {on && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Check strokeWidth={4} size={14} className="text-white" /></motion.div>}
          </AnimatePresence>
        </div>
        <span className="font-bold text-[#1d1d1f]">Notifications</span>
      </label>
    </BentoWrapper>
  );
}

export function BentoRadioButton() {
  const [val, setVal] = useState('Option 1');
  return (
    <BentoWrapper className="flex-col pb-8">
      <div className="flex gap-4 w-full max-w-sm justify-center">
        {['Option 1', 'Option 2'].map(opt => (
          <label key={opt} className="cursor-pointer group flex-1">
             <div className={cn('flex items-center gap-3 p-4 border transition-all', tokens.radiusInner, val === opt ? 'border-[#0071e3] bg-blue-50/50' : 'border-[#d2d2d7]/50 hover:bg-gray-50')}>
                <input type="radio" value={opt} checked={val === opt} onChange={() => setVal(opt)} className="sr-only" />
                <div className={cn('w-5 h-5 rounded-full border-2 flex items-center justify-center', val === opt ? 'border-[#0071e3]' : 'border-[#d2d2d7]')}>
                   {val === opt && <div className="w-2.5 h-2.5 rounded-full bg-[#0071e3]" />}
                </div>
                <span className={cn('font-bold', val===opt ? 'text-[#0071e3]' : 'text-[#1d1d1f]')}>{opt}</span>
             </div>
          </label>
        ))}
      </div>
    </BentoWrapper>
  );
}

export function BentoToggleSwitch() {
  const [on, setOn] = useState(false);
  return (
    <BentoWrapper>
      <label className={cn("flex items-center gap-6 cursor-pointer p-4 bg-white", tokens.radiusInner)}>
        <span className="font-bold text-[#86868b] uppercase tracking-widest text-[10px] w-16">{on ? 'SYSTEM ON' : 'SYSTEM OFF'}</span>
        <button
          role="switch"
          aria-checked={on}
          onClick={() => setOn(!on)}
          className={cn('relative w-12 h-6 rounded-full transition-all duration-300 outline-none', on ? "bg-[#34c759]" : "bg-[#d2d2d7]")}
        >
          <motion.div animate={{ x: on ? 26 : 2 }} transition={{ type: "spring", stiffness: 300, damping: 25 }} className="w-5 h-5 rounded-full bg-white absolute top-0.5 shadow-md" />
        </button>
      </label>
    </BentoWrapper>
  );
}

export function BentoSlider() {
  const [val, setVal] = useState(50);
  return (
    <BentoWrapper className="flex-col pb-12">
      <div className={cn("w-full max-w-sm bg-white p-10 flex flex-col relative", tokens.radius, tokens.card)}>
        <div className="flex justify-between font-bold mb-6 text-[#1d1d1f]">
           <span className="text-sm uppercase tracking-widest text-[#86868b]">Intensity</span>
           <span>{val}%</span>
        </div>
        <div className="w-full h-1.5 bg-[#f5f5f7] relative rounded-full">
          <motion.div className="absolute top-0 left-0 bottom-0 bg-[#0071e3] rounded-full" style={{ width: `${val}%` }} />
          <input 
            type="range" min="0" max="100" value={val} onChange={e => setVal(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <motion.div 
            animate={{ left: `calc(${val}% - 12px)` }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white z-20 pointer-events-none shadow-xl border border-[#d2d2d7]/50"
          />
        </div>
      </div>
    </BentoWrapper>
  );
}

export function BentoModal() {
  const [open, setOpen] = useState(false);
  return (
    <BentoWrapper>
      <BentoBtn onClick={() => setOpen(true)}>Open Details</BentoBtn>
      <AnimatePresence>
        {open && (
           <motion.div
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
             className="fixed inset-0 z-50 bg-[#1d1d1f]/30 backdrop-blur-xl flex items-center justify-center p-6"
           >
             <motion.div
               role="dialog" aria-modal="true"
               initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }}
               transition={{ type: 'spring', damping: 25, stiffness: 300 }}
               className={cn("w-full max-w-md bg-white p-10 shadow-2xl overflow-hidden", tokens.radius)}
             >
                 <div className="flex justify-between items-center mb-8">
                    <div className="w-12 h-12 bg-gray-100 flex items-center justify-center rounded-2xl"><Box size={24}/></div>
                    <button onClick={() => setOpen(false)} className="bg-gray-50 p-2 rounded-full hover:bg-gray-100"><X size={20} /></button>
                 </div>
                 <h2 className="text-2xl font-bold text-[#1d1d1f] mb-4">Module Details</h2>
                 <p className="text-[#86868b] font-medium leading-relaxed mb-10">
                    Bento design focuses on containment. Information is segregated into distinct, clean containers that work together in a grid environment.
                 </p>
                 <div className="flex gap-4">
                    <BentoBtn className="flex-1" onClick={() => setOpen(false)}>Confirm</BentoBtn>
                 </div>
             </motion.div>
           </motion.div>
        )}
      </AnimatePresence>
    </BentoWrapper>
  );
}

export function BentoDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <BentoWrapper>
      <BentoBtn variant="secondary" onClick={() => setOpen(true)} className="gap-2"><Menu size={20}/> Modules</BentoBtn>
      <AnimatePresence>
        {open && (
           <>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-black/10 backdrop-blur-md" onClick={() => setOpen(false)} />
             <motion.div role="dialog" aria-modal="true" initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -100, opacity: 0 }}
               className={cn("fixed top-4 left-4 bottom-4 w-[300px] z-50 flex flex-col bg-white p-6 shadow-2xl", tokens.radius)}
             >
               <div className="flex justify-between items-center mb-10 pt-4 px-2">
                  <span className="text-xl font-bold text-[#1d1d1f]">Inventory</span>
                  <button onClick={() => setOpen(false)} className="text-[#86868b]"><X size={24} /></button>
               </div>
               <div className="flex-1 flex flex-col gap-2 overflow-y-auto">
                 {['Processors', 'Memory', 'Storage', 'Battery'].map((link, i) => (
                   <button key={i} className={cn("w-full text-left px-5 py-4 text-sm font-semibold text-[#1d1d1f] outline-none rounded-2xl transition-all hover:bg-[#f5f5f7]")}>
                     {link}
                   </button>
                 ))}
               </div>
             </motion.div>
           </>
        )}
      </AnimatePresence>
    </BentoWrapper>
  );
}

export function BentoToast() {
  const [toasts, setToasts] = useState<{id:number; msg:string}[]>([]);
  return (
    <BentoWrapper>
      <BentoBtn onClick={() => setToasts(p => [...p, { id: Date.now(), msg: 'Settings Saved' }])}>Save Config</BentoBtn>
      <div className="fixed top-8 inset-x-0 mx-auto z-50 flex flex-col items-center gap-4 pointer-events-none">
         <AnimatePresence>
            {toasts.map(t => (
               <motion.div key={t.id} layout initial={{ opacity: 0, y: -50, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} 
                 className={cn("px-6 py-4 bg-white/80 backdrop-blur-xl border border-[#d2d2d7]/30 shadow-2xl pointer-events-auto min-w-[280px] flex justify-between items-center", tokens.radiusInner)}
               >
                 <span className="font-bold text-[#1d1d1f] text-sm flex items-center gap-3">
                    <Check size={18} className="text-[#34c759]" strokeWidth={3} /> {t.msg}
                 </span>
                 <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className="text-[#86868b] hover:text-[#1d1d1f] transition-colors"><X size={16} /></button>
               </motion.div>
            ))}
         </AnimatePresence>
      </div>
    </BentoWrapper>
  );
}

export function BentoTooltip() {
  const [hover, setHover] = useState(false);
  return (
    <BentoWrapper>
      <div className="relative inline-flex">
        <button onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} className={cn("px-10 py-4 font-bold text-[#1d1d1f] bg-white border border-[#d2d2d7]/50 shadow-sm", tokens.radiusInner)}>
           Hover Info
        </button>
        <AnimatePresence>
           {hover && (
              <motion.div initial={{ opacity: 0, scale: 0.95, y: -5 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}
                className={cn("absolute bottom-full mb-4 left-1/2 -translate-x-1/2 px-5 py-2.5 text-xs font-bold z-50 whitespace-nowrap pointer-events-none bg-[#1d1d1f] text-white", tokens.radiusInner)}
              >
                Module active
                <div className="absolute top-[80%] left-1/2 -translate-x-1/2 w-4 h-4 bg-[#1d1d1f] transform rotate-45 -z-10" />
              </motion.div>
           )}
        </AnimatePresence>
      </div>
    </BentoWrapper>
  );
}

export function BentoBadge() {
  return (
    <BentoWrapper className="gap-4">
      <span className="px-5 py-1.5 text-[10px] font-bold uppercase tracking-wider bg-[#f5f5f7] text-[#1d1d1f] rounded-full border border-[#d2d2d7]/40">Product</span>
      <span className="px-5 py-1.5 text-[10px] font-bold uppercase tracking-wider bg-[#0071e3]/10 text-[#0071e3] rounded-full">Active</span>
      <span className="px-5 py-1.5 text-[10px] font-bold uppercase tracking-wider bg-[#34c759]/10 text-[#34c759] rounded-full">Healthy</span>
    </BentoWrapper>
  );
}

export function BentoAvatar() {
  return (
    <BentoWrapper className="gap-8">
       {[ {n:'JB', c:'bg-gray-100 text-[#1d1d1f]'}, {n:'AS', c:'bg-[#0071e3] text-white'} ].map((u, i) => (
         <div key={i} className={cn("w-14 h-14 flex items-center justify-center text-sm font-bold border border-[#d2d2d7]/20 shadow-sm rounded-2xl", u.c)}>
            {u.n}
         </div>
       ))}
    </BentoWrapper>
  );
}

export function BentoNavbar() {
  return (
    <BentoWrapper className="p-0 py-10">
      <nav className={cn("w-[90%] max-w-4xl mx-auto bg-white/70 backdrop-blur-xl px-2 py-2 flex items-center justify-between z-10 border border-white/50", tokens.radius, tokens.card)}>
         <div className="flex items-center gap-3 pl-4">
            <div className="w-9 h-9 bg-black text-white flex items-center justify-center rounded-xl">
               <Box size={20} fill="currentColor"/>
            </div>
            <span className="text-lg font-bold text-[#1d1d1f]">Quartz</span>
         </div>
         <div className="hidden md:flex gap-1 bg-[#f5f5f7] p-1 rounded-2xl">
            {['Home', 'Metrics', 'Health'].map((l, i) => (
               <a href="#" key={l} className={cn("px-6 py-2 text-sm font-semibold transition-all outline-none rounded-xl", i===0 ? "bg-white text-[#1d1d1f] shadow-sm" : "text-[#86868b] hover:text-[#1d1d1f]")}>{l}</a>
            ))}
         </div>
         <BentoBtn size="sm" className="hidden md:flex">Sign Out</BentoBtn>
      </nav>
    </BentoWrapper>
  );
}

export function BentoTabs() {
  const [act, setAct] = useState(0);
  const tabs = ['CPU', 'GPU', 'RAM'];
  return (
    <BentoWrapper className="flex-col pb-4">
       <div className={cn("flex p-1 w-full max-w-xs mb-8 bg-[#f5f5f7]", tokens.radiusInner)} role="tablist">
          {tabs.map((t, i) => (
             <button key={t} role="tab" aria-selected={act===i} onClick={()=>setAct(i)} 
               className={cn("flex-1 py-2 text-sm font-bold transition-all outline-none rounded-xl", act===i ? "bg-white text-[#1d1d1f] shadow-sm" : "text-[#86868b] hover:text-[#1d1d1f]")}
             >
                {t}
             </button>
          ))}
       </div>
       <div className={cn("w-full max-w-sm p-10 bg-white", tokens.radius, tokens.card)}>
          <div className="flex items-center gap-2 mb-4 text-[#86868b]">
             {act === 0 ? <Cpu size={20}/> : act === 1 ? <LayoutGrid size={20}/> : <HardDrive size={20}/>}
             <h4 className="font-bold text-[#1d1d1f] uppercase tracking-widest text-xs">System Status</h4>
          </div>
          <p className="text-[#86868b] font-medium leading-relaxed">
            Resources are logically allocated across the grid topology. Performance is optimized for containment.
          </p>
       </div>
    </BentoWrapper>
  );
}

export function BentoAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <BentoWrapper>
      <div className="w-full max-w-lg flex flex-col gap-3">
        {[1, 2].map(i => (
          <div key={i} className={cn("w-full overflow-hidden transition-all duration-300", tokens.radiusInner, tokens.card, open===i ? "bg-gray-50 border-[#0071e3]/30" : "")}>
            <button onClick={() => setOpen(open === i ? null : i)} className={cn("w-full flex justify-between items-center px-6 py-5 text-left font-bold text-[#1d1d1f] outline-none transition-all")}>
               <span>Modular Protocol 0{i}</span>
               <ChevronDown className={cn("transition-transform duration-300 text-[#86868b]", open === i && "rotate-180 text-[#0071e3]")} size={20} />
            </button>
            <AnimatePresence>
               {open === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}>
                     <div className="px-6 pb-6 text-[#86868b] font-medium text-sm leading-relaxed border-t border-gray-100 pt-5">
                       Modules can be expanded or collapsed while remaining tethered to the main layout master. Grid integrity is maintained via flexible spacing constants.
                     </div>
                  </motion.div>
               )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </BentoWrapper>
  );
}

export function BentoProgressBar() {
  return (
    <BentoWrapper className="flex-col pb-12">
      <div className={cn("w-full max-w-sm p-8 bg-white", tokens.radius, tokens.card)}>
         <div className="flex justify-between font-bold mb-4 text-[#1d1d1f]">
            <span className="text-xs uppercase tracking-widest text-[#86868b]">Compiling</span>
            <span className="text-sm">70%</span>
         </div>
         <div className="w-full h-1.5 bg-[#f5f5f7] rounded-full overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: '70%' }} transition={{ duration: 1.5, ease: 'easeOut' }} className="h-full bg-[#0071e3]" />
         </div>
      </div>
    </BentoWrapper>
  );
}

export function BentoSkeletonLoader() {
  return (
    <BentoWrapper>
      <div className={cn("max-w-md w-full p-8 flex flex-col gap-8 bg-white", tokens.radius, tokens.card)}>
         <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-[#f5f5f7] animate-pulse rounded-2xl" />
            <div className="flex-1 flex flex-col gap-3 pt-2">
               <div className="w-full h-5 bg-[#f5f5f7] animate-pulse rounded-full" />
               <div className="w-1/2 h-3 bg-[#f5f5f7] animate-pulse rounded-full" />
            </div>
         </div>
         <div className="w-full h-24 bg-[#f5f5f7] animate-pulse rounded-2xl" />
      </div>
    </BentoWrapper>
  );
}

export function BentoBreadcrumb() {
  return (
    <BentoWrapper>
       <nav aria-label="Breadcrumb" className={cn("bg-white px-5 py-3 border border-gray-100 inline-block shadow-sm", tokens.radiusInner)}>
        <ol className="flex items-center gap-3 text-sm font-bold text-[#1d1d1f]">
          <li><a href="#" className="text-[#86868b] hover:text-[#0071e3] transition-colors">Quartz</a></li>
          <li className="text-[#d2d2d7]"><ChevronRight size={16}/></li>
          <li><a href="#" className="text-[#86868b] hover:text-[#0071e3] transition-colors">System</a></li>
          <li className="text-[#d2d2d7]"><ChevronRight size={16}/></li>
          <li aria-current="page" className="text-[#0071e3]">Metrics</li>
        </ol>
      </nav>
    </BentoWrapper>
  );
}

export function BentoPagination() {
  const [p, setP] = useState(2);
  return (
    <BentoWrapper>
      <div className={cn("flex gap-1 p-1 bg-[#f5f5f7]", tokens.radiusInner)}>
        <BentoBtn variant="ghost" size="icon" disabled={p===1} onClick={()=>setP(p-1)} className="w-10 h-10 !p-0 rounded-xl"><ChevronLeft size={18}/></BentoBtn>
        {[1,2,3].map(n => (
           <button key={n} onClick={()=>setP(n)} className={cn("w-10 h-10 text-sm font-bold transition-all outline-none rounded-xl", p===n ? "bg-white text-[#1d1d1f] shadow-sm" : "text-[#86868b] hover:bg-gray-200")}>{n}</button>
        ))}
        <BentoBtn variant="ghost" size="icon" disabled={p===3} onClick={()=>setP(p+1)} className="w-10 h-10 !p-0 rounded-xl"><ChevronRight size={18}/></BentoBtn>
      </div>
    </BentoWrapper>
  );
}

export function BentoDataTable() {
  return (
    <BentoWrapper>
      <div className={cn("w-full max-w-3xl bg-white overflow-hidden p-1 border border-gray-100 shadow-sm", tokens.radius)}>
        <table className="w-full text-left font-semibold text-sm">
           <thead className="bg-[#f5f5f7] text-[#86868b]">
             <tr className="uppercase tracking-widest text-[10px] font-bold">
                <th className="px-8 py-4">Process</th>
                <th className="px-8 py-4">Allocated</th>
                <th className="px-8 py-4 text-right">Status</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-gray-50 text-[#1d1d1f]">
             {[ {s:'Thread 01', n:'8.4 GB', p:'Stable'}, {s:'Thread 02', n:'1.2 GB', p:'Throttled'}].map((row, i) => (
               <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                 <td className="px-8 py-5 font-bold">{row.s}</td>
                 <td className="px-8 py-5 text-[#86868b]">{row.n}</td>
                 <td className="px-8 py-5 text-right font-bold">
                    <span className={cn(row.p === 'Stable' ? "text-[#34c759]" : "text-[#ff9500]")}>{row.p}</span>
                 </td>
               </tr>
             ))}
           </tbody>
        </table>
      </div>
    </BentoWrapper>
  );
}

export function BentoColorPicker() {
  const [c, setC] = useState('#0071e3');
  const cols = ['#0071e3', '#34c759', '#ff9500', '#ff3b30', '#1d1d1f'];
  return (
    <BentoWrapper>
      <div className={cn("p-4 bg-white border border-gray-100 flex gap-4 max-w-fit shadow-sm", tokens.radiusInner)}>
         {cols.map(hex => (
            <button key={hex} onClick={() => setC(hex)} className={cn("w-10 h-10 transition-all outline-none rounded-xl", c===hex ? "scale-110 shadow-lg ring-2 ring-white" : "hover:scale-105")} style={{backgroundColor: hex}} aria-label={`Select ${hex}`} />
         ))}
      </div>
    </BentoWrapper>
  );
}

export function BentoDatePicker() {
  return (
    <BentoWrapper>
       <div className={cn("w-full max-w-[320px] bg-white p-6 flex flex-col border border-gray-100", tokens.radius)}>
         <div className="flex justify-between items-center mb-6 px-1">
            <BentoBtn size="icon" variant="secondary" className="w-10 h-10 !p-0 rounded-xl"><ChevronLeft size={18}/></BentoBtn>
            <span className="font-bold text-sm uppercase tracking-widest text-[#1d1d1f]">Oct / 2026</span>
            <BentoBtn size="icon" variant="secondary" className="w-10 h-10 !p-0 rounded-xl"><ChevronRight size={18}/></BentoBtn>
         </div>
         <div className="grid grid-cols-7 gap-1 mb-4 text-center text-[10px] font-bold uppercase tracking-widest text-[#86868b]">
            {['S','M','T','W','T','F','S'].map((d,i)=><div key={i}>{d}</div>)}
         </div>
         <div className="grid grid-cols-7 gap-1">
            {Array.from({length:31}).map((_, i) => (
               <button key={i} className={cn("w-9 h-9 mx-auto transition-all outline-none flex items-center justify-center font-bold text-sm rounded-xl", i===14 ? "bg-[#0071e3] text-white shadow-md shadow-blue-500/20" : "text-[#1d1d1f] hover:bg-[#f5f5f7]")}>
                  {i+1}
               </button>
            ))}
         </div>
      </div>
    </BentoWrapper>
  );
}

// ── Export Map ───────────────────────────────────────────────────────────
export const BentoComponents = {
  'primary-button': { Component: BentoPrimaryButton, name: 'Primary Button' },
  'secondary-button': { Component: BentoSecondaryButton, name: 'Secondary Button' },
  'icon-button': { Component: BentoIconButton, name: 'Icon Button' },
  'card': { Component: BentoCard, name: 'Card' },
  'product-card': { Component: BentoProductCard, name: 'Product Card' },
  'profile-card': { Component: BentoProfileCard, name: 'Profile Card' },
  'text-input': { Component: BentoTextInput, name: 'Text Input' },
  'password-input': { Component: BentoPasswordInput, name: 'Password Input' },
  'search-input': { Component: BentoSearchInput, name: 'Search Input' },
  'dropdown': { Component: BentoDropdown, name: 'Dropdown / Select' },
  'checkbox': { Component: BentoCheckbox, name: 'Checkbox' },
  'radio-button': { Component: BentoRadioButton, name: 'Radio Button' },
  'toggle-switch': { Component: BentoToggleSwitch, name: 'Toggle Switch' },
  'slider': { Component: BentoSlider, name: 'Slider / Range' },
  'modal': { Component: BentoModal, name: 'Modal / Dialog' },
  'drawer': { Component: BentoDrawer, name: 'Drawer / Side Panel' },
  'toast': { Component: BentoToast, name: 'Toast / Notification' },
  'tooltip': { Component: BentoTooltip, name: 'Tooltip' },
  'badge': { Component: BentoBadge, name: 'Badge / Tag' },
  'avatar': { Component: BentoAvatar, name: 'Avatar' },
  'navbar': { Component: BentoNavbar, name: 'Navigation Bar' },
  'tabs': { Component: BentoTabs, name: 'Tabs' },
  'accordion': { Component: BentoAccordion, name: 'Accordion / FAQ' },
  'progress-bar': { Component: BentoProgressBar, name: 'Progress Bar' },
  'skeleton-loader': { Component: BentoSkeletonLoader, name: 'Skeleton Loader' },
  'breadcrumb': { Component: BentoBreadcrumb, name: 'Breadcrumb' },
  'pagination': { Component: BentoPagination, name: 'Pagination' },
  'data-table': { Component: BentoDataTable, name: 'Data Table' },
  'color-picker': { Component: BentoColorPicker, name: 'Color Picker' },
  'date-picker': { Component: BentoDatePicker, name: 'Date Picker / Calendar' },
};
