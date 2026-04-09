import React, { useState, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, ShoppingCart, Star, Search, Eye, EyeOff, X, ChevronDown,
  ChevronLeft, ChevronRight, Check, Share2, Bookmark, Bell, User,
  Mail, Menu, Sun, Moon, ArrowUpRight
} from 'lucide-react';

/* ==========================================================================
   NEUMORPHISM STYLE - PRODUCTION DEPLOYMENT
   A robust, strictly typed UI library for Neumorphism web applications.
   Focus: Soft extruded UI, inset/outset shadow manipulation, 
   monochromatic backgrounds, and physical button pressing realism.
   ========================================================================== */

const tokens = {
  // Base Neu color e.g. a soft warm gray/blue #e0e5ec
  bg: 'bg-[#e0e5ec]',
  text: 'text-slate-600',
  textActive: 'text-slate-800',
  // Extruded states (outset)
  neuOutset: 'shadow-[9px_9px_16px_rgba(163,177,198,0.6),-9px_-9px_16px_rgba(255,255,255,0.5)]',
  neuOutsetHover: 'hover:shadow-[12px_12px_20px_rgba(163,177,198,0.7),-12px_-12px_20px_rgba(255,255,255,0.6)] hover:-translate-y-0.5',
  // Pressed states (inset)
  neuInset: 'shadow-[inset_6px_6px_10px_rgba(163,177,198,0.7),inset_-6px_-6px_10px_rgba(255,255,255,0.6)]',
  neuInsetLight: 'shadow-[inset_3px_3px_6px_rgba(163,177,198,0.4),inset_-3px_-3px_6px_rgba(255,255,255,0.5)]',
  
  focus: 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#e0e5ec]',
  font: 'font-sans font-medium',
  transition: 'transition-all duration-300 ease-out',
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

// ============================================================================
// 1. PRIMITIVE COMPONENTS
// ============================================================================

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'ghost' | 'icon';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
}

export const NeuBtn = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary', size = 'md', isLoading, className, children, disabled, ...props
}, ref) => {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs rounded-xl',
    md: 'px-6 py-3 text-sm rounded-2xl',
    lg: 'px-8 py-4 text-base rounded-3xl',
    icon: 'p-3 rounded-full'
  };

  const isInteractive = !disabled && !isLoading;
  const { onAnimationStart, onDrag, onDragStart, onDragEnd, ...restProps } = props as any;

  return (
    <motion.button
      ref={ref}
      disabled={disabled || isLoading}
      aria-disabled={disabled || isLoading}
      whileTap={isInteractive ? { scale: 0.98 } : {}}
      className={cn(
        'relative overflow-hidden inline-flex items-center justify-center font-medium',
        tokens.bg, tokens.font, tokens.focus, sizeClasses[size],
        tokens.transition,
        isInteractive && tokens.neuOutset,
        isInteractive && tokens.neuOutsetHover,
        isInteractive && 'active:shadow-[inset_6px_6px_10px_rgba(163,177,198,0.7),inset_-6px_-6px_10px_rgba(255,255,255,0.6)] active:translate-y-0 text-slate-500 hover:text-slate-700',
        disabled && 'opacity-50 cursor-not-allowed text-slate-400 shadow-none border border-slate-300/30',
        
        // Variant specific coloring overlays
        variant === 'primary' && !disabled && 'text-blue-500 hover:text-blue-600',
        variant === 'danger' && !disabled && 'text-red-500 hover:text-red-600',
        variant === 'success' && !disabled && 'text-emerald-500 hover:text-emerald-600',
        className
      )}
      {...restProps}
    >
      {isLoading ? (
        <span className="flex items-center justify-center gap-2">
          <span className="w-4 h-4 rounded-full border-2 border-slate-400 border-t-transparent animate-spin" />
        </span>
      ) : children}
    </motion.button>
  );
});
NeuBtn.displayName = 'NeuBtn';


