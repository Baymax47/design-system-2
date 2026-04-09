import React, { useState, useRef, useEffect, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, ShoppingCart, Star, Search, Eye, EyeOff, X, ChevronDown,
  ChevronLeft, ChevronRight, Check, Share2, Bookmark, Bell, User,
  Mail, Menu, AlertTriangle, Info
} from 'lucide-react';

/* ==========================================================================
   BRUTALISM STYLE - PRODUCTION DEPLOYMENT
   A robust, strictly typed UI library for Brutalist web applications.
   Focus: Max accessibility, raw harsh aesthetics, flawless snapping physics.
   ========================================================================== */

// --- Design Tokens & Base Styles ---
const tokens = {
  border: 'border-[3px] border-black',
  shadow: 'shadow-[4px_4px_0_#000]',
  shadowHover: 'hover:shadow-[6px_6px_0_#000] hover:-translate-x-[2px] hover:-translate-y-[2px]',
  shadowActive: 'active:shadow-[0px_0px_0_#000] active:translate-x-[4px] active:translate-y-[4px]',
  focus: 'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/50',
  font: 'font-mono uppercase font-bold tracking-tight',
  transition: 'transition-all duration-75',
  colors: {
    primary: 'bg-yellow-400 text-black',
    danger: 'bg-red-500 text-white',
    success: 'bg-green-400 text-black',
    surface: 'bg-white text-black',
    muted: 'bg-gray-200 text-gray-500',
  }
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

// ============================================================================
// 1. PRIMITIVE COMPONENTS (The actual reusable design system API)
// ============================================================================

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'ghost' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const BrutalBtn = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary', size = 'md', isLoading, className, children, disabled, ...props
}, ref) => {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-8 py-4 text-base',
    icon: 'p-2.5'
  };
  
  const variantClasses = {
    primary: tokens.colors.primary,
    secondary: tokens.colors.surface,
    danger: tokens.colors.danger,
    success: tokens.colors.success,
    ghost: 'bg-transparent shadow-none hover:bg-gray-100 hover:shadow-none hover:translate-x-0 hover:translate-y-0',
    icon: tokens.colors.surface
  };

  const isInteractive = !disabled && !isLoading;

  return (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      aria-disabled={disabled || isLoading}
      className={cn(
        tokens.font, tokens.border, tokens.transition, tokens.focus,
        sizeClasses[size], variantClasses[variant],
        variant !== 'ghost' && tokens.shadow,
        isInteractive && variant !== 'ghost' && tokens.shadowHover,
        isInteractive && variant !== 'ghost' && tokens.shadowActive,
        disabled && 'opacity-50 cursor-not-allowed translate-x-0 translate-y-0 shadow-[2px_2px_0_#999] border-gray-500 text-gray-500 bg-gray-200',
        className
      )}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center justify-center gap-2">
          <span className="w-4 h-4 rounded-full border-2 border-current border-r-transparent animate-spin" />
          WORKING
        </span>
      ) : children}
    </button>
  );
});
BrutalBtn.displayName = 'BrutalBtn';

