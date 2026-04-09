import React, { useState, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, ShoppingCart, Star, Search, Eye, EyeOff, X, ChevronDown,
  ChevronLeft, ChevronRight, Check, Share2, Bookmark, Bell, User,
  Mail, Menu, Camera, Settings, Compass
} from 'lucide-react';

/* ==========================================================================
   SKEUOMORPHISM STYLE - PRODUCTION DEPLOYMENT
   Uses intense gradients, multi-layered box-shadows, inset shadows, 
   embossed text, and physical material mimicry (leather, metal, glass).
   ========================================================================== */

const bgMetal = "bg-gradient-to-b from-[#e5e5e5] via-[#cfcfcf] to-[#b5b5b5]";
const insetMetal = "bg-gradient-to-t from-[#c5c5c5] via-[#dcdcdc] to-[#eeeeee]";
const borderMetal = "border border-t-white/80 border-b-black/40 border-x-white/40";
const textEngraved = "text-gray-800 drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]";
const textEmbossed = "text-gray-200 drop-shadow-[0_-1px_1px_rgba(0,0,0,0.8)]";

const tokens = {
  bg: bgMetal,
  glass: "bg-gradient-to-b from-white/40 to-white/10 border border-white/50 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)]",
  leather: "bg-[#2c1f19] bg-[url('https://www.transparenttextures.com/patterns/leather.png')]",
  wood: "bg-[#9a6a45] bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]",
  
  shadow: "shadow-[0_6px_10px_rgba(0,0,0,0.3),0_2px_4px_rgba(0,0,0,0.2)]",
  shadowHover: "hover:shadow-[0_8px_15px_rgba(0,0,0,0.4),0_3px_5px_rgba(0,0,0,0.2)] hover:-translate-y-[1px]",
  shadowPressed: "active:shadow-[inset_0_4px_8px_rgba(0,0,0,0.5),0_1px_1px_rgba(255,255,255,0.8)] active:translate-y-[2px]",
  
  btn: `relative overflow-hidden font-bold rounded-xl tracking-wide transition-all duration-150 ${bgMetal} ${borderMetal} ${textEngraved}`,
  panel: `${bgMetal} border-[2px] border-t-white/80 border-l-white/60 border-b-black/50 border-r-black/30 rounded-2xl shadow-[0_15px_30px_rgba(0,0,0,0.4),inset_0_2px_5px_rgba(255,255,255,0.6)]`,
  well: `bg-gradient-to-b from-[#b0b0b0] to-[#e0e0e0] shadow-[inset_0_3px_8px_rgba(0,0,0,0.5),0_1px_1px_rgba(255,255,255,0.9)] rounded-xl border border-b-white/80 border-t-black/40`,
  
  focus: 'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-sky-400 focus-visible:ring-offset-2',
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

export const SkeuoBtn = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary', size = 'md', isLoading, className, children, disabled, ...props
}, ref) => {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base',
    icon: 'p-3'
  };

  const isInteractive = !disabled && !isLoading;
  const { onAnimationStart, onDrag, onDragStart, onDragEnd, ...restProps } = props as any;

  // Variants
  let vClass = "";
  if (variant === 'primary') {
    vClass = "bg-gradient-to-b from-sky-400 via-blue-500 to-blue-700 text-white drop-shadow-[0_-1px_1px_rgba(0,0,0,0.6)] border-t-sky-300 border-b-[#0b2b4a]";
  } else if (variant === 'danger') {
    vClass = "bg-gradient-to-b from-red-400 via-red-600 to-red-800 text-white drop-shadow-[0_-1px_1px_rgba(0,0,0,0.8)] border-t-red-300 border-b-[#3e0a0a]";
  } else if (variant === 'ghost') {
    vClass = "bg-transparent shadow-none border-transparent active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]";
  }

  return (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      aria-disabled={disabled || isLoading}
      className={cn(
        tokens.btn, tokens.focus, sizeClasses[size], vClass,
        isInteractive && variant !== 'ghost' && tokens.shadow,
        isInteractive && variant !== 'ghost' && tokens.shadowHover,
        isInteractive && variant !== 'ghost' && tokens.shadowPressed,
        
        disabled && 'opacity-60 cursor-not-allowed grayscale shadow-none hover:-translate-y-0 active:translate-y-0 active:shadow-none',
        className
      )}
      {...restProps}
    >
      <div className={cn("absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent pointer-events-none rounded-t-[10px]", variant === 'ghost' && "hidden")} />
      <span className="relative z-10 flex items-center justify-center gap-2">
        {isLoading ? <div className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" /> : children}
      </span>
    </button>
  );
});
SkeuoBtn.displayName = 'SkeuoBtn';


