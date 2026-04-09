import React, { useState, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, ShoppingCart, Star, Search, Eye, EyeOff, X, ChevronDown,
  ChevronLeft, ChevronRight, Check, Share2, Bookmark, Bell, User,
  Mail, Menu, ArrowRight, ArrowUpRight
} from 'lucide-react';

/* ==========================================================================
   SWISS DISPLAY / INTERNATIONAL TYPOGRAPHIC STYLE - PRODUCTION DEPLOYMENT
   Characterized by strict mathematical grids, asymmetric layouts, 
   sans-serif typography (Helvetica-inspired), stark color palettes (Red/Black/White), 
   and an absolute rejection of ornamentation.
   ========================================================================== */

const tokens = {
  bg: 'bg-white',
  text: 'text-black',
  border: 'border-black',
  primary: 'bg-[#e50000]', // Swiss Red
  
  // Strict geometry
  radius: 'rounded-none',
  focus: 'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#e50000] focus-visible:ring-offset-2',
  
  // Typography mapping - Helvetica/Arial fallback is standard for Swiss
  font: 'font-sans tracking-tight',
  fontBold: 'font-black uppercase tracking-tighter',
  
  // Rigid border system
  box: 'border-[2px] border-black bg-white',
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

export const SwissBtn = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary', size = 'md', isLoading, className, children, disabled, ...props
}, ref) => {
  const sizeClasses = {
    sm: 'px-6 py-2 text-sm',
    md: 'px-8 py-4 text-base',
    lg: 'px-12 py-6 text-xl',
    icon: 'p-4'
  };

  const isInteractive = !disabled && !isLoading;
  const { onAnimationStart, onDrag, onDragStart, onDragEnd, ...restProps } = props as any;

  let vClass = "";
  if (variant === 'primary') vClass = "bg-[#e50000] hover:bg-black text-white hover:text-white border-[2px] border-[#e50000] hover:border-black";
  else if (variant === 'secondary') vClass = "bg-white hover:bg-black text-black hover:text-white border-[2px] border-black";
  else if (variant === 'danger') vClass = "bg-black hover:bg-[#e50000] text-white border-[2px] border-black hover:border-[#e50000]";
  else if (variant === 'ghost') vClass = "bg-transparent text-black hover:bg-black hover:text-white border-[2px] border-transparent hover:border-black";

  return (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      aria-disabled={disabled || isLoading}
      className={cn(
        'relative inline-flex items-center justify-center transition-colors duration-200',
        tokens.radius, tokens.fontBold, tokens.focus, sizeClasses[size], vClass,
        isInteractive && 'active:scale-[0.98]',
        disabled && 'opacity-30 cursor-not-allowed transform-none hover:bg-current',
        className
      )}
      {...restProps}
    >
      <span className="flex items-center justify-center gap-3 w-full">
        {isLoading ? <div className="w-5 h-5 border-[3px] border-current border-t-transparent animate-spin" /> : children}
      </span>
    </button>
  );
});
SwissBtn.displayName = 'SwissBtn';