// --- Input Primitive ---
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const BrutalInput = forwardRef<HTMLInputElement, InputProps>(({
  error, leftIcon, rightIcon, className, disabled, ...props
}, ref) => {
  return (
    <div className="w-full flex flex-col gap-1 text-left">
      <div className="relative">
        {leftIcon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-black">{leftIcon}</div>}
        <input
          ref={ref}
          disabled={disabled}
          aria-invalid={!!error}
          className={cn(
            'w-full px-4 py-3 bg-white',
            tokens.border, tokens.font, tokens.focus,
            'placeholder:text-gray-400 placeholder:font-normal',
            'transition-all duration-75',
            !disabled && 'focus:shadow-[4px_4px_0_#000] focus:-translate-x-[2px] focus:-translate-y-[2px]',
            error && 'border-red-500',
            leftIcon && 'pl-10', rightIcon && 'pr-10',
            disabled && 'bg-gray-200 cursor-not-allowed opacity-70',
            className
          )}
          {...props}
        />
        {rightIcon && <div className="absolute right-3 top-1/2 -translate-y-1/2 text-black">{rightIcon}</div>}
      </div>
      {error && <span aria-live="polite" className="text-xs text-red-600 font-bold font-mono tracking-tighter uppercase">! {error}</span>}
    </div>
  );
});
BrutalInput.displayName = 'BrutalInput';

// --- Card Primitive ---
export const BrutalBox = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { 
  interactive?: boolean, variant?: keyof typeof tokens.colors 
}>(({ interactive, variant = 'surface', className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      tabIndex={interactive ? 0 : undefined}
      role={interactive ? 'button' : 'region'}
      className={cn(
        tokens.border, tokens.colors[variant],
        interactive && tokens.focus,
        interactive && 'cursor-pointer transition-all duration-75 focus-visible:shadow-[6px_6px_0_#000]',
        interactive ? tokens.shadow : 'shadow-[2px_2px_0_#000]',
        interactive && tokens.shadowHover,
        interactive && tokens.shadowActive,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});
BrutalBox.displayName = 'BrutalBox';


// ============================================================================
// 2. COMPONENT SHOWCASE EXPORTS (Rendered in StyleDetail.tsx)
// ============================================================================

export function BrutalPrimaryButton() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="flex flex-wrap gap-4 items-center">
      <BrutalBtn onClick={() => alert('ACTION TRIGGERED')}>Execute Action</BrutalBtn>
      <BrutalBtn 
        variant="danger" 
        isLoading={loading} 
        onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}
      >
        Delete Core Data
      </BrutalBtn>
      <BrutalBtn disabled>System Offline</BrutalBtn>
      <BrutalBtn size="sm">Small</BrutalBtn>
      <BrutalBtn size="lg">Gigantic</BrutalBtn>
    </div>
  );
}

export function BrutalSecondaryButton() {
  return (
    <div className="flex flex-wrap gap-4">
      <BrutalBtn variant="secondary">Cancel Upload</BrutalBtn>
      <BrutalBtn variant="secondary" className="gap-2 flex items-center">
        <Mail size={16} strokeWidth={3} /> Send Invoice
      </BrutalBtn>
      <BrutalBtn variant="ghost">Ghost Button</BrutalBtn>
    </div>
  );
}

export function BrutalIconButton() {
  const [liked, setLiked] = useState(false);
  return (
    <div className="flex flex-wrap gap-4">
      <BrutalBtn variant="icon" aria-label="Like" onClick={() => setLiked(!liked)} className={liked ? 'bg-red-400 border-red-900' : ''}>
        <Heart size={20} strokeWidth={3} className={liked ? 'fill-red-900 text-red-900' : ''} />
      </BrutalBtn>
      <BrutalBtn variant="icon" aria-label="Bookmark"><Bookmark size={20} strokeWidth={3} /></BrutalBtn>
      <BrutalBtn variant="icon" aria-label="Share"><Share2 size={20} strokeWidth={3} /></BrutalBtn>
    </div>
  );
}

export function BrutalCard() {
  return (
    <BrutalBox interactive className="p-6 max-w-sm group">
      <div className="border-b-[3px] border-black pb-3 mb-4 flex justify-between items-center group-hover:border-blue-500 transition-colors">
        <h3 className={cn(tokens.font, "text-xl")}>MANIFESTO</h3>
        <span className="w-3 h-3 bg-red-500 rounded-full border-2 border-black" />
      </div>
      <p className="font-mono text-sm leading-relaxed mb-4">
        Brutalism in web design ignores standard conventions of polish. It forces content front and center with unabashed raw structure.
      </p>
      <div className="flex gap-2">
        <span className="px-2 py-0.5 bg-yellow-300 border-2 border-black text-[10px] font-bold font-mono">STYLING</span>
        <span className="px-2 py-0.5 bg-blue-300 border-2 border-black text-[10px] font-bold font-mono">WEB</span>
      </div>
    </BrutalBox>
  );
}

export function BrutalProductCard() {
  const [added, setAdded] = useState(false);
  return (
    <BrutalBox className="overflow-hidden max-w-sm p-0 flex flex-col">
      <div className="h-48 bg-[repeating-linear-gradient(45deg,#ffff00,#ffff00_15px,#000_15px,#000_20px)] flex items-center justify-center border-b-[3px] border-black">
        <span className="text-8xl transform -rotate-12 bg-white border-4 border-black p-4 shadow-[8px_8px_0_#000]">👟</span>
      </div>
      <div className="p-5 flex flex-col gap-4">
        <div>
          <h3 className={cn(tokens.font, "text-2xl")}>STREET STOMPERS</h3>
          <p className="font-mono text-gray-500 text-xs">V2. LIMITED RUN.</p>
        </div>
        <div className="flex items-center justify-between mt-auto">
          <span className={cn(tokens.font, "text-3xl")}>$120</span>
          <BrutalBtn variant={added ? 'success' : 'primary'} onClick={() => setAdded(!added)}>
            {added ? <><Check size={16} strokeWidth={3} className="mr-1"/> BOUGHT</> : 'BUY NOW'}
          </BrutalBtn>
        </div>
      </div>
    </BrutalBox>
  );
}

export function BrutalProfileCard() {
  return (
    <BrutalBox className="p-0 text-center max-w-sm overflow-hidden flex flex-col items-center">
      <div className="w-full h-24 bg-blue-500 border-b-[3px] border-black flex items-end justify-center mb-10 relative">
         <div className="absolute -bottom-10 w-20 h-20 bg-yellow-400 border-[3px] border-black flex items-center justify-center font-bold text-2xl shadow-[4px_4px_0_#000]">BA</div>
      </div>
      <h3 className={cn(tokens.font, "text-xl px-4")}>BRUTUS ART</h3>
      <p className="font-mono text-xs text-gray-500 uppercase px-4 mb-4">Graphic Designer / Developer</p>
      <div className="flex w-full border-t-[3px] border-black mt-2">
        <div className="flex-1 py-3 border-r-[3px] border-black bg-gray-100 hover:bg-yellow-200 transition-colors cursor-pointer">
          <span className={cn(tokens.font, "block text-lg")}>10.5K</span>
          <span className="font-mono text-[10px]">FOLLOWERS</span>
        </div>
        <div className="flex-1 py-3 bg-gray-100 hover:bg-yellow-200 transition-colors cursor-pointer">
          <span className={cn(tokens.font, "block text-lg")}>84</span>
          <span className="font-mono text-[10px]">PROJECTS</span>
        </div>
      </div>
    </BrutalBox>
  );
}

export function BrutalTextInput() {
  const [val, setVal] = useState('');
  const [err, setErr] = useState('');
  return (
    <div className="space-y-4 max-w-sm w-full">
      <label className="block w-full">
        <span className={cn(tokens.font, "block mb-1")}>USERNAME <span className="text-red-500">*</span></span>
        <BrutalInput 
          value={val} 
          onChange={e => { setVal(e.target.value); setErr(e.target.value.length < 3 ? 'TOO SHORT' : ''); }}
          placeholder="ENTER HANDLE..." 
          error={err}
          leftIcon={<User size={18} strokeWidth={3} />}
        />
      </label>
      <label className="block w-full">
        <span className={cn(tokens.font, "block mb-1 text-gray-400")}>API KEY</span>
        <BrutalInput disabled placeholder="LOCKED_KEY_XXX" />
      </label>
    </div>
  );
}

export function BrutalPasswordInput() {
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState('');
  return (
    <label className="block max-w-sm w-full">
      <span className={cn(tokens.font, "block mb-1")}>SECURE PASSWORD</span>
      <BrutalInput 
        type={show ? 'text' : 'password'}
        value={pw}
        onChange={e => setPw(e.target.value)}
        placeholder="••••••••••"
        rightIcon={
          <button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)} className="hover:text-blue-600 transition-colors focus-visible:outline-none focus-visible:ring-2 p-1">
            {show ? <EyeOff size={18} strokeWidth={3} /> : <Eye size={18} strokeWidth={3} />}
          </button>
        }
      />
    </label>
  );
}

