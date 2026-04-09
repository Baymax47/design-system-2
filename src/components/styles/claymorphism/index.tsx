import React, { useState, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, ShoppingCart, Star, Search, Eye, EyeOff, X, ChevronDown,
  ChevronLeft, ChevronRight, Check, Share2, Bookmark, Bell, User,
  Mail, Menu, UploadCloud, MessageSquare
} from 'lucide-react';

/* ==========================================================================
   CLAYMORPHISM STYLE - PRODUCTION DEPLOYMENT
   A fluffy, approachable, puffy 3D UI aesthetic created by combining
   deep outer drop shadows with thick, opposing inner shadows.
   ========================================================================== */

const tokens = {
  bg: 'bg-[#faf8f5]',
  surface: 'bg-[#faf8f5]',
  text: 'text-[#484a54]',
  focus: 'focus-visible:outline-none focus-visible:ring-[4px] focus-visible:ring-[#ffb4a2]/50',
  
  // Core Claymorphism Physics
  // We use multiple borders and double inner/outer shadows to create the 'inflated' look.
  clayBase: "rounded-[24px] bg-[#faf8f5] shadow-[8px_8px_16px_#e5e0d8,-8px_-8px_16px_#ffffff,inset_4px_4px_8px_rgba(255,255,255,0.9),inset_-4px_-4px_8px_rgba(0,0,0,0.05)] text-[#484a54]",
  
  // Interactive States
  clayHover: "hover:-translate-y-1 hover:shadow-[12px_12px_20px_#e5e0d8,-12px_-12px_20px_#ffffff,inset_4px_4px_8px_rgba(255,255,255,0.9),inset_-4px_-4px_8px_rgba(0,0,0,0.05)] transition-all duration-300",
  clayActive: "active:translate-y-1 active:shadow-[2px_2px_4px_#e5e0d8,-2px_-2px_4px_#ffffff,inset_6px_6px_12px_rgba(0,0,0,0.08),inset_-6px_-6px_12px_rgba(255,255,255,0.9)]",
  
  // Primary (Pastel Orange/Coral)
  clayPrimary: "bg-[#ffb4a2] border-[2px] border-white/20 shadow-[8px_8px_16px_rgba(255,180,162,0.4),-8px_-8px_16px_#ffffff,inset_4px_4px_8px_rgba(255,255,255,0.5),inset_-4px_-4px_8px_rgba(0,0,0,0.1)] text-[#5c3026]",
  clayPrimaryHover: "hover:-translate-y-1 hover:shadow-[12px_12px_20px_rgba(255,180,162,0.5),-12px_-12px_20px_#ffffff,inset_4px_4px_8px_rgba(255,255,255,0.6),inset_-4px_-4px_8px_rgba(0,0,0,0.05)]",
  clayPrimaryActive: "active:translate-y-1 active:shadow-[2px_2px_4px_rgba(255,180,162,0.3),-2px_-2px_4px_#ffffff,inset_6px_6px_12px_rgba(0,0,0,0.15),inset_-6px_-6px_12px_rgba(255,255,255,0.6)]",

  // Danger (Pastel Red)
  clayDanger: "bg-[#ffadad] border-[2px] border-white/20 shadow-[8px_8px_16px_rgba(255,173,173,0.4),-8px_-8px_16px_#ffffff,inset_4px_4px_8px_rgba(255,255,255,0.5),inset_-4px_-4px_8px_rgba(0,0,0,0.1)] text-[#701e1e]",
  
  // Well (Pressed state for inputs)
  clayWell: "bg-[#f4f1eb] shadow-[inset_6px_6px_12px_rgba(0,0,0,0.06),inset_-6px_-6px_12px_rgba(255,255,255,0.9)] border-[2px] border-white/50",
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

export const ClayBtn = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary', size = 'md', isLoading, className, children, disabled, ...props
}, ref) => {
  const sizeClasses = {
    sm: 'px-5 py-2.5 text-sm rounded-[16px]',
    md: 'px-8 py-4 text-base font-bold rounded-[20px]',
    lg: 'px-10 py-5 text-lg font-bold rounded-[24px]',
    icon: 'p-4 rounded-[20px]'
  };

  const isInteractive = !disabled && !isLoading;
  const { onAnimationStart, onDrag, onDragStart, onDragEnd, ...restProps } = props as any;

  let vClass = "";
  if (variant === 'primary') vClass = `${tokens.clayPrimary} ${isInteractive ? tokens.clayPrimaryHover + ' ' + tokens.clayPrimaryActive : ''}`;
  else if (variant === 'secondary') vClass = `${tokens.clayBase} ${isInteractive ? tokens.clayHover + ' ' + tokens.clayActive : ''}`;
  else if (variant === 'danger') vClass = `${tokens.clayDanger} ${isInteractive ? tokens.clayHover + ' ' + tokens.clayActive : ''}`;
  else if (variant === 'ghost') vClass = "bg-transparent text-[#484a54] hover:bg-[#ffb4a2]/10 active:bg-[#ffb4a2]/20";

  return (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      aria-disabled={disabled || isLoading}
      className={cn(
        'relative inline-flex items-center justify-center font-sans tracking-wide border-2 border-transparent transition-all duration-300',
        tokens.focus, sizeClasses[size], vClass,
        disabled && 'opacity-60 cursor-not-allowed transform-none shadow-none text-gray-400 bg-gray-200 border-gray-300',
        className
      )}
      {...restProps}
    >
      <span className="flex items-center justify-center gap-3">
        {isLoading ? <div className="w-5 h-5 rounded-full border-4 border-current border-t-transparent animate-spin" /> : children}
      </span>
    </button>
  );
});
ClayBtn.displayName = 'ClayBtn';


