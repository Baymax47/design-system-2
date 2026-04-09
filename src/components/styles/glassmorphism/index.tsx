import React, { useState, forwardRef, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, ShoppingCart, Star, Search, Eye, EyeOff, X, ChevronDown,
  ChevronLeft, ChevronRight, Check, Share2, Bookmark, Bell, User,
  Mail, Menu, Info, AlertCircle
} from 'lucide-react';

/* ==========================================================================
   GLASSMORPHISM STYLE - PRODUCTION DEPLOYMENT
   A robust, strictly typed UI library for Glassmorphic web applications.
   Focus: Fluid spring animations, realistic lighting, advanced blur layered shadows.
   ========================================================================== */

const tokens = {
  glass: 'bg-white/10 backdrop-blur-xl border border-white/20',
  glassHighlight: 'border-t-white/40 border-l-white/30', // Specular lighting
  glassShadow: 'shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]',
  glassHover: 'hover:bg-white/20 hover:border-white/30 hover:shadow-[0_8px_32px_0_rgba(31,38,135,0.25)] hover:-translate-y-0.5',
  glassActive: 'active:scale-95 active:bg-white/5',
  focus: 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black/20',
  font: 'font-sans tracking-wide text-white',
  transition: 'transition-all duration-300 ease-out',
  colors: {
    primary: 'bg-gradient-to-r from-purple-500/80 to-indigo-500/80 hover:from-purple-500 hover:to-indigo-500',
    danger: 'bg-gradient-to-r from-red-500/80 to-pink-500/80 hover:from-red-500 hover:to-pink-500',
    success: 'bg-gradient-to-r from-green-400/80 to-emerald-500/80 hover:from-green-400 hover:to-emerald-500',
    surface: 'bg-white/10',
    muted: 'bg-white/5 text-white/50',
  }
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

// ============================================================================
// 1. PRIMITIVE COMPONENTS
// ============================================================================

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'ghost' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const GlassBtn = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary', size = 'md', isLoading, className, children, disabled, ...props
}, ref) => {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs rounded-lg',
    md: 'px-6 py-3 text-sm rounded-xl',
    lg: 'px-8 py-4 text-base rounded-2xl',
    icon: 'p-3 rounded-full'
  };
  
  const variantClasses = {
    primary: tokens.colors.primary,
    secondary: tokens.colors.surface,
    danger: tokens.colors.danger,
    success: tokens.colors.success,
    ghost: 'bg-transparent border-transparent shadow-none hover:bg-white/10',
    icon: 'bg-white/10 backdrop-blur-md'
  };

  const isInteractive = !disabled && !isLoading;
  const { onAnimationStart, onDrag, onDragStart, onDragEnd, ...restProps } = props as any;

  return (
    <motion.button
      ref={ref}
      disabled={disabled || isLoading}
      aria-disabled={disabled || isLoading}
      whileHover={isInteractive && variant !== 'ghost' ? { y: -2, scale: 1.02 } : {}}
      whileTap={isInteractive ? { scale: 0.95 } : {}}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={cn(
        tokens.font, tokens.focus, sizeClasses[size], variantClasses[variant],
        variant !== 'ghost' && tokens.glassHighlight,
        variant !== 'ghost' && tokens.glassShadow,
        variant !== 'ghost' && 'backdrop-blur-xl border border-white/20',
        disabled && 'opacity-40 cursor-not-allowed border-white/5 bg-white/5',
        'relative overflow-hidden font-medium',
        className
      )}
      {...restProps}
    >
      {/* Glossy reflection slit */}
      {!disabled && variant !== 'ghost' && (
        <div className="absolute top-0 left-0 -ml-10 w-20 h-full bg-white/20 blur-md transform -skew-x-[45deg] bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:animate-shimmer pointer-events-none" />
      )}
      
      {isLoading ? (
        <span className="flex items-center justify-center gap-2">
          <span className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
          Processing
        </span>
      ) : children}
    </motion.button>
  );
});
GlassBtn.displayName = 'GlassBtn';

