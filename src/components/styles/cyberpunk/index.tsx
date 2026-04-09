import React, { useState, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, ShoppingCart, Star, Search, Eye, EyeOff, X, ChevronDown,
  ChevronLeft, ChevronRight, Check, Share2, Bookmark, Bell, User,
  Mail, Menu, Zap, Terminal, AlertTriangle
} from 'lucide-react';

/* ==========================================================================
   CYBERPUNK STYLE - PRODUCTION DEPLOYMENT
   A robust, strictly typed UI library for Cyberpunk web applications.
   Focus: High-contrast neon glows, harsh brutal cuts, glitch hover states.
   ========================================================================== */

const tokens = {
  container: 'bg-black border border-cyan-500/30 text-cyan-50',
  glowHover: 'hover:shadow-[0_0_15px_rgba(0,255,255,0.6)] hover:border-cyan-400',
  glowActive: 'active:shadow-[0_0_30px_rgba(255,0,255,0.8)] active:border-fuchsia-500',
  focus: 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black',
  font: 'font-mono uppercase tracking-widest',
  transition: 'transition-all duration-150',
  colors: {
    primary: 'bg-yellow-400 text-black border-2 border-yellow-400 hover:bg-yellow-300 hover:shadow-[0_0_20px_rgba(250,204,21,0.6)]',
    secondary: 'bg-transparent text-cyan-400 border-2 border-cyan-500 hover:bg-cyan-950/50 hover:shadow-[0_0_15px_rgba(0,255,255,0.5)]',
    danger: 'bg-red-600 text-white border-2 border-red-500 hover:bg-red-500 hover:shadow-[0_0_20px_rgba(220,38,38,0.7)]',
    success: 'bg-emerald-500 text-black border-2 border-emerald-400 hover:bg-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.7)]',
    ghost: 'bg-transparent text-gray-400 hover:text-white border-2 border-transparent hover:border-gray-700',
    icon: 'bg-transparent text-cyan-400 border-2 border-cyan-500 hover:bg-cyan-950/50 hover:shadow-[0_0_15px_rgba(0,255,255,0.5)]',
  }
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

export const CyberBtn = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary', size = 'md', isLoading, className, children, disabled, ...props
}, ref) => {
  const sizeClasses = {
    sm: 'px-4 py-1.5 text-xs',
    md: 'px-6 py-2.5 text-sm font-bold',
    lg: 'px-10 py-4 text-base font-bold',
    icon: 'p-2'
  };

  const isInteractive = !disabled && !isLoading;
  const { onAnimationStart, onDrag, onDragStart, onDragEnd, ...restProps } = props as any;

  return (
    <motion.button
      ref={ref}
      disabled={disabled || isLoading}
      aria-disabled={disabled || isLoading}
      whileHover={isInteractive && variant !== 'ghost' ? { x: 2, y: -2 } : {}}
      whileTap={isInteractive ? { scale: 0.98 } : {}}
      className={cn(
        'relative overflow-hidden',
        tokens.font, tokens.focus, sizeClasses[size], tokens.colors[variant],
        tokens.transition,
        disabled && 'opacity-40 cursor-not-allowed grayscale shadow-none hover:shadow-none hover:translate-x-0 hover:translate-y-0',
        className
      )}
      style={{
        clipPath: variant !== 'icon' ? 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' : undefined
      }}
      {...restProps}
    >
      <div className="relative z-10 flex items-center justify-center gap-2">
        {isLoading ? (
          <>
            <Terminal className="animate-pulse" size={16} />
            PROCESSING_
          </>
        ) : children}
      </div>
      {/* Glitch Overlay via pseudo-element simulation */}
      {!disabled && variant !== 'ghost' && (
        <span className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:animate-[glitch_0.2s_ease-in-out_infinite] mix-blend-overlay pointer-events-none" />
      )}
    </motion.button>
  );
});
CyberBtn.displayName = 'CyberBtn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const CyberInput = forwardRef<HTMLInputElement, InputProps>(({
  error, leftIcon, rightIcon, className, disabled, ...props
}, ref) => {
  return (
    <div className="w-full flex flex-col gap-1 text-left relative group">
      <div className="relative">
        <div className="absolute inset-0 bg-cyan-900/20 translate-x-1 translate-y-1 z-0 mix-blend-screen opacity-50 group-focus-within:opacity-100 transition-opacity pointer-events-none" />
        
        {leftIcon && <div className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-500 z-10">{leftIcon}</div>}
        <input
          ref={ref}
          disabled={disabled}
          aria-invalid={!!error}
          className={cn(
            'w-full px-4 py-3 bg-black/80 border-l-[4px] border-b-[2px] border-r border-t text-cyan-50 relative z-10',
            tokens.font, tokens.focus, tokens.transition,
            'placeholder:text-cyan-900/70',
            !disabled && 'focus:bg-black focus:border-l-fuchsia-500 focus:border-b-cyan-400 focus:shadow-[inset_0_0_15px_rgba(0,255,255,0.1)]',
            error ? 'border-red-500 shadow-[0_0_10px_rgba(255,0,0,0.5)]' : 'border-cyan-800',
            leftIcon && 'pl-12', rightIcon && 'pr-12',
            disabled && 'opacity-50 cursor-not-allowed',
            className
          )}
          {...props}
        />
        {rightIcon && <div className="absolute right-4 top-1/2 -translate-y-1/2 text-cyan-500 z-10">{rightIcon}</div>}
      </div>
      {error && <span aria-live="polite" className="text-xs text-red-500 font-bold tracking-widest bg-black px-1 mt-1 inline-block border-l-2 border-red-500 shadow-[0_0_5px_rgba(255,0,0,0.5)]">ERR: {error}</span>}
    </div>
  );
});
CyberInput.displayName = 'CyberInput';