export function BrutalSearchInput() {
  const [q, setQ] = useState('');
  return (
    <BrutalInput 
      className="max-w-sm"
      value={q} onChange={e => setQ(e.target.value)}
      leftIcon={<Search size={18} strokeWidth={3} />}
      rightIcon={q ? <button onClick={() => setQ('')} className="p-1 hover:text-red-500 focus-visible:outline-none focus-visible:ring-2"><X size={16} strokeWidth={3} /></button> : undefined}
      placeholder="QUERY DATABASE..."
    />
  );
}

export function BrutalDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('REACT');
  const opts = ['REACT', 'VUE', 'SVELTE', 'SOLID', 'HTMX'];
  
  return (
    <div className="relative max-w-xs w-full">
      <button
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn('w-full flex items-center justify-between px-4 py-3 bg-white', tokens.border, tokens.font, tokens.shadowHover, tokens.focus, open ? 'shadow-[0_0_0_#000] translate-x-[4px] translate-y-[4px] bg-yellow-300' : tokens.shadow)}
      >
        {selected}
        <ChevronDown size={20} strokeWidth={3} className={cn('transition-transform', open && 'rotate-180')} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
            role="listbox"
            className={cn('absolute top-full left-0 right-0 mt-2 bg-white z-50', tokens.border, tokens.shadow)}
          >
            {opts.map(opt => (
              <li key={opt}>
                <button
                  role="option"
                  aria-selected={selected === opt}
                  onClick={() => { setSelected(opt); setOpen(false); }}
                  className={cn(
                    'w-full text-left px-4 py-3 border-b-[3px] border-black last:border-b-0 hover:bg-yellow-300 focus:bg-yellow-300 transition-colors',
                    tokens.font, tokens.focus,
                    selected === opt && 'bg-black text-white hover:bg-black hover:text-white'
                  )}
                >
                  {opt}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export function BrutalCheckbox() {
  const [on, setOn] = useState(false);
  return (
    <label className="flex items-center gap-3 cursor-pointer group max-w-sm">
      <div className={cn('relative w-8 h-8 flex items-center justify-center transition-colors', tokens.border, on ? 'bg-black' : 'bg-white group-hover:bg-yellow-200')}>
        <input type="checkbox" className="sr-only peer" checked={on} onChange={e => setOn(e.target.checked)} />
        <div className="absolute inset-0 border-4 border-transparent peer-focus-visible:border-blue-500" />
        <AnimatePresence>
           {on && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Check size={20} strokeWidth={4} className="text-white" /></motion.div>}
        </AnimatePresence>
      </div>
      <span className={tokens.font}>AGREE TO TERMS</span>
    </label>
  );
}

export function BrutalRadioButton() {
  const [val, setVal] = useState('A');
  return (
    <div className="flex gap-4">
      {['A', 'B', 'C'].map(opt => (
        <label key={opt} className="flex items-center gap-2 cursor-pointer group">
          <div className={cn('relative w-6 h-6 rounded-full flex items-center justify-center transition-colors', tokens.border, 'bg-white group-hover:bg-yellow-200')}>
            <input type="radio" value={opt} checked={val === opt} onChange={() => setVal(opt)} className="sr-only peer" />
            <div className="absolute inset-[-4px] rounded-full border-4 border-transparent peer-focus-visible:border-blue-500" />
            {val === opt && <span className="w-2.5 h-2.5 bg-black rounded-full" />}
          </div>
          <span className={cn(tokens.font, val === opt && 'underline decoration-4 underline-offset-4 decoration-yellow-400')}>{opt}</span>
        </label>
      ))}
    </div>
  );
}

export function BrutalToggleSwitch() {
  const [on, setOn] = useState(false);
  return (
    <label className="flex items-center gap-3 cursor-pointer">
      <span className={cn(tokens.font, 'text-gray-500', !on && 'text-black font-extrabold')}>OFF</span>
      <button
        role="switch"
        aria-checked={on}
        onClick={() => setOn(!on)}
        className={cn('relative w-16 h-8 bg-white transition-colors duration-200', tokens.border, tokens.focus, on && 'bg-green-400')}
      >
        <motion.div
          animate={{ x: on ? 32 : 0 }}
          className={cn('absolute top-[-3px] left-[0px] w-[30px] h-[30px] bg-black', tokens.border)}
        />
      </button>
      <span className={cn(tokens.font, 'text-gray-500', on && 'text-black font-extrabold')}>ON</span>
    </label>
  );
}

export function BrutalSlider() {
  const [val, setVal] = useState(75);
  return (
    <div className="w-full max-w-sm">
      <div className="flex justify-between items-end mb-2">
         <span className={tokens.font}>VOLUME CONTROLS</span>
         <span className={cn(tokens.font, "text-2xl")}>{val}%</span>
      </div>
      <div className="relative w-full h-8 bg-white border-[3px] border-black shadow-[4px_4px_0_#000]">
        <div className="absolute top-0 left-0 bottom-0 bg-[repeating-linear-gradient(45deg,#000,#000_10px,#fff_10px,#fff_20px)] border-r-[3px] border-black transition-all" style={{ width: `${val}%` }} />
        <input 
          type="range" min="0" max="100" value={val} onChange={e => setVal(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
    </div>
  );
}

export function BrutalModal() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <BrutalBtn variant="danger" onClick={() => setOpen(true)}>DESTROY DATABASE</BrutalBtn>
      <AnimatePresence>
        {open && (
           <motion.div
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
             className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
           >
             <motion.div
               role="dialog" aria-modal="true"
               initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
               className={cn("w-full max-w-md bg-yellow-400 p-6 flex flex-col gap-6", tokens.border, "shadow-[12px_12px_0_#000]")}
             >
               <div>
                  <h2 className={cn(tokens.font, "text-3xl mb-2 flex items-center gap-2")}><AlertTriangle strokeWidth={3} /> WARNING</h2>
                  <div className="w-full h-[3px] bg-black mb-4" />
                  <p className="font-mono font-bold text-sm">THIS ACTION IS IRREVERSIBLE. ALL 84 NODES WILL BE DELETED.</p>
               </div>
               <div className="flex gap-4">
                  <BrutalBtn className="flex-1" variant="secondary" onClick={() => setOpen(false)}>ABORT</BrutalBtn>
                  <BrutalBtn className="flex-1" variant="danger" onClick={() => setOpen(false)}>CONFIRM</BrutalBtn>
               </div>
             </motion.div>
           </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function BrutalDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <BrutalBtn onClick={() => setOpen(true)}><Menu strokeWidth={3} className="mr-2"/>MENU</BrutalBtn>
      <AnimatePresence>
        {open && (
           <>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-black/50" onClick={() => setOpen(false)} />
             <motion.div role="dialog" aria-modal="true" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ bounce: 0, duration: 0.2 }}
               className={cn("fixed top-0 right-0 bottom-0 w-80 bg-white z-50 flex flex-col", tokens.border, "border-r-0 border-y-0 border-l-[6px]")}
             >
               <div className="p-4 border-b-[3px] border-black flex justify-between items-center bg-yellow-400">
                  <span className={cn(tokens.font, "text-2xl")}>INDEX</span>
                  <button onClick={() => setOpen(false)} className={cn("p-1 hover:bg-black hover:text-white transition-colors", tokens.border, tokens.focus)}><X strokeWidth={3} /></button>
               </div>
               <div className="flex-1 overflow-y-auto">
                 {['DASHBOARD', 'FINANCE', 'PROJECTS', 'SETTINGS'].map((link, i) => (
                   <button key={i} className={cn("w-full text-left p-6 border-b-[3px] border-black hover:bg-black hover:text-white transition-colors text-xl", tokens.font, tokens.focus)}>
                     {link} <ArrowRight className="inline ml-2 opacity-50" />
                   </button>
                 ))}
               </div>
             </motion.div>
           </>
        )}
      </AnimatePresence>
    </>
  );
}

export function BrutalToast() {
  const [toasts, setToasts] = useState<{id:number; msg:string; type:'success'|'error'}[]>([]);
  return (
    <div>
      <div className="flex gap-4">
        <BrutalBtn variant="success" onClick={() => setToasts(p => [...p, { id: Date.now(), msg: 'DATA SAVED DUDE', type: 'success' }])}>Good Toast</BrutalBtn>
        <BrutalBtn variant="danger" onClick={() => setToasts(p => [...p, { id: Date.now(), msg: 'SYSTEM FAILURE CRASH', type: 'error' }])}>Bad Toast</BrutalBtn>
      </div>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
         <AnimatePresence>
            {toasts.map(t => (
               <motion.div key={t.id} initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                 className={cn("p-4 flex items-center justify-between min-w-[300px]", tokens.border, tokens.shadow, t.type === 'error' ? 'bg-red-500 text-white' : 'bg-green-400 text-black')}
               >
                 <span className={cn(tokens.font, "text-lg")}>{t.msg}</span>
                 <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className={tokens.focus}><X strokeWidth={3} size={20} /></button>
               </motion.div>
            ))}
         </AnimatePresence>
      </div>
    </div>
  );
}

export function BrutalTooltip() {
  const [hover, setHover] = useState(false);
  return (
    <div className="relative inline-flex">
      <BrutalBtn variant="icon" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)} aria-describedby="brutal-tt">
         <Info strokeWidth={3} />
      </BrutalBtn>
      <AnimatePresence>
         {hover && (
            <motion.div id="brutal-tt" role="tooltip" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
              className={cn("absolute bottom-full mb-3 left-1/2 -translate-x-1/2 px-4 py-2 bg-black text-white whitespace-nowrap text-sm pointer-events-none z-50", tokens.border, tokens.font)}
            >
              SECRET INFORMATION !!
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-3 h-3 bg-black border-r-[3px] border-b-[3px] border-white transform rotate-45 -mt-[2px]" />
            </motion.div>
         )}
      </AnimatePresence>
    </div>
  );
}

export function BrutalBadge() {
  return (
    <div className="flex gap-4">
      <span className={cn("px-3 py-1 bg-yellow-400", tokens.border, tokens.font, "text-sm shadow-[2px_2px_0_#000]")}>BETA v1</span>
      <span className={cn("px-3 py-1 bg-black text-white", tokens.border, tokens.font, "text-sm shadow-[2px_2px_0_#red]")}>DEPRECATED</span>
      <span className={cn("px-1 py-1 bg-white flex items-center justify-center rounded-full w-8 h-8", tokens.border, tokens.font, "shadow-[2px_2px_0_#000]")}>3</span>
    </div>
  );
}

export function BrutalAvatar() {
  return (
    <div className="flex -space-x-4">
       <div className={cn("w-16 h-16 rounded-full bg-red-400 flex items-center justify-center text-white text-2xl z-30 relative", tokens.border, tokens.font)}>AL</div>
       <div className={cn("w-16 h-16 rounded-full bg-blue-400 flex items-center justify-center text-white text-2xl z-20 relative", tokens.border, tokens.font)}>BO</div>
       <div className={cn("w-16 h-16 rounded-full bg-yellow-300 flex items-center justify-center text-black text-2xl z-10 relative", tokens.border, tokens.font)}>+5</div>
    </div>
  );
}

export function BrutalNavbar() {
  return (
    <nav className={cn("w-full bg-white px-6 py-4 flex items-center justify-between", tokens.border, "shadow-[6px_6px_0_#000]")}>
       <div className={cn(tokens.font, "text-3xl tracking-tighter")}>LOGO.</div>
       <div className="hidden md:flex gap-8">
          {['PRICING', 'DOCS', 'LOGIN'].map(l => <a href="#" key={l} className={cn(tokens.font, tokens.focus, "hover:underline decoration-[3px] underline-offset-[6px]")}>{l}</a>)}
       </div>
       <BrutalBtn size="sm" className="hidden md:block">START</BrutalBtn>
       <button className="md:hidden"><Menu strokeWidth={3} size={28} /></button>
    </nav>
  );
}

export function BrutalTabs() {
  const [act, setAct] = useState(0);
  return (
    <div className="w-full max-w-md">
       <div className="flex border-[3px] border-black bg-gray-200" role="tablist">
          {['OVERVIEW', 'METRICS', 'LOGS'].map((t, i) => (
             <button key={t} role="tab" aria-selected={act===i} onClick={()=>setAct(i)} className={cn("flex-1 py-3 border-r-[3px] border-black last:border-r-0 transition-colors", tokens.font, tokens.focus, act===i ? "bg-black text-white" : "hover:bg-white")}>{t}</button>
          ))}
       </div>
       <div className={cn("p-6 bg-white border-[3px] border-t-0 border-black shadow-[6px_6px_0_#000]")}>
          <h4 className={cn(tokens.font, "text-xl mb-2")}>TAB {act + 1} DATA</h4>
          <p className="font-mono text-sm leading-6">This is the extremely brutal content for the selected tab. Pure information layout without any soft padding.</p>
       </div>
    </div>
  );
}

export function BrutalAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <div className="w-full max-w-md flex flex-col">
      {[1, 2, 3].map(i => (
        <div key={i} className={cn("bg-white border-[3px] border-black mb-[-3px] relative", open === i && 'z-10')}>
          <button onClick={() => setOpen(open === i ? 0 : i)} aria-expanded={open === i} className={cn("w-full flex justify-between p-4 bg-yellow-300 hover:bg-yellow-400 transition-colors", tokens.font, tokens.focus)}>
             FAQ ITEM {i} <ChevronDown className={cn("transition-transform", open === i && "rotate-180")} strokeWidth={3} />
          </button>
          <AnimatePresence>
             {open === i && (
                <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                   <div className="p-4 font-mono text-sm border-t-[3px] border-black bg-white">Detailed answer for item {i} regarding brutalist implementation limits.</div>
                </motion.div>
             )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export function BrutalProgressBar() {
  return (
    <div className="w-full max-w-md flex flex-col gap-2">
      <div className="flex justify-between font-mono font-bold uppercase"><span>Uploading Data...</span><span>88%</span></div>
      <div className={cn("w-full h-8 bg-white border-[3px] border-black p-1", tokens.shadow)}>
         <div className="h-full bg-blue-500 w-[88%] border-r-[3px] border-black relative overflow-hidden">
             <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000, #000 10px, transparent 10px, transparent 20px)' }} />
         </div>
      </div>
    </div>
  );
}

export function BrutalSkeletonLoader() {
  return (
    <div className={cn("max-w-md p-6 bg-white w-full", tokens.border, tokens.shadow)}>
       <div className="w-full h-32 bg-gray-300 animate-pulse border-[3px] border-gray-400 mb-6" />
       <div className="w-3/4 h-8 bg-gray-300 animate-pulse border-[3px] border-gray-400 mb-4" />
       <div className="w-1/2 h-4 bg-gray-300 animate-pulse border-[3px] border-gray-400" />
    </div>
  );
}

export function BrutalBreadcrumb() {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={cn("flex items-center gap-2", tokens.font, "text-sm")}>
        <li><a href="#" className="hover:underline hover:bg-yellow-300 px-1 py-0.5">FILES</a> <span className="mx-2 font-black">/</span></li>
        <li><a href="#" className="hover:underline hover:bg-yellow-300 px-1 py-0.5">DEV</a> <span className="mx-2 font-black">/</span></li>
        <li aria-current="page" className="bg-black text-white px-2 py-0.5">APP.TSX</li>
      </ol>
    </nav>
  );
}

export function BrutalPagination() {
  const [p, setP] = useState(3);
  return (
    <nav className="flex items-end gap-1">
      <BrutalBtn variant="secondary" disabled={p===1} onClick={()=>setP(p-1)} className="px-3"><ChevronLeft strokeWidth={3}/></BrutalBtn>
      {[1,2,3,4,5].map(n => (
         <button key={n} onClick={()=>setP(n)} className={cn("w-12 h-12 flex items-center justify-center text-lg transition-all", tokens.border, tokens.font, tokens.focus, p===n ? "bg-black text-white -translate-y-2 shadow-[4px_4px_0_#000]" : "bg-white hover:bg-yellow-300")}>{n}</button>
      ))}
      <BrutalBtn variant="secondary" disabled={p===5} onClick={()=>setP(p+1)} className="px-3"><ChevronRight strokeWidth={3}/></BrutalBtn>
    </nav>
  );
}

export function BrutalDataTable() {
  return (
    <div className="w-full max-w-2xl overflow-x-auto">
      <table className={cn("w-full bg-white text-left border-collapse", tokens.border, tokens.shadow)}>
         <thead>
           <tr className="bg-black text-white font-mono font-bold text-sm tracking-wider">
              <th className="p-4 border-r-[3px] border-white">USER ID</th>
              <th className="p-4 border-r-[3px] border-white">ROLE</th>
              <th className="p-4">STATUS</th>
           </tr>
         </thead>
         <tbody className="font-mono text-sm font-semibold">
           {[ {id:'U-992', r:'ADMIN', s:'ACTIVE', c:'bg-green-400'}, {id:'U-110', r:'EDITOR', s:'BANNED', c:'bg-red-500 text-white'} ].map((row, i) => (
             <tr key={i} className="border-t-[3px] border-black hover:bg-yellow-100 transition-colors">
               <td className="p-4 border-r-[3px] border-black">{row.id}</td>
               <td className="p-4 border-r-[3px] border-black">{row.r}</td>
               <td className="p-4"><span className={cn("px-2 py-1 border-[3px] border-black", row.c)}>{row.s}</span></td>
             </tr>
           ))}
         </tbody>
      </table>
    </div>
  );
}

export function BrutalColorPicker() {
  const [c, setC] = useState('#fff');
  return (
    <div className={cn("p-4 bg-gray-200 inline-flex flex-col gap-4", tokens.border, tokens.shadow)}>
       <div className={cn("w-full h-24 border-[3px] border-black transition-colors duration-200")} style={{backgroundColor: c}} />
       <div className="flex gap-2">
          {['#fff', '#000', '#fbbf24', '#f87171', '#60a5fa'].map(hex => (
             <button key={hex} onClick={() => setC(hex)} className={cn("w-10 h-10 border-[3px] border-black transition-transform", tokens.focus, c===hex ? "scale-110 shadow-[2px_2px_0_#000]" : "hover:-translate-y-1")} style={{backgroundColor: hex}} aria-label={`Select color ${hex}`} />
          ))}
       </div>
    </div>
  );
}

export function BrutalDatePicker() {
  return (
    <div className={cn("bg-white p-6 max-w-sm", tokens.border, tokens.shadow)}>
       <div className="flex justify-between items-center mb-6">
          <BrutalBtn variant="icon" className="p-1 border-2 shadow-none"><ChevronLeft strokeWidth={3}/></BrutalBtn>
          <span className={cn(tokens.font, "text-xl")}>OCTOBER 2024</span>
          <BrutalBtn variant="icon" className="p-1 border-2 shadow-none"><ChevronRight strokeWidth={3}/></BrutalBtn>
       </div>
       <div className="grid grid-cols-7 gap-2 mb-2 text-center font-mono font-bold text-gray-400">
          {['S','M','T','W','T','F','S'].map((d,i)=><div key={i}>{d}</div>)}
       </div>
       <div className="grid grid-cols-7 gap-2">
          {Array.from({length:31}).map((_, i) => (
             <button key={i} className={cn("w-10 h-10 flex items-center justify-center font-mono font-bold border-[3px] border-black transition-colors", tokens.focus, i===14 ? "bg-red-500 text-white shadow-[2px_2px_0_#000]" : "hover:bg-yellow-300 bg-white")}>
                {i+1}
             </button>
          ))}
       </div>
    </div>
  );
}

// Quick helper icon for the Drawer
function ArrowRight(props:any) { return <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg> }

// ── Export Map ───────────────────────────────────────────────────────────
export const BrutalismComponents = {
  'primary-button': { Component: BrutalPrimaryButton, name: 'Primary Button' },
  'secondary-button': { Component: BrutalSecondaryButton, name: 'Secondary Button' },
  'icon-button': { Component: BrutalIconButton, name: 'Icon Button' },
  'card': { Component: BrutalCard, name: 'Card' },
  'product-card': { Component: BrutalProductCard, name: 'Product Card' },
  'profile-card': { Component: BrutalProfileCard, name: 'Profile Card' },
  'text-input': { Component: BrutalTextInput, name: 'Text Input' },
  'password-input': { Component: BrutalPasswordInput, name: 'Password Input' },
  'search-input': { Component: BrutalSearchInput, name: 'Search Input' },
  'dropdown': { Component: BrutalDropdown, name: 'Dropdown / Select' },
  'checkbox': { Component: BrutalCheckbox, name: 'Checkbox' },
  'radio-button': { Component: BrutalRadioButton, name: 'Radio Button' },
  'toggle-switch': { Component: BrutalToggleSwitch, name: 'Toggle Switch' },
  'slider': { Component: BrutalSlider, name: 'Slider / Range' },
  'modal': { Component: BrutalModal, name: 'Modal / Dialog' },
  'drawer': { Component: BrutalDrawer, name: 'Drawer / Side Panel' },
  'toast': { Component: BrutalToast, name: 'Toast / Notification' },
  'tooltip': { Component: BrutalTooltip, name: 'Tooltip' },
  'badge': { Component: BrutalBadge, name: 'Badge / Tag' },
  'avatar': { Component: BrutalAvatar, name: 'Avatar' },
  'navbar': { Component: BrutalNavbar, name: 'Navigation Bar' },
  'tabs': { Component: BrutalTabs, name: 'Tabs' },
  'accordion': { Component: BrutalAccordion, name: 'Accordion / FAQ' },
  'progress-bar': { Component: BrutalProgressBar, name: 'Progress Bar' },
  'skeleton-loader': { Component: BrutalSkeletonLoader, name: 'Skeleton Loader' },
  'breadcrumb': { Component: BrutalBreadcrumb, name: 'Breadcrumb' },
  'pagination': { Component: BrutalPagination, name: 'Pagination' },
  'data-table': { Component: BrutalDataTable, name: 'Data Table' },
  'color-picker': { Component: BrutalColorPicker, name: 'Color Picker' },
  'date-picker': { Component: BrutalDatePicker, name: 'Date Picker / Calendar' },
};