// --- Input Primitive ---
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const GlassInput = forwardRef<HTMLInputElement, InputProps>(({
  error, leftIcon, rightIcon, className, disabled, ...props
}, ref) => {
  return (
    <div className="w-full flex flex-col gap-1.5 text-left">
      <div className="relative group">
        {leftIcon && <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 transition-colors group-focus-within:text-white">{leftIcon}</div>}
        <input
          ref={ref}
          disabled={disabled}
          aria-invalid={!!error}
          className={cn(
            'w-full px-5 py-3 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 text-white shadow-inner',
            tokens.font, tokens.focus, tokens.transition,
            'placeholder:text-white/30',
            !disabled && 'focus:bg-white/10 focus:border-white/30 focus:shadow-[0_8px_32px_0_rgba(31,38,135,0.2)]',
            error && 'border-red-400/50 bg-red-500/5',
            leftIcon && 'pl-11', rightIcon && 'pr-11',
            disabled && 'opacity-40 cursor-not-allowed',
            className
          )}
          {...props}
        />
        {rightIcon && <div className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 transition-colors group-focus-within:text-white">{rightIcon}</div>}
      </div>
      <AnimatePresence>
         {error && (
            <motion.span initial={{opacity:0,y:-5}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-5}} className="text-xs text-red-300 ml-1 inline-flex items-center gap-1">
               <AlertCircle size={12}/> {error}
            </motion.span>
         )}
      </AnimatePresence>
    </div>
  );
});
GlassInput.displayName = 'GlassInput';

// --- Card Primitive ---
export const GlassBox = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { 
  interactive?: boolean, variant?: keyof typeof tokens.colors, padding?: 'none'|'sm'|'md'|'lg' 
}>(({ interactive, variant = 'surface', padding = 'lg', className, children, ...props }, ref) => {
  const pList = { none:'', sm:'p-4', md:'p-6', lg:'p-8' };
  const { onAnimationStart, onDrag, onDragStart, onDragEnd, ...restProps } = props as any;
  
  return (
    <motion.div
      ref={ref}
      tabIndex={interactive ? 0 : undefined}
      role={interactive ? 'button' : 'region'}
      whileHover={interactive ? { y: -4, scale: 1.01 } : {}}
      whileTap={interactive ? { scale: 0.98 } : {}}
      className={cn(
        tokens.glass, tokens.glassHighlight, tokens.glassShadow, pList[padding],
        interactive && tokens.focus,
        interactive && 'cursor-pointer hover:bg-white/20 hover:border-white/30 transition-colors duration-300',
        className
      )}
      {...restProps}
    >
      {children}
    </motion.div>
  );
});
GlassBox.displayName = 'GlassBox';


// ============================================================================
// 2. SHOWCASE EXPORTS
// ============================================================================

export function GlassPrimaryButton() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="flex flex-wrap gap-6 items-center">
      <GlassBtn>Primary Action</GlassBtn>
      <GlassBtn 
        variant="danger" 
        isLoading={loading} 
        onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}
      >
        Danger Zone
      </GlassBtn>
      <GlassBtn disabled>Disabled State</GlassBtn>
      <GlassBtn size="sm" variant="success">Completed</GlassBtn>
    </div>
  );
}

export function GlassSecondaryButton() {
  return (
    <div className="flex flex-wrap gap-6 items-center">
      <GlassBtn variant="secondary">Secondary Outline</GlassBtn>
      <GlassBtn variant="secondary" className="gap-2 flex items-center">
        <Mail size={16} /> Contact Support
      </GlassBtn>
      <GlassBtn variant="ghost">Soft Ghost</GlassBtn>
    </div>
  );
}

export function GlassIconButton() {
  const [liked, setLiked] = useState(false);
  return (
    <div className="flex flex-wrap gap-4">
      <GlassBtn variant="icon" aria-label="Like" onClick={() => setLiked(!liked)} className={liked ? 'bg-red-500/20 border-red-500/50' : ''}>
        <Heart size={20} className={cn("transition-colors", liked ? 'fill-red-400 text-red-400' : 'text-white')} />
      </GlassBtn>
      <GlassBtn variant="icon" aria-label="Bookmark"><Bookmark size={20} /></GlassBtn>
      <GlassBtn variant="icon" aria-label="Share"><Share2 size={20} /></GlassBtn>
    </div>
  );
}

export function GlassCard() {
  return (
    <GlassBox interactive className="max-w-sm group">
      <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
        <Star className="text-yellow-300" size={24} fill="currentColor" />
      </div>
      <h3 className={cn(tokens.font, "text-2xl font-bold mb-3")}>Premium Insight</h3>
      <p className="text-white/70 text-sm leading-relaxed mb-6 font-light">
        Glassmorphism utilizes multi-layered blur logic. We carefully composite inset highlights alongside outer drop shadows to simulate refractive layers.
      </p>
      <div className="flex items-center gap-3 border-t border-white/10 pt-4 mt-auto">
         <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-400 to-pink-400 shadow-md" />
         <div className="flex flex-col">
            <span className="text-sm font-medium">Elena Rostova</span>
            <span className="text-[10px] text-white/50 uppercase tracking-widest">Lead Designer</span>
         </div>
      </div>
    </GlassBox>
  );
}