export const CyberBox = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { 
  interactive?: boolean, variant?: 'surface'|'hologram' 
}>(({ interactive, variant = 'surface', className, children, ...props }, ref) => {
  const { onAnimationStart, onDrag, onDragStart, onDragEnd, ...restProps } = props as any;
  return (
    <motion.div
      ref={ref}
      tabIndex={interactive ? 0 : undefined}
      role={interactive ? 'button' : 'region'}
      className={cn(
        'relative bg-black/90 p-6',
        tokens.font,
        variant === 'surface' && 'border border-cyan-800 shadow-[inset_0_0_20px_rgba(0,255,255,0.05)]',
        variant === 'hologram' && 'border-[2px] border-cyan-500 bg-cyan-950/20 backdrop-blur-md shadow-[0_0_20px_rgba(0,255,255,0.2)]',
        interactive && tokens.focus,
        interactive && 'cursor-pointer hover:bg-gray-950 hover:border-fuchsia-500 transition-colors duration-150',
        className
      )}
      style={{
        clipPath: 'polygon(15px 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%, 0 15px)'
      }}
      {...restProps}
    >
      {/* Cyberpunk Scanner Line */}
      {interactive && <div className="absolute top-0 left-0 w-full h-[2px] bg-fuchsia-500 opacity-0 hover:opacity-100 hover:animate-[scan_2s_linear_infinite]" />}
      {children}
    </motion.div>
  );
});
CyberBox.displayName = 'CyberBox';

// ============================================================================
// 2. SHOWCASE EXPORTS
// ============================================================================

export function CyberPrimaryButton() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="flex flex-wrap gap-6 items-center bg-gray-900 p-6 rounded-xl border border-gray-800 border-dashed">
      <CyberBtn>INITIALIZE</CyberBtn>
      <CyberBtn 
        variant="danger" 
        isLoading={loading} 
        onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}
      >
        OVERLOAD CORE
      </CyberBtn>
      <CyberBtn disabled>LOCKED</CyberBtn>
      <CyberBtn size="sm" variant="success">UPLINK_ESTAB</CyberBtn>
    </div>
  );
}

export function CyberSecondaryButton() {
  return (
    <div className="flex flex-wrap gap-4 p-6 bg-gray-900 rounded-xl border border-gray-800 border-dashed">
      <CyberBtn variant="secondary">ACCESS ARCHIVE</CyberBtn>
      <CyberBtn variant="secondary" className="gap-2 flex items-center">
        <Zap size={16} /> BOOST SIGNAL
      </CyberBtn>
      <CyberBtn variant="ghost">ABORT SEQUENCE</CyberBtn>
    </div>
  );
}

export function CyberIconButton() {
  const [liked, setLiked] = useState(false);
  return (
    <div className="flex flex-wrap gap-4 bg-gray-900 p-6 rounded-xl border border-gray-800 border-dashed">
      <CyberBtn variant="secondary" aria-label="Like" onClick={() => setLiked(!liked)} className={liked ? 'bg-fuchsia-900/40 border-fuchsia-500 shadow-[0_0_15px_rgba(255,0,255,0.5)]' : ''}>
        <Heart size={20} className={cn("transition-colors", liked ? 'fill-fuchsia-400 text-fuchsia-400' : 'text-cyan-400')} />
      </CyberBtn>
      <CyberBtn variant="secondary" aria-label="Bookmark"><Bookmark size={20} className="text-cyan-400" /></CyberBtn>
      <CyberBtn variant="secondary" aria-label="Share"><Share2 size={20} className="text-yellow-400" /></CyberBtn>
    </div>
  );
}

export function CyberCard() {
  return (
    <CyberBox interactive className="max-w-sm">
      <div className="flex justify-between items-start mb-6">
         <div className="w-12 h-12 flex items-center justify-center bg-yellow-400 text-black font-bold text-2xl" style={{ clipPath: 'polygon(5px 0, 100% 0, 100% calc(100% - 5px), calc(100% - 5px) 100%, 0 100%, 0 5px)' }}>
            N
         </div>
         <span className="text-xs text-fuchsia-500 border border-fuchsia-500/30 px-2 py-1 bg-fuchsia-950/50">SEC: 3</span>
      </div>
      <h3 className="text-xl text-white font-bold mb-2">NEURAL DECK v2.4</h3>
      <p className="text-cyan-600/80 text-xs leading-relaxed mb-6 font-mono normal-case">
        Military-grade ICE breaker unit. Warning: unauthorized access will result in immediate neurological backlash.
      </p>
      <div className="w-full h-1 bg-gray-900 overflow-hidden">
         <div className="h-full w-2/3 bg-cyan-400 shadow-[0_0_10px_rgba(0,255,255,0.8)]" />
      </div>
      <div className="flex justify-between mt-2 text-[10px] text-cyan-500">
         <span>PWR: STABLE</span>
         <span>CAP: 66%</span>
      </div>
    </CyberBox>
  );
}