export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const SwissInput = forwardRef<HTMLInputElement, InputProps>(({
  error, leftIcon, rightIcon, className, disabled, ...props
}, ref) => {
  return (
    <div className="w-full flex flex-col gap-2 text-left relative">
      <div className={cn("relative flex items-center bg-white border-[2px] transition-colors", tokens.radius, error ? "border-[#e50000]" : "border-black focus-within:border-[#e50000]")}>
        {leftIcon && <div className={cn("pl-4 pr-1", disabled ? "text-gray-400" : "text-black")}>{leftIcon}</div>}
        <input
          ref={ref}
          disabled={disabled}
          className={cn(
            'w-full py-4 bg-transparent text-black font-semibold outline-none placeholder:text-gray-400',
            leftIcon ? "pl-0" : "pl-4", rightIcon && 'pr-12',
            disabled && 'cursor-not-allowed opacity-60',
            className
          )}
          {...props}
        />
        {rightIcon && <div className="absolute right-4 text-black">{rightIcon}</div>}
      </div>
      <AnimatePresence>
        {error && (
           <motion.span initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="text-sm font-black uppercase tracking-tighter text-[#e50000]">
              {error}
           </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
});
SwissInput.displayName = 'SwissInput';

const SwissWrapper = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={cn("p-12 w-full flex items-center justify-center bg-[#f4f4f4]", className)}>
     <div className="w-full flex justify-center items-center gap-8 flex-wrap">
       {children}
     </div>
  </div>
);

// ============================================================================
// 2. SHOWCASE EXPORTS
// ============================================================================

export function SwissPrimaryButton() {
  const [loading, setLoading] = useState(false);
  return (
    <SwissWrapper>
      <SwissBtn>Add to Cart</SwissBtn>
      <SwissBtn variant="danger" isLoading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}>Delete</SwissBtn>
      <SwissBtn disabled>Locked</SwissBtn>
    </SwissWrapper>
  );
}

export function SwissSecondaryButton() {
  return (
    <SwissWrapper>
      <SwissBtn variant="secondary">Archive</SwissBtn>
      <SwissBtn variant="ghost" className="gap-2">
        Learn More <ArrowRight size={18} />
      </SwissBtn>
    </SwissWrapper>
  );
}

export function SwissIconButton() {
  const [liked, setLiked] = useState(false);
  return (
    <SwissWrapper>
      <SwissBtn size="icon" variant="secondary" aria-label="Like" onClick={() => setLiked(!liked)}>
        <Heart size={24} className={cn("transition-colors", liked ? 'fill-[#e50000] text-[#e50000]' : 'text-black')} />
      </SwissBtn>
      <SwissBtn size="icon" variant="primary" aria-label="Bookmark"><Bookmark size={24} /></SwissBtn>
    </SwissWrapper>
  );
}

export function SwissCard() {
  return (
    <SwissWrapper>
      <div className={cn("max-w-md w-full flex flex-col pt-8 pb-12 px-10 border-[3px] border-black bg-white relative")}>
        <div className="absolute top-0 right-0 p-4 border-l-[3px] border-b-[3px] border-black bg-[#e50000] text-white">
           <ArrowUpRight size={32} />
        </div>
        <h2 className="text-[3rem] leading-[0.9] font-black uppercase tracking-tighter text-black mb-6 w-3/4">
          Swiss Style
        </h2>
        <div className="w-full h-[3px] bg-black mb-6" />
        <p className="text-black font-medium leading-snug text-lg w-5/6">
          The International Typographic Style focuses on cleanliness, readability, and objectivity. 
          It employs rigid mathematical grids and stark sans-serif typography.
        </p>
      </div>
    </SwissWrapper>
  );
}

export function SwissProductCard() {
  const [added, setAdded] = useState(false);
  return (
    <SwissWrapper>
      <div className={cn("w-[280px] flex flex-col bg-white border-[3px] border-black pb-4")}>
        <div className="w-full aspect-square bg-[#f4f4f4] border-b-[3px] border-black p-6 flex flex-col relative">
           <span className="text-[#e50000] font-black text-6xl tracking-tighter absolute top-4 left-4">01</span>
           <div className="mt-auto ml-auto text-7xl">⏱</div>
        </div>
        <div className="px-5 pt-4 pb-2">
           <h3 className="text-2xl font-black uppercase tracking-tighter mb-1 leading-none text-black">Braun Watch</h3>
           <span className="text-black font-semibold text-lg block mb-6">450.00 CHF</span>
           <SwissBtn 
             variant={added ? 'danger' : 'primary'} 
             className="w-full"
             onClick={() => setAdded(!added)}
           >
             {added ? 'Added' : 'Purchase'}
           </SwissBtn>
        </div>
      </div>
    </SwissWrapper>
  );
}

export function SwissProfileCard() {
  return (
    <SwissWrapper>
      <div className={cn("max-w-xs flex flex-col bg-white border-[3px] border-black w-full")}>
        <div className="w-full aspect-[4/3] bg-black text-white relative">
           <h2 className="text-[4rem] leading-[0.8] font-black uppercase tracking-tighter absolute bottom-4 left-4 max-w-[200px]">Josef Grid.</h2>
        </div>
        <div className="p-6">
          <span className="text-[#e50000] font-black tracking-tighter uppercase text-xl block mb-6">Architect</span>
          <div className="flex gap-3 w-full">
             <SwissBtn variant="secondary" size="icon" className="w-14 h-14"><Mail size={24}/></SwissBtn>
             <SwissBtn className="flex-1">Contact</SwissBtn>
          </div>
        </div>
      </div>
    </SwissWrapper>
  );
}

export function SwissTextInput() {
  const [val, setVal] = useState('');
  return (
    <SwissWrapper>
      <div className="w-full max-w-sm space-y-1">
        <label className="font-black uppercase tracking-tighter text-black text-2xl">Identification</label>
        <SwissInput value={val} onChange={e=>setVal(e.target.value)} placeholder="Type here..." />
      </div>
    </SwissWrapper>
  );
}

export function SwissPasswordInput() {
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState('');
  return (
    <SwissWrapper>
      <div className="w-full max-w-sm flex flex-col gap-1">
        <label className="font-black uppercase tracking-tighter text-black text-2xl flex justify-between items-end">
           Password
        </label>
        <SwissInput 
          type={show ? 'text' : 'password'} value={pw} onChange={e=>setPw(e.target.value)}
          placeholder="Required input"
          rightIcon={<button onClick={() => setShow(!show)} className="hover:text-[#e50000] transition-colors">{show ? <EyeOff size={24}/> : <Eye size={24}/>}</button>}
        />
      </div>
    </SwissWrapper>
  );
}

export function SwissSearchInput() {
  const [q, setQ] = useState('');
  return (
    <SwissWrapper>
      <div className="w-full max-w-sm flex">
        <SwissInput 
           value={q} onChange={e=>setQ(e.target.value)}
           placeholder="Search query"
           className="border-r-0 focus-within:border-r-[2px]"
        />
        <SwissBtn size="icon" className="border-l-0"><Search size={24}/></SwissBtn>
      </div>
    </SwissWrapper>
  );
}

export function SwissDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('Zurich');
  const opts = ['Zurich', 'Basel', 'Geneva', 'Bern'];
  
  return (
    <SwissWrapper>
      <div className="relative max-w-[280px] w-full z-10">
        <button
          onClick={() => setOpen(!open)}
          className={cn("w-full flex items-center justify-between px-5 py-4 border-[2px] border-black bg-white text-xl font-black uppercase tracking-tighter hover:bg-black hover:text-white transition-colors outline-none", tokens.focus)}
        >
          {selected}
          <ChevronDown size={24} className={cn('transition-transform duration-300', open && 'rotate-180')} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}
              className="absolute top-full left-0 right-0 mt-2 bg-white border-[2px] border-black z-50 flex flex-col shadow-[8px_8px_0_#e50000]"
            >
              {opts.map((opt) => (
                <button
                  key={opt}
                  onClick={() => { setSelected(opt); setOpen(false); }}
                  className={cn(
                    'w-full text-left px-5 py-4 text-lg font-black uppercase tracking-tighter outline-none border-b-[2px] border-black last:border-0 hover:bg-[#e50000] hover:text-white transition-colors',
                    selected === opt ? 'bg-black text-white' : 'text-black bg-white'
                  )}
                >
                  {opt}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SwissWrapper>
  );
}

export function SwissCheckbox() {
  const [on, setOn] = useState(false);
  return (
    <SwissWrapper>
      <label className="flex items-center gap-5 cursor-pointer group">
        <div className={cn('w-8 h-8 flex items-center justify-center border-[2px]', on ? 'bg-[#e50000] border-[#e50000]' : 'bg-white border-black group-hover:border-[#e50000] transition-colors')}>
          <input type="checkbox" className="sr-only peer" checked={on} onChange={e => setOn(e.target.checked)} />
          <AnimatePresence>
             {on && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Check strokeWidth={4} size={20} className="text-white" /></motion.div>}
          </AnimatePresence>
        </div>
        <span className="font-black uppercase tracking-tighter text-2xl text-black pt-1">Confirm</span>
      </label>
    </SwissWrapper>
  );
}

export function SwissRadioButton() {
  const [val, setVal] = useState('Light');
  return (
    <SwissWrapper className="flex-col pb-8">
      <div className="flex gap-4 w-full max-w-md">
        {['Light', 'Dark', 'System'].map(opt => (
          <label key={opt} className="flex-1 cursor-pointer">
             <input type="radio" value={opt} checked={val === opt} onChange={() => setVal(opt)} className="sr-only" />
             <div className={cn("w-full py-4 text-center border-[2px] font-black uppercase tracking-tighter transition-colors text-lg pt-5 outline-none hover:bg-gray-100", val===opt ? "bg-black border-black text-white hover:bg-black" : "bg-white border-black text-black")}>
                {opt}
             </div>
          </label>
        ))}
      </div>
    </SwissWrapper>
  );
}

export function SwissToggleSwitch() {
  const [on, setOn] = useState(false);
  return (
    <SwissWrapper>
      <label className="flex items-center gap-6 cursor-pointer">
        <button
          role="switch"
          aria-checked={on}
          onClick={() => setOn(!on)}
          className={cn('relative w-[100px] h-[40px] transition-colors duration-200 outline-none border-[2px] border-black', tokens.focus, on ? "bg-[#e50000]" : "bg-white")}
        >
          <div className="flex items-center justify-between w-full px-2 h-full absolute top-0 text-xs font-black uppercase tracking-tighter pointer-events-none z-0">
             <span className={cn(on ? "text-white" : "opacity-0")}>ON</span>
             <span className={cn(!on ? "text-black" : "opacity-0")}>OFF</span>
          </div>
          <motion.div animate={{ x: on ? 60 : 0 }} transition={{ type: "tween", ease: 'circOut' }} className="w-[36px] h-full bg-black relative z-10" />
        </button>
      </label>
    </SwissWrapper>
  );
}

export function SwissSlider() {
  const [val, setVal] = useState(25);
  return (
    <SwissWrapper className="flex-col pb-12">
      <div className="w-full max-w-md bg-white border-[3px] border-black p-8 flex items-center relative">
        <h3 className="absolute -top-4 left-6 bg-[#f4f4f4] px-2 font-black uppercase tracking-tighter text-2xl text-[#e50000]">{val}%</h3>
        <div className="w-full h-4 bg-gray-200 relative border border-gray-300">
          <motion.div className="absolute top-0 left-0 bottom-0 bg-[#e50000]" style={{ width: `${val}%` }} />
          <input 
            type="range" min="0" max="100" value={val} onChange={e => setVal(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <motion.div 
            animate={{ left: `calc(${val}% - 12px)` }}
            className="absolute top-1/2 -translate-y-1/2 w-6 h-12 bg-black z-20 pointer-events-none border-2 border-white"
          />
        </div>
      </div>
    </SwissWrapper>
  );
}

export function SwissModal() {
  const [open, setOpen] = useState(false);
  return (
    <SwissWrapper>
      <SwissBtn onClick={() => setOpen(true)}>Read Policy</SwissBtn>
      <AnimatePresence>
        {open && (
           <motion.div
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
             className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-6"
           >
             <motion.div
               role="dialog" aria-modal="true"
               initial={{ scale: 1, opacity: 0, y: 50 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 1, opacity: 0, y: 50 }}
               transition={{ type: 'tween', ease: 'easeOut', duration: 0.2 }}
               className="w-full max-w-2xl bg-white border-[4px] border-black flex"
             >
                 {/* Left Red Banner */}
                 <div className="hidden md:flex w-16 bg-[#e50000] border-r-[4px] border-black items-end justify-center pb-8">
                    <span className="transform -rotate-90 text-white font-black uppercase tracking-tighter text-2xl whitespace-nowrap">Notice 01</span>
                 </div>
                 <div className="flex-1 p-10">
                    <div className="flex justify-between items-start mb-8">
                       <h2 className="text-[3rem] font-black uppercase tracking-tighter leading-none text-black">Terms of<br/>Service</h2>
                       <button onClick={() => setOpen(false)} className="hover:bg-black hover:text-white p-2 border-[2px] border-transparent hover:border-black transition-colors outline-none"><X size={32} /></button>
                    </div>
                    <div className="mb-10 w-full h-px bg-black" />
                    <p className="text-black font-semibold text-lg leading-relaxed mb-10">
                       This interface prioritizes objectivity and readability over personal expression. All forms must adhere strictly to the baseline grid. 
                    </p>
                    <div className="flex gap-4">
                       <SwissBtn className="flex-1" onClick={() => setOpen(false)}>Acknowledge</SwissBtn>
                    </div>
                 </div>
             </motion.div>
           </motion.div>
        )}
      </AnimatePresence>
    </SwissWrapper>
  );
}

export function SwissDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <SwissWrapper>
      <SwissBtn variant="secondary" onClick={() => setOpen(true)} className="gap-4"><Menu size={24}/> Index</SwissBtn>
      <AnimatePresence>
        {open && (
           <>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-white/80" onClick={() => setOpen(false)} />
             <motion.div role="dialog" aria-modal="true" initial={{ x: -600 }} animate={{ x: 0 }} exit={{ x: -600 }} transition={{ type: 'tween', ease: 'circOut', duration: 0.3 }}
               className="fixed top-0 left-0 bottom-0 w-full max-w-md z-50 flex flex-col bg-red-600 border-r-[4px] border-black"
             >
               <div className="flex justify-between items-center py-6 px-10 bg-black text-white border-b-[4px] border-black">
                  <span className="text-[2.5rem] leading-none font-black uppercase tracking-tighter pt-2">Menu</span>
                  <button onClick={() => setOpen(false)} className="hover:text-[#e50000] transition-colors outline-none"><X size={32} /></button>
               </div>
               <div className="flex-1 flex flex-col pt-8 px-10 gap-2 overflow-y-auto">
                 {['Typography', 'Grid Systems', 'Photography', 'Posters'].map((link, i) => (
                   <button key={i} className="w-full text-left py-4 text-4xl font-black uppercase tracking-tighter text-black outline-none border-b-[3px] border-transparent hover:border-black transition-colors focus-visible:bg-black focus-visible:text-white">
                     {link}
                   </button>
                 ))}
               </div>
             </motion.div>
           </>
        )}
      </AnimatePresence>
    </SwissWrapper>
  );
}

export function SwissToast() {
  const [toasts, setToasts] = useState<{id:number; msg:string}[]>([]);
  return (
    <SwissWrapper>
      <SwissBtn onClick={() => setToasts(p => [...p, { id: Date.now(), msg: 'ACTION REGISTERED' }])}>Log Event</SwissBtn>
      <div className="fixed bottom-0 right-10 z-50 flex flex-col gap-0 pointer-events-none">
         <AnimatePresence>
            {toasts.map(t => (
               <motion.div key={t.id} layout initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50, transition:{duration:0.1} }} 
                 className="p-4 bg-black text-white pointer-events-auto w-[300px] border-t-[4px] border-[#e50000] flex justify-between items-center group shadow-xl"
               >
                 <span className="font-black text-lg tracking-tighter uppercase whitespace-nowrap pt-1">
                    {t.msg}
                 </span>
                 <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className="text-gray-400 group-hover:text-white transition-colors outline-none"><X size={20} /></button>
               </motion.div>
            ))}
         </AnimatePresence>
      </div>
    </SwissWrapper>
  );
}