export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const SkeuoInput = forwardRef<HTMLInputElement, InputProps>(({
  error, leftIcon, rightIcon, className, disabled, ...props
}, ref) => {
  return (
    <div className="w-full flex flex-col gap-1.5 text-left relative">
      <div className={cn(tokens.well, "relative flex items-center transition-colors group", error ? "ring-2 ring-red-500" : "focus-within:ring-[3px] ring-sky-400 bg-white")}>
        {leftIcon && <div className={cn("pl-4 pr-2 z-10 drop-shadow-[0_1px_1px_rgba(255,255,255,0.7)]", disabled ? "text-gray-400" : "text-gray-600")}>{leftIcon}</div>}
        <input
          ref={ref}
          disabled={disabled}
          className={cn(
            'w-full py-3 bg-transparent text-gray-800 outline-none font-bold shadow-none',
            'placeholder:text-gray-500 placeholder:drop-shadow-[0_1px_1px_rgba(255,255,255,0.6)]',
            leftIcon ? "pl-0" : "pl-4", rightIcon && 'pr-10',
            disabled && 'opacity-60 cursor-not-allowed',
            className
          )}
          {...props}
        />
        {rightIcon && <div className="absolute right-4 text-gray-600">{rightIcon}</div>}
      </div>
      <AnimatePresence>
        {error && (
           <motion.span initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="text-xs text-red-600 font-bold drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)] ml-2">
              {error}
           </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
});
SkeuoInput.displayName = 'SkeuoInput';

// Background wrapper for showcasing
const Textures = {
  wood: "bg-[#8b5a2b] bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] border-[#5c3a21] border-[4px] shadow-inner",
  linen: "bg-[#e8e4d9] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] shadow-inner",
  metal: "bg-gradient-to-br from-[#ececec] to-[#999999] shadow-inner"
};

const SkeuoWrapper = ({ children, className, bg = 'linen' }: { children: React.ReactNode, className?: string, bg?: keyof typeof Textures }) => (
  <div className={cn("p-10 w-full flex items-center justify-center rounded-[20px] relative overflow-hidden", Textures[bg], className)}>
     <div className="absolute inset-0 shadow-[inset_0_6px_16px_rgba(0,0,0,0.6)] pointer-events-none" />
     <div className="relative z-10 w-full flex justify-center items-center gap-6 flex-wrap">
       {children}
     </div>
  </div>
);

// ============================================================================
// 2. SHOWCASE EXPORTS
// ============================================================================

export function SkeuoPrimaryButton() {
  const [loading, setLoading] = useState(false);
  return (
    <SkeuoWrapper bg="wood">
      <SkeuoBtn>Push Control</SkeuoBtn>
      <SkeuoBtn variant="primary" isLoading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}>Engage Glass</SkeuoBtn>
      <SkeuoBtn variant="danger" disabled>Disarmed</SkeuoBtn>
    </SkeuoWrapper>
  );
}

export function SkeuoSecondaryButton() {
  return (
    <SkeuoWrapper bg="linen">
      <SkeuoBtn variant="secondary">Silver Bevel</SkeuoBtn>
      <SkeuoBtn variant="secondary" className="gap-2 text-stone-700">
        <Settings size={18} /> Mechanical
      </SkeuoBtn>
    </SkeuoWrapper>
  );
}

export function SkeuoIconButton() {
  const [liked, setLiked] = useState(false);
  return (
    <SkeuoWrapper bg="metal">
      <SkeuoBtn size="icon" aria-label="Like" onClick={() => setLiked(!liked)} className={liked ? "active" : ""}>
        <Heart size={20} className={cn("drop-shadow-sm transition-colors", liked ? 'fill-red-500 text-red-600' : 'text-gray-600')} />
      </SkeuoBtn>
      <SkeuoBtn size="icon" aria-label="Bookmark"><Bookmark size={20} className="text-gray-600 drop-shadow-sm"/></SkeuoBtn>
      <SkeuoBtn size="icon" aria-label="Camera"><Camera size={20} className="text-gray-600 drop-shadow-sm"/></SkeuoBtn>
    </SkeuoWrapper>
  );
}

export function SkeuoCard() {
  return (
    <SkeuoWrapper bg="linen">
      <div className={cn(tokens.panel, "max-w-sm flex flex-col p-2 relative overflow-hidden bg-white/50 backdrop-blur pb-6")}>
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/60 to-transparent z-10 pointer-events-none" />
        <div className="w-full h-40 rounded-xl bg-[url('https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&w=600&q=80')] bg-cover border-[3px] border-white shadow-[0_4px_10px_rgba(0,0,0,0.5),inset_0_2px_4px_rgba(0,0,0,0.4)] mb-4 relative overflow-hidden">
           {/* Glass glare over image */}
           <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
        <div className="px-4">
           <h3 className={cn("text-xl font-bold tracking-tight mb-2", textEngraved)}>Classic Lens 50mm</h3>
           <p className="text-gray-600 font-medium text-sm drop-shadow-[0_1px_0_rgba(255,255,255,0.8)] leading-relaxed">
             Skeuomorphism uses optical analogs of real-world materials like glass glares, drop shadows, inner wells, and leather grain to simulate tangible objects.
           </p>
        </div>
      </div>
    </SkeuoWrapper>
  );
}

export function SkeuoProductCard() {
  const [added, setAdded] = useState(false);
  return (
    <SkeuoWrapper bg="wood">
      <div className={cn("p-6 max-w-[280px] rounded-2xl flex flex-col shadow-[0_20px_40px_rgba(0,0,0,0.6)] relative overflow-hidden", tokens.bg, borderMetal)}>
        <div className="absolute top-0 right-0 w-16 h-16 bg-white/20 -skew-x-12 translate-x-4 mix-blend-overlay pointer-events-none" />
        <div className={cn("w-full aspect-square rounded-full flex items-center justify-center mb-6 relative", tokens.well)}>
           <div className="absolute inset-2 rounded-full border border-black/20" />
           <span className="text-6xl drop-shadow-[0_8px_8px_rgba(0,0,0,0.4)]">🧭</span>
        </div>
        <div className="text-center">
           <h3 className={cn("text-lg font-bold mb-1", textEngraved)}>Brass Compass</h3>
           <span className="text-gray-600 font-bold block mb-6 drop-shadow-[0_1px_0_white]">$140</span>
           <SkeuoBtn 
             variant={added ? 'ghost' : 'primary'} 
             className="w-full"
             onClick={() => setAdded(!added)}
           >
             {added ? 'In Satchel' : 'Add to Satchel'}
           </SkeuoBtn>
        </div>
      </div>
    </SkeuoWrapper>
  );
}

export function SkeuoProfileCard() {
  return (
    <SkeuoWrapper bg="metal">
      <div className={cn("max-w-xs p-6 flex flex-col items-center bg-[#3a3a3c] rounded-[24px] border-[4px] border-[#222] shadow-[0_10px_20px_rgba(0,0,0,0.7),inset_0_2px_4px_rgba(255,255,255,0.1)] relative bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]")}>
        <div className="w-24 h-24 rounded-full border-4 border-gray-400 bg-[#e0e0e0] shadow-[0_5px_10px_rgba(0,0,0,0.8),inset_0_5px_10px_rgba(0,0,0,0.5)] mb-4 flex items-center justify-center relative overflow-hidden">
           <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-white/60 to-transparent z-10" />
           <User size={40} className="text-gray-500 z-0 drop-shadow-md" />
        </div>
        <h3 className="text-xl font-bold text-gray-200 drop-shadow-[0_-1px_2px_rgba(0,0,0,1)]">Agent 47</h3>
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent my-4" />
        <div className="flex gap-4 w-full">
           <SkeuoBtn variant="primary" className="flex-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"><Mail size={16}/></SkeuoBtn>
           <SkeuoBtn className="flex-1 bg-gradient-to-b from-[#4caf50] to-[#2e7d32] text-white">Call</SkeuoBtn>
        </div>
      </div>
    </SkeuoWrapper>
  );
}

export function SkeuoTextInput() {
  const [val, setVal] = useState('');
  return (
    <SkeuoWrapper>
      <div className="w-full max-w-sm space-y-6">
        <div className="flex flex-col gap-2">
           <label className={cn("font-bold text-sm", textEngraved)}>Username</label>
           <SkeuoInput value={val} onChange={e=>setVal(e.target.value)} leftIcon={<User size={18}/>} />
        </div>
      </div>
    </SkeuoWrapper>
  );
}

export function SkeuoPasswordInput() {
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState('');
  return (
    <SkeuoWrapper>
      <div className="w-full max-w-sm flex flex-col gap-2">
        <label className={cn("font-bold text-sm", textEngraved)}>Passcode</label>
        <SkeuoInput 
          type={show ? 'text' : 'password'} value={pw} onChange={e=>setPw(e.target.value)}
          rightIcon={<button onClick={() => setShow(!show)} className="hover:text-black hover:drop-shadow-md transition-all">{show ? <EyeOff size={18}/> : <Eye size={18}/>}</button>}
        />
      </div>
    </SkeuoWrapper>
  );
}

export function SkeuoSearchInput() {
  const [q, setQ] = useState('');
  return (
    <SkeuoWrapper bg="wood">
      <div className="w-full max-w-sm">
        <SkeuoInput 
           value={q} onChange={e=>setQ(e.target.value)}
           leftIcon={<Search size={18}/>}
           placeholder="Search records..."
           className="rounded-full"
        />
      </div>
    </SkeuoWrapper>
  );
}

export function SkeuoDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('Leather Bound');
  const opts = ['Leather Bound', 'Brass Trim', 'Silver Bevel'];
  
  return (
    <SkeuoWrapper>
      <div className="relative max-w-[240px] w-full z-10">
        <button
          onClick={() => setOpen(!open)}
          className={cn('w-full flex items-center justify-between px-5 py-3', tokens.btn, tokens.shadow)}
        >
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent pointer-events-none rounded-t-[10px]" />
          <span className="relative z-10">{selected}</span>
          <ChevronDown size={18} className={cn('relative z-10 transition-transform drop-shadow-[0_1px_1px_white]', open && 'rotate-180')} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className={cn("absolute top-full left-0 right-0 mt-2 rounded-[14px] overflow-hidden p-1 z-50", tokens.bg, tokens.shadow, borderMetal, "shadow-[0_15px_30px_rgba(0,0,0,0.6)]")}
            >
              <ul className={cn("rounded-[10px] overflow-hidden", tokens.well, "bg-white/50 backdrop-blur")}>
                {opts.map((opt, i) => (
                  <li key={opt} className={cn("border-b border-black/10 last:border-0")}>
                    <button
                      onClick={() => { setSelected(opt); setOpen(false); }}
                      className={cn(
                        'w-full text-left px-5 py-3 text-sm font-bold transition-all shadow-none border-none outline-none focus:bg-sky-400 focus:text-white',
                        selected === opt ? 'bg-sky-500 text-white shadow-inner drop-shadow-[0_-1px_1px_rgba(0,0,0,0.4)]' : 'text-gray-800 drop-shadow-[0_1px_1px_white] hover:bg-white/40'
                      )}
                    >
                      {opt}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SkeuoWrapper>
  );
}

export function SkeuoCheckbox() {
  const [on, setOn] = useState(false);
  return (
    <SkeuoWrapper bg="wood">
      <label className="flex items-center gap-4 cursor-pointer group bg-gradient-to-b from-gray-100 to-gray-300 p-3 pr-6 rounded-xl border border-white/50 shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
        <div className={cn('relative w-8 h-8 rounded-md flex items-center justify-center transition-all', tokens.well)}>
          <input type="checkbox" className="sr-only peer" checked={on} onChange={e => setOn(e.target.checked)} />
          <div className="absolute inset-0 rounded-md peer-focus-visible:ring-[3px] ring-sky-400 pointer-events-none" />
          <AnimatePresence>
             {on && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="text-gray-800 drop-shadow-[0px_2px_0px_rgba(255,255,255,1)]"><Check strokeWidth={4} size={20} /></motion.div>}
          </AnimatePresence>
        </div>
        <span className={cn("font-bold text-[15px]", textEngraved)}>Sync Gear</span>
      </label>
    </SkeuoWrapper>
  );
}

export function SkeuoRadioButton() {
  const [val, setVal] = useState('AM');
  return (
    <SkeuoWrapper bg="linen" className="flex-col gap-4">
      <div className={cn("p-4 rounded-2xl flex flex-col gap-4 border-[3px] border-gray-300/50 shadow-[inset_0_4px_10px_rgba(0,0,0,0.1)]", "bg-white/60 backdrop-blur")}>
        {['AM', 'FM'].map(opt => (
          <label key={opt} className={"flex items-center gap-4 cursor-pointer group"}>
             <div className={cn('relative w-8 h-8 rounded-full flex items-center justify-center', tokens.well, "shadow-[inset_0_4px_8px_rgba(0,0,0,0.7),0_1px_2px_rgba(255,255,255,0.9)]")}>
               <input type="radio" value={opt} checked={val === opt} onChange={() => setVal(opt)} className="sr-only peer" />
               <div className="absolute inset-0 rounded-full peer-focus-visible:ring-[3px] ring-sky-400 pointer-events-none" />
               <AnimatePresence>
                  {val === opt && <motion.div initial={{scale:0}} animate={{scale:1}} exit={{scale:0}} className="w-4 h-4 rounded-full bg-gradient-to-b from-red-400 to-red-700 shadow-[0_2px_4px_rgba(0,0,0,0.8),inset_0_1px_2px_rgba(255,255,255,0.6)] border border-red-900" />}
               </AnimatePresence>
             </div>
             <span className={cn('font-bold', textEngraved)}>{opt} Radio</span>
          </label>
        ))}
      </div>
    </SkeuoWrapper>
  );
}

export function SkeuoToggleSwitch() {
  const [on, setOn] = useState(false);
  return (
    <SkeuoWrapper bg="metal">
      <label className="flex items-center gap-6 cursor-pointer">
        <span className={cn('font-bold text-lg', textEngraved)}>Power</span>
        <button
          role="switch"
          aria-checked={on}
          onClick={() => setOn(!on)}
          className={cn('relative w-20 h-10 rounded-full transition-all duration-300 border border-t-black/60 border-b-white/80', tokens.focus, on ? "bg-gradient-to-r from-green-600 to-green-500 shadow-[inset_0_3px_8px_rgba(0,0,0,0.6)]" : "bg-gradient-to-r from-red-600 to-red-500 shadow-[inset_0_3px_8px_rgba(0,0,0,0.6)]")}
        >
          <motion.div
            animate={{ x: on ? 40 : 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className={cn("absolute top-[3px] left-[3px] w-[32px] h-[32px] rounded-full flex items-center justify-center border", tokens.bg, "shadow-[0_2px_6px_rgba(0,0,0,0.7),inset_0_1px_2px_rgba(255,255,255,0.8)] border-gray-400 border-t-white")}
          >
             {/* Ribbed texture on the switch */}
             <div className="w-[12px] h-full flex justify-between items-center px-1">
                <div className="w-px h-1/2 bg-gray-500 shadow-[1px_0_0_rgba(255,255,255,0.6)]" />
                <div className="w-px h-1/2 bg-gray-500 shadow-[1px_0_0_rgba(255,255,255,0.6)]" />
             </div>
          </motion.div>
        </button>
      </label>
    </SkeuoWrapper>
  );
}

export function SkeuoSlider() {
  const [val, setVal] = useState(50);
  return (
    <SkeuoWrapper bg="wood" className="flex-col pb-12">
      <div className={cn("w-full max-w-sm h-6 rounded-full relative border", tokens.well, "border-black/50 overflow-hidden")}>
        {/* Track groove */}
        <div className="absolute inset-0 bg-black/40 rounded-full shadow-[inset_0_5px_10px_rgba(0,0,0,0.8)]" />
        <motion.div className="absolute top-0 left-0 bottom-0 bg-gradient-to-b from-sky-400 to-blue-600 shadow-[inset_0_2px_4px_rgba(255,255,255,0.4)] border-r border-[#082a4d]" style={{ width: `${val}%` }} />
        <input 
          type="range" min="0" max="100" value={val} onChange={e => setVal(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        <motion.div 
          animate={{ x: `calc(${val}% - 16px)` }}
          className={cn("absolute top-1/2 -translate-y-1/2 w-8 h-8 rounded-full z-20 pointer-events-none flex items-center justify-center border", tokens.bg, "border-gray-400 border-t-white shadow-[0_4px_8px_rgba(0,0,0,0.6),inset_0_2px_2px_rgba(255,255,255,0.8)]")}
        >
           <div className="w-3 h-3 rounded-full bg-gradient-to-b from-[#666] to-[#aaa] shadow-[inset_0_1px_2px_rgba(0,0,0,0.6)]" />
        </motion.div>
      </div>
    </SkeuoWrapper>
  );
}

export function SkeuoModal() {
  const [open, setOpen] = useState(false);
  return (
    <SkeuoWrapper>
      <SkeuoBtn onClick={() => setOpen(true)}>Open Briefcase</SkeuoBtn>
      <AnimatePresence>
        {open && (
           <motion.div
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
             className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
           >
             <motion.div
               role="dialog" aria-modal="true"
               initial={{ scale: 0.95, opacity: 0, y: 30, rotateX: 20 }} 
               animate={{ scale: 1, opacity: 1, y: 0, rotateX: 0 }} 
               exit={{ scale: 0.95, opacity: 0, y: 30, rotateX: 20 }}
               transition={{ type: 'spring', damping: 20, stiffness: 200 }}
               className={cn("w-full max-w-sm rounded-[24px] p-2", tokens.bg, "shadow-[0_30px_60px_rgba(0,0,0,0.7),inset_0_2px_4px_rgba(255,255,255,0.6)] border border-[#666] border-t-white/80")}
               style={{ perspective: 1000 }}
             >
                 <div className="absolute top-0 inset-x-0 h-1/4 bg-gradient-to-b from-white/30 to-transparent rounded-t-[20px] pointer-events-none" />
                 <div className={cn("bg-white/80 rounded-[16px] p-6 backdrop-blur shadow-[inset_0_4px_10px_rgba(0,0,0,0.2)] border border-[#aaa]")}>
                    <div className="flex justify-between items-center mb-6">
                       <h2 className={cn("text-2xl font-bold tracking-tighter", textEngraved)}>Classified</h2>
                       <SkeuoBtn size="icon" onClick={() => setOpen(false)} className="w-8 h-8 !p-0"><X size={16} /></SkeuoBtn>
                    </div>
                    <div className={cn("p-4 rounded-xl mb-8 bg-[#ffffec] shadow-inner border border-[#d2c99f] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]")}>
                       <p className="text-gray-800 text-sm font-medium leading-relaxed font-serif italic">
                         "The documents contain realistic leather patterns, stitched borders, and lighting mimicking overhead lamps."
                       </p>
                    </div>
                    <div className="flex gap-4">
                       <SkeuoBtn className="flex-1" onClick={() => setOpen(false)}>Accept</SkeuoBtn>
                    </div>
                 </div>
             </motion.div>
           </motion.div>
        )}
      </AnimatePresence>
    </SkeuoWrapper>
  );
}

export function SkeuoDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <SkeuoWrapper bg="wood">
      <SkeuoBtn onClick={() => setOpen(true)} className="gap-2"><Settings size={18}/> Tools</SkeuoBtn>
      <AnimatePresence>
        {open && (
           <>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="fixed inset-0 z-40 bg-black/80" onClick={() => setOpen(false)} />
             <motion.div role="dialog" aria-modal="true" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
               className={cn("fixed top-0 left-0 bottom-0 w-[300px] z-50 flex flex-col border-r-[4px] border-[#333] shadow-[30px_0_60px_rgba(0,0,0,0.8)] px-2", tokens.bg)}
             >
               <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-white/30 to-transparent pointer-events-none" />
               <div className="flex justify-between items-center mb-6 mt-8 px-4 relative z-10">
                  <span className={cn("text-2xl font-bold tracking-tight", textEngraved)}>Toolbox</span>
                  <SkeuoBtn size="icon" onClick={() => setOpen(false)} className="w-10 h-10"><X size={18} /></SkeuoBtn>
               </div>
               <div className="flex-1 flex flex-col gap-2 p-2 relative z-10 overflow-y-auto">
                 {['Wrenches', 'Hammers', 'Gauges', 'Blueprints'].map((link, i) => (
                   <button key={i} className={cn("w-full text-left px-6 py-4 rounded-xl font-bold outline-none", tokens.btn, "hover:bg-gradient-to-b hover:from-white/10 hover:to-white/0 shadow-md active:shadow-inner active:bg-[#ccc]")}>
                     <span className={cn(textEngraved, "drop-shadow-none")}>{link}</span>
                   </button>
                 ))}
               </div>
             </motion.div>
           </>
        )}
      </AnimatePresence>
    </SkeuoWrapper>
  );
}

export function SkeuoToast() {
  const [toasts, setToasts] = useState<{id:number; msg:string}[]>([]);
  return (
    <SkeuoWrapper>
      <SkeuoBtn variant="primary" onClick={() => setToasts(p => [...p, { id: Date.now(), msg: 'Film Loaded' }])}>Load Film</SkeuoBtn>
      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4 pointer-events-none perspective-[1000px]">
         <AnimatePresence>
            {toasts.map(t => (
               <motion.div key={t.id} layout initial={{ opacity: 0, y: 50, rotateX: -30 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ type: 'spring', damping: 20 }}
                 className={cn("px-2 py-2 rounded-xl pointer-events-auto min-w-[250px]", tokens.bg, "border border-t-white/80 border-b-black/50 shadow-[0_10px_20px_rgba(0,0,0,0.6)]")}
               >
                 <div className="bg-[#222] border-2 border-[#111] rounded-lg p-4 flex items-center justify-between bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')] shadow-inner">
                   <span className="flex items-center gap-3 text-red-500 font-bold drop-shadow-[0_0_5px_red] tracking-wider uppercase font-mono text-sm">
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_red]" />
                      {t.msg}
                   </span>
                   <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className="text-gray-500 hover:text-white transition-colors"><X size={16} /></button>
                 </div>
               </motion.div>
            ))}
         </AnimatePresence>
      </div>
    </SkeuoWrapper>
  );
}

export function SkeuoTooltip() {
  const [hover, setHover] = useState(false);
  return (
    <SkeuoWrapper bg="linen">
      <div className="relative inline-flex">
        <button onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)} aria-describedby="s-tt" className={cn("p-4 flex items-center gap-2", tokens.btn, tokens.shadow)}>
           <Compass size={20} className="drop-shadow-[0_1px_1px_white]" /> <span className={textEngraved}>Hover Gauge</span>
        </button>
        <AnimatePresence>
           {hover && (
              <motion.div id="s-tt" role="tooltip" initial={{ opacity: 0, y: 10, rotateX: 30 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.2 }}
                className={cn("absolute bottom-full mb-4 left-1/2 -translate-x-1/2 px-4 py-2 text-xs font-bold z-50 whitespace-nowrap pointer-events-none rounded-lg", "bg-[#ffe] border-[2px] border-[#d4c89f] text-[#5c4a21] shadow-[0_10px_20px_rgba(0,0,0,0.5)]")}
              >
                North-East Bearing
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-[#d4c89f]" />
              </motion.div>
           )}
        </AnimatePresence>
      </div>
    </SkeuoWrapper>
  );
}

export function SkeuoBadge() {
  return (
    <SkeuoWrapper bg="metal" className="gap-6">
      <span className={cn("px-4 py-1.5 text-xs font-bold bg-gradient-to-b from-red-500 to-red-800 text-white rounded-full border border-t-red-300 border-b-red-900 shadow-[0_4px_6px_rgba(0,0,0,0.5),inset_0_1px_2px_rgba(255,255,255,0.6)]", textEmbossed)}>Urgent</span>
      <span className={cn("px-4 py-1.5 text-xs font-bold rounded-full", tokens.bg, borderMetal, "shadow-[0_2px_4px_rgba(0,0,0,0.4)]", textEngraved)}>Standard</span>
    </SkeuoWrapper>
  );
}

export function SkeuoAvatar() {
  return (
    <SkeuoWrapper bg="wood" className="gap-8">
       {[ {img:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'}, {bg:'bg-gradient-to-b from-sky-400 to-blue-600 border border-t-sky-300 text-white font-bold drop-shadow-[0_-1px_1px_black]', i:'JD'} ].map((u, i) => (
         <div key={i} className={cn("w-16 h-16 rounded-full shadow-[0_8px_16px_rgba(0,0,0,0.6)] border-[3px] border-[#e0e0e0] flex items-center justify-center text-lg relative overflow-hidden bg-[#ccc]", u.bg)}>
            {u.img ? <img src={u.img} alt="" className="w-full h-full object-cover" /> : u.i}
            {/* Glass glare */}
            <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-white/50 to-transparent pointer-events-none rounded-t-full" />
            <div className="absolute inset-0 shadow-[inset_0_2px_6px_rgba(0,0,0,0.6)] rounded-full pointer-events-none" />
         </div>
       ))}
    </SkeuoWrapper>
  );
}

export function SkeuoNavbar() {
  return (
    <SkeuoWrapper bg="metal" className="p-4">
      <nav className={cn("w-full px-6 py-4 flex flex-col md:flex-row items-center justify-between rounded-[20px] gap-4", "bg-[#333] border-[4px] border-[#555] shadow-[0_20px_40px_rgba(0,0,0,0.8),inset_0_2px_4px_rgba(255,255,255,0.2)] bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')]")}>
         <div className="flex items-center gap-4">
            <div className={cn("w-10 h-10 rounded-full flex items-center justify-center text-red-500 bg-black shadow-inner border border-white/10")}>
               <Star size={20} className="drop-shadow-[0_0_8px_red]"/>
            </div>
            <span className="text-xl font-bold tracking-widest text-[#eee] drop-shadow-[0_-1px_2px_black] uppercase">Studio</span>
         </div>
         <div className="flex gap-4 md:gap-8 justify-center">
            {['Dial', 'Switches', 'Gauges'].map(l => <a href="#" key={l} className={cn(tokens.focus, "text-sm font-bold text-gray-400 hover:text-white transition-colors px-2 py-2 drop-shadow-[0_-1px_1px_black]")}>{l}</a>)}
         </div>
         <SkeuoBtn size="sm" variant="primary" className="hidden md:flex shadow-[0_4px_8px_rgba(0,0,0,0.8)]">Power On</SkeuoBtn>
      </nav>
    </SkeuoWrapper>
  );
}

export function SkeuoTabs() {
  const [act, setAct] = useState(0);
  const tabs = ['AM Band', 'FM Band', 'Shortwave'];
  return (
    <SkeuoWrapper bg="wood" className="flex-col">
       <div className={cn("flex p-2 rounded-2xl mb-8 w-full max-w-md shadow-[0_10px_20px_rgba(0,0,0,0.5)] border-[2px] border-black/40 bg-[#1a1a1a]")} role="tablist">
          {tabs.map((t, i) => (
             <button key={t} role="tab" aria-selected={act===i} onClick={()=>setAct(i)} 
               className={cn("flex-1 py-3 text-sm font-bold transition-all relative rounded-xl z-10 outline-none shadow-none border-none", 
                 act===i ? `${tokens.bg} ${borderMetal} border text-gray-800 drop-shadow-[0_1px_0_white]` : "text-gray-400 hover:text-white drop-shadow-[0_-1px_0_black]"
               )}
             >
                {act === i && <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent pointer-events-none rounded-t-[10px]" />}
                {t}
             </button>
          ))}
       </div>
       <div className={cn("w-full max-w-md p-6 rounded-[24px]", tokens.bg, borderMetal, "shadow-[0_20px_40px_rgba(0,0,0,0.6)] relative overflow-hidden")}>
          <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/40 to-transparent" />
          <h4 className={cn("text-xl font-bold mb-4 relative z-10", textEngraved)}>{tabs[act]} Frequency</h4>
          <div className={cn("p-4 rounded-xl bg-[#c5e1a5] shadow-[inset_0_4px_10px_rgba(0,40,0,0.5)] border-[3px] border-[#444] font-mono text-[#2e7d32] font-bold text-lg relative z-10")}>
            88.5 MHz [ST]
          </div>
       </div>
    </SkeuoWrapper>
  );
}

export function SkeuoAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <SkeuoWrapper bg="linen">
      <div className={cn("w-full max-w-lg flex flex-col p-2 rounded-[20px] bg-[#9a6a45] bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] shadow-[0_15px_30px_rgba(0,0,0,0.5)] border-[3px] border-[#5c3a21]")}>
        {[1, 2, 3].map(i => (
          <div key={i} className="mb-2 last:mb-0">
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className={cn("w-full flex justify-between items-center px-6 py-4 text-left font-bold rounded-xl outline-none shadow-[0_5px_10px_rgba(0,0,0,0.4)]", tokens.bg, borderMetal, open===i? "shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] bg-gradient-to-t" : "hover:shadow-[0_8px_15px_rgba(0,0,0,0.5)]")}>
               <span className={cn(textEngraved)}>Leather Bound File {i}</span>
               <div className={cn("p-1.5 rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] border border-white/50 bg-[#888]")}>
                 <ChevronDown className={cn("transition-transform duration-300 text-white drop-shadow-[0_-1px_1px_black]", open === i && "rotate-180")} size={16} />
               </div>
            </button>
            <AnimatePresence>
               {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                     <div className="mx-4 mb-2 p-6 bg-[#ffe] border border-[#d4c89f] rounded-b-xl shadow-inner bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]">
                        <p className="text-[#5c4a21] font-serif text-sm leading-relaxed font-medium">Physical realism builds trust and intuition through familiar analogies, giving weight to digital interfaces.</p>
                     </div>
                  </motion.div>
               )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </SkeuoWrapper>
  );
}

export function SkeuoProgressBar() {
  return (
    <SkeuoWrapper bg="metal" className="flex-col pb-12 gap-4">
      <div className="w-full max-w-sm flex justify-between items-end text-sm font-bold px-2">
         <span className={textEngraved}>Charging Battery</span>
         <span className="text-sky-600 drop-shadow-[0_1px_1px_white]">80%</span>
      </div>
      <div className={cn("w-full max-w-sm h-8 p-1.5 rounded-full bg-[#333] shadow-[inset_0_4px_8px_rgba(0,0,0,0.8),0_1px_1px_rgba(255,255,255,0.6)] border border-black")}>
         <motion.div initial={{ width: 0 }} animate={{ width: '80%' }} transition={{ duration: 1.5, ease: 'easeOut' }} className="h-full rounded-full bg-gradient-to-b from-green-400 via-green-500 to-green-700 shadow-[0_2px_5px_rgba(0,255,0,0.5),inset_0_1px_2px_rgba(255,255,255,0.8)] border border-green-800 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay opacity-50" />
            <div className="absolute top-0 inset-x-0 h-1/2 bg-white/30" />
         </motion.div>
      </div>
    </SkeuoWrapper>
  );
}

export function SkeuoSkeletonLoader() {
  return (
    <SkeuoWrapper>
      <div className={cn("max-w-md w-full p-6 rounded-2xl flex flex-col gap-8 shadow-[0_15px_30px_rgba(0,0,0,0.5)] border-[4px] border-[#5c3a21] bg-[#4a2e1b] bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]")}>
         <div className="flex items-center gap-6">
            <div className={cn("w-16 h-16 rounded-full bg-[#666] animate-pulse shadow-[inset_0_5px_10px_rgba(0,0,0,0.8)] border-[2px] border-[#333]")} />
            <div className="flex-1 flex flex-col gap-4">
               <div className={cn("w-full h-4 rounded-full bg-[#666] animate-pulse shadow-[inset_0_2px_5px_rgba(0,0,0,0.8)] border border-[#333]")} />
               <div className={cn("w-1/2 h-3 rounded-full bg-[#555] animate-pulse shadow-[inset_0_2px_5px_rgba(0,0,0,0.8)] border border-[#333]")} />
            </div>
         </div>
         <div className={cn("w-full h-32 rounded-xl bg-[#555] animate-pulse shadow-[inset_0_5px_15px_rgba(0,0,0,0.8)] border-[2px] border-[#333]")} />
      </div>
    </SkeuoWrapper>
  );
}

export function SkeuoBreadcrumb() {
  return (
    <SkeuoWrapper bg="linen">
      <nav aria-label="Breadcrumb" className={cn("px-6 py-3 rounded-[16px] inline-block shadow-[0_8px_16px_rgba(0,0,0,0.3)]", tokens.bg, borderMetal)}>
        <ol className="flex items-center gap-3 text-sm font-bold">
          <li><a href="#" className={cn("px-3 py-1.5 rounded-lg hover:shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] transition-all", textEngraved)}>Library</a></li>
          <li className="text-gray-500 drop-shadow-[0_1px_1px_white]"><ChevronRight size={14}/></li>
          <li><a href="#" className={cn("px-3 py-1.5 rounded-lg hover:shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] transition-all", textEngraved)}>Shelves</a></li>
          <li className="text-gray-500 drop-shadow-[0_1px_1px_white]"><ChevronRight size={14}/></li>
          <li aria-current="page" className={cn("px-4 py-1.5 rounded-lg bg-[#b5b5b5] shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] text-[#111] drop-shadow-[0_1px_0_rgba(255,255,255,0.4)] border border-t-black/30 border-b-white/80")}>Blueprint</li>
        </ol>
      </nav>
    </SkeuoWrapper>
  );
}

export function SkeuoPagination() {
  const [p, setP] = useState(2);
  return (
    <SkeuoWrapper bg="metal">
      <nav className={cn("flex items-center gap-2 p-2 rounded-[16px] bg-[#222] shadow-[inset_0_5px_10px_rgba(0,0,0,0.8),0_1px_2px_rgba(255,255,255,0.7)] border-[2px] border-[#111]")}>
        <SkeuoBtn size="icon" disabled={p===1} onClick={()=>setP(p-1)} className="w-12 h-12 flex items-center justify-center rounded-xl p-0"><ChevronLeft size={20} className="drop-shadow-[0_1px_1px_white] text-gray-800"/></SkeuoBtn>
        {[1,2,3].map(n => (
           <button key={n} onClick={()=>setP(n)} className={cn("w-12 h-12 flex items-center justify-center text-[15px] font-bold rounded-xl transition-all shadow-[0_4px_6px_rgba(0,0,0,0.5)] border border-t-white/80 border-b-black/50 outline-none", p===n ? "bg-gradient-to-b from-sky-400 to-blue-600 text-white drop-shadow-[0_-1px_1px_black] border-t-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.5)]" : `${bgMetal} text-gray-800 drop-shadow-[0_1px_1px_white] hover:shadow-[0_6px_10px_rgba(0,0,0,0.6)] hover:-translate-y-px active:translate-y-px active:shadow-inner`)}>
              <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent rounded-t-[10px] pointer-events-none" />
              {n}
           </button>
        ))}
        <SkeuoBtn size="icon" disabled={p===3} onClick={()=>setP(p+1)} className="w-12 h-12 flex items-center justify-center rounded-xl p-0"><ChevronRight size={20} className="drop-shadow-[0_1px_1px_white] text-gray-800"/></SkeuoBtn>
      </nav>
    </SkeuoWrapper>
  );
}

export function SkeuoDataTable() {
  return (
    <SkeuoWrapper bg="linen">
      <div className={cn("w-full max-w-3xl rounded-[20px] p-3 bg-[#a27a51] shadow-[0_20px_40px_rgba(0,0,0,0.6)] border-[4px] border-[#6b4226] bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]")}>
        <div className={cn("rounded-xl overflow-hidden bg-[#ffe] border-[2px] border-[#8a6b4e] shadow-inner bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]")}>
          <table className="w-full text-left text-[14px] font-serif text-[#4a3620] font-medium border-collapse">
             <thead>
               <tr className="border-b-[2px] border-[#c4a98b] bg-[#e6d8b8]">
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Ledger Entry</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Date</th>
                  <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs text-right">Value</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-[#d4c5a7]">
               {[ {id:'Fountain Pen', d:'Oct 14', a:'$125.00'}, {id:'Leather Satchel', d:'Oct 12', a:'$340.00'}].map((row, i) => (
                 <tr key={i} className="hover:bg-[#f5ebd9] transition-colors">
                   <td className="px-6 py-4">{row.id}</td>
                   <td className="px-6 py-4">{row.d}</td>
                   <td className="px-6 py-4 text-right font-bold">{row.a}</td>
                 </tr>
               ))}
             </tbody>
          </table>
        </div>
      </div>
    </SkeuoWrapper>
  );
}

export function SkeuoColorPicker() {
  const [c, setC] = useState('#3b82f6');
  const cols = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6'];
  return (
    <SkeuoWrapper bg="wood">
      <div className={cn("p-4 rounded-[20px] flex gap-4", tokens.bg, borderMetal, "shadow-[0_15px_30px_rgba(0,0,0,0.6)]")}>
         {cols.map(hex => (
            <button key={hex} onClick={() => setC(hex)} className={cn("w-10 h-10 rounded-full transition-transform outline-none focus-visible:ring-[3px] ring-sky-400 p-1 border border-b-white border-t-black/50 shadow-[0_4px_6px_rgba(0,0,0,0.5)] bg-gradient-to-b from-[#ddd] to-[#eee]", c===hex ? "shadow-inner bg-gradient-to-t" : "hover:-translate-y-1")} aria-label="Select color">
               <div className="w-full h-full rounded-full shadow-[inset_0_3px_6px_rgba(0,0,0,0.6),0_1px_1px_rgba(255,255,255,0.8)] border border-black/30 relative overflow-hidden" style={{backgroundColor: hex}}>
                 <div className="absolute top-0 inset-x-0 h-1/2 bg-white/40 rounded-t-full" />
               </div>
            </button>
         ))}
      </div>
    </SkeuoWrapper>
  );
}

export function SkeuoDatePicker() {
  return (
    <SkeuoWrapper bg="linen">
      <div className={cn("w-full max-w-[340px] rounded-[24px] p-3 shadow-[0_20px_40px_rgba(0,0,0,0.7)] border-[3px] border-[#333] bg-[#222] bg-[url('https://www.transparenttextures.com/patterns/leather.png')]")}>
         <div className={cn("rounded-xl overflow-hidden", tokens.bg, borderMetal)}>
            <div className="bg-gradient-to-b from-red-600 to-red-800 text-white p-4 border-b border-[#3e0a0a] shadow-[0_2px_4px_rgba(0,0,0,0.5)] relative">
               <div className="absolute top-0 inset-x-0 h-1/2 bg-white/20 pointer-events-none" />
               <h3 className="font-bold text-xl drop-shadow-[0_-1px_1px_black] text-center w-full relative z-10">October 2026</h3>
            </div>
            <div className="p-4 bg-white/90">
               <div className="grid grid-cols-7 gap-1 mb-2 text-center text-xs font-bold text-gray-500 uppercase">
                  {['Su','Mo','Tu','We','Th','Fr','Sa'].map((d,i)=><div key={i}>{d}</div>)}
               </div>
               <div className="grid grid-cols-7 gap-1 text-center">
                  {Array.from({length:31}).map((_, i) => (
                     <button key={i} className={cn("w-8 h-8 mx-auto rounded-md flex items-center justify-center text-sm font-bold transition-all outline-none", i===14 ? "bg-gradient-to-b from-red-500 to-red-700 text-white shadow-[0_2px_4px_rgba(0,0,0,0.4)] border border-red-900 border-t-red-300 drop-shadow-[0_-1px_1px_black]" : "text-gray-800 hover:bg-[#ccc] shadow-[inset_0_1px_1px_white] hover:shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]")}>
                        {i===14 && <div className="absolute inset-x-0 top-0 h-1/2 bg-white/20 rounded-t-md pointer-events-none" />}
                        {i+1}
                     </button>
                  ))}
               </div>
            </div>
         </div>
      </div>
    </SkeuoWrapper>
  );
}

// ── Export Map ───────────────────────────────────────────────────────────
export const SkeuomorphismComponents = {
  'primary-button': { Component: SkeuoPrimaryButton, name: 'Primary Button' },
  'secondary-button': { Component: SkeuoSecondaryButton, name: 'Secondary Button' },
  'icon-button': { Component: SkeuoIconButton, name: 'Icon Button' },
  'card': { Component: SkeuoCard, name: 'Card' },
  'product-card': { Component: SkeuoProductCard, name: 'Product Card' },
  'profile-card': { Component: SkeuoProfileCard, name: 'Profile Card' },
  'text-input': { Component: SkeuoTextInput, name: 'Text Input' },
  'password-input': { Component: SkeuoPasswordInput, name: 'Password Input' },
  'search-input': { Component: SkeuoSearchInput, name: 'Search Input' },
  'dropdown': { Component: SkeuoDropdown, name: 'Dropdown / Select' },
  'checkbox': { Component: SkeuoCheckbox, name: 'Checkbox' },
  'radio-button': { Component: SkeuoRadioButton, name: 'Radio Button' },
  'toggle-switch': { Component: SkeuoToggleSwitch, name: 'Toggle Switch' },
  'slider': { Component: SkeuoSlider, name: 'Slider / Range' },
  'modal': { Component: SkeuoModal, name: 'Modal / Dialog' },
  'drawer': { Component: SkeuoDrawer, name: 'Drawer / Side Panel' },
  'toast': { Component: SkeuoToast, name: 'Toast / Notification' },
  'tooltip': { Component: SkeuoTooltip, name: 'Tooltip' },
  'badge': { Component: SkeuoBadge, name: 'Badge / Tag' },
  'avatar': { Component: SkeuoAvatar, name: 'Avatar' },
  'navbar': { Component: SkeuoNavbar, name: 'Navigation Bar' },
  'tabs': { Component: SkeuoTabs, name: 'Tabs' },
  'accordion': { Component: SkeuoAccordion, name: 'Accordion / FAQ' },
  'progress-bar': { Component: SkeuoProgressBar, name: 'Progress Bar' },
  'skeleton-loader': { Component: SkeuoSkeletonLoader, name: 'Skeleton Loader' },
  'breadcrumb': { Component: SkeuoBreadcrumb, name: 'Breadcrumb' },
  'pagination': { Component: SkeuoPagination, name: 'Pagination' },
  'data-table': { Component: SkeuoDataTable, name: 'Data Table' },
  'color-picker': { Component: SkeuoColorPicker, name: 'Color Picker' },
  'date-picker': { Component: SkeuoDatePicker, name: 'Date Picker / Calendar' },
};