export function CyberProductCard() {
  const [added, setAdded] = useState(false);
  return (
    <CyberBox variant="hologram" className="overflow-hidden max-w-sm flex flex-col p-0">
      <div className="h-48 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIiAvPgo8cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBmaWxsPSIjMDFmZjcwIiAvPgo8L3N2Zz4=')] flex items-center justify-center border-b-[2px] border-cyan-500 relative">
        <div className="absolute inset-0 bg-cyan-500/10 mix-blend-screen" />
        <span className="text-8xl filter drop-shadow-[0_0_15px_rgba(250,204,21,1)] relative z-10 transform scale-x-110">🔫</span>
      </div>
      <div className="p-6 flex flex-col gap-4 bg-black/90">
        <div className="flex justify-between items-start">
           <div>
             <h3 className="text-xl text-yellow-400 font-bold">SMG-99 "VIPER"</h3>
             <p className="text-cyan-700 text-xs font-mono">STREET-LEGAL EDITION</p>
           </div>
        </div>
        <div className="flex items-center justify-between mt-4">
           <span className="text-white text-2xl drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">¥4,500</span>
           <CyberBtn 
             variant={added ? 'ghost' : 'primary'} 
             onClick={() => setAdded(!added)}
           >
             {added ? 'IN_CART' : 'ACQUIRE'}
           </CyberBtn>
        </div>
      </div>
    </CyberBox>
  );
}

export function CyberProfileCard() {
  return (
    <CyberBox className="max-w-xs flex flex-col items-center relative overflow-visible mt-10 p-t-16 group">
      <div className="absolute -top-12 w-24 h-24 bg-cyan-950 border-[2px] border-cyan-400 p-1 group-hover:border-fuchsia-500 transition-colors" style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}>
        <div className="w-full h-full bg-black flex items-center justify-center text-4xl text-cyan-400 filter drop-shadow-[0_0_5px_rgba(0,255,255,0.8)] font-black">
          V
        </div>
      </div>
      <div className="mt-10 text-center w-full">
        <h3 className="text-xl text-white font-bold tracking-[0.2em] mb-1">VALERIE</h3>
        <p className="text-fuchsia-500 text-[10px] bg-fuchsia-950/30 inline-block px-2 py-1 mb-6 border border-fuchsia-500/20">CLASS: MERCENARY</p>
        
        <div className="grid grid-cols-2 gap-px bg-cyan-900/50 mb-6 border border-cyan-800">
          <div className="bg-black py-4">
            <span className="block text-xl text-yellow-400 drop-shadow-[0_0_5px_rgba(250,204,21,0.5)]">Lvl.50</span>
            <span className="text-[9px] text-cyan-700">STREET CRED</span>
          </div>
          <div className="bg-black py-4">
            <span className="block text-xl text-white">8/10</span>
            <span className="text-[9px] text-cyan-700">BODY CYBERNETICS</span>
          </div>
        </div>
        <CyberBtn className="w-full">HIRE_FIXER</CyberBtn>
      </div>
    </CyberBox>
  );
}

export function CyberTextInput() {
  const [val, setVal] = useState('');
  const [err, setErr] = useState('');
  return (
    <div className="space-y-6 max-w-sm w-full bg-gray-950 p-6 rounded-xl border border-gray-800 border-dashed">
      <label className="block w-full">
        <span className="block mb-2 text-xs text-yellow-500 tracking-widest font-mono">CONNECTION_ID //</span>
        <CyberInput 
          value={val} 
          onChange={e => { setVal(e.target.value); setErr(e.target.value.length < 5 && e.target.value.length > 0 ? 'INVALID_SYNTAX' : ''); }}
          placeholder="ENTER IP OR HANDLE" 
          error={err}
          leftIcon={<Terminal size={18} />}
        />
      </label>
      <label className="block w-full">
        <span className="block mb-2 text-xs text-cyan-900 tracking-widest font-mono">ENCRYPTION_KEY //</span>
        <CyberInput disabled placeholder="SYS_LOCKED" />
      </label>
    </div>
  );
}

export function CyberPasswordInput() {
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState('');
  return (
    <div className="max-w-sm w-full bg-gray-950 p-6 rounded-xl border border-gray-800 border-dashed">
      <label className="block w-full">
        <span className="block mb-2 text-xs text-fuchsia-500 tracking-widest font-mono flex items-center justify-between">
           OVERRIDE_PASS //
           <span className="text-[8px] bg-red-950 border border-red-500 px-1 text-red-500">ROOT_REQ</span>
        </span>
        <CyberInput 
          type={show ? 'text' : 'password'}
          value={pw}
          onChange={e => setPw(e.target.value)}
          placeholder="**********"
          rightIcon={
            <button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)} className="text-cyan-500 hover:text-white transition-colors">
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
        />
      </label>
      {pw && (
        <div className="mt-2 text-[10px] font-mono text-cyan-600 animate-pulse">
           [DECRYPTING... ENTR:{pw.length * 12}]
        </div>
      )}
    </div>
  );
}

export function CyberSearchInput() {
  const [q, setQ] = useState('');
  return (
    <div className="max-w-sm w-full bg-gray-950 p-6 rounded-xl border border-gray-800 border-dashed">
      <span className="block mb-2 text-[10px] text-cyan-700">DATA_ARCHIVE_QUERY:</span>
      <CyberInput 
         value={q} onChange={e => setQ(e.target.value)}
         leftIcon={<Search size={18} className="text-yellow-500" />}
         rightIcon={q ? <button onClick={() => setQ('')} className="p-1 hover:text-red-500"><X size={14} /></button> : undefined}
         placeholder="SEARCH MATRIX..."
       />
    </div>
  );
}