export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const ClayInput = forwardRef<HTMLInputElement, InputProps>(({
  error, leftIcon, rightIcon, className, disabled, ...props
}, ref) => {
  return (
    <div className="w-full flex flex-col gap-2 text-left relative">
      <div className={cn("relative flex items-center rounded-[20px] transition-all", tokens.clayWell, error ? "ring-2 ring-[#ffadad]" : "focus-within:ring-[3px] ring-[#ffb4a2] focus-within:shadow-[inset_2px_2px_4px_rgba(0,0,0,0.05),0_0_15px_rgba(255,180,162,0.4)]")}>
        {leftIcon && <div className={cn("pl-5 pr-2", disabled ? "text-gray-400" : "text-[#8e8d8a]")}>{leftIcon}</div>}
        <input
          ref={ref}
          disabled={disabled}
          className={cn(
            'w-full py-4 bg-transparent text-[#484a54] font-bold outline-none placeholder:text-[#a8a6a2] placeholder:font-medium',
            leftIcon ? "pl-0" : "pl-5", rightIcon && 'pr-12',
            disabled && 'cursor-not-allowed opacity-60',
            className
          )}
          {...props}
        />
        {rightIcon && <div className="absolute right-5 text-[#8e8d8a]">{rightIcon}</div>}
      </div>
      <AnimatePresence>
        {error && (
           <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} exit={{opacity:0}} className="text-sm text-[#d65e5e] font-bold ml-2">
              {error}
           </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
});
ClayInput.displayName = 'ClayInput';

const ClayWrapper = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={cn("p-10 w-full flex items-center justify-center bg-[#faf8f5]", className)}>
     <div className="w-full flex justify-center items-center gap-8 flex-wrap">
       {children}
     </div>
  </div>
);

// ============================================================================
// 2. SHOWCASE EXPORTS
// ============================================================================

export function ClayPrimaryButton() {
  const [loading, setLoading] = useState(false);
  return (
    <ClayWrapper>
      <ClayBtn>Save Changes</ClayBtn>
      <ClayBtn variant="danger" isLoading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}>Delete</ClayBtn>
      <ClayBtn disabled>Disabled</ClayBtn>
    </ClayWrapper>
  );
}

export function ClaySecondaryButton() {
  return (
    <ClayWrapper>
      <ClayBtn variant="secondary">Cancel</ClayBtn>
      <ClayBtn variant="secondary" className="gap-2">
        <UploadCloud size={20} /> Upload
      </ClayBtn>
    </ClayWrapper>
  );
}

export function ClayIconButton() {
  const [liked, setLiked] = useState(false);
  return (
    <ClayWrapper>
      <ClayBtn size="icon" variant="secondary" aria-label="Like" onClick={() => setLiked(!liked)}>
        <Heart size={24} className={cn("transition-colors", liked ? 'fill-[#ffadad] text-[#ffadad]' : 'text-[#8e8d8a]')} />
      </ClayBtn>
      <ClayBtn size="icon" variant="primary" aria-label="Comment"><MessageSquare size={24} /></ClayBtn>
    </ClayWrapper>
  );
}

export function ClayCard() {
  return (
    <ClayWrapper>
      <div className={cn("max-w-sm flex flex-col p-8", tokens.clayBase)}>
        <div className="w-16 h-16 rounded-[20px] bg-[#9bf6ff] shadow-[inset_4px_4px_8px_rgba(255,255,255,0.8),inset_-4px_-4px_8px_rgba(0,0,0,0.1)] flex items-center justify-center mb-6 text-[#246c75]">
           <Star size={32} />
        </div>
        <h3 className="text-2xl font-bold text-[#484a54] mb-3 font-sans">Claymorphism UI</h3>
        <p className="text-[#8e8d8a] font-medium leading-relaxed">
          Friendly, soft, and inflated. Claymorphism uses multiple inner shadows to create 3D volume that feels like pastel clay.
        </p>
      </div>
    </ClayWrapper>
  );
}