export function SwissTooltip() {
  const [hover, setHover] = useState(false);
  return (
    <SwissWrapper>
      <div className="relative inline-flex">
        <button onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)} aria-describedby="sw-tt" className="w-16 h-16 bg-black text-white flex items-center justify-center hover:bg-[#e50000] transition-colors border-[2px] border-black outline-none focus-visible:border-[#e50000]">
           <ArrowUpRight size={32} />
        </button>
        <AnimatePresence>
           {hover && (
              <motion.div id="sw-tt" role="tooltip" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} transition={{ duration: 0.1 }}
                className="absolute top-full mt-4 left-0 px-4 py-2 font-black uppercase tracking-tighter text-xl z-50 whitespace-nowrap pointer-events-none bg-white border-[3px] border-black text-black shadow-[4px_4px_0_#e50000]"
              >
                External Link
              </motion.div>
           )}
        </AnimatePresence>
      </div>
    </SwissWrapper>
  );
}

export function SwissBadge() {
  return (
    <SwissWrapper className="gap-4">
      <span className="px-3 py-1 text-sm font-black uppercase tracking-tighter bg-black text-white border-[2px] border-black pt-1.5">Required</span>
      <span className="px-3 py-1 text-sm font-black uppercase tracking-tighter bg-transparent text-black border-[2px] border-black pt-1.5">Optional</span>
      <span className="px-3 py-1 text-sm font-black uppercase tracking-tighter bg-[#e50000] text-white border-[2px] border-black pt-1.5 shadow-[2px_2px_0_black]">Critical</span>
    </SwissWrapper>
  );
}