export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const NeuInput = forwardRef<HTMLInputElement, InputProps>(({
  error, leftIcon, rightIcon, className, disabled, ...props
}, ref) => {
  return (
    <div className="w-full flex flex-col gap-1.5 text-left">
      <div className="relative group">
        {leftIcon && <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">{leftIcon}</div>}
        <input
          ref={ref}
          disabled={disabled}
          aria-invalid={!!error}
          className={cn(
            'w-full px-5 py-3 rounded-2xl border-none outline-none text-slate-700',
            tokens.bg, tokens.font, tokens.transition, tokens.neuInset,
            'placeholder:text-slate-400',
            !disabled && 'focus:shadow-[inset_8px_8px_12px_rgba(163,177,198,0.8),inset_-8px_-8px_12px_rgba(255,255,255,0.8)]',
            error && 'text-red-600 shadow-[inset_6px_6px_10px_rgba(239,68,68,0.2),inset_-6px_-6px_10px_rgba(255,255,255,0.6)] focus:shadow-[inset_8px_8px_12px_rgba(239,68,68,0.3),inset_-8px_-8px_12px_rgba(255,255,255,0.8)]',
            leftIcon && 'pl-11', rightIcon && 'pr-11',
            disabled && 'opacity-60 cursor-not-allowed',
            className
          )}
          {...props}
        />
        {rightIcon && <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">{rightIcon}</div>}
      </div>
      <AnimatePresence>
        {error && (
           <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-5}} className="text-xs text-red-500 ml-2 font-medium">
              {error}
           </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
});
NeuInput.displayName = 'NeuInput';

export const NeuBox = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { 
  interactive?: boolean, padding?: 'none'|'sm'|'md'|'lg', inset?: boolean
}>(({ interactive, padding = 'lg', inset, className, children, ...props }, ref) => {
  const pList = { none:'', sm:'p-4', md:'p-6', lg:'p-8' };
  const { onAnimationStart, onDrag, onDragStart, onDragEnd, ...restProps } = props as any;
  
  return (
    <div
      ref={ref}
      tabIndex={interactive ? 0 : undefined}
      role={interactive ? 'button' : 'region'}
      className={cn(
        tokens.bg, tokens.text, tokens.font, 'rounded-3xl', pList[padding],
        inset ? tokens.neuInset : tokens.neuOutset,
        interactive && tokens.focus,
        interactive && !inset && tokens.neuOutsetHover,
        interactive && 'cursor-pointer transition-all duration-300',
        className
      )}
      {...restProps}
    >
      {children}
    </div>
  );
});
NeuBox.displayName = 'NeuBox';

// Wrapper for all Neu examples to enforce the required background color
const NeuWrapper = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={cn("p-8 rounded-[40px] bg-[#e0e5ec] w-full flex items-center justify-center", className)}>
     {children}
  </div>
);

// ============================================================================
// 2. SHOWCASE EXPORTS
// ============================================================================

export function NeuPrimaryButton() {
  const [loading, setLoading] = useState(false);
  return (
    <NeuWrapper className="flex-wrap gap-8">
      <NeuBtn>Press Me</NeuBtn>
      <NeuBtn 
        variant="danger" 
        isLoading={loading} 
        onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}
      >
        Erase Data
      </NeuBtn>
      <NeuBtn disabled>Disabled</NeuBtn>
    </NeuWrapper>
  );
}

export function NeuSecondaryButton() {
  return (
    <NeuWrapper className="flex-wrap gap-8">
      <NeuBtn variant="secondary">Alternative</NeuBtn>
      <NeuBtn variant="secondary" className="gap-2 text-slate-500">
        <Sun size={18} /> Light Mode
      </NeuBtn>
    </NeuWrapper>
  );
}

export function NeuIconButton() {
  const [liked, setLiked] = useState(false);
  return (
    <NeuWrapper className="flex-wrap gap-6">
      <NeuBtn size="icon" aria-label="Like" onClick={() => setLiked(!liked)} className={liked ? tokens.neuInset : ''}>
        <Heart size={20} className={cn("transition-colors", liked ? 'fill-red-400 text-red-500' : 'text-slate-400')} />
      </NeuBtn>
      <NeuBtn size="icon" aria-label="Bookmark"><Bookmark size={20} className="text-blue-500"/></NeuBtn>
      <NeuBtn size="icon" aria-label="Share"><Share2 size={20} className="text-emerald-500"/></NeuBtn>
    </NeuWrapper>
  );
}

export function NeuCard() {
  return (
    <NeuWrapper>
      <NeuBox interactive className="max-w-sm flex flex-col gap-6">
        <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-blue-500 mb-2", tokens.bg, tokens.neuOutset)}>
           <Star size={24} fill="currentColor" />
        </div>
        <div>
           <h3 className="text-xl font-bold text-slate-700 tracking-tight mb-2">Soft UI Principles</h3>
           <p className="text-slate-500 text-sm leading-relaxed font-normal">
             Neumorphism combines flat design and skeuomorphism. It utilizes matching background and element colors, creating elements that look extruded from the background using double shadow layers.
           </p>
        </div>
      </NeuBox>
    </NeuWrapper>
  );
}

export function NeuProductCard() {
  const [added, setAdded] = useState(false);
  return (
    <NeuWrapper>
      <NeuBox padding="md" className="overflow-hidden max-w-[280px] flex flex-col gap-6">
        <div className={cn("h-48 rounded-2xl flex items-center justify-center", tokens.bg, tokens.neuInset)}>
           <span className="text-6xl drop-shadow-md">⏰</span>
        </div>
        <div className="flex flex-col items-center text-center gap-4">
          <div>
             <h3 className="text-lg font-bold text-slate-700">Chronos</h3>
             <p className="text-slate-400 text-xs mt-1 font-normal">Smart Extrusion Clock</p>
          </div>
          <span className="text-slate-600 font-bold text-xl">$120</span>
          <NeuBtn 
            variant={added ? 'success' : 'primary'} 
            className="w-full mt-2"
            onClick={() => setAdded(!added)}
          >
            {added ? 'Added' : 'Purchase'}
          </NeuBtn>
        </div>
      </NeuBox>
    </NeuWrapper>
  );
}

export function NeuProfileCard() {
  return (
    <NeuWrapper>
      <NeuBox className="max-w-xs flex flex-col items-center text-center gap-6 p-8">
        <div className={cn("w-24 h-24 rounded-full flex items-center justify-center text-slate-400 p-2", tokens.neuOutset)}>
          <div className={cn("w-full h-full rounded-full flex items-center justify-center", tokens.neuInsetLight)}>
             <User size={32} />
          </div>
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-700 mt-2">Alex Rivera</h3>
          <p className="text-slate-500 text-sm font-normal">UI/UX Architect</p>
        </div>
        <div className="flex w-full gap-8 mt-2 justify-center">
          <div className="flex flex-col items-center">
            <span className="font-bold text-slate-700">8.2k</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest">Followers</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-bold text-slate-700">144</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest">Works</span>
          </div>
        </div>
        <NeuBtn className="w-full text-sm mt-2">Message</NeuBtn>
      </NeuBox>
    </NeuWrapper>
  );
}

export function NeuTextInput() {
  const [val, setVal] = useState('');
  const [err, setErr] = useState('');
  return (
    <NeuWrapper>
      <div className="space-y-6 max-w-sm w-full">
        <label className="block w-full">
          <span className="block mb-3 text-sm font-bold text-slate-600 pl-4">Account ID</span>
          <NeuInput 
            value={val} 
            onChange={e => { setVal(e.target.value); setErr(e.target.value.length < 5 && e.target.value.length > 0 ? 'Too short' : ''); }}
            placeholder="e.g. USER-99" 
            error={err}
            leftIcon={<User size={18} />}
          />
        </label>
      </div>
    </NeuWrapper>
  );
}

export function NeuPasswordInput() {
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState('');
  return (
    <NeuWrapper>
      <label className="block w-full max-w-sm">
        <span className="block mb-3 text-sm font-bold text-slate-600 pl-4">Secret Passphrase</span>
        <NeuInput 
          type={show ? 'text' : 'password'}
          value={pw}
          onChange={e => setPw(e.target.value)}
          placeholder=""
          rightIcon={
            <button type="button" aria-label={show ? 'Hide' : 'Show'} onClick={() => setShow(!show)} className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-full outline-none focus-visible:ring-2 ring-blue-400">
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
        />
      </label>
    </NeuWrapper>
  );
}

export function NeuSearchInput() {
  const [q, setQ] = useState('');
  return (
    <NeuWrapper>
      <div className="max-w-sm w-full">
        <NeuInput 
           value={q} onChange={e => setQ(e.target.value)}
           leftIcon={<Search size={18} />}
           placeholder="Search records..."
           className="rounded-full"
         />
      </div>
    </NeuWrapper>
  );
}

export function NeuDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('Apple Devices');
  const opts = ['Apple Devices', 'Android Fleet', 'Windows Core', 'Linux OS'];
  
  return (
    <NeuWrapper>
      <div className="relative max-w-[240px] w-full z-10">
        <button
          onClick={() => setOpen(!open)}
          aria-haspopup="listbox"
          aria-expanded={open}
          className={cn(
            'w-full flex items-center justify-between px-6 py-4 rounded-xl font-bold text-slate-600 text-sm',
            tokens.bg, tokens.focus, tokens.transition,
            open ? tokens.neuInset : tokens.neuOutset
          )}
        >
          <span>{selected}</span>
          <ChevronDown size={18} className={cn('transition-transform text-slate-400', open && 'rotate-180')} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className={cn("absolute top-full left-0 right-0 mt-4 rounded-xl overflow-hidden py-2", tokens.bg, tokens.neuOutset)}
            >
              <ul role="listbox">
                {opts.map(opt => (
                  <li key={opt}>
                    <button
                      role="option"
                      aria-selected={selected === opt}
                      onClick={() => { setSelected(opt); setOpen(false); }}
                      className={cn(
                        'w-full text-left px-6 py-3 text-sm transition-colors flex items-center justify-between outline-none focus-visible:bg-blue-100',
                        selected === opt ? 'text-blue-500 font-bold bg-white/10' : 'text-slate-500 hover:text-slate-700 font-medium'
                      )}
                    >
                      {opt}
                      {selected === opt && <Check size={16} />}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </NeuWrapper>
  );
}

export function NeuCheckbox() {
  const [on, setOn] = useState(false);
  return (
    <NeuWrapper>
      <label className="flex items-center gap-5 cursor-pointer group max-w-sm p-2">
        <div className={cn('relative w-8 h-8 rounded-lg flex items-center justify-center transition-all', tokens.bg, on ? tokens.neuInset : tokens.neuOutset, !on && tokens.neuOutsetHover)}>
          <input type="checkbox" className="sr-only peer" checked={on} onChange={e => setOn(e.target.checked)} />
          <div className="absolute inset-0 rounded-lg peer-focus-visible:ring-2 ring-blue-400 ring-offset-2 ring-offset-[#e0e5ec] pointer-events-none" />
          <AnimatePresence>
             {on && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="text-blue-500 drop-shadow-md"><Check strokeWidth={3} size={16} /></motion.div>}
          </AnimatePresence>
        </div>
        <span className="text-sm font-bold text-slate-600 transition-colors group-hover:text-slate-800">Sync to Cloud</span>
      </label>
    </NeuWrapper>
  );
}

export function NeuRadioButton() {
  const [val, setVal] = useState('WiFi');
  return (
    <NeuWrapper className="flex-col gap-6">
      {['WiFi', 'Bluetooth'].map(opt => (
        <label key={opt} className={"flex items-center gap-5 cursor-pointer group p-2 min-w-[200px]"}>
           <div className={cn('relative w-8 h-8 rounded-full flex items-center justify-center transition-all', tokens.bg, val === opt ? tokens.neuInset : tokens.neuOutset, val !== opt && tokens.neuOutsetHover)}>
             <input type="radio" value={opt} checked={val === opt} onChange={() => setVal(opt)} className="sr-only peer" />
             <div className="absolute inset-0 rounded-full peer-focus-visible:ring-2 ring-blue-400 ring-offset-2 ring-offset-[#e0e5ec] pointer-events-none" />
             <AnimatePresence>
                {val === opt && <motion.span initial={{scale:0}} animate={{scale:1}} exit={{scale:0}} className="w-3 h-3 rounded-full bg-blue-500 shadow-sm" />}
             </AnimatePresence>
           </div>
           <span className={cn('text-sm font-bold transition-colors', val === opt ? 'text-blue-500' : 'text-slate-600 group-hover:text-slate-800')}>{opt} Network</span>
        </label>
      ))}
    </NeuWrapper>
  );
}

export function NeuToggleSwitch() {
  const [on, setOn] = useState(false);
  return (
    <NeuWrapper>
      <label className="flex items-center gap-6 cursor-pointer">
        <span className={cn('text-sm font-bold', on ? 'text-slate-800' : 'text-slate-500')}>Airplane Mode</span>
        <button
          role="switch"
          aria-checked={on}
          onClick={() => setOn(!on)}
          className={cn('relative w-16 h-8 rounded-full transition-all duration-300', tokens.bg, tokens.focus, on ? tokens.neuInsetLight : tokens.neuInset)}
        >
          <motion.div
            animate={{ x: on ? 32 : 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className={cn("absolute top-1 left-1 w-6 h-6 rounded-full flex items-center justify-center", tokens.bg, tokens.neuOutset)}
          >
             {on && <div className="w-2 h-2 rounded-full bg-emerald-400 drop-shadow-sm" />}
          </motion.div>
        </button>
      </label>
    </NeuWrapper>
  );
}

export function NeuSlider() {
  const [val, setVal] = useState(60);
  return (
    <NeuWrapper className="flex-col pb-12">
      <div className="flex justify-between items-center mb-6 w-full max-w-sm px-4">
         <span className="text-slate-600 font-bold text-sm">Volume</span>
         <span className={cn("text-blue-500 text-xs font-bold px-3 py-1 rounded-lg", tokens.neuInsetLight)}>{val}%</span>
      </div>
      <div className={cn("relative w-full max-w-sm h-4 rounded-full", tokens.bg, tokens.neuInset)}>
        <motion.div className="absolute top-0 left-0 bottom-0 bg-blue-400 rounded-full opacity-80" style={{ width: `${val}%` }} />
        <input 
          type="range" min="0" max="100" value={val} onChange={e => setVal(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        <motion.div 
          animate={{ x: `calc(${val}% - 12px)` }}
          className={cn("absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full z-20 pointer-events-none flex items-center justify-center", tokens.bg, tokens.neuOutset)}
        >
           <div className="w-2 h-2 rounded-full bg-blue-500" />
        </motion.div>
      </div>
    </NeuWrapper>
  );
}

export function NeuModal() {
  const [open, setOpen] = useState(false);
  return (
    <NeuWrapper>
      <NeuBtn onClick={() => setOpen(true)}>Open Action Sheet</NeuBtn>
      <AnimatePresence>
        {open && (
           <motion.div
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
             className="fixed inset-0 z-50 bg-[#e0e5ec]/80 backdrop-blur-sm flex items-center justify-center p-4"
           >
             <motion.div
               role="dialog" aria-modal="true"
               initial={{ scale: 0.9, opacity: 0, y: 20 }} 
               animate={{ scale: 1, opacity: 1, y: 0 }} 
               exit={{ scale: 0.9, opacity: 0, y: 20 }}
               transition={{ type: 'spring', damping: 25, stiffness: 300 }}
               className={cn("w-full max-w-sm rounded-[40px] p-8", tokens.bg, tokens.neuOutset)}
             >
                 <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-slate-700">Delete Project</h2>
                    <NeuBtn size="icon" onClick={() => setOpen(false)} className="w-10 h-10"><X size={18} /></NeuBtn>
                 </div>
                 <div className={cn("p-4 rounded-2xl mb-8", tokens.neuInset)}>
                    <p className="text-slate-500 text-sm font-normal leading-relaxed text-center">
                      Confirming this action will permanently drop the database. There is no undo.
                    </p>
                 </div>
                 <div className="flex justify-between gap-6">
                    <NeuBtn className="flex-1 font-bold" onClick={() => setOpen(false)}>Cancel</NeuBtn>
                    <NeuBtn variant="danger" className="flex-1 font-bold" onClick={() => setOpen(false)}>Delete</NeuBtn>
                 </div>
             </motion.div>
           </motion.div>
        )}
      </AnimatePresence>
    </NeuWrapper>
  );
}

export function NeuDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <NeuWrapper>
      <NeuBtn onClick={() => setOpen(true)} className="gap-2"><Menu size={18}/> Menu</NeuBtn>
      <AnimatePresence>
        {open && (
           <>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-40 bg-[#e0e5ec]/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
             <motion.div role="dialog" aria-modal="true" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', bounce: 0, duration: 0.5 }}
               className={cn("fixed top-0 left-0 bottom-0 w-[300px] z-50 flex flex-col p-6", tokens.bg, tokens.neuOutset)}
             >
               <div className="flex justify-between items-center mb-10 mt-4 px-2">
                  <span className="text-xl font-bold text-slate-700 tracking-tight">App Control</span>
                  <NeuBtn size="icon" onClick={() => setOpen(false)} className="w-10 h-10"><X size={18} /></NeuBtn>
               </div>
               <div className="flex-1 flex flex-col gap-6">
                 {['Dashboard', 'Statistics', 'System Logs', 'Settings'].map((link, i) => (
                   <button key={i} className={cn("w-full text-left px-6 py-4 rounded-2xl text-slate-600 font-bold hover:text-blue-500 transition-colors outline-none focus-visible:ring-2 ring-blue-400 group", tokens.bg, tokens.neuOutsetHover, i===0 && tokens.neuInset)}>
                     {link} 
                   </button>
                 ))}
               </div>
             </motion.div>
           </>
        )}
      </AnimatePresence>
    </NeuWrapper>
  );
}

export function NeuToast() {
  const [toasts, setToasts] = useState<{id:number; msg:string}[]>([]);
  return (
    <NeuWrapper>
      <NeuBtn onClick={() => setToasts(p => [...p, { id: Date.now(), msg: 'Data Synchronized' }])}>Ping Server</NeuBtn>
      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4 pointer-events-none">
         <AnimatePresence>
            {toasts.map(t => (
               <motion.div key={t.id} layout initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                 className={cn("px-6 py-4 rounded-2xl font-bold text-sm text-blue-500 flex items-center justify-between pointer-events-auto min-w-[250px]", tokens.bg, tokens.neuOutset)}
               >
                 <span className="flex items-center gap-3"><Check size={16} className="bg-blue-100 rounded-full p-0.5" />{t.msg}</span>
                 <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className={cn(tokens.focus, "text-slate-400 hover:text-red-500 rounded-full p-1 transition-colors")}><X size={14} /></button>
               </motion.div>
            ))}
         </AnimatePresence>
      </div>
    </NeuWrapper>
  );
}

export function NeuTooltip() {
  const [hover, setHover] = useState(false);
  return (
    <NeuWrapper>
      <div className="relative inline-flex">
        <button onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)} aria-describedby="n-tt" className={cn("p-4 rounded-xl text-slate-500 hover:text-blue-500 transition-colors font-bold flex items-center gap-2", tokens.bg, tokens.neuOutset, tokens.focus)}>
           Hover Insight <ArrowUpRight size={16} />
        </button>
        <AnimatePresence>
           {hover && (
              <motion.div id="n-tt" role="tooltip" initial={{ opacity: 0, y: -10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.15 }}
                className={cn("absolute bottom-full mb-4 left-1/2 -translate-x-1/2 px-6 py-3 text-xs font-bold z-50 text-slate-600 rounded-2xl whitespace-nowrap pointer-events-none", tokens.bg, tokens.neuOutset)}
              >
                Extruded helper tip.
              </motion.div>
           )}
        </AnimatePresence>
      </div>
    </NeuWrapper>
  );
}

export function NeuBadge() {
  return (
    <NeuWrapper className="gap-8">
      <span className={cn("px-4 py-2 text-xs font-bold text-slate-500 rounded-xl", tokens.bg, tokens.neuInset)}>Beta</span>
      <span className={cn("px-4 py-2 text-xs font-bold text-blue-500 rounded-xl", tokens.bg, tokens.neuOutset)}>Verified</span>
      <div className="relative">
         <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-slate-500", tokens.bg, tokens.neuOutset)}>
           <Bell size={20} />
         </div>
         <span className={cn("absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-400 border-[3px] border-[#e0e5ec]")} />
      </div>
    </NeuWrapper>
  );
}

export function NeuAvatar() {
  return (
    <NeuWrapper className="gap-8">
       {[ {i:'JB', c:'text-blue-500'}, {i:'AL', c:'text-emerald-500'} ].map((u, i) => (
         <div key={i} className={cn("w-16 h-16 rounded-full flex items-center justify-center text-lg font-bold p-1.5", tokens.bg, tokens.neuOutset)}>
            <div className={cn("w-full h-full rounded-full flex items-center justify-center", tokens.neuInsetLight, u.c)}>
              {u.i}
            </div>
         </div>
       ))}
    </NeuWrapper>
  );
}

export function NeuNavbar() {
  return (
    <NeuWrapper className="p-0 bg-transparent flex block w-full px-4">
      <nav className={cn("w-full px-8 py-5 flex flex-col md:flex-row items-center justify-between rounded-3xl gap-4", tokens.bg, tokens.neuOutset)}>
         <div className="flex items-center gap-4">
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-blue-500", tokens.neuInset)}>
               <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}><Star size={20} fill="currentColor"/></motion.div>
            </div>
            <span className="text-xl font-bold text-slate-700 tracking-tight">NeuTech</span>
         </div>
         <div className="flex gap-4 md:gap-8 bg-transparent p-0 m-0 w-full md:w-auto overflow-x-auto justify-center">
            {['Process', 'Services', 'Contact'].map(l => <a href="#" key={l} className={cn(tokens.focus, "text-sm font-bold text-slate-500 hover:text-blue-500 transition-colors px-2 py-2 md:py-0 whitespace-nowrap")}>{l}</a>)}
         </div>
         <NeuBtn size="sm" className="hidden md:flex">Login</NeuBtn>
      </nav>
    </NeuWrapper>
  );
}

export function NeuTabs() {
  const [act, setAct] = useState(0);
  const tabs = ['Visual', 'Interactive', 'Code'];
  return (
    <NeuWrapper className="flex-col">
       <div className={cn("flex p-2 rounded-2xl mb-8 w-full max-w-sm", tokens.bg, tokens.neuInset)} role="tablist">
          {tabs.map((t, i) => (
             <button key={t} role="tab" aria-selected={act===i} onClick={()=>setAct(i)} 
               className={cn("flex-1 py-3 text-sm font-bold transition-all relative rounded-xl z-10 outline-none", tokens.focus, act===i ? "text-blue-500 shadow-sm" : "text-slate-500 hover:text-slate-700")}
             >
                {act === i && <motion.div layoutId="neu-tab" className={cn("absolute inset-0 rounded-xl z-[-1]", tokens.bg, tokens.neuOutset)} />}
                {t}
             </button>
          ))}
       </div>
       <div className={cn("w-full max-w-md p-8 rounded-3xl", tokens.bg, tokens.neuOutset)}>
          <h4 className="text-xl font-bold text-slate-700 mb-4">{tabs[act]} Details</h4>
          <p className="text-sm text-slate-500 font-normal leading-relaxed">
            The tabs use highly customized CSS box-shadow tokens to simulate extruded light sources from the top-left angle. Active states drop into a concave well.
          </p>
       </div>
    </NeuWrapper>
  );
}

export function NeuAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <NeuWrapper>
      <div className="w-full max-w-lg flex flex-col gap-6">
        {[1, 2, 3].map(i => (
          <div key={i} className={cn("rounded-3xl transition-all duration-300", tokens.bg, open === i ? tokens.neuInsetLight : tokens.neuOutset)}>
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className={cn("w-full flex justify-between items-center px-8 py-5 text-left text-sm font-bold rounded-3xl outline-none", tokens.focus, open === i ? "text-blue-500" : "text-slate-600 hover:text-slate-800")}>
               Neumorphic Detail {i} 
               <div className={cn("p-2 rounded-full", tokens.bg, open === i ? tokens.neuInsetLight : tokens.neuOutset)}>
                 <ChevronDown className={cn("transition-transform duration-300", open === i && "rotate-180")} size={16} />
               </div>
            </button>
            <AnimatePresence>
               {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                     <div className="px-8 pb-6 pt-2 text-sm text-slate-500 font-normal leading-relaxed">
                       True Neumorphism requires exact color matching. The background of the component must be identical to the background of its container. Contrast is purely shadow-based.
                     </div>
                  </motion.div>
               )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </NeuWrapper>
  );
}

export function NeuProgressBar() {
  return (
    <NeuWrapper className="flex-col pb-12 gap-6">
      <div className="w-full max-w-xs flex justify-between items-end text-sm font-bold text-slate-600">
         <span>Downloading UI Map</span>
         <span className="text-blue-500">75%</span>
      </div>
      <div className={cn("w-full max-w-xs h-6 p-1.5 rounded-full", tokens.bg, tokens.neuInset)}>
         <motion.div initial={{ width: 0 }} animate={{ width: '75%' }} transition={{ duration: 1.5, ease: 'easeOut' }} className="h-full bg-blue-400 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
      </div>
    </NeuWrapper>
  );
}

export function NeuSkeletonLoader() {
  return (
    <NeuWrapper>
      <div className={cn("max-w-md w-full p-8 rounded-[40px] flex flex-col gap-8", tokens.bg, tokens.neuOutset)}>
         <div className="flex items-center gap-6">
            <div className={cn("w-16 h-16 rounded-full animate-pulse", tokens.bg, tokens.neuInset)} />
            <div className="flex-1 flex flex-col gap-4">
               <div className={cn("w-full h-4 rounded-full animate-pulse", tokens.bg, tokens.neuInset)} />
               <div className={cn("w-1/2 h-3 rounded-full animate-pulse", tokens.bg, tokens.neuInsetLight)} />
            </div>
         </div>
         <div className={cn("w-full h-32 rounded-3xl animate-pulse", tokens.bg, tokens.neuInset)} />
      </div>
    </NeuWrapper>
  );
}

export function NeuBreadcrumb() {
  return (
    <NeuWrapper>
      <nav aria-label="Breadcrumb" className={cn("px-8 py-4 rounded-full flex items-center justify-center inline-block", tokens.bg, tokens.neuOutset)}>
        <ol className="flex items-center gap-3 text-sm font-bold text-slate-500">
          <li><a href="#" className={cn(tokens.focus, "hover:text-blue-500 transition-colors rounded-md p-1")}>Home</a></li>
          <li className="text-slate-300"><ChevronRight size={14}/></li>
          <li><a href="#" className={cn(tokens.focus, "hover:text-blue-500 transition-colors rounded-md p-1")}>Library</a></li>
          <li className="text-slate-300"><ChevronRight size={14}/></li>
          <li aria-current="page" className={cn("px-4 py-1.5 rounded-full text-blue-500", tokens.neuInsetLight)}>Controls</li>
        </ol>
      </nav>
    </NeuWrapper>
  );
}

export function NeuPagination() {
  const [p, setP] = useState(2);
  return (
    <NeuWrapper>
      <nav className="flex items-center gap-4">
        <NeuBtn size="icon" disabled={p===1} onClick={()=>setP(p-1)} className="w-12 h-12 flex items-center justify-center"><ChevronLeft size={20}/></NeuBtn>
        {[1,2,3].map(n => (
           <button key={n} onClick={()=>setP(n)} className={cn("w-12 h-12 flex items-center justify-center text-sm font-bold rounded-2xl transition-all duration-300", tokens.bg, tokens.focus, p===n ? `${tokens.neuInset} text-blue-500` : `${tokens.neuOutset} text-slate-500 hover:text-slate-700`)}>{n}</button>
        ))}
        <NeuBtn size="icon" disabled={p===3} onClick={()=>setP(p+1)} className="w-12 h-12 flex items-center justify-center"><ChevronRight size={20}/></NeuBtn>
      </nav>
    </NeuWrapper>
  );
}

export function NeuDataTable() {
  return (
    <NeuWrapper>
      <div className={cn("w-full max-w-3xl overflow-hidden rounded-[30px] p-2", tokens.bg, tokens.neuOutset)}>
        <div className={cn("rounded-[22px] overflow-hidden bg-[#e0e5ec]", tokens.neuInsetLight)}>
          <table className="w-full text-left text-sm font-bold text-slate-600">
             <thead>
               <tr className="border-b border-white/40">
                  <th className="px-6 py-5">Component</th>
                  <th className="px-6 py-5">State</th>
                  <th className="px-6 py-5 text-right">Size</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-white/20">
               {[ {id:'NeuButton', d:'Active', a:'4.2kb', c:'text-green-500'}, {id:'NeuCard', d:'Idle', a:'12kb', c:'text-slate-400'}].map((row, i) => (
                 <tr key={i} className="hover:bg-white/10 transition-colors">
                   <td className="px-6 py-4 text-slate-800">{row.id}</td>
                   <td className={cn("px-6 py-4", row.c)}>{row.d}</td>
                   <td className="px-6 py-4 text-right font-normal inline-block w-full">{row.a}</td>
                 </tr>
               ))}
             </tbody>
          </table>
        </div>
      </div>
    </NeuWrapper>
  );
}

export function NeuColorPicker() {
  const [c, setC] = useState('#3b82f6');
  const cols = ['#3b82f6', '#10b981', '#f43f5e', '#f59e0b', '#8b5cf6'];
  return (
    <NeuWrapper>
      <div className={cn("p-6 rounded-3xl flex gap-6", tokens.bg, tokens.neuOutset)}>
         {cols.map(hex => (
            <button key={hex} onClick={() => setC(hex)} className={cn("w-12 h-12 p-1 rounded-full transition-transform outline-none focus-visible:ring-2 ring-slate-400", c===hex ? tokens.neuInsetLight : tokens.neuOutset)} aria-label="Select color">
               <div className="w-full h-full rounded-full shadow-inner border border-black/5" style={{backgroundColor: hex}} />
            </button>
         ))}
      </div>
    </NeuWrapper>
  );
}

export function NeuDatePicker() {
  return (
    <NeuWrapper>
      <div className={cn("p-8 max-w-[340px] rounded-[32px] md:w-[340px] w-full", tokens.bg, tokens.neuOutset)}>
         <div className="flex justify-between items-center mb-6">
            <NeuBtn size="icon" className="w-10 h-10"><ChevronLeft size={16}/></NeuBtn>
            <span className="font-bold text-lg text-slate-700">Nov 2026</span>
            <NeuBtn size="icon" className="w-10 h-10"><ChevronRight size={16}/></NeuBtn>
         </div>
         <div className="grid grid-cols-7 gap-y-4 gap-x-2 mb-2 text-center text-xs font-bold text-slate-400 uppercase">
            {['Su','Mo','Tu','We','Th','Fr','Sa'].map((d,i)=><div key={i}>{d}</div>)}
         </div>
         <div className="grid grid-cols-7 gap-y-4 gap-x-2 mt-4 text-center">
            {Array.from({length:31}).map((_, i) => (
               <button key={i} className={cn("w-auto aspect-square flex items-center justify-center text-xs font-bold rounded-full transition-colors", tokens.focus, i===14 ? `${tokens.neuInset} text-blue-500` : `text-slate-600 hover:${tokens.neuOutset}`)}>
                  {i+1}
               </button>
            ))}
         </div>
      </div>
    </NeuWrapper>
  );
}

// ── Export Map ───────────────────────────────────────────────────────────
export const NeumorphismComponents = {
  'primary-button': { Component: NeuPrimaryButton, name: 'Primary Button' },
  'secondary-button': { Component: NeuSecondaryButton, name: 'Secondary Button' },
  'icon-button': { Component: NeuIconButton, name: 'Icon Button' },
  'card': { Component: NeuCard, name: 'Card' },
  'product-card': { Component: NeuProductCard, name: 'Product Card' },
  'profile-card': { Component: NeuProfileCard, name: 'Profile Card' },
  'text-input': { Component: NeuTextInput, name: 'Text Input' },
  'password-input': { Component: NeuPasswordInput, name: 'Password Input' },
  'search-input': { Component: NeuSearchInput, name: 'Search Input' },
  'dropdown': { Component: NeuDropdown, name: 'Dropdown / Select' },
  'checkbox': { Component: NeuCheckbox, name: 'Checkbox' },
  'radio-button': { Component: NeuRadioButton, name: 'Radio Button' },
  'toggle-switch': { Component: NeuToggleSwitch, name: 'Toggle Switch' },
  'slider': { Component: NeuSlider, name: 'Slider / Range' },
  'modal': { Component: NeuModal, name: 'Modal / Dialog' },
  'drawer': { Component: NeuDrawer, name: 'Drawer / Side Panel' },
  'toast': { Component: NeuToast, name: 'Toast / Notification' },
  'tooltip': { Component: NeuTooltip, name: 'Tooltip' },
  'badge': { Component: NeuBadge, name: 'Badge / Tag' },
  'avatar': { Component: NeuAvatar, name: 'Avatar' },
  'navbar': { Component: NeuNavbar, name: 'Navigation Bar' },
  'tabs': { Component: NeuTabs, name: 'Tabs' },
  'accordion': { Component: NeuAccordion, name: 'Accordion / FAQ' },
  'progress-bar': { Component: NeuProgressBar, name: 'Progress Bar' },
  'skeleton-loader': { Component: NeuSkeletonLoader, name: 'Skeleton Loader' },
  'breadcrumb': { Component: NeuBreadcrumb, name: 'Breadcrumb' },
  'pagination': { Component: NeuPagination, name: 'Pagination' },
  'data-table': { Component: NeuDataTable, name: 'Data Table' },
  'color-picker': { Component: NeuColorPicker, name: 'Color Picker' },
  'date-picker': { Component: NeuDatePicker, name: 'Date Picker / Calendar' },
};