export function ClayProductCard() {
  const [added, setAdded] = useState(false);
  return (
    <ClayWrapper>
      <div className={cn("p-6 max-w-[280px] flex flex-col", tokens.clayBase)}>
        <div className={cn("w-full aspect-square rounded-[24px] flex items-center justify-center mb-6 text-7xl", tokens.clayWell)}>
           <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}>🍩</motion.div>
        </div>
        <div className="text-center">
           <h3 className="text-xl font-bold text-[#484a54] mb-1">Sweet Donut</h3>
           <span className="text-[#8e8d8a] font-bold block mb-6 text-lg">$4.00</span>
           <ClayBtn 
             variant={added ? 'secondary' : 'primary'} 
             className="w-full"
             onClick={() => setAdded(!added)}
           >
             {added ? 'Added' : 'Add to Box'}
           </ClayBtn>
        </div>
      </div>
    </ClayWrapper>
  );
}

export function ClayProfileCard() {
  return (
    <ClayWrapper>
      <div className={cn("max-w-xs p-8 flex flex-col items-center w-full", tokens.clayBase)}>
        <div className="w-28 h-28 rounded-full bg-[#fdffb6] shadow-[inset_4px_4px_8px_rgba(255,255,255,0.9),inset_-4px_-4px_8px_rgba(0,0,0,0.1),4px_4px_10px_rgba(0,0,0,0.05)] text-[#7c7d42] mb-6 flex items-center justify-center text-5xl font-bold border-4 border-white/50 relative">
           B
           <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#caffbf] shadow-inner border-2 border-white flex items-center justify-center">
             <div className="w-3 h-3 bg-[#427d42] rounded-full" />
           </div>
        </div>
        <h3 className="text-2xl font-bold text-[#484a54]">Bob Ross</h3>
        <span className="text-[#8e8d8a] font-bold tracking-widest mt-1 mb-8">Artist</span>
        <div className="flex gap-4 w-full">
           <ClayBtn variant="secondary" size="icon" className="w-14 h-14"><Mail size={22}/></ClayBtn>
           <ClayBtn className="flex-1">Message</ClayBtn>
        </div>
      </div>
    </ClayWrapper>
  );
}

export function ClayTextInput() {
  const [val, setVal] = useState('');
  return (
    <ClayWrapper>
      <div className="w-full max-w-sm space-y-3">
        <label className="font-bold text-[#484a54] ml-2 text-lg">Full Name</label>
        <ClayInput value={val} onChange={e=>setVal(e.target.value)} leftIcon={<User size={20}/>} placeholder="John Doe" />
      </div>
    </ClayWrapper>
  );
}

export function ClayPasswordInput() {
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState('');
  return (
    <ClayWrapper>
      <div className="w-full max-w-sm flex flex-col gap-3">
        <label className="font-bold text-[#484a54] ml-2 text-lg">Secret Key</label>
        <ClayInput 
          type={show ? 'text' : 'password'} value={pw} onChange={e=>setPw(e.target.value)}
          placeholder="Enter magic word..."
          rightIcon={<button onClick={() => setShow(!show)} className="hover:text-[#484a54] transition-colors bg-white/50 rounded-full p-2 shadow-inner">{show ? <EyeOff size={18}/> : <Eye size={18}/>}</button>}
        />
      </div>
    </ClayWrapper>
  );
}

export function ClaySearchInput() {
  const [q, setQ] = useState('');
  return (
    <ClayWrapper>
      <div className="w-full max-w-sm">
        <ClayInput 
           value={q} onChange={e=>setQ(e.target.value)}
           leftIcon={<Search size={20}/>}
           placeholder="Search toys..."
           className="rounded-full"
        />
      </div>
    </ClayWrapper>
  );
}

export function ClayDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('Puffy Clouds');
  const opts = ['Puffy Clouds', 'Soft Grass', 'Warm Sun', 'Cool Breeze'];
  
  return (
    <ClayWrapper>
      <div className="relative max-w-[260px] w-full z-10">
        <button
          onClick={() => setOpen(!open)}
          className={cn("w-full flex items-center justify-between px-6 py-5 text-lg font-bold outline-none", tokens.clayBase, tokens.clayHover, tokens.focus)}
        >
          {selected}
          <div className="p-2 bg-white/50 rounded-xl shadow-inner text-[#8e8d8a]">
             <ChevronDown size={20} className={cn('transition-transform duration-300', open && 'rotate-180')} />
          </div>
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className={cn("absolute top-full left-0 right-0 mt-4 overflow-hidden z-50 flex flex-col p-2 border-[2px] border-white/50", tokens.clayBase)}
            >
              {opts.map((opt) => (
                <button
                  key={opt}
                  onClick={() => { setSelected(opt); setOpen(false); }}
                  className={cn(
                    'w-full text-left px-5 py-4 text-base font-bold transition-all outline-none rounded-[16px]',
                    selected === opt ? 'bg-[#ffb4a2] text-[#5c3026] shadow-[inset_2px_2px_5px_rgba(0,0,0,0.1),inset_-2px_-2px_5px_rgba(255,255,255,0.5)]' : 'text-[#484a54] hover:bg-[#f4f1eb]'
                  )}
                >
                  {opt}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ClayWrapper>
  );
}

export function ClayCheckbox() {
  const [on, setOn] = useState(false);
  return (
    <ClayWrapper>
      <label className={cn("flex items-center gap-5 cursor-pointer group p-4 pr-6", tokens.clayBase, tokens.clayHover)}>
        <div className={cn('w-10 h-10 rounded-[12px] flex items-center justify-center transition-all', tokens.clayWell)}>
          <input type="checkbox" className="sr-only peer" checked={on} onChange={e => setOn(e.target.checked)} />
          <AnimatePresence>
             {on && <motion.div initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, rotate: 45 }} className="w-8 h-8 bg-[#9bf6ff] rounded-[8px] shadow-[inset_2px_2px_4px_rgba(255,255,255,0.8),inset_-2px_-2px_4px_rgba(0,0,0,0.1),2px_2px_4px_rgba(0,0,0,0.1)] flex items-center justify-center text-[#246c75]"><Check strokeWidth={4} size={18} /></motion.div>}
          </AnimatePresence>
        </div>
        <span className="font-bold text-[#484a54] text-lg">Accept Hugs</span>
      </label>
    </ClayWrapper>
  );
}