export function SwissAvatar() {
  return (
    <SwissWrapper className="gap-8">
       {[ {n:'MD', c:'bg-black text-white'}, {n:'PR', c:'bg-[#e50000] text-white'} ].map((u, i) => (
         <div key={i} className={cn("w-16 h-16 flex items-center justify-center text-2xl font-black uppercase tracking-tighter border-[3px] border-black pt-1", u.c)}>
            {u.n}
         </div>
       ))}
    </SwissWrapper>
  );
}

export function SwissNavbar() {
  return (
    <SwissWrapper className="p-0">
      <nav className="w-full flex items-center justify-between bg-white border-b-[4px] border-black pl-8 shadow-sm">
         <span className="text-3xl font-black uppercase tracking-tighter text-black pt-1">Grid</span>
         <div className="hidden md:flex flex-1 ml-12 border-l-[4px] border-black h-full">
            {['Articles', 'Exhibition', 'Contact'].map((l, i) => (
               <a href="#" key={l} className="px-8 py-5 border-r-[4px] border-black text-lg font-black uppercase tracking-tighter hover:bg-black hover:text-white transition-colors outline-none focus-visible:bg-[#e50000] focus-visible:text-white pt-6">
                 {l}
               </a>
            ))}
         </div>
      </nav>
    </SwissWrapper>
  );
}