export function GlassProductCard() {
  const [added, setAdded] = useState(false);
  return (
    <GlassBox padding="none" className="overflow-hidden max-w-sm flex flex-col group">
      <div className="h-56 bg-gradient-to-tr from-blue-500/20 to-purple-500/30 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px]" />
        <motion.span 
          initial={{ y: 0 }} 
          animate={{ y: [-5, 5, -5] }} 
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="text-9xl relative z-10 filter drop-shadow-2xl"
        >
          🎧
        </motion.span>
      </div>
      <div className="p-6 flex flex-col gap-4 bg-white/5 backdrop-blur-2xl">
        <div className="flex justify-between items-start">
           <div>
             <h3 className={cn(tokens.font, "text-xl font-bold")}>AirGlow Pro</h3>
             <p className="text-white/60 text-xs font-light tracking-wide">ANC WIRELESS AUDIO</p>
           </div>
           <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium border border-white/20 shadow-inner">$299</span>
        </div>
        <div className="flex items-center gap-1">
           {[1,2,3,4,5].map(i => <Star key={i} size={14} className="text-yellow-400 fill-yellow-400 drop-shadow-[0_0_4px_rgba(250,204,21,0.5)]" />)}
        </div>
        <GlassBtn 
          variant={added ? 'success' : 'primary'} 
          className="w-full mt-2"
          onClick={() => setAdded(!added)}
        >
          {added ? 'ADDED TO CART' : 'ACQUIRE NOW'}
        </GlassBtn>
      </div>
    </GlassBox>
  );
}