export function ClayRadioButton() {
  const [val, setVal] = useState('Option 1');
  return (
    <ClayWrapper className="flex-col gap-4">
      <div className={cn("p-6 flex flex-col gap-6 w-full max-w-sm", tokens.clayBase)}>
        {['Option 1', 'Option 2'].map(opt => (
          <label key={opt} className={"flex items-center gap-5 cursor-pointer group"}>
             <div className={cn('w-10 h-10 rounded-full flex items-center justify-center transition-all', tokens.clayWell)}>
               <input type="radio" value={opt} checked={val === opt} onChange={() => setVal(opt)} className="sr-only peer" />
               <AnimatePresence>
                  {val === opt && <motion.div initial={{scale:0}} animate={{scale:1}} exit={{scale:0}} className="w-6 h-6 rounded-full bg-[#ffb4a2] shadow-[inset_2px_2px_4px_rgba(255,255,255,0.8),inset_-2px_-2px_4px_rgba(0,0,0,0.1),2px_2px_4px_rgba(0,0,0,0.1)]" />}
               </AnimatePresence>
             </div>
             <span className="font-bold text-[#484a54] text-lg">{opt}</span>
          </label>
        ))}
      </div>
    </ClayWrapper>
  );
}

export function ClayToggleSwitch() {
  const [on, setOn] = useState(false);
  return (
    <ClayWrapper>
      <label className={cn("flex items-center gap-6 cursor-pointer p-6", tokens.clayBase)}>
        <span className="font-bold text-[#484a54] text-lg w-16">{on ? 'ON' : 'OFF'}</span>
        <button
          role="switch"
          aria-checked={on}
          onClick={() => setOn(!on)}
          className={cn('relative w-24 h-12 rounded-[24px] transition-all duration-300 outline-none p-1.5', tokens.clayWell, tokens.focus)}
          style={{ backgroundColor: on ? '#caffbf' : '#f4f1eb' }}
        >
          <motion.div animate={{ x: on ? 48 : 0 }} transition={{ type: "spring", stiffness: 400, damping: 25 }} className="w-9 h-9 rounded-full bg-white shadow-[inset_2px_2px_4px_rgba(255,255,255,0.9),inset_-2px_-2px_4px_rgba(0,0,0,0.05),2px_2px_8px_rgba(0,0,0,0.15)] flex items-center justify-center">
             <div className="w-3 h-3 rounded-full shadow-inner bg-gray-100" />
          </motion.div>
        </button>
      </label>
    </ClayWrapper>
  );
}