export function CyberDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('PROXY_NODE_1');
  const opts = ['PROXY_NODE_1', 'SUBNET_ALPHA', 'DARKNET_GATE', 'LOCAL_HOST'];
  
  return (
    <div className="relative max-w-xs w-full">
      <button
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn(
          'w-full flex items-center justify-between px-4 py-3 bg-black border-l-[4px] border border-cyan-800',
          tokens.font, tokens.focus,
          open ? 'border-l-fuchsia-500 text-fuchsia-400 bg-cyan-950/30' : 'border-l-yellow-400 text-cyan-200 hover:bg-gray-900 hover:border-l-yellow-300'
        )}
      >
        <span className="text-sm">{selected}</span>
        <ChevronDown size={18} className={cn('transition-transform', open && 'rotate-180')} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            role="listbox"
            className={cn(
              'absolute top-full left-0 right-0 mt-1 z-50 bg-black border border-t-0 border-cyan-800 overflow-hidden'
            )}
          >
            {opts.map(opt => (
              <li key={opt}>
                <button
                  role="option"
                  aria-selected={selected === opt}
                  onClick={() => { setSelected(opt); setOpen(false); }}
                  className={cn(
                    'w-full text-left px-4 py-3 text-sm transition-colors border-b border-cyan-900/50 last:border-0 font-mono tracking-wider',
                    tokens.focus,
                    selected === opt ? 'bg-cyan-900/40 text-cyan-400 font-bold border-l-2 border-l-cyan-400' : 'text-gray-500 hover:bg-gray-900 hover:text-gray-300'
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

export function CyberCheckbox() {
  const [on, setOn] = useState(false);
  return (
    <label className="flex items-center gap-4 cursor-pointer group max-w-sm bg-gray-900 p-4 border border-cyan-900/30">
      <div className={cn('relative w-6 h-6 border-[2px] transition-colors', on ? 'border-fuchsia-500 bg-fuchsia-950' : 'border-cyan-800 bg-black group-hover:border-cyan-500')} style={{ clipPath: 'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)' }}>
        <input type="checkbox" className="sr-only peer" checked={on} onChange={e => setOn(e.target.checked)} />
        <div className="absolute inset-[-4px] border-2 border-transparent peer-focus-visible:border-yellow-400" />
        <AnimatePresence>
           {on && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute inset-0 flex items-center justify-center"><Check strokeWidth={4} size={14} className="text-fuchsia-400 drop-shadow-[0_0_5px_rgba(255,0,255,0.8)]" /></motion.div>}
        </AnimatePresence>
      </div>
      <span className={cn(tokens.font, "text-sm", on ? "text-fuchsia-400" : "text-cyan-600 group-hover:text-cyan-400")}>STEALTH_MODE</span>
    </label>
  );
}

export function CyberRadioButton() {
  const [val, setVal] = useState('ATK');
  return (
    <div className="flex gap-1 bg-black p-1 border border-cyan-900 font-mono text-sm max-w-xs">
      {['ATK', 'DEF', 'BAL'].map(opt => (
        <label key={opt} className="flex-1 cursor-pointer">
          <input type="radio" value={opt} checked={val === opt} onChange={() => setVal(opt)} className="sr-only peer" />
          <div className={cn('px-2 py-2 text-center transition-all peer-focus-visible:ring-2 peer-focus-visible:ring-yellow-400 peer-focus-visible:ring-inset', val === opt ? 'bg-cyan-500 text-black font-bold shadow-[0_0_10px_rgba(0,255,255,0.5)]' : 'bg-transparent text-cyan-700 hover:text-cyan-400 hover:bg-gray-900')}>{opt}</div>
        </label>
      ))}
    </div>
  );
}

export function CyberToggleSwitch() {
  const [on, setOn] = useState(false);
  return (
    <label className="flex items-center gap-4 cursor-pointer font-mono p-4 bg-gray-950 border border-gray-800 border-dashed inline-flex">
      <span className={cn('text-xs tracking-widest', !on ? 'text-cyan-400 font-bold' : 'text-gray-600')}>SYS_OFF</span>
      <button
        role="switch"
        aria-checked={on}
        onClick={() => setOn(!on)}
        className={cn('relative w-16 h-6 border-[2px] transition-colors', tokens.focus, on ? 'border-yellow-400 bg-yellow-950/30' : 'border-cyan-800 bg-black')}
        style={{ clipPath: 'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)' }}
      >
        <motion.div
          animate={{ x: on ? 38 : -2 }}
          transition={{ type: 'tween', ease: 'easeOut', duration: 0.15 }}
          className={cn("absolute top-[-3px] w-5 h-6", on ? "bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.8)]" : "bg-cyan-600")}
          style={{ clipPath: 'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)' }}
        />
      </button>
      <span className={cn('text-xs tracking-widest', on ? 'text-yellow-400 font-bold drop-shadow-[0_0_5px_rgba(250,204,21,0.8)]' : 'text-gray-600')}>SYS_ON</span>
    </label>
  );
}

export function CyberSlider() {
  const [val, setVal] = useState(85);
  return (
    <div className="w-full max-w-sm bg-black p-6 border border-cyan-900/50">
      <div className="flex justify-between items-center mb-4 font-mono">
         <span className="text-fuchsia-500 text-xs tracking-widest">OVERCLOCK_LIMIT //</span>
         <span className="text-yellow-400 text-lg drop-shadow-[0_0_5px_rgba(250,204,21,0.8)]">{val}%</span>
      </div>
      <div className="relative w-full h-4 bg-gray-950 border border-cyan-900 overflow-hidden" style={{ clipPath: 'polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)' }}>
        <div className="absolute top-0 left-0 bottom-0 bg-[repeating-linear-gradient(45deg,#f0f,#f0f_4px,#909_4px,#909_8px)] transition-all ease-linear" style={{ width: `${val}%` }} />
        <input 
          type="range" min="0" max="100" value={val} onChange={e => setVal(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
        />
      </div>
    </div>
  );
}

export function CyberModal() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <CyberBtn onClick={() => setOpen(true)}>HACK_MAINFRAME</CyberBtn>
      <AnimatePresence>
        {open && (
           <motion.div
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
             className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIiBmaWxsLW9wYWNpdHk9IjAuMSIgLz4KPHJlY3Qgd2lkdGg9IjEiIGhlaWdodD0iMSIgZmlsbD0iIzBjamZmZSIgZmlsbC1vcGFjaXR5PSIwLjA1IiAvPgo8L3N2Zz4=')]"
           >
             <motion.div
               role="dialog" aria-modal="true"
               initial={{ scale: 0.95, opacity: 0, filter: 'hue-rotate(90deg)' }} 
               animate={{ scale: 1, opacity: 1, filter: 'hue-rotate(0deg)' }} 
               exit={{ scale: 1.05, opacity: 0 }}
               transition={{ duration: 0.2 }}
               className={cn("w-full max-w-lg bg-black border-2 border-red-500 p-8 shadow-[0_0_30px_rgba(255,0,0,0.3)] relative overflow-hidden")}
               style={{ clipPath: 'polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)' }}
             >
                <div className="absolute top-0 right-10 w-32 h-2 bg-red-500/50" />
                <div className="absolute top-0 left-0 bottom-0 w-1 bg-[repeating-linear-gradient(180deg,#f00,#f00_2px,transparent_2px,transparent_6px)]" />

                 <div className="flex justify-between items-start mb-6 border-b border-red-900/50 pb-4">
                    <div>
                        <h2 className="text-3xl font-black text-red-500 font-mono flex items-center gap-2 tracking-widest"><AlertTriangle size={28}/> ALERT_</h2>
                        <span className="text-[10px] text-red-500/50 font-mono">TRACE_DETECTED_ORIGIN:UNKNOWN</span>
                    </div>
                    <button onClick={() => setOpen(false)} className={cn("p-2 bg-red-950/30 text-red-500 hover:bg-red-500 hover:text-black transition-colors border border-red-500", tokens.focus)}><X size={20} /></button>
                 </div>
                 <p className="text-red-200/80 font-mono text-sm leading-relaxed mb-8">
                   Unauthorized access attempt logged. Corporate ICE is deploying countermeasures. Immediate disconnect advised to prevent neural feedback loop.
                 </p>
                 <div className="flex gap-4">
                    <CyberBtn className="flex-1" variant="ghost" onClick={() => setOpen(false)}>IGNORE_WARNING</CyberBtn>
                    <CyberBtn className="flex-1" variant="danger" onClick={() => setOpen(false)}>JACK_OUT</CyberBtn>
                 </div>
             </motion.div>
           </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function CyberDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <CyberBtn variant="secondary" onClick={() => setOpen(true)}><Menu size={18} className="mr-2"/> OPEN_DECK</CyberBtn>
      <AnimatePresence>
        {open && (
           <>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-black/60" onClick={() => setOpen(false)} />
             <motion.div role="dialog" aria-modal="true" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ ease: 'circOut', duration: 0.2 }}
               className={cn("fixed top-0 right-0 bottom-0 w-80 bg-black z-50 flex flex-col border-l-2 border-cyan-500 shadow-[-10px_0_30px_rgba(0,255,255,0.1)]")}
             >
               <div className="p-6 bg-cyan-950/40 border-b border-cyan-800 flex justify-between items-center">
                  <div>
                      <span className="text-cyan-400 text-xl font-bold font-mono tracking-widest">SYSTEM_MENU</span>
                      <div className="text-[9px] text-cyan-600 font-mono mt-1">VER: 9.2.4_BETA</div>
                  </div>
                  <button onClick={() => setOpen(false)} className={cn("p-2 text-cyan-500 border border-cyan-800 hover:bg-cyan-400 hover:text-black transition-colors", tokens.focus)}><X size={20} /></button>
               </div>
               <div className="flex-1 p-6 flex flex-col gap-4 font-mono">
                 {['NEURAL_LINK', 'INVENTORY', 'DATABASE', 'LOGOUT'].map((link, i) => (
                   <button key={i} className={cn("w-full text-left p-4 border border-cyan-900/50 hover:border-fuchsia-500 text-cyan-600 hover:text-fuchsia-400 hover:bg-fuchsia-950/20 transition-all group relative", tokens.focus)} style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}>
                     <span className="absolute left-0 top-0 bottom-0 w-1 bg-fuchsia-500 scale-y-0 group-hover:scale-y-100 transition-transform origin-top" />
                     {link} 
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

export function CyberToast() {
  const [toasts, setToasts] = useState<{id:number; msg:string}[]>([]);
  return (
    <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 border-dashed">
      <CyberBtn onClick={() => setToasts(p => [...p, { id: Date.now(), msg: 'DATA_UPLOAD_COMPLETE: 402B' }])}>SPAWN_LOG</CyberBtn>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
         <AnimatePresence>
            {toasts.map(t => (
               <motion.div key={t.id} layout initial={{ opacity: 0, x: 50, filter: 'blur(4px)' }} animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -20, filter: 'blur(4px)' }}
                 className={cn("px-6 py-4 min-w-[320px] bg-black border-[2px] border-yellow-400 text-yellow-400 font-mono text-sm tracking-wide flex items-center justify-between pointer-events-auto shadow-[0_0_15px_rgba(250,204,21,0.3)]")}
                 style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}
               >
                 <span><span className="text-white mr-2">&gt;</span> {t.msg}</span>
                 <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className={cn(tokens.focus, "ml-auto text-yellow-600 hover:text-white")}><X size={16} /></button>
               </motion.div>
            ))}
         </AnimatePresence>
      </div>
    </div>
  );
}

export function CyberTooltip() {
  const [hover, setHover] = useState(false);
  return (
    <div className="relative inline-flex bg-gray-900 p-8 rounded-xl border border-gray-800 border-dashed">
      <span onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)} tabIndex={0} aria-describedby="cy-tt" className={cn("font-mono text-cyan-400 border-b border-dashed border-cyan-400 cursor-help", tokens.focus)}>
         HOVER_ME_
      </span>
      <AnimatePresence>
         {hover && (
            <motion.div id="cy-tt" role="tooltip" initial={{ opacity: 0, y: -5, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className={cn("absolute bottom-full mb-4 left-1/2 -translate-x-1/2 px-4 py-2 text-xs font-mono tracking-widest z-50 bg-black text-cyan-50 border border-cyan-500 shadow-[0_0_10px_rgba(0,255,255,0.4)] whitespace-nowrap")}
              style={{ clipPath: 'polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)' }}
            >
              HIDDEN_METADATA_ACCESSED
              <div className="absolute top-0 right-0 w-2 h-2 bg-yellow-400" />
            </motion.div>
         )}
      </AnimatePresence>
    </div>
  );
}

export function CyberBadge() {
  return (
    <div className="flex gap-4">
      <span className="px-3 py-1 text-[10px] font-mono bg-fuchsia-950/50 text-fuchsia-400 border border-fuchsia-500 shadow-[0_0_10px_rgba(255,0,255,0.3)]">CLASSIFIED</span>
      <span className="px-3 py-1 text-[10px] font-mono bg-yellow-400 text-black font-bold shadow-[0_0_10px_rgba(250,204,21,0.6)]">HIGH_VOLTAGE</span>
      <div className="relative">
         <Bell size={24} className="text-cyan-500" />
         <span className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center bg-red-600 text-white font-mono text-[9px] font-bold shadow-[0_0_10px_rgba(220,38,38,0.8)]" style={{ clipPath: 'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)' }}>99</span>
      </div>
    </div>
  );
}

export function CyberAvatar() {
  return (
    <div className="flex gap-3">
       <div className="w-14 h-14 bg-cyan-950 border-2 border-cyan-400 flex items-center justify-center text-cyan-400 text-xl font-bold font-mono shadow-[0_0_10px_rgba(0,255,255,0.3)]" style={{ clipPath: 'polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)' }}>N1</div>
       <div className="w-14 h-14 bg-fuchsia-950 border-2 border-fuchsia-500 flex items-center justify-center text-fuchsia-400 text-xl font-bold font-mono shadow-[0_0_10px_rgba(255,0,255,0.3)] relative">
          V2
          <div className="absolute top-0 right-0 w-2 h-2 bg-yellow-400" />
       </div>
    </div>
  );
}

export function CyberNavbar() {
  return (
    <nav className="w-full px-6 py-4 bg-black border-b border-cyan-800 flex items-center justify-between shadow-[0_4px_20px_rgba(0,255,255,0.1)] relative">
       {/* Decorative top line */}
       <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-yellow-400" />
       
       <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-yellow-400" style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }} />
          <span className="text-xl font-mono font-black text-white tracking-widest">NEXUS</span>
       </div>
       <div className="hidden md:flex gap-8 font-mono text-xs tracking-widest">
          {['CORP_DATA', 'BLACK_ICE', 'NET_RUNNER'].map(l => <a href="#" key={l} className={cn(tokens.focus, "text-cyan-600 hover:text-yellow-400 transition-colors p-1")}>{l}</a>)}
       </div>
       <CyberBtn size="sm" className="hidden md:block">CONNECT</CyberBtn>
       <button className="md:hidden text-cyan-500"><Menu size={24} /></button>
    </nav>
  );
}

export function CyberTabs() {
  const [act, setAct] = useState(0);
  const tabs = ['HARDWARE', 'SOFTWARE', 'NETWORK'];
  return (
    <div className="w-full max-w-lg font-mono">
       <div className="flex gap-1" role="tablist">
          {tabs.map((t, i) => (
             <button key={t} role="tab" aria-selected={act===i} onClick={()=>setAct(i)} 
               className={cn("px-4 py-2 text-xs tracking-widest transition-all border border-b-0", tokens.focus, act===i ? "bg-cyan-900/30 text-cyan-400 border-cyan-500 shadow-[0_-5px_10px_rgba(0,255,255,0.1)]" : "bg-black text-cyan-800 border-gray-900 hover:bg-gray-950 hover:text-cyan-600")}
               style={{ clipPath: 'polygon(8px 0, 100% 0, 100% 100%, 0 100%)' }}
             >
                {t}
             </button>
          ))}
       </div>
       <div className="p-6 bg-black border border-cyan-500 shadow-[0_0_15px_rgba(0,255,255,0.15)] relative" style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%)' }}>
          <div className="absolute bottom-0 right-0 w-4 h-4 bg-cyan-500" style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }} />
          <h4 className="text-lg text-white font-bold mb-4">// {tabs[act]}_SPECS</h4>
          <p className="text-xs text-cyan-700 leading-relaxed">System component {tabs[act]} loaded. All diagnostics are currently running in the green zone. Proceed with caution when overclocking.</p>
       </div>
    </div>
  );
}

export function CyberAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="w-full max-w-lg flex flex-col gap-2 font-mono">
      {[1, 2, 3].map(i => (
        <div key={i} className={cn("border border-cyan-900/50 bg-black p-0.5", open === i && "border-yellow-500/50 shadow-[0_0_10px_rgba(250,204,21,0.2)]")}>
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className={cn("w-full flex justify-between items-center px-4 py-3 text-left text-xs tracking-widest transition-colors", tokens.focus, open === i ? "bg-yellow-900/30 text-yellow-400" : "text-cyan-600 hover:bg-gray-900 hover:text-cyan-400")}>
             PROTOCOL_{i}_OVERRIDE <ChevronDown className={cn("transition-transform duration-300", open === i && "rotate-180")} size={14} />
          </button>
          <AnimatePresence>
             {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                   <div className="p-4 text-xs text-cyan-700 leading-relaxed border-t border-yellow-900/40">
                     Override authorization granted. Beware: altering core protocols disables the failsafe mechanisms globally.
                   </div>
                </motion.div>
             )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export function CyberProgressBar() {
  return (
    <div className="w-full max-w-md flex flex-col gap-2 font-mono">
      <div className="flex justify-between text-xs tracking-widest text-fuchsia-500 font-bold"><span>UPLOADING_VIRUS</span><span>64%</span></div>
      <div className="w-full h-8 bg-black border border-fuchsia-900 p-1">
         <motion.div 
            initial={{ width: 0 }} animate={{ width: '64%' }} transition={{ duration: 0.5 }}
            className="h-full bg-[repeating-linear-gradient(45deg,#d946ef,#d946ef_8px,transparent_8px,transparent_16px)] shadow-[0_0_15px_rgba(217,70,239,0.5)] border-r-2 border-fuchsia-300"
         />
      </div>
    </div>
  );
}

export function CyberSkeletonLoader() {
  return (
    <div className="max-w-md w-full p-6 flex flex-col gap-4 bg-black border border-cyan-900">
       <div className="w-1/3 h-4 bg-cyan-950 animate-pulse border-l-2 border-cyan-800" />
       <div className="w-full h-24 bg-cyan-950/50 animate-pulse border border-cyan-900/50" />
       <div className="flex gap-2">
         <div className="w-1/2 h-8 bg-cyan-950 animate-pulse border-b-2 border-cyan-800" />
         <div className="w-1/2 h-8 bg-cyan-950 animate-pulse border-b-2 border-cyan-800" />
       </div>
    </div>
  );
}

export function CyberBreadcrumb() {
  return (
    <nav aria-label="Breadcrumb" className="font-mono text-xs tracking-widest">
      <ol className="flex items-center gap-2">
        <li><a href="#" className={cn(tokens.focus, "text-cyan-700 hover:text-cyan-400 p-1")}>ROOT</a></li>
        <li className="text-cyan-900">\</li>
        <li><a href="#" className={cn(tokens.focus, "text-cyan-700 hover:text-cyan-400 p-1")}>SYS_32</a></li>
        <li className="text-cyan-900">\</li>
        <li aria-current="page" className="text-yellow-400 bg-yellow-950/40 px-2 py-0.5 border border-yellow-500/50 shadow-[0_0_10px_rgba(250,204,21,0.2)]">CORE_FILE</li>
      </ol>
    </nav>
  );
}

export function CyberPagination() {
  const [p, setP] = useState(2);
  return (
    <nav className="flex items-center gap-1 font-mono text-sm">
      <CyberBtn variant="secondary" size="icon" disabled={p===1} onClick={()=>setP(p-1)} className="w-10 h-10 flex text-xs justify-center items-center">PREV</CyberBtn>
      {[1,2,3].map(n => (
         <button key={n} onClick={()=>setP(n)} className={cn("w-10 h-10 flex items-center justify-center transition-all", tokens.focus, p===n ? "bg-fuchsia-500 text-black font-bold shadow-[0_0_10px_rgba(255,0,255,0.6)] scale-110 z-10" : "bg-black border border-cyan-900 text-cyan-700 hover:border-cyan-500 hover:text-cyan-400")} style={{ clipPath: 'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)' }}>{n}</button>
      ))}
      <CyberBtn variant="secondary" size="icon" onClick={()=>setP(p+1)} className="w-10 h-10 flex text-xs justify-center items-center">NEXT</CyberBtn>
    </nav>
  );
}

export function CyberDataTable() {
  return (
    <div className="w-full max-w-3xl overflow-hidden bg-black border border-cyan-800 font-mono text-xs">
      <table className="w-full text-left">
         <thead className="bg-cyan-950/40 border-b border-cyan-500">
           <tr className="text-cyan-400 tracking-widest">
              <th className="p-4 indent-2">ID</th>
              <th className="p-4">IMPLANT_NAME</th>
              <th className="p-4">STATUS</th>
           </tr>
         </thead>
         <tbody className="divide-y divide-cyan-900/30 text-cyan-600">
           {[ {id:'098A', name:'OPTIC_SENSOR_V4', s:'ONLINE', c:'text-green-400'}, {id:'112C', name:'SYNTH_LUNG', s:'MALFUNCTION', c:'text-red-500 animate-pulse'}].map((row, i) => (
             <tr key={i} className="hover:bg-cyan-950/30 transition-colors group cursor-pointer">
               <td className="p-4 border-l-2 border-transparent group-hover:border-cyan-500 indent-2 text-white">{row.id}</td>
               <td className="p-4">{row.name}</td>
               <td className={cn("p-4 font-bold tracking-widest", row.c)}>{row.s}</td>
             </tr>
           ))}
         </tbody>
      </table>
    </div>
  );
}

export function CyberColorPicker() {
  const [c, setC] = useState('#00ffff');
  const cols = ['#00ffff', '#ff00ff', '#fbbf24', '#22c55e', '#ef4444'];
  return (
    <div className="max-w-xs flex flex-col gap-4 bg-black p-6 border border-cyan-800" style={{ clipPath: 'polygon(15px 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%, 0 15px)' }}>
       <div className="text-[10px] text-cyan-600 font-mono tracking-widest mb-2 border-b border-cyan-900 pb-2">HUE_SELECTOR //</div>
       <div className="w-full h-20 shadow-[inset_0_0_20px_rgba(255,255,255,0.2)] transition-colors duration-200" style={{backgroundColor: c, clipPath: 'polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)' }} />
       <div className="flex justify-between gap-2 mt-2">
          {cols.map(hex => (
             <button key={hex} onClick={() => setC(hex)} className={cn("w-10 h-10 border-2 transition-all p-1", tokens.focus, c===hex ? "border-white bg-white/20 shadow-[0_0_15px_currentColor]" : "border-gray-800 hover:border-gray-600 bg-transparent")} style={{color: hex}} aria-label={`Select color ${hex}`}>
                <div className="w-full h-full" style={{backgroundColor: hex, clipPath: 'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)'}} />
             </button>
          ))}
       </div>
    </div>
  );
}

export function CyberDatePicker() {
  return (
    <div className="bg-black p-6 max-w-sm border border-cyan-800 font-mono shadow-[0_0_20px_rgba(0,255,255,0.05)] relative" style={{ clipPath: 'polygon(15px 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%, 0 15px)' }}>
       <div className="absolute top-2 right-2 flex gap-1"><div className="w-1 h-1 bg-yellow-500"/><div className="w-1 h-1 bg-yellow-500"/></div>
       <div className="flex justify-between items-center mb-6 border-b border-cyan-900 pb-4">
          <button className={cn("text-cyan-600 hover:text-cyan-400 transition-colors", tokens.focus)}><ChevronLeft size={18}/></button>
          <span className="font-bold text-lg tracking-widest text-cyan-50">2077.10</span>
          <button className={cn("text-cyan-600 hover:text-cyan-400 transition-colors", tokens.focus)}><ChevronRight size={18}/></button>
       </div>
       <div className="grid grid-cols-7 gap-2 mb-2 text-center text-[10px] text-cyan-800 tracking-widest">
          {['SU','MO','TU','WE','TH','FR','SA'].map((d,i)=><div key={i}>{d}</div>)}
       </div>
       <div className="grid grid-cols-7 gap-2">
          {Array.from({length:31}).map((_, i) => (
             <button key={i} className={cn("w-10 h-10 flex items-center justify-center text-xs transition-colors", tokens.focus, i===14 ? "bg-cyan-500 text-black font-bold shadow-[0_0_10px_rgba(0,255,255,0.5)]" : "bg-cyan-950/20 text-cyan-600 border border-cyan-900 hover:bg-cyan-900 hover:text-cyan-400")} style={{ clipPath: 'polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px)' }}>
                {i+1}
             </button>
          ))}
       </div>
    </div>
  );
}

// ── Export Map ───────────────────────────────────────────────────────────
export const CyberpunkComponents = {
  'primary-button': { Component: CyberPrimaryButton, name: 'Primary Button' },
  'secondary-button': { Component: CyberSecondaryButton, name: 'Secondary Button' },
  'icon-button': { Component: CyberIconButton, name: 'Icon Button' },
  'card': { Component: CyberCard, name: 'Card' },
  'product-card': { Component: CyberProductCard, name: 'Product Card' },
  'profile-card': { Component: CyberProfileCard, name: 'Profile Card' },
  'text-input': { Component: CyberTextInput, name: 'Text Input' },
  'password-input': { Component: CyberPasswordInput, name: 'Password Input' },
  'search-input': { Component: CyberSearchInput, name: 'Search Input' },
  'dropdown': { Component: CyberDropdown, name: 'Dropdown / Select' },
  'checkbox': { Component: CyberCheckbox, name: 'Checkbox' },
  'radio-button': { Component: CyberRadioButton, name: 'Radio Button' },
  'toggle-switch': { Component: CyberToggleSwitch, name: 'Toggle Switch' },
  'slider': { Component: CyberSlider, name: 'Slider / Range' },
  'modal': { Component: CyberModal, name: 'Modal / Dialog' },
  'drawer': { Component: CyberDrawer, name: 'Drawer / Side Panel' },
  'toast': { Component: CyberToast, name: 'Toast / Notification' },
  'tooltip': { Component: CyberTooltip, name: 'Tooltip' },
  'badge': { Component: CyberBadge, name: 'Badge / Tag' },
  'avatar': { Component: CyberAvatar, name: 'Avatar' },
  'navbar': { Component: CyberNavbar, name: 'Navigation Bar' },
  'tabs': { Component: CyberTabs, name: 'Tabs' },
  'accordion': { Component: CyberAccordion, name: 'Accordion / FAQ' },
  'progress-bar': { Component: CyberProgressBar, name: 'Progress Bar' },
  'skeleton-loader': { Component: CyberSkeletonLoader, name: 'Skeleton Loader' },
  'breadcrumb': { Component: CyberBreadcrumb, name: 'Breadcrumb' },
  'pagination': { Component: CyberPagination, name: 'Pagination' },
  'data-table': { Component: CyberDataTable, name: 'Data Table' },
  'color-picker': { Component: CyberColorPicker, name: 'Color Picker' },
  'date-picker': { Component: CyberDatePicker, name: 'Date Picker / Calendar' },
};