export function GlassProfileCard() {
  return (
    <GlassBox className="max-w-xs text-center flex flex-col items-center relative overflow-hidden group">
      {/* Decorative Blob */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-purple-500/40 rounded-full blur-2xl group-hover:bg-purple-400/50 transition-colors" />
      
      <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-purple-400 via-pink-300 to-blue-400 mb-4 shadow-xl">
        <div className="w-full h-full bg-white/10 rounded-full backdrop-blur-xl flex items-center justify-center border border-white/30 text-3xl font-light">
          AK
        </div>
      </div>
      <h3 className={cn(tokens.font, "text-xl font-medium")}>Aria Kim</h3>
      <p className="text-white/60 text-sm font-light mb-6">Senior Frontend Alchemist</p>
      
      <div className="flex w-full justify-center gap-6 mb-8 bg-white/5 rounded-2xl py-3 border border-white/10 shadow-inner">
        <div className="flex flex-col">
          <span className="font-medium text-lg text-white">12.4k</span>
          <span className="text-[10px] text-white/50 uppercase tracking-wider">Followers</span>
        </div>
        <div className="w-px h-full bg-white/10" />
        <div className="flex flex-col">
          <span className="font-medium text-lg text-white">802</span>
          <span className="text-[10px] text-white/50 uppercase tracking-wider">Following</span>
        </div>
      </div>
      <GlassBtn className="w-full font-light tracking-widest">CONNECT</GlassBtn>
    </GlassBox>
  );
}

export function GlassTextInput() {
  const [val, setVal] = useState('');
  const [err, setErr] = useState('');
  return (
    <div className="space-y-6 max-w-sm w-full">
      <label className="block w-full">
        <span className={cn(tokens.font, "block mb-2 text-sm font-medium text-white/80")}>Email Address</span>
        <GlassInput 
          value={val} 
          onChange={e => { setVal(e.target.value); setErr(!e.target.value.includes('@') && e.target.value.length > 0 ? 'Invalid email format' : ''); }}
          placeholder="aria@system.com" 
          error={err}
          leftIcon={<Mail size={18} />}
        />
      </label>
      <label className="block w-full">
        <span className={cn(tokens.font, "block mb-2 text-sm font-medium text-white/40")}>Invite Code</span>
        <GlassInput disabled placeholder="LOCKED" />
      </label>
    </div>
  );
}

export function GlassPasswordInput() {
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState('');
  return (
    <label className="block max-w-sm w-full">
      <span className={cn(tokens.font, "block mb-2 text-sm font-medium text-white/80")}>Secure Password</span>
      <GlassInput 
        type={show ? 'text' : 'password'}
        value={pw}
        onChange={e => setPw(e.target.value)}
        placeholder="••••••••••••"
        rightIcon={
          <button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 p-1 rounded">
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        }
      />
    </label>
  );
}

export function GlassSearchInput() {
  const [q, setQ] = useState('');
  return (
    <motion.div whileFocus={{ scale: 1.02 }} className="max-w-sm w-full relative">
       <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl blur opacity-30 group-focus-within:opacity-60 transition duration-500" />
       <GlassInput 
         value={q} onChange={e => setQ(e.target.value)}
         leftIcon={<Search size={18} />}
         rightIcon={q ? <button onClick={() => setQ('')} className="p-1 hover:text-red-400 transition-colors focus-visible:outline-none focus-visible:ring-2 rounded-full bg-white/10"><X size={14} /></button> : undefined}
         placeholder="Search network..."
         className="relative"
       />
    </motion.div>
  );
}

export function GlassDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('React Framework');
  const opts = ['React Framework', 'Vue Ecosystem', 'Svelte Kit', 'Solid JS'];
  
  return (
    <div className="relative max-w-xs w-full">
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn(
          'w-full flex items-center justify-between px-5 py-3 rounded-xl',
          tokens.glass, tokens.glassHighlight, tokens.glassShadow, tokens.focus,
          'text-white/90 hover:text-white transition-all',
          open && 'bg-white/20 shadow-[0_8px_32px_0_rgba(31,38,135,0.3)]'
        )}
      >
        <span className="font-medium text-sm">{selected}</span>
        <ChevronDown size={18} className={cn('transition-transform duration-300', open && 'rotate-180')} />
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            role="listbox"
            className={cn(
              'absolute top-full left-0 right-0 mt-2 z-50 rounded-2xl overflow-hidden',
              tokens.glass, tokens.glassShadow, 'bg-white/10 backdrop-blur-2xl border-white/30'
            )}
          >
            {opts.map(opt => (
              <li key={opt}>
                <button
                  role="option"
                  aria-selected={selected === opt}
                  onClick={() => { setSelected(opt); setOpen(false); }}
                  className={cn(
                    'w-full text-left px-5 py-3 text-sm transition-colors border-b border-white/10 last:border-0 hover:bg-white/10 focus:bg-white/10 focus:outline-none',
                    selected === opt ? 'bg-white/20 font-medium text-white shadow-inner' : 'text-white/70'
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

export function GlassCheckbox() {
  const [on, setOn] = useState(false);
  return (
    <label className="flex items-center gap-4 cursor-pointer group max-w-sm">
      <div className={cn('relative w-6 h-6 rounded-lg transition-all', tokens.glass, tokens.glassHighlight, on ? 'bg-purple-500/50 border-purple-400' : 'hover:bg-white/20')}>
        <input type="checkbox" className="sr-only peer" checked={on} onChange={e => setOn(e.target.checked)} />
        <div className="absolute inset-0 rounded-lg border-2 border-transparent peer-focus-visible:border-white/50" />
        <AnimatePresence>
           {on && <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} className="absolute inset-0 flex items-center justify-center"><Check size={14} className="text-white" /></motion.div>}
        </AnimatePresence>
      </div>
      <span className="text-white/80 font-medium text-sm group-hover:text-white transition-colors">Enable Analytics</span>
    </label>
  );
}

export function GlassRadioButton() {
  const [val, setVal] = useState('Light');
  return (
    <div className="flex gap-6">
      {['Light', 'Dark', 'System'].map(opt => (
        <label key={opt} className="flex items-center gap-3 cursor-pointer group">
          <div className={cn('relative w-5 h-5 rounded-full transition-all', tokens.glass, val === opt ? 'border-purple-400/50 shadow-[0_0_10px_rgba(168,85,247,0.4)]' : 'hover:bg-white/20')}>
            <input type="radio" value={opt} checked={val === opt} onChange={() => setVal(opt)} className="sr-only peer" />
            <div className="absolute inset-[-4px] rounded-full border-2 border-transparent peer-focus-visible:border-white/50" />
            <AnimatePresence>
               {val === opt && <motion.span initial={{scale:0}} animate={{scale:1}} exit={{scale:0}} className="absolute inset-1 rounded-full bg-gradient-to-br from-purple-400 to-indigo-500 shadow-inner" />}
            </AnimatePresence>
          </div>
          <span className={cn('text-sm transition-colors', val === opt ? 'text-white font-medium' : 'text-white/60 group-hover:text-white/90')}>{opt}</span>
        </label>
      ))}
    </div>
  );
}

export function GlassToggleSwitch() {
  const [on, setOn] = useState(false);
  return (
    <label className="flex items-center gap-4 cursor-pointer">
      <button
        role="switch"
        aria-checked={on}
        onClick={() => setOn(!on)}
        className={cn('relative w-14 h-8 rounded-full transition-all duration-300', tokens.glass, tokens.focus, on ? 'bg-gradient-to-r from-green-400/80 to-emerald-500/80 border-green-300/50' : 'bg-white/5 hover:bg-white/10')}
      >
        <div className="absolute inset-0 rounded-full shadow-inner" />
        <motion.div
          animate={{ x: on ? 24 : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow-md border border-white/20"
        />
      </button>
      <span className={cn('font-medium text-sm transition-colors', on ? 'text-green-300' : 'text-white/60')}>
         {on ? 'SYNC ACTIVE' : 'SYNC PAUSED'}
      </span>
    </label>
  );
}

export function GlassSlider() {
  const [val, setVal] = useState(65);
  return (
    <div className="w-full max-w-sm">
      <div className="flex justify-between items-center mb-4">
         <span className="text-white/80 font-medium text-sm">Translucency</span>
         <span className="px-2 py-1 bg-white/10 rounded-lg text-xs font-mono">{val}%</span>
      </div>
      <div className={cn("relative w-full h-3 rounded-full", tokens.glass, "bg-white/5")}>
        <div className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full transition-all shadow-[0_0_10px_rgba(236,72,153,0.5)]" style={{ width: `${val}%` }} />
        <input 
          type="range" min="0" max="100" value={val} onChange={e => setVal(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <motion.div 
          animate={{ x: `calc(${val}% - 10px)` }}
          className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white shadow-lg pointer-events-none border border-black/10"
        />
      </div>
    </div>
  );
}

export function GlassModal() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <GlassBtn onClick={() => setOpen(true)}>Open Preferences</GlassBtn>
      <AnimatePresence>
        {open && (
           <motion.div
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
             className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md flex items-center justify-center p-4"
           >
             <motion.div
               role="dialog" aria-modal="true"
               initial={{ scale: 0.95, y: 20, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.95, y: -20, opacity: 0 }}
               transition={{ type: 'spring', damping: 25, stiffness: 300 }}
               className="w-full max-w-lg"
             >
                <GlassBox className="p-8 flex flex-col gap-6">
                 <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-light tracking-wide">System Preferences</h2>
                    <button onClick={() => setOpen(false)} className={cn("p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors", tokens.focus)}><X size={20} /></button>
                 </div>
                 <p className="text-white/60 font-light leading-relaxed">
                   Adjust your network properties. These settings are localized to your glass interface and will persist across sessions using local storage mechanisms.
                 </p>
                 <div className="flex gap-4 mt-4">
                    <GlassBtn className="flex-1" variant="secondary" onClick={() => setOpen(false)}>Cancel</GlassBtn>
                    <GlassBtn className="flex-1" onClick={() => setOpen(false)}>Save Changes</GlassBtn>
                 </div>
               </GlassBox>
             </motion.div>
           </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function GlassDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <GlassBtn variant="secondary" onClick={() => setOpen(true)}><Menu size={18} className="mr-2"/> Open Menu</GlassBtn>
      <AnimatePresence>
        {open && (
           <>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm" onClick={() => setOpen(false)} />
             <motion.div role="dialog" aria-modal="true" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
               className={cn("fixed top-0 left-0 bottom-0 w-80 z-50 flex flex-col items-stretch", tokens.glass, "border-y-0 border-l-0 rounded-none bg-white/10 backdrop-blur-2xl shadow-2xl")}
             >
               <div className="p-6 border-b border-white/10 flex justify-between items-center">
                  <span className="text-xl font-medium tracking-wider">NAVIGATE</span>
                  <button onClick={() => setOpen(false)} className={cn("p-2 rounded-full hover:bg-white/10 transition-colors", tokens.focus)}><X size={20} /></button>
               </div>
               <div className="flex-1 p-4 flex flex-col gap-2">
                 {['Dashboard', 'Analytics', 'Settings', 'Profile'].map((link, i) => (
                   <button key={i} className={cn("w-full text-left px-4 py-3 rounded-xl hover:bg-white/10 transition-colors text-white/80 hover:text-white flex items-center justify-between group", tokens.focus)}>
                     {link} <ChevronRight size={16} className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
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

export function GlassToast() {
  const [toasts, setToasts] = useState<{id:number; msg:string; type:'success'|'info'}[]>([]);
  return (
    <div>
      <div className="flex gap-4">
        <GlassBtn onClick={() => setToasts(p => [...p, { id: Date.now(), msg: 'Settings synchronized successfully', type: 'success' }])}>Show Toast</GlassBtn>
      </div>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
         <AnimatePresence>
            {toasts.map(t => (
               <motion.div key={t.id} layout initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, x: 20 }}
                 className={cn("p-4 rounded-xl flex items-center gap-4 min-w-[320px] pointer-events-auto", tokens.glass, tokens.glassShadow, "bg-black/40 backdrop-blur-2xl")}
               >
                 <div className={cn("w-8 h-8 rounded-full flex items-center justify-center", t.type === 'success' ? 'bg-green-500/20 text-green-300' : 'bg-blue-500/20 text-blue-300')}>
                    {t.type === 'success' ? <Check size={16}/> : <Info size={16}/>}
                 </div>
                 <span className="text-sm font-medium text-white/90">{t.msg}</span>
                 <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className={cn(tokens.focus, "ml-auto text-white/50 hover:text-white rounded-full p-1")}><X size={16} /></button>
               </motion.div>
            ))}
         </AnimatePresence>
      </div>
    </div>
  );
}

export function GlassTooltip() {
  const [hover, setHover] = useState(false);
  return (
    <div className="relative inline-flex">
      <span onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)} tabIndex={0} aria-describedby="g-tt" className={cn("px-4 py-2 rounded-xl text-sm font-medium cursor-help transition-colors hover:bg-white/10", tokens.focus)}>
         Hover for Info
      </span>
      <AnimatePresence>
         {hover && (
            <motion.div id="g-tt" role="tooltip" initial={{ opacity: 0, y: -5, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className={cn("absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg whitespace-nowrap text-xs font-medium z-50", tokens.glass, "bg-black/40 backdrop-blur-xl shadow-xl border-white/10")}
            >
              This is translucent tooltip data
            </motion.div>
         )}
      </AnimatePresence>
    </div>
  );
}

export function GlassBadge() {
  return (
    <div className="flex gap-4">
      <span className={cn("px-3 py-1 rounded-full text-xs font-medium", tokens.glass, "bg-white/20 text-white shadow-inner")}>Glass Tag</span>
      <span className={cn("px-3 py-1 rounded-full text-xs font-medium", tokens.glass, "bg-purple-500/30 text-purple-100 border-purple-400/30")}>Premium</span>
      <div className="relative">
         <Bell size={24} className="text-white/80" />
         <span className={cn("absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-bold", tokens.glass, "bg-red-500/80 border-red-300 text-white shadow-md")}>3</span>
      </div>
    </div>
  );
}

export function GlassAvatar() {
  return (
    <div className="flex -space-x-4 hover:space-x-0 transition-all duration-300">
       {[
         {i:'AM', c:'from-purple-400 to-indigo-500'}, 
         {i:'RK', c:'from-pink-400 to-rose-500'}, 
         {i:'JS', c:'from-cyan-400 to-blue-500'}
       ].map((u, i) => (
         <div key={i} className={cn("w-14 h-14 rounded-full flex items-center justify-center text-white text-lg font-medium relative z-[3] shadow-lg transition-transform hover:scale-110", tokens.glass, `bg-gradient-to-br ${u.c}`)}>
            {u.i}
         </div>
       ))}
       <div className={cn("w-14 h-14 rounded-full flex items-center justify-center text-white text-sm font-medium relative z-[0] shadow-lg", tokens.glass, "bg-white/10 backdrop-blur-xl")}>
          +4
       </div>
    </div>
  );
}

export function GlassNavbar() {
  return (
    <nav className={cn("w-full px-8 py-4 flex items-center justify-between rounded-3xl", tokens.glass, "bg-white/10 shadow-2xl")}>
       <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-white to-white/50 shadow-inner" />
          <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">Aura</span>
       </div>
       <div className="hidden md:flex gap-8">
          {['Features', 'Testimonials', 'Pricing'].map(l => <a href="#" key={l} className={cn(tokens.focus, "text-sm font-medium text-white/70 hover:text-white transition-colors rounded-lg px-2 py-1")}>{l}</a>)}
       </div>
       <GlassBtn size="sm" className="hidden md:block">Get Started</GlassBtn>
       <button className="md:hidden text-white/80 hover:text-white"><Menu size={24} /></button>
    </nav>
  );
}

export function GlassTabs() {
  const [act, setAct] = useState(0);
  const tabs = ['Visuals', 'Code', 'Inspector'];
  return (
    <div className="w-full max-w-lg">
       <div className={cn("flex p-1 rounded-2xl mb-4", tokens.glass, "bg-black/20")} role="tablist">
          {tabs.map((t, i) => (
             <button key={t} role="tab" aria-selected={act===i} onClick={()=>setAct(i)} 
               className={cn("flex-1 py-2.5 rounded-xl text-sm font-medium transition-all relative z-10", tokens.focus, act===i ? "text-white" : "text-white/60 hover:text-white/90")}
             >
                {act === i && <motion.div layoutId="glass-tab" className={cn("absolute inset-0 rounded-xl z-[-1]", tokens.glass, "bg-white/20 shadow-lg")} />}
                {t}
             </button>
          ))}
       </div>
       <AnimatePresence mode="wait">
         <motion.div key={act} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
            <GlassBox className="p-8">
               <h4 className="text-xl font-light mb-2">{tabs[act]} Content</h4>
               <p className="text-sm text-white/60 font-light leading-relaxed">The glassmorphism tabs use Framer Motion's layoutId prop to create the fluid sliding background animation between the actively selected tabs.</p>
            </GlassBox>
         </motion.div>
       </AnimatePresence>
    </div>
  );
}

export function GlassAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="w-full max-w-lg flex flex-col gap-3">
      {[1, 2, 3].map(i => (
        <div key={i} className={cn("rounded-2xl overflow-hidden transition-all", tokens.glass, open === i ? "bg-white/10" : "bg-black/10")}>
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className={cn("w-full flex justify-between items-center p-5 text-left text-sm font-medium", tokens.focus, "hover:bg-white/5 transition-colors")}>
             Glassmorphism Question {i} <ChevronDown className={cn("transition-transform duration-300", open === i && "rotate-180")} size={16} />
          </button>
          <AnimatePresence>
             {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                   <div className="px-5 pb-5 pt-0 text-sm font-light text-white/70 leading-relaxed border-t border-white/10 mt-2 p-4">
                     Glassmorphism relies heavily on backdrop filters, specifically backdrop-blur. For performance, ensure these elements are optimized and test on multiple devices.
                   </div>
                </motion.div>
             )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export function GlassProgressBar() {
  return (
    <div className="w-full max-w-md flex flex-col gap-3">
      <div className="flex justify-between text-sm font-medium text-white/80"><span>Rendering scene...</span><span>80%</span></div>
      <div className={cn("w-full h-4 rounded-full overflow-hidden relative", tokens.glass, "bg-black/20 p-0.5")}>
         <motion.div 
            initial={{ width: 0 }} animate={{ width: '80%' }} transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-purple-400 to-pink-500 rounded-full relative overflow-hidden"
         >
            <div className="absolute inset-0 bg-white/20" style={{ backgroundImage: 'linear-gradient(45deg,rgba(255,255,255,.15) 25%,transparent 25%,transparent 50%,rgba(255,255,255,.15) 50%,rgba(255,255,255,.15) 75%,transparent 75%,transparent)', backgroundSize: '1rem 1rem' }} />
         </motion.div>
      </div>
    </div>
  );
}

export function GlassSkeletonLoader() {
  return (
    <GlassBox className="max-w-md w-full p-6 flex flex-col gap-6">
       <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-white/10 animate-pulse shadow-inner" />
          <div className="flex-1 flex flex-col gap-2">
             <div className="w-2/3 h-4 bg-white/10 rounded-full animate-pulse shadow-inner" />
             <div className="w-1/3 h-3 bg-white/10 rounded-full animate-pulse shadow-inner" />
          </div>
       </div>
       <div className="w-full h-24 bg-white/10 rounded-2xl animate-pulse shadow-inner" />
    </GlassBox>
  );
}

export function GlassBreadcrumb() {
  return (
    <nav aria-label="Breadcrumb" className={cn("px-6 py-3 rounded-2xl inline-flex", tokens.glass, "bg-black/20")}>
      <ol className="flex items-center gap-2 text-sm font-medium">
        <li><a href="#" className={cn(tokens.focus, "text-white/50 hover:text-white transition-colors rounded px-1")}>Home</a></li>
        <li className="text-white/30"><ChevronRight size={14}/></li>
        <li><a href="#" className={cn(tokens.focus, "text-white/50 hover:text-white transition-colors rounded px-1")}>Components</a></li>
        <li className="text-white/30"><ChevronRight size={14}/></li>
        <li aria-current="page" className="text-white drop-shadow-md px-1">Glassmorphism</li>
      </ol>
    </nav>
  );
}

export function GlassPagination() {
  const [p, setP] = useState(2);
  return (
    <nav className="flex items-center gap-2">
      <GlassBtn variant="icon" disabled={p===1} onClick={()=>setP(p-1)} className="p-2 w-10 h-10 flex items-center justify-center"><ChevronLeft size={18}/></GlassBtn>
      {[1,2,3].map(n => (
         <button key={n} onClick={()=>setP(n)} className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-sm font-medium transition-all duration-300", tokens.focus, p===n ? "bg-white/30 text-white shadow-lg border border-white/40 scale-110" : "bg-white/5 text-white/60 hover:bg-white/10 border border-transparent")}>{n}</button>
      ))}
      <span className="text-white/40 tracking-widest px-1">...</span>
      <button onClick={()=>setP(10)} className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-sm font-medium transition-all bg-white/5 text-white/60 hover:bg-white/10 border border-transparent", tokens.focus)}>10</button>
      <GlassBtn variant="icon" onClick={()=>setP(p+1)} className="p-2 w-10 h-10 flex items-center justify-center"><ChevronRight size={18}/></GlassBtn>
    </nav>
  );
}

export function GlassDataTable() {
  return (
    <div className={cn("w-full max-w-3xl overflow-hidden rounded-3xl", tokens.glass)}>
      <table className="w-full text-left text-sm">
         <thead className="bg-black/20 border-b border-white/10">
           <tr className="text-white/60 font-medium tracking-wide">
              <th className="p-5 font-medium">Asset Name</th>
              <th className="p-5 font-medium">Size</th>
              <th className="p-5 font-medium">Status</th>
           </tr>
         </thead>
         <tbody className="divide-y divide-white/10">
           {[ {name:'background-layer.png', s:'2.4 MB', c:'bg-green-400/20 text-green-300', st:'Synced'}, {name:'glass-overlay.svg', s:'12 KB', c:'bg-blue-400/20 text-blue-300', st:'Pending'}].map((row, i) => (
             <tr key={i} className="hover:bg-white/5 transition-colors group cursor-pointer">
               <td className="p-5 text-white font-medium group-hover:text-purple-300 transition-colors">{row.name}</td>
               <td className="p-5 text-white/50">{row.s}</td>
               <td className="p-5"><span className={cn("px-3 py-1 rounded-full text-xs font-medium border border-white/10", row.c)}>{row.st}</span></td>
             </tr>
           ))}
         </tbody>
      </table>
    </div>
  );
}

export function GlassColorPicker() {
  const [c, setC] = useState('rgba(168, 85, 247, 0.4)');
  const cols = ['rgba(168, 85, 247, 0.4)','rgba(236, 72, 153, 0.4)','rgba(59, 130, 246, 0.4)','rgba(16, 185, 129, 0.4)','rgba(255, 255, 255, 0.4)'];
  return (
    <GlassBox padding="md" className="max-w-xs flex flex-col gap-6">
       <div className="w-full h-32 rounded-xl shadow-inner border border-white/20 transition-colors duration-500" style={{backgroundColor: c}} />
       <div className="flex justify-between gap-2">
          {cols.map(hex => (
             <button key={hex} onClick={() => setC(hex)} className={cn("w-10 h-10 rounded-full border-2 transition-transform duration-300", tokens.focus, c===hex ? "border-white scale-110 shadow-[0_0_15px_rgba(255,255,255,0.3)]" : "border-transparent hover:scale-105")} style={{backgroundColor: hex}} aria-label="Select color" />
          ))}
       </div>
    </GlassBox>
  );
}

export function GlassDatePicker() {
  return (
    <GlassBox padding="md" className="max-w-sm">
       <div className="flex justify-between items-center mb-6">
          <button className={cn("p-2 rounded-full hover:bg-white/10 transition-colors", tokens.focus)}><ChevronLeft size={18}/></button>
          <span className="font-medium text-lg tracking-wide drop-shadow-md">July 2026</span>
          <button className={cn("p-2 rounded-full hover:bg-white/10 transition-colors", tokens.focus)}><ChevronRight size={18}/></button>
       </div>
       <div className="grid grid-cols-7 gap-2 mb-2 text-center text-xs font-medium text-white/50">
          {['Su','Mo','Tu','We','Th','Fr','Sa'].map((d,i)=><div key={i}>{d}</div>)}
       </div>
       <div className="grid grid-cols-7 gap-2">
          {Array.from({length:31}).map((_, i) => (
             <button key={i} className={cn("w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors", tokens.focus, i===14 ? "bg-purple-500 text-white shadow-lg border border-purple-300" : "hover:bg-white/20 bg-transparent text-white/80")}>
                {i+1}
             </button>
          ))}
       </div>
    </GlassBox>
  );
}

// ── Export Map ───────────────────────────────────────────────────────────
export const GlassmorphismComponents = {
  'primary-button': { Component: GlassPrimaryButton, name: 'Primary Button' },
  'secondary-button': { Component: GlassSecondaryButton, name: 'Secondary Button' },
  'icon-button': { Component: GlassIconButton, name: 'Icon Button' },
  'card': { Component: GlassCard, name: 'Card' },
  'product-card': { Component: GlassProductCard, name: 'Product Card' },
  'profile-card': { Component: GlassProfileCard, name: 'Profile Card' },
  'text-input': { Component: GlassTextInput, name: 'Text Input' },
  'password-input': { Component: GlassPasswordInput, name: 'Password Input' },
  'search-input': { Component: GlassSearchInput, name: 'Search Input' },
  'dropdown': { Component: GlassDropdown, name: 'Dropdown / Select' },
  'checkbox': { Component: GlassCheckbox, name: 'Checkbox' },
  'radio-button': { Component: GlassRadioButton, name: 'Radio Button' },
  'toggle-switch': { Component: GlassToggleSwitch, name: 'Toggle Switch' },
  'slider': { Component: GlassSlider, name: 'Slider / Range' },
  'modal': { Component: GlassModal, name: 'Modal / Dialog' },
  'drawer': { Component: GlassDrawer, name: 'Drawer / Side Panel' },
  'toast': { Component: GlassToast, name: 'Toast / Notification' },
  'tooltip': { Component: GlassTooltip, name: 'Tooltip' },
  'badge': { Component: GlassBadge, name: 'Badge / Tag' },
  'avatar': { Component: GlassAvatar, name: 'Avatar' },
  'navbar': { Component: GlassNavbar, name: 'Navigation Bar' },
  'tabs': { Component: GlassTabs, name: 'Tabs' },
  'accordion': { Component: GlassAccordion, name: 'Accordion / FAQ' },
  'progress-bar': { Component: GlassProgressBar, name: 'Progress Bar' },
  'skeleton-loader': { Component: GlassSkeletonLoader, name: 'Skeleton Loader' },
  'breadcrumb': { Component: GlassBreadcrumb, name: 'Breadcrumb' },
  'pagination': { Component: GlassPagination, name: 'Pagination' },
  'data-table': { Component: GlassDataTable, name: 'Data Table' },
  'color-picker': { Component: GlassColorPicker, name: 'Color Picker' },
  'date-picker': { Component: GlassDatePicker, name: 'Date Picker / Calendar' },
};