export function ClaySlider() {
  const [val, setVal] = useState(50);
  return (
    <ClayWrapper className="flex-col pb-12">
      <div className={cn("w-full max-w-sm p-8 flex items-center justify-center", tokens.clayBase)}>
        <div className={cn("w-full h-8 rounded-full relative", tokens.clayWell)}>
          <motion.div className="absolute top-0 left-0 bottom-0 bg-[#ffb4a2] rounded-full shadow-[inset_2px_2px_4px_rgba(255,255,255,0.6),inset_-2px_-2px_4px_rgba(0,0,0,0.1)]" style={{ width: `${val}%` }} />
          <input 
            type="range" min="0" max="100" value={val} onChange={e => setVal(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <motion.div 
            animate={{ left: `calc(${val}% - 20px)` }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="absolute top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white z-20 pointer-events-none shadow-[inset_2px_2px_5px_rgba(255,255,255,0.9),inset_-2px_-2px_5px_rgba(0,0,0,0.05),0_4px_8px_rgba(0,0,0,0.1)] flex items-center justify-center"
          >
             <div className="w-4 h-4 rounded-full bg-[#f4f1eb] shadow-inner" />
          </motion.div>
        </div>
      </div>
    </ClayWrapper>
  );
}

export function ClayModal() {
  const [open, setOpen] = useState(false);
  return (
    <ClayWrapper>
      <ClayBtn onClick={() => setOpen(true)}>Read Message</ClayBtn>
      <AnimatePresence>
        {open && (
           <motion.div
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
             className="fixed inset-0 z-50 bg-[#faf8f5]/60 backdrop-blur-md flex items-center justify-center p-6"
           >
             <motion.div
               role="dialog" aria-modal="true"
               initial={{ scale: 0.8, opacity: 0, y: 30 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.8, opacity: 0, y: 30 }}
               transition={{ type: 'spring', damping: 25, stiffness: 250 }}
               className={cn("w-full max-w-sm flex flex-col p-8", tokens.clayBase)}
             >
                 <div className="flex justify-between items-center mb-6">
                    <div className="w-12 h-12 rounded-full bg-[#ffd6a5] flex items-center justify-center shadow-inner text-[#7a5823]"><Bell size={24}/></div>
                    <ClayBtn size="icon" variant="ghost" onClick={() => setOpen(false)} className="w-10 h-10 !p-0"><X size={20} /></ClayBtn>
                 </div>
                 <h2 className="text-2xl font-bold text-[#484a54] mb-4">Hello Friend!</h2>
                 <p className="text-[#8e8d8a] font-medium leading-relaxed mb-8 text-lg">
                    Claymorphism makes UIs feel welcoming through a combination of pastel palettes, massive border radius, and double inner shadows.
                 </p>
                 <div className="flex gap-4">
                    <ClayBtn className="flex-1" onClick={() => setOpen(false)}>Awesome</ClayBtn>
                 </div>
             </motion.div>
           </motion.div>
        )}
      </AnimatePresence>
    </ClayWrapper>
  );
}

export function ClayDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <ClayWrapper>
      <ClayBtn variant="secondary" onClick={() => setOpen(true)} className="gap-2"><Menu size={20}/> Categories</ClayBtn>
      <AnimatePresence>
        {open && (
           <>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-white/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
             <motion.div role="dialog" aria-modal="true" initial={{ x: -400 }} animate={{ x: 0 }} exit={{ x: -400 }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
               className={cn("fixed top-4 left-4 bottom-4 w-[320px] z-50 flex flex-col p-6", tokens.clayBase)}
             >
               <div className="flex justify-between items-center mb-8">
                  <span className="text-2xl font-bold text-[#484a54]">Explore</span>
                  <ClayBtn size="icon" variant="secondary" onClick={() => setOpen(false)} className="w-12 h-12 !p-0"><X size={20} /></ClayBtn>
               </div>
               <div className="flex-1 flex flex-col gap-4 overflow-y-auto pr-2 pb-4">
                 {['Illustrations', '3D Models', 'Animation', 'Typography'].map((link, i) => (
                   <button key={i} className={cn("w-full text-left px-6 py-5 text-lg font-bold outline-none", tokens.clayBase, tokens.clayHover, tokens.focus)}>
                     {link}
                   </button>
                 ))}
               </div>
             </motion.div>
           </>
        )}
      </AnimatePresence>
    </ClayWrapper>
  );
}

export function ClayToast() {
  const [toasts, setToasts] = useState<{id:number; msg:string}[]>([]);
  return (
    <ClayWrapper>
      <ClayBtn onClick={() => setToasts(p => [...p, { id: Date.now(), msg: 'Hugs Sent!' }])}>Send Hugs</ClayBtn>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4 pointer-events-none">
         <AnimatePresence>
            {toasts.map(t => (
               <motion.div key={t.id} layout initial={{ opacity: 0, y: 50, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} 
                 className={cn("px-6 py-4 pointer-events-auto min-w-[280px] flex justify-between items-center", tokens.clayBase, "bg-[#caffbf] text-[#427d42]")}
               >
                 <span className="font-bold text-lg flex items-center gap-3">
                    <Heart size={20} strokeWidth={3} /> {t.msg}
                 </span>
                 <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className="bg-white/50 p-2 rounded-full shadow-inner hover:bg-white transition-colors"><X size={16} /></button>
               </motion.div>
            ))}
         </AnimatePresence>
      </div>
    </ClayWrapper>
  );
}

export function ClayTooltip() {
  const [hover, setHover] = useState(false);
  return (
    <ClayWrapper>
      <div className="relative inline-flex">
        <button onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)} aria-describedby="c-tt" className={cn("px-8 py-4 font-bold text-lg", tokens.clayBase, tokens.clayHover)}>
           Soft Touch
        </button>
        <AnimatePresence>
           {hover && (
              <motion.div id="c-tt" role="tooltip" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ type: "spring", damping: 20 }}
                className={cn("absolute bottom-full mb-4 left-1/2 -translate-x-1/2 px-6 py-3 text-sm font-bold z-50 whitespace-nowrap pointer-events-none text-[#5c3026]", tokens.clayBase, "bg-[#ffb4a2]")}
              >
                Gentle Feedback
                <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-2.5 w-6 h-6 bg-[#ffb4a2] border-r-2 border-b-2 border-white/20 transform rotate-45 shadow-[4px_4px_8px_rgba(255,180,162,0.4)]" />
              </motion.div>
           )}
        </AnimatePresence>
      </div>
    </ClayWrapper>
  );
}