export function SwissTabs() {
  const [act, setAct] = useState(0);
  const tabs = ['Section 1', 'Section 2', 'Section 3'];
  return (
    <SwissWrapper className="flex-col pb-0 px-0">
       <div className="flex w-full border-b-[4px] border-black" role="tablist">
          {tabs.map((t, i) => (
             <button key={t} role="tab" aria-selected={act===i} onClick={()=>setAct(i)} 
               className={cn("flex-1 py-4 text-center text-xl font-black uppercase tracking-tighter outline-none border-r-[4px] border-black last:border-r-0 pt-5 transition-colors", act===i ? "bg-[#e50000] text-white" : "bg-white text-black hover:bg-black hover:text-white")}
             >
                {t}
             </button>
          ))}
       </div>
       <div className="w-full flex-1 bg-[#f4f4f4] p-12 text-center min-h-[250px] flex items-center justify-center">
          <h4 className="text-[4rem] leading-none font-black text-black uppercase tracking-tighter" style={{opacity: 0.1}}>0{act+1}</h4>
       </div>
    </SwissWrapper>
  );
}

export function SwissAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <SwissWrapper>
      <div className="w-full max-w-2xl bg-white border-[4px] border-black flex flex-col">
        {[1, 2].map(i => (
          <div key={i} className="border-b-[4px] border-black last:border-0">
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className={cn("w-full flex justify-between items-center px-6 py-5 text-left font-black uppercase tracking-tighter text-2xl transition-colors outline-none", open===i ? "bg-black text-white" : "bg-white text-black hover:bg-[#f4f4f4]")}>
               <span className="pt-1">Helvetica Principle {i}</span>
               <ChevronDown className={cn("transition-transform duration-200", open === i && "rotate-180 text-[#e50000]")} size={28} />
            </button>
            <AnimatePresence>
               {open === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden bg-[#f4f4f4]">
                     <div className="p-8 text-lg text-black font-medium leading-relaxed font-sans">
                       Typefaces are not merely a vehicle for text, but are graphic elements in their own right. Space and grid systems define the composition entirely.
                     </div>
                  </motion.div>
               )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </SwissWrapper>
  );
}

export function SwissProgressBar() {
  return (
    <SwissWrapper className="flex-col">
      <div className="w-full max-w-lg">
         <div className="flex justify-between font-black uppercase tracking-tighter text-2xl text-black mb-3">
            <span>Loading...</span>
            <span className="text-[#e50000]">88%</span>
         </div>
         <div className="w-full h-8 bg-white border-[3px] border-black p-1">
            <motion.div initial={{ width: 0 }} animate={{ width: '88%' }} transition={{ duration: 1.5, ease: 'easeOut' }} className="h-full bg-black" />
         </div>
      </div>
    </SwissWrapper>
  );
}

export function SwissSkeletonLoader() {
  return (
    <SwissWrapper>
      <div className="max-w-xl w-full p-10 bg-white border-[4px] border-black flex flex-col gap-8 shadow-[12px_12px_0_#e50000]">
         <div className="flex items-start gap-8">
            <div className="w-24 h-24 bg-gray-200 border-[2px] border-gray-300 animate-pulse" />
            <div className="flex-1 flex flex-col gap-4 pt-2">
               <div className="w-full h-8 bg-gray-200 animate-pulse border-[2px] border-gray-300" />
               <div className="w-2/3 h-4 bg-gray-200 animate-pulse" />
               <div className="w-1/3 h-4 bg-gray-200 animate-pulse" />
            </div>
         </div>
      </div>
    </SwissWrapper>
  );
}

export function SwissBreadcrumb() {
  return (
    <SwissWrapper>
      <nav aria-label="Breadcrumb" className="bg-white px-6 py-4 border-[3px] border-black inline-block shadow-[6px_6px_0_black]">
        <ol className="flex items-center gap-3 text-lg font-black uppercase tracking-tighter leading-none">
          <li><a href="#" className="text-gray-400 hover:text-[#e50000]">Home</a></li>
          <li className="text-black">/</li>
          <li><a href="#" className="text-gray-400 hover:text-[#e50000]">Directory</a></li>
          <li className="text-black">/</li>
          <li aria-current="page" className="text-black underline decoration-[3px] underline-offset-4">Asset</li>
        </ol>
      </nav>
    </SwissWrapper>
  );
}

export function SwissPagination() {
  const [p, setP] = useState(2);
  return (
    <SwissWrapper>
      <div className="flex border-[3px] border-black bg-white w-fit shadow-[8px_8px_0_#e50000]">
        <button disabled={p===1} onClick={()=>setP(p-1)} className="px-4 border-r-[3px] border-black hover:bg-black hover:text-white transition-colors outline-none disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-black focus-visible:bg-[#e50000] focus-visible:text-white"><ChevronLeft size={24}/></button>
        {[1,2,3].map(n => (
           <button key={n} onClick={()=>setP(n)} className={cn("w-14 h-14 text-xl font-black uppercase pt-1 outline-none border-r-[3px] border-black transition-colors focus-visible:bg-[#e50000] focus-visible:text-white", p===n ? "bg-black text-white" : "bg-white text-black hover:bg-[#f4f4f4]")}>{n}</button>
        ))}
        <button disabled={p===3} onClick={()=>setP(p+1)} className="px-4 hover:bg-black hover:text-white transition-colors outline-none disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-black focus-visible:bg-[#e50000] focus-visible:text-white"><ChevronRight size={24}/></button>
      </div>
    </SwissWrapper>
  );
}

export function SwissDataTable() {
  return (
    <SwissWrapper>
      <div className="w-full max-w-4xl border-[4px] border-black bg-white overflow-hidden shadow-[12px_12px_0_#e50000]">
        <table className="w-full text-left font-sans text-lg">
           <thead className="border-b-[4px] border-black bg-black text-white">
             <tr className="font-black uppercase tracking-tighter text-xl">
                <th className="px-8 py-5">Item Number</th>
                <th className="px-8 py-5">Designation</th>
                <th className="px-8 py-5 text-right border-l-[3px] border-black bg-[#e50000] text-white">Status</th>
             </tr>
           </thead>
           <tbody className="divide-y-[2px] divide-gray-300">
             {[ {s:'A-001', n:'Poster Grid Layout', p:'Approved'}, {s:'B-024', n:'Typography Scale', p:'Draft'}].map((row, i) => (
               <tr key={i} className="text-black font-semibold hover:bg-[#f4f4f4] transition-colors">
                 <td className="px-8 py-5 font-black uppercase tracking-tighter text-xl">{row.s}</td>
                 <td className="px-8 py-5">{row.n}</td>
                 <td className="px-8 py-5 text-right font-black uppercase tracking-tighter text-[#e50000]">{row.p}</td>
               </tr>
             ))}
           </tbody>
        </table>
      </div>
    </SwissWrapper>
  );
}

export function SwissColorPicker() {
  const [c, setC] = useState('#e50000');
  const cols = ['#000000', '#ffffff', '#e50000', '#0055ff', '#ffcc00'];
  return (
    <SwissWrapper>
      <div className="p-4 bg-white border-[4px] border-black flex gap-4 max-w-fit shadow-[8px_8px_0_#e50000]">
         {cols.map(hex => (
            <button key={hex} onClick={() => setC(hex)} className={cn("w-14 h-14 transition-transform outline-none border-[3px] border-black", c===hex ? "scale-110 shadow-[4px_4px_0_black]" : "hover:-translate-y-1")} style={{backgroundColor: hex}} aria-label={`Select ${hex}`} />
         ))}
      </div>
    </SwissWrapper>
  );
}

export function SwissDatePicker() {
  return (
    <SwissWrapper>
       <div className="w-full max-w-[340px] bg-white border-[4px] border-black flex flex-col shadow-[12px_12px_0_#e50000]">
         <div className="border-b-[4px] border-black bg-black text-white p-6 flex justify-between items-center">
            <h3 className="font-black uppercase tracking-tighter text-3xl pt-1">Oct / 2026</h3>
            <div className="flex border-[2px] border-white">
               <button className="px-2 py-1 hover:bg-white hover:text-black transition-colors border-r-[2px] border-white"><ChevronLeft size={24}/></button>
               <button className="px-2 py-1 hover:bg-white hover:text-black transition-colors"><ChevronRight size={24}/></button>
            </div>
         </div>
         <div className="p-4">
            <div className="grid grid-cols-7 gap-1 mb-4 text-center text-sm font-black uppercase tracking-tighter text-[#e50000]">
               {['Su','Mo','Tu','We','Th','Fr','Sa'].map((d,i)=><div key={i}>{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-1 text-center border-l-[2px] border-t-[2px] border-black">
               {Array.from({length:28}).map((_, i) => (
                  <button key={i} className={cn("w-full aspect-square border-r-[2px] border-b-[2px] border-black flex items-center justify-center text-lg font-black uppercase transition-colors outline-none", i===14 ? "bg-[#e50000] text-white pt-1 shadow-[inset_2px_2px_0_rgba(0,0,0,0.5)]" : "text-black hover:bg-black hover:text-white pt-1")}>
                     {i+1}
                  </button>
               ))}
            </div>
         </div>
      </div>
    </SwissWrapper>
  );
}

// ── Export Map ───────────────────────────────────────────────────────────
export const SwissComponents = {
  'primary-button': { Component: SwissPrimaryButton, name: 'Primary Button' },
  'secondary-button': { Component: SwissSecondaryButton, name: 'Secondary Button' },
  'icon-button': { Component: SwissIconButton, name: 'Icon Button' },
  'card': { Component: SwissCard, name: 'Card' },
  'product-card': { Component: SwissProductCard, name: 'Product Card' },
  'profile-card': { Component: SwissProfileCard, name: 'Profile Card' },
  'text-input': { Component: SwissTextInput, name: 'Text Input' },
  'password-input': { Component: SwissPasswordInput, name: 'Password Input' },
  'search-input': { Component: SwissSearchInput, name: 'Search Input' },
  'dropdown': { Component: SwissDropdown, name: 'Dropdown / Select' },
  'checkbox': { Component: SwissCheckbox, name: 'Checkbox' },
  'radio-button': { Component: SwissRadioButton, name: 'Radio Button' },
  'toggle-switch': { Component: SwissToggleSwitch, name: 'Toggle Switch' },
  'slider': { Component: SwissSlider, name: 'Slider / Range' },
  'modal': { Component: SwissModal, name: 'Modal / Dialog' },
  'drawer': { Component: SwissDrawer, name: 'Drawer / Side Panel' },
  'toast': { Component: SwissToast, name: 'Toast / Notification' },
  'tooltip': { Component: SwissTooltip, name: 'Tooltip' },
  'badge': { Component: SwissBadge, name: 'Badge / Tag' },
  'avatar': { Component: SwissAvatar, name: 'Avatar' },
  'navbar': { Component: SwissNavbar, name: 'Navigation Bar' },
  'tabs': { Component: SwissTabs, name: 'Tabs' },
  'accordion': { Component: SwissAccordion, name: 'Accordion / FAQ' },
  'progress-bar': { Component: SwissProgressBar, name: 'Progress Bar' },
  'skeleton-loader': { Component: SwissSkeletonLoader, name: 'Skeleton Loader' },
  'breadcrumb': { Component: SwissBreadcrumb, name: 'Breadcrumb' },
  'pagination': { Component: SwissPagination, name: 'Pagination' },
  'data-table': { Component: SwissDataTable, name: 'Data Table' },
  'color-picker': { Component: SwissColorPicker, name: 'Color Picker' },
  'date-picker': { Component: SwissDatePicker, name: 'Date Picker / Calendar' },
};