export function ClayBadge() {
  return (
    <ClayWrapper className="gap-6">
      <span className={cn("px-5 py-2 text-sm font-bold", tokens.clayBase, "bg-[#ffadad] text-[#701e1e]")}>New</span>
      <span className={cn("px-5 py-2 text-sm font-bold", tokens.clayBase, "bg-[#fdffb6] text-[#7c7d42]")}>Warning</span>
      <span className={cn("px-5 py-2 text-sm font-bold", tokens.clayBase, "bg-[#caffbf] text-[#427d42]")}>Done</span>
    </ClayWrapper>
  );
}

export function ClayAvatar() {
  return (
    <ClayWrapper className="gap-8">
       {[ {n:'JD', c:'bg-[#9bf6ff]', t:'text-[#246c75]'}, {n:'AL', c:'bg-[#bdb2ff]', t:'text-[#4e4099]'} ].map((u, i) => (
         <div key={i} className={cn("w-20 h-20 flex items-center justify-center text-2xl font-bold border-4 border-white", tokens.clayBase, u.c, u.t)}>
            {u.n}
         </div>
       ))}
    </ClayWrapper>
  );
}

export function ClayNavbar() {
  return (
    <ClayWrapper className="p-0 py-8">
      <nav className={cn("w-[90%] max-w-4xl mx-auto px-8 py-5 flex items-center justify-between z-10", tokens.clayBase)}>
         <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-[16px] bg-[#ffb4a2] shadow-inner text-[#5c3026] flex items-center justify-center">
               <Star size={24} fill="currentColor"/>
            </div>
            <span className="text-2xl font-bold text-[#484a54]">Clay</span>
         </div>
         <div className="hidden md:flex gap-8">
            {['Home', 'Gallery', 'About'].map((l, i) => (
               <a href="#" key={l} className={cn("px-4 py-2 font-bold text-lg transition-colors outline-none", i===0 ? "text-[#ffb4a2] border-b-4 border-[#ffb4a2]" : "text-[#8e8d8a] hover:text-[#484a54]")}>{l}</a>
            ))}
         </div>
         <ClayBtn size="sm" className="hidden md:flex">Login</ClayBtn>
      </nav>
    </ClayWrapper>
  );
}

export function ClayTabs() {
  const [act, setAct] = useState(0);
  const tabs = ['Visuals', 'Audio', 'Haptics'];
  return (
    <ClayWrapper className="flex-col pb-4">
       <div className={cn("flex p-2 w-full max-w-md mb-8", tokens.clayBase)} role="tablist">
          {tabs.map((t, i) => (
             <button key={t} role="tab" aria-selected={act===i} onClick={()=>setAct(i)} 
               className={cn("flex-1 py-4 text-base font-bold transition-all outline-none rounded-[16px]", act===i ? "bg-white text-[#ffb4a2] shadow-[inset_2px_2px_5px_rgba(0,0,0,0.05),0_4px_10px_rgba(0,0,0,0.05)]" : "bg-transparent text-[#8e8d8a] hover:text-[#484a54]")}
             >
                {t}
             </button>
          ))}
       </div>
       <div className={cn("w-full max-w-md p-8", tokens.clayBase)}>
          <h4 className="text-2xl font-bold text-[#484a54] mb-4">{tabs[act]}</h4>
          <p className="text-[#8e8d8a] font-medium leading-relaxed">
            Content switches gently without harsh borders. Claymorphism is forgiving, bouncy, and squishy.
          </p>
       </div>
    </ClayWrapper>
  );
}

export function ClayAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ClayWrapper>
      <div className="w-full max-w-lg flex flex-col gap-6">
        {[1, 2].map(i => (
          <div key={i} className={cn("w-full overflow-hidden", tokens.clayBase)}>
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className={cn("w-full flex justify-between items-center px-8 py-6 text-left font-bold text-lg outline-none text-[#484a54]", tokens.clayHover, "shadow-none hover:shadow-none hover:bg-white/50")}>
               What is Claymorphism? 
               <div className="w-10 h-10 rounded-full bg-[#f4f1eb] shadow-inner flex items-center justify-center text-[#8e8d8a]">
                 <ChevronDown className={cn("transition-transform duration-300", open === i && "rotate-180")} size={20} />
               </div>
            </button>
            <AnimatePresence>
               {open === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                     <div className="px-8 pb-8 pt-2 text-[#8e8d8a] font-medium text-lg leading-relaxed">
                       It is an evolution of Neumorphism. Instead of being flat and extruded, Clay is fluffy, round, floating, and utilizes double inner shadows to mimic the imperfections of molded clay.
                     </div>
                  </motion.div>
               )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </ClayWrapper>
  );
}

export function ClayProgressBar() {
  return (
    <ClayWrapper className="flex-col pb-12">
      <div className={cn("w-full max-w-md p-8", tokens.clayBase)}>
         <div className="flex justify-between font-bold text-[#484a54] mb-4 text-lg">
            <span>Downloading Magic</span>
            <span className="text-[#9bf6ff] bg-white px-3 py-1 rounded-xl shadow-sm border border-white/50">75%</span>
         </div>
         <div className={cn("w-full h-8 rounded-full p-2", tokens.clayWell)}>
            <motion.div initial={{ width: 0 }} animate={{ width: '75%' }} transition={{ duration: 1.5, type: 'spring' }} className="h-full bg-[#9bf6ff] rounded-full shadow-[inset_2px_2px_4px_rgba(255,255,255,0.8),inset_-2px_-2px_4px_rgba(0,0,0,0.1)]" />
         </div>
      </div>
    </ClayWrapper>
  );
}

export function ClaySkeletonLoader() {
  return (
    <ClayWrapper>
      <div className={cn("max-w-md w-full p-8 flex flex-col gap-8", tokens.clayBase)}>
         <div className="flex items-center gap-6">
            <div className={cn("w-20 h-20 rounded-[20px] bg-[#f4f1eb] animate-pulse", tokens.clayWell)} />
            <div className="flex-1 flex flex-col gap-4">
               <div className={cn("w-3/4 h-6 rounded-full bg-[#f4f1eb] animate-pulse", tokens.clayWell)} />
               <div className={cn("w-1/2 h-4 rounded-full bg-[#f4f1eb] animate-pulse", tokens.clayWell)} />
            </div>
         </div>
         <div className={cn("w-full h-32 rounded-[24px] bg-[#f4f1eb] animate-pulse", tokens.clayWell)} />
      </div>
    </ClayWrapper>
  );
}

export function ClayBreadcrumb() {
  return (
    <ClayWrapper>
      <nav aria-label="Breadcrumb" className={cn("px-8 py-4 inline-block", tokens.clayBase)}>
        <ol className="flex items-center gap-4 text-base font-bold">
          <li><a href="#" className="text-[#8e8d8a] hover:text-[#ffb4a2] transition-colors p-2 bg-[#f4f1eb] rounded-xl shadow-inner">Home</a></li>
          <li className="text-[#dcd9d4]"><ChevronRight size={20}/></li>
          <li><a href="#" className="text-[#8e8d8a] hover:text-[#ffb4a2] transition-colors p-2 bg-[#f4f1eb] rounded-xl shadow-inner">Store</a></li>
          <li className="text-[#dcd9d4]"><ChevronRight size={20}/></li>
          <li aria-current="page" className="text-[#484a54] px-4 py-2 bg-white rounded-xl shadow-sm border border-white/50">Toys</li>
        </ol>
      </nav>
    </ClayWrapper>
  );
}

export function ClayPagination() {
  const [p, setP] = useState(2);
  return (
    <ClayWrapper>
      <div className="flex gap-4 items-center">
        <ClayBtn variant="secondary" size="icon" disabled={p===1} onClick={()=>setP(p-1)} className="w-14 h-14 !p-0"><ChevronLeft size={24}/></ClayBtn>
        {[1,2,3].map(n => (
           <button key={n} onClick={()=>setP(n)} className={cn("w-14 h-14 rounded-[20px] text-lg font-bold transition-all outline-none", p===n ? `${tokens.clayPrimary} shadow-md` : `${tokens.clayBase} ${tokens.clayHover} text-[#8e8d8a]`)}>{n}</button>
        ))}
        <ClayBtn variant="secondary" size="icon" disabled={p===3} onClick={()=>setP(p+1)} className="w-14 h-14 !p-0"><ChevronRight size={24}/></ClayBtn>
      </div>
    </ClayWrapper>
  );
}

export function ClayDataTable() {
  return (
    <ClayWrapper>
      <div className={cn("w-full max-w-3xl overflow-hidden p-4", tokens.clayBase)}>
        <div className={cn("rounded-[24px] overflow-hidden bg-white/50", tokens.clayWell)}>
          <table className="w-full text-left font-bold text-base">
             <thead>
               <tr className="border-b-4 border-[#faf8f5] text-[#8e8d8a] uppercase tracking-wider text-xs">
                  <th className="px-8 py-6">ID</th>
                  <th className="px-8 py-6">Name</th>
                  <th className="px-8 py-6 text-right">Points</th>
               </tr>
             </thead>
             <tbody className="divide-y-4 divide-[#faf8f5]">
               {[ {s:'T-01', n:'Plush Bear', p:'150'}, {s:'T-02', n:'Building Blocks', p:'300'}].map((row, i) => (
                 <tr key={i} className="text-[#484a54] hover:bg-white transition-colors bg-[#f4f1eb]">
                   <td className="px-8 py-6 font-mono text-[#ffb4a2]">{row.s}</td>
                   <td className="px-8 py-6">{row.n}</td>
                   <td className="px-8 py-6 text-right text-xl">{row.p}</td>
                 </tr>
               ))}
             </tbody>
          </table>
        </div>
      </div>
    </ClayWrapper>
  );
}

export function ClayColorPicker() {
  const [c, setC] = useState('#ffb4a2');
  const cols = ['#ffadad', '#ffd6a5', '#fdffb6', '#caffbf', '#9bf6ff', '#a0c4ff', '#bdb2ff', '#ffc6ff'];
  return (
    <ClayWrapper>
      <div className={cn("p-6 flex flex-wrap gap-4 justify-center max-w-[320px]", tokens.clayBase)}>
         {cols.map(hex => (
            <button key={hex} onClick={() => setC(hex)} className={cn("w-12 h-12 rounded-[16px] transition-all outline-none", c===hex ? "scale-110 shadow-inner ring-4 ring-white" : "shadow-[inset_4px_4px_8px_rgba(255,255,255,0.7),inset_-4px_-4px_8px_rgba(0,0,0,0.1),4px_4px_8px_rgba(0,0,0,0.1)] hover:-translate-y-1")} style={{backgroundColor: hex}} aria-label={`Select ${hex}`} />
         ))}
      </div>
    </ClayWrapper>
  );
}

export function ClayDatePicker() {
  return (
    <ClayWrapper>
      <div className={cn("w-full max-w-[340px] p-6 flex flex-col", tokens.clayBase)}>
         <div className="flex justify-between items-center mb-6">
            <ClayBtn size="icon" variant="ghost" className="w-12 h-12 !p-0"><ChevronLeft size={20}/></ClayBtn>
            <span className="font-bold text-xl text-[#484a54]">October 2026</span>
            <ClayBtn size="icon" variant="ghost" className="w-12 h-12 !p-0"><ChevronRight size={20}/></ClayBtn>
         </div>
         <div className={cn("p-4 rounded-[24px]", tokens.clayWell)}>
            <div className="grid grid-cols-7 gap-2 mb-4 text-center text-xs font-bold uppercase tracking-wider text-[#8e8d8a]">
               {['S','M','T','W','T','F','S'].map((d,i)=><div key={i}>{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-2 text-center">
               {Array.from({length:31}).map((_, i) => (
                  <button key={i} className={cn("w-10 h-10 mx-auto rounded-[12px] flex items-center justify-center text-base font-bold transition-all outline-none", i===14 ? `${tokens.clayPrimary} shadow-md` : "text-[#484a54] hover:bg-white shadow-[inset_2px_2px_4px_rgba(255,255,255,0.5),0_2px_4px_rgba(0,0,0,0.05)]")}>
                     {i+1}
                  </button>
               ))}
            </div>
         </div>
      </div>
    </ClayWrapper>
  );
}

// ── Export Map ───────────────────────────────────────────────────────────
export const ClaymorphismComponents = {
  'primary-button': { Component: ClayPrimaryButton, name: 'Primary Button' },
  'secondary-button': { Component: ClaySecondaryButton, name: 'Secondary Button' },
  'icon-button': { Component: ClayIconButton, name: 'Icon Button' },
  'card': { Component: ClayCard, name: 'Card' },
  'product-card': { Component: ClayProductCard, name: 'Product Card' },
  'profile-card': { Component: ClayProfileCard, name: 'Profile Card' },
  'text-input': { Component: ClayTextInput, name: 'Text Input' },
  'password-input': { Component: ClayPasswordInput, name: 'Password Input' },
  'search-input': { Component: ClaySearchInput, name: 'Search Input' },
  'dropdown': { Component: ClayDropdown, name: 'Dropdown / Select' },
  'checkbox': { Component: ClayCheckbox, name: 'Checkbox' },
  'radio-button': { Component: ClayRadioButton, name: 'Radio Button' },
  'toggle-switch': { Component: ClayToggleSwitch, name: 'Toggle Switch' },
  'slider': { Component: ClaySlider, name: 'Slider / Range' },
  'modal': { Component: ClayModal, name: 'Modal / Dialog' },
  'drawer': { Component: ClayDrawer, name: 'Drawer / Side Panel' },
  'toast': { Component: ClayToast, name: 'Toast / Notification' },
  'tooltip': { Component: ClayTooltip, name: 'Tooltip' },
  'badge': { Component: ClayBadge, name: 'Badge / Tag' },
  'avatar': { Component: ClayAvatar, name: 'Avatar' },
  'navbar': { Component: ClayNavbar, name: 'Navigation Bar' },
  'tabs': { Component: ClayTabs, name: 'Tabs' },
  'accordion': { Component: ClayAccordion, name: 'Accordion / FAQ' },
  'progress-bar': { Component: ClayProgressBar, name: 'Progress Bar' },
  'skeleton-loader': { Component: ClaySkeletonLoader, name: 'Skeleton Loader' },
  'breadcrumb': { Component: ClayBreadcrumb, name: 'Breadcrumb' },
  'pagination': { Component: ClayPagination, name: 'Pagination' },
  'data-table': { Component: ClayDataTable, name: 'Data Table' },
  'color-picker': { Component: ClayColorPicker, name: 'Color Picker' },
  'date-picker': { Component: ClayDatePicker, name: 'Date Picker / Calendar' },
};
