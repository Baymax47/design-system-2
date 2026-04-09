import React, { useState, forwardRef, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, ShoppingCart, Star, Search, Eye, EyeOff, X, ChevronDown,
  ChevronLeft, ChevronRight, Check, Share2, Bookmark, Bell, User,
  Mail, Menu, MoreVertical, Plus, ArrowLeft, Send
} from 'lucide-react';

/* ==========================================================================
   MATERIAL DESIGN STYLE - PRODUCTION DEPLOYMENT
   A robust, strictly typed UI library for Material UI web applications.
   Focus: Distinct paper elevations, robust Z-axis shadows, ink ripples,
   floating action buttons (FAB), and bright primary highlight colors.
   ========================================================================== */

const tokens = {
  container: 'bg-white text-gray-900 rounded-lg',
  bg: 'bg-gray-50',
  // Material Elevations 
  elevation1: 'shadow-[0px_2px_1px_-1px_rgba(0,0,0,0.2),0px_1px_1px_0px_rgba(0,0,0,0.14),0px_1px_3px_0px_rgba(0,0,0,0.12)]',
  elevation2: 'shadow-[0px_3px_1px_-2px_rgba(0,0,0,0.2),0px_2px_2px_0px_rgba(0,0,0,0.14),0px_1px_5px_0px_rgba(0,0,0,0.12)]',
  elevation3: 'shadow-[0px_3px_3px_-2px_rgba(0,0,0,0.2),0px_3px_4px_0px_rgba(0,0,0,0.14),0px_1px_8px_0px_rgba(0,0,0,0.12)]',
  elevation4: 'shadow-[0px_5px_5px_-3px_rgba(0,0,0,0.2),0px_8px_10px_1px_rgba(0,0,0,0.14),0px_3px_14px_2px_rgba(0,0,0,0.12)]',
  elevation8: 'shadow-[0px_8px_10px_-5px_rgba(0,0,0,0.2),0px_16px_24px_2px_rgba(0,0,0,0.14),0px_6px_30px_5px_rgba(0,0,0,0.12)]',
  
  focus: 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
  font: 'font-roboto antialiased',
  transition: 'transition-all duration-200 ease-in-out',
  colors: {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-white text-blue-600 hover:bg-blue-50',
    danger: 'bg-red-600 text-white hover:bg-red-700',
    success: 'bg-green-600 text-white hover:bg-green-700',
    ghost: 'bg-transparent text-gray-700 hover:bg-black/5 hover:text-black',
  }
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

// Simplified Ripple Component for that classic Material ink effect
const Ripple = ({ active, color = 'bg-white/30' }: { active: boolean, color?: string }) => (
  <AnimatePresence>
    {active && (
      <motion.span
        initial={{ scale: 0, opacity: 0.5 }}
        animate={{ scale: 2.5, opacity: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn("absolute rounded-full aspect-square w-full pointer-events-none transform -translate-x-1/2 -translate-y-1/2 origin-center", color)}
      />
    )}
  </AnimatePresence>
);

// ============================================================================
// 1. PRIMITIVE COMPONENTS
// ============================================================================

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof tokens.colors | 'fab';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
}

export const MatBtn = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary', size = 'md', isLoading, className, children, disabled, ...props
}, ref) => {
  const [ripple, setRipple] = useState(false);
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base',
    icon: 'p-3 rounded-full'
  };

  const isInteractive = !disabled && !isLoading;
  const { onAnimationStart, onDrag, onDragStart, onDragEnd, ...restProps } = props as any;

  return (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      aria-disabled={disabled || isLoading}
      onClick={(e) => {
         if(isInteractive) {
            setRipple(false);
            setTimeout(() => setRipple(true), 10);
            if(props.onClick) props.onClick(e);
         }
      }}
      className={cn(
        'relative overflow-hidden inline-flex items-center justify-center font-medium uppercase tracking-wider rounded',
        tokens.font, tokens.focus, sizeClasses[size], 
        variant !== 'fab' && tokens.colors[variant],
        tokens.transition,
        variant === 'primary' || variant === 'danger' || variant === 'success' ? tokens.elevation2 + ' hover:' + tokens.elevation4 + ' active:' + tokens.elevation8 : '',
        variant === 'fab' ? `rounded-full ${tokens.elevation3} hover:${tokens.elevation4} bg-blue-600 text-white w-14 h-14 p-0` : '',
        disabled && 'opacity-60 cursor-not-allowed shadow-none hover:shadow-none bg-black/12 text-black/26',
        className
      )}
      {...restProps}
    >
      <div className="relative z-10 flex items-center justify-content justify-center gap-2">
        {isLoading ? <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" /> : children}
      </div>
      <Ripple active={ripple} color={variant === 'primary' || variant === 'danger' || variant === 'success' || variant === 'fab' ? 'bg-white/30' : 'bg-black/10'} />
    </button>
  );
});
MatBtn.displayName = 'MatBtn';


export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  label?: string;
}

export const MatInput = forwardRef<HTMLInputElement, InputProps>(({
  error, label, leftIcon, rightIcon, className, disabled, ...props
}, ref) => {
  const [focused, setFocused] = useState(false);
  const active = focused || !!props.value;

  return (
    <div className="w-full flex flex-col text-left relative pt-4">
      <div className={cn(
        "relative rounded-t-lg bg-black/[0.04] transition-colors hover:bg-black/[0.08]",
        error ? "border-b-2 border-red-600" : focused ? "border-b-2 border-blue-600 bg-black/[0.06]" : "border-b border-black/[0.42]",
        disabled && "opacity-50 border-dashed"
      )}>
        {leftIcon && <div className={cn("absolute left-3 top-1/2 -translate-y-1/2 transition-colors", focused ? "text-blue-600" : "text-black/54", error && "text-red-600")}>{leftIcon}</div>}
        
        {label && (
           <label className={cn(
             "absolute left-4 transition-all duration-200 pointer-events-none origin-top-left",
             leftIcon && "left-10",
             active ? "text-xs -translate-y-2.5 top-3" : "text-base top-1/2 -translate-y-1/2",
             focused ? "text-blue-600" : "text-black/60",
             error && "text-red-600"
           )}>
             {label}
           </label>
        )}

        <input
          ref={ref}
          disabled={disabled}
          onFocus={(e) => { setFocused(true); if(props.onFocus) props.onFocus(e); }}
          onBlur={(e) => { setFocused(false); if(props.onBlur) props.onBlur(e); }}
          className={cn(
            'w-full px-4 pt-6 pb-2 bg-transparent text-black/[0.87] outline-none',
            tokens.font,
            leftIcon && 'pl-10', rightIcon && 'pr-10',
            disabled && 'cursor-not-allowed',
            className
          )}
          {...props}
        />
        {rightIcon && <div className={cn("absolute right-3 top-1/2 -translate-y-1/2 transition-colors", focused ? "text-blue-600" : "text-black/54", error && "text-red-600")}>{rightIcon}</div>}
      </div>
      <AnimatePresence>
        {error && (
           <motion.span initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="text-xs text-red-600 mt-1 ml-4 tracking-wide">
              {error}
           </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
});
MatInput.displayName = 'MatInput';

export const MatBox = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { 
  interactive?: boolean, padding?: 'none'|'sm'|'md'|'lg', elevation?: 1|2|3|4|8
}>(({ interactive, padding = 'lg', elevation = 1, className, children, ...props }, ref) => {
  const pList = { none:'', sm:'p-4', md:'p-6', lg:'p-8' };
  const elevs = { 1: tokens.elevation1, 2: tokens.elevation2, 3: tokens.elevation3, 4: tokens.elevation4, 8: tokens.elevation8 };
  const { onAnimationStart, onDrag, onDragStart, onDragEnd, ...restProps } = props as any;
  
  return (
    <div
      ref={ref}
      tabIndex={interactive ? 0 : undefined}
      role={interactive ? 'button' : 'region'}
      className={cn(
        tokens.container, pList[padding], elevs[elevation],
        tokens.font,
        interactive && tokens.focus,
        interactive && `cursor-pointer hover:${tokens.elevation4} transition-shadow duration-200`,
        className
      )}
      {...restProps}
    >
      {children}
    </div>
  );
});
MatBox.displayName = 'MatBox';

// Wrapper to provide gray background
const MatWrapper = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={cn("p-8 w-full flex items-center justify-center", tokens.bg, className)}>
     {children}
  </div>
);

// ============================================================================
// 2. SHOWCASE EXPORTS
// ============================================================================

export function MatPrimaryButton() {
  const [loading, setLoading] = useState(false);
  return (
    <MatWrapper className="flex-wrap gap-8">
      <MatBtn>Contained</MatBtn>
      <MatBtn variant="danger" isLoading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}>Disband</MatBtn>
      <MatBtn disabled>Disabled</MatBtn>
      <MatBtn variant="fab"><Plus size={24} /></MatBtn>
    </MatWrapper>
  );
}

export function MatSecondaryButton() {
  return (
    <MatWrapper className="flex-wrap gap-8">
      <MatBtn variant="ghost">Text Button</MatBtn>
      <div className="bg-white rounded p-4 flex gap-4">
         <MatBtn variant="secondary">Outlined</MatBtn>
      </div>
    </MatWrapper>
  );
}

export function MatIconButton() {
  const [liked, setLiked] = useState(false);
  return (
    <MatWrapper className="flex-wrap gap-4">
      <MatBtn variant="ghost" size="icon" aria-label="Like" onClick={() => setLiked(!liked)}>
        <Heart size={24} className={cn("transition-colors", liked ? 'fill-red-500 text-red-500' : 'text-gray-500')} />
      </MatBtn>
      <MatBtn variant="ghost" size="icon" aria-label="Bookmark"><Bookmark size={24} className="text-gray-500"/></MatBtn>
      <MatBtn variant="ghost" size="icon" aria-label="Share"><Share2 size={24} className="text-gray-500"/></MatBtn>
      <MatBtn variant="ghost" size="icon" aria-label="Menu"><MoreVertical size={24} className="text-gray-500"/></MatBtn>
    </MatWrapper>
  );
}

export function MatCard() {
  return (
    <MatWrapper>
      <MatBox interactive className="max-w-sm flex flex-col p-0 overflow-hidden">
        <div className="h-40 bg-[url('https://images.unsplash.com/photo-1542273917363-3b1817eba30d?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center" />
        <div className="p-4 pt-6">
           <h3 className="text-2xl text-black/[0.87] mb-2 font-normal">Material Design</h3>
           <p className="text-black/[0.60] text-sm leading-relaxed mb-4">
             Material Design is a design language developed by Google. Expanding upon the "card" motifs, it utilizes grid-based layouts, responsive animations and depth effects such as lighting and shadows.
           </p>
        </div>
        <div className="p-2 flex gap-2 w-full mt-auto">
           <MatBtn variant="ghost">Share</MatBtn>
           <MatBtn variant="ghost" className="text-blue-600 hover:bg-blue-50">Explore</MatBtn>
        </div>
      </MatBox>
    </MatWrapper>
  );
}

export function MatProductCard() {
  const [added, setAdded] = useState(false);
  return (
    <MatWrapper>
      <MatBox elevation={2} className="overflow-hidden max-w-[300px] flex flex-col p-0">
        <div className="p-4 flex flex-col items-center">
           <div className="w-full aspect-square bg-gray-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-6xl">⏱️</span>
           </div>
           <div className="w-full flex justify-between items-start mb-1">
             <h3 className="text-xl font-medium text-black/[0.87]">Smart Watch</h3>
             <span className="text-lg text-black/[0.87]">$299</span>
           </div>
           <p className="w-full text-black/[0.60] text-sm text-left line-clamp-2">High performance fitness tracking with 48h battery life.</p>
        </div>
        <div className="p-4 pt-0 w-full flex justify-end">
          <MatBtn 
            variant="ghost"
            onClick={() => setAdded(!added)}
            className="text-blue-600 hover:bg-blue-50 px-4"
          >
            {added ? 'ADDED' : 'ADD TO CART'}
          </MatBtn>
        </div>
      </MatBox>
    </MatWrapper>
  );
}

export function MatProfileCard() {
  return (
    <MatWrapper>
      <MatBox className="w-full max-w-md p-0 flex flex-col relative mt-12 overflow-visible" elevation={1}>
        <div className="absolute -top-10 left-6">
           <div className={cn("w-20 h-20 rounded-full flex items-center justify-center text-white bg-blue-600 text-3xl font-medium border-4 border-white", tokens.elevation2)}>
              M
           </div>
        </div>
        <div className="pt-14 px-6 pb-6">
          <div className="flex justify-between items-start">
             <div>
               <h3 className="text-2xl font-normal text-black/[0.87]">Maria Garcia</h3>
               <p className="text-black/[0.60] text-sm mt-1">Design Systems Lead</p>
             </div>
             <MatBtn variant="fab" className="w-12 h-12 -mt-4"><Mail size={20}/></MatBtn>
          </div>
          <p className="mt-4 text-sm text-black/[0.87] leading-relaxed">
            Building robust guidelines for user interface consistency. Expert in accessibility and Material Design principles.
          </p>
        </div>
      </MatBox>
    </MatWrapper>
  );
}

export function MatTextInput() {
  const [val, setVal] = useState('');
  const [err, setErr] = useState('');
  return (
    <MatWrapper>
      <div className={cn("space-y-6 max-w-sm w-full p-4 bg-white rounded-lg", tokens.elevation1)}>
        <MatInput 
          label="First Name"
          value={val} 
          onChange={e => { setVal(e.target.value); setErr(e.target.value.length > 0 && e.target.value.length < 3 ? 'Minimum 3 characters' : ''); }}
          error={err}
        />
        <MatInput label="Company (Optional)" disabled value="Alphabet Inc." />
      </div>
    </MatWrapper>
  );
}

export function MatPasswordInput() {
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState('');
  return (
    <MatWrapper>
      <div className="max-w-sm w-full p-4 bg-white rounded-lg shadow-sm w-full">
        <MatInput 
          label="Password"
          type={show ? 'text' : 'password'}
          value={pw}
          onChange={e => setPw(e.target.value)}
          rightIcon={
            <button type="button" aria-label={show ? 'Hide' : 'Show'} onClick={() => setShow(!show)} className="text-black/54 hover:text-black/87 transition-colors rounded-full p-2 outline-none focus-visible:bg-black/5">
              {show ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          }
        />
      </div>
    </MatWrapper>
  );
}

export function MatSearchInput() {
  const [q, setQ] = useState('');
  return (
    <MatWrapper>
      <div className={cn("max-w-sm w-full bg-white rounded-full flex items-center px-4 py-3", tokens.elevation2, tokens.transition, "focus-within:" + tokens.elevation4)}>
         <Search size={24} className="text-black/54 mr-4" />
         <input 
            value={q} onChange={(e)=>setQ(e.target.value)}
            placeholder="Search in Mail"
            className="flex-1 border-none outline-none text-black/87 text-base bg-transparent"
         />
         {q && <button onClick={()=>setQ('')} className="p-2 text-black/54 rounded-full hover:bg-black/5 transition-colors"><X size={20}/></button>}
      </div>
    </MatWrapper>
  );
}

export function MatDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('');
  const opts = ['Option 1', 'Option 2', 'Option 3'];
  
  return (
    <MatWrapper>
      <div className="relative max-w-[240px] w-full z-10 p-4 bg-white rounded shadow-sm">
        <button
          onClick={() => setOpen(!open)}
          aria-haspopup="listbox"
          aria-expanded={open}
          className={cn(
            'w-full flex items-center justify-between text-left border-b border-black/42 pt-4 pb-2 group outline-none',
            open && 'border-blue-600 border-b-2'
          )}
        >
          <span className={cn("text-base transition-colors duration-200", selected ? "text-black/87" : "text-black/60")}>{selected || 'Select option'}</span>
          <ChevronDown size={24} className={cn('text-black/54 transition-transform duration-200', open && 'rotate-180 text-blue-600')} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scaleY: 0.8 }}
              animate={{ opacity: 1, scaleY: 1 }}
              exit={{ opacity: 0, scaleY: 0.8 }}
              style={{ originY: 0 }}
              transition={{ duration: 0.15 }}
              className={cn("absolute top-full left-0 right-0 mt-1 bg-white rounded py-2", tokens.elevation4)}
            >
              <ul role="listbox">
                {opts.map(opt => (
                  <li key={opt}>
                    <button
                      role="option"
                      aria-selected={selected === opt}
                      onClick={() => { setSelected(opt); setOpen(false); }}
                      className={cn(
                        'w-full text-left px-4 py-3 text-base transition-colors outline-none focus-visible:bg-black/12 overflow-hidden relative',
                        selected === opt ? 'bg-blue-50 text-blue-600 hover:bg-blue-100' : 'text-black/87 hover:bg-black/4'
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
    </MatWrapper>
  );
}

export function MatCheckbox() {
  const [on, setOn] = useState(false);
  return (
    <MatWrapper>
      <div className="bg-white p-4 rounded-lg shadow-sm max-w-sm w-full">
         <label className="flex items-center gap-4 cursor-pointer group">
           <div className={cn('relative w-5 h-5 rounded-[2px] transition-colors border-2', on ? 'border-blue-600 bg-blue-600' : 'border-black/54 group-hover:border-black/87')}>
             <input type="checkbox" className="sr-only peer" checked={on} onChange={e => setOn(e.target.checked)} />
             <div className="absolute inset-[-10px] rounded-full peer-focus-visible:bg-black/12 pointer-events-none transition-colors group-active:bg-black/12" />
             <AnimatePresence>
                {on && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="text-white flex items-center justify-center p-px"><Check strokeWidth={3} size={16} /></motion.div>}
             </AnimatePresence>
           </div>
           <span className="text-base text-black/87">Wi-Fi configuration</span>
         </label>
      </div>
    </MatWrapper>
  );
}

export function MatRadioButton() {
  const [val, setVal] = useState('Ring');
  return (
    <MatWrapper className="flex-col gap-4">
      <div className="bg-white p-4 rounded-lg shadow-sm w-full max-w-sm flex flex-col gap-4">
         <span className="text-sm font-medium text-black/60 mb-2">Notification sound</span>
         {['Ring', 'Vibrate', 'Silent'].map(opt => (
           <label key={opt} className="flex items-center gap-4 cursor-pointer group">
              <div className={cn('relative w-5 h-5 rounded-full border-2 transition-colors', val === opt ? 'border-blue-600' : 'border-black/54 group-hover:border-black/87')}>
                <input type="radio" value={opt} checked={val === opt} onChange={() => setVal(opt)} className="sr-only peer" />
                <div className="absolute inset-[-10px] rounded-full peer-focus-visible:bg-black/12 pointer-events-none transition-colors group-active:bg-black/12" />
                <AnimatePresence>
                   {val === opt && <motion.span initial={{scale:0}} animate={{scale:1}} exit={{scale:0}} className="absolute inset-[3px] rounded-full bg-blue-600" />}
                </AnimatePresence>
              </div>
              <span className={'text-base text-black/87'}>{opt}</span>
           </label>
         ))}
      </div>
    </MatWrapper>
  );
}

export function MatToggleSwitch() {
  const [on, setOn] = useState(false);
  return (
    <MatWrapper>
      <div className="bg-white p-4 rounded-lg shadow-sm">
         <label className="flex items-center gap-8 cursor-pointer">
           <span className="text-base text-black/87 flex-1">Dark theme</span>
           <div className="relative">
              {/* Track */}
              <div className={cn('w-9 h-3.5 rounded-full transition-colors duration-300', on ? 'bg-blue-200' : 'bg-black/26')} />
              {/* Thumb */}
              <button
                role="switch"
                aria-checked={on}
                onClick={() => setOn(!on)}
                className="absolute top-1/2 -translate-y-1/2 -left-1 outline-none"
              >
                <div className="absolute inset-[-10px] rounded-full bg-transparent hover:bg-black/5 active:bg-black/12 focus-visible:bg-black/12 transition-colors pointer-events-none" />
                <motion.div
                  animate={{ x: on ? 20 : 0 }}
                  transition={{ type: 'tween', duration: 0.15 }}
                  className={cn("w-5 h-5 rounded-full flex items-center justify-center relative", tokens.elevation2, on ? "bg-blue-600" : "bg-white")}
                />
              </button>
           </div>
         </label>
      </div>
    </MatWrapper>
  );
}

export function MatSlider() {
  const [val, setVal] = useState(30);
  return (
    <MatWrapper>
      <div className="w-full max-w-sm px-4 flex items-center gap-4 bg-white p-6 rounded-lg shadow-sm">
         <div className="relative w-full h-[2px] bg-blue-100 flex items-center">
           <motion.div className="absolute top-0 left-0 bottom-0 bg-blue-600" style={{ width: `${val}%` }} />
           <input 
             type="range" min="0" max="100" value={val} onChange={e => setVal(Number(e.target.value))}
             className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
           />
           <motion.div 
             animate={{ x: `calc(${val}% - 6px)` }}
             className={cn("absolute w-3 h-3 rounded-full bg-blue-600 z-20 pointer-events-none duration-0")}
           />
           {/* Focus halo */}
           <motion.div animate={{ x: `calc(${val}% - 12px)` }} className="absolute w-6 h-6 rounded-full bg-blue-600/20 active:scale-150 transition-transform z-10 pointer-events-none duration-0" />
         </div>
      </div>
    </MatWrapper>
  );
}

export function MatModal() {
  const [open, setOpen] = useState(false);
  return (
    <MatWrapper>
      <MatBtn onClick={() => setOpen(true)}>Open Dialog</MatBtn>
      <AnimatePresence>
        {open && (
           <motion.div
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
             className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
           >
             <motion.div
               role="dialog" aria-modal="true"
               initial={{ opacity: 0, scale: 0.9, y: 10 }} 
               animate={{ opacity: 1, scale: 1, y: 0 }} 
               exit={{ opacity: 0, scale: 0.9, y: 10 }}
               transition={{ duration: 0.15 }}
               className={cn("w-full max-w-sm bg-white rounded overflow-hidden flex flex-col", tokens.elevation4)}
             >
                 <div className="p-6 pb-4">
                    <h2 className="text-xl font-medium text-black/87 mb-4">Use Google's location service?</h2>
                    <p className="text-black/60 text-base leading-relaxed">
                      Let Google help apps determine location. This means sending anonymous location data to Google, even when no apps are running.
                    </p>
                 </div>
                 <div className="p-2 flex justify-end gap-2 w-full mt-auto mb-2 pr-4">
                    <MatBtn variant="ghost" className="text-blue-600 font-bold px-4" onClick={() => setOpen(false)}>DISAGREE</MatBtn>
                    <MatBtn variant="ghost" className="text-blue-600 font-bold px-4" onClick={() => setOpen(false)}>AGREE</MatBtn>
                 </div>
             </motion.div>
           </motion.div>
        )}
      </AnimatePresence>
    </MatWrapper>
  );
}

export function MatDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <MatWrapper>
      <MatBtn variant="ghost" onClick={() => setOpen(true)} className="p-2"><Menu size={24}/> Menu</MatBtn>
      <AnimatePresence>
        {open && (
           <>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-40 bg-black/50" onClick={() => setOpen(false)} />
             <motion.div role="dialog" aria-modal="true" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'tween', ease: 'easeOut', duration: 0.25 }}
               className={cn("fixed top-0 left-0 bottom-0 w-[256px] z-50 bg-white flex flex-col", tokens.elevation8)}
             >
               <div className="p-4 pt-12 bg-blue-600 text-white min-h-[140px] flex flex-col justify-end relative shadow-sm">
                  <span className="text-lg font-medium text-white shadow-sm">Jane Doe</span>
                  <span className="text-sm text-white/80">jane.doe@example.com</span>
               </div>
               <div className="flex-1 py-2 flex flex-col overflow-y-auto">
                 {['Inbox', 'Outbox', 'Trash', 'Spam'].map((link, i) => (
                   <button key={i} className={cn("w-full text-left px-6 py-3 flex items-center text-sm font-medium transition-colors outline-none", i===0 ? "bg-blue-50 text-blue-600" : "text-black/87 hover:bg-black/4 focus-visible:bg-black/12")}>
                     {link} 
                   </button>
                 ))}
               </div>
             </motion.div>
           </>
        )}
      </AnimatePresence>
    </MatWrapper>
  );
}

export function MatToast() {
  const [toasts, setToasts] = useState<{id:number; msg:string}[]>([]);
  return (
    <MatWrapper>
      <MatBtn variant="secondary" onClick={() => setToasts(p => [...p, { id: Date.now(), msg: 'Message archived' }])}>Archive</MatBtn>
      <div className="fixed bottom-4 left-4 z-50 flex flex-col-reverse gap-2 pointer-events-none">
         <AnimatePresence>
            {toasts.map(t => (
               <motion.div key={t.id} layout initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
                 className={cn("px-4 py-3 bg-[#323232] rounded min-w-[288px] max-w-sm flex items-center justify-between pointer-events-auto", tokens.elevation3)}
               >
                 <span className="text-[#FFFFFF] text-sm">{t.msg}</span>
                 <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className="text-[#BB86FC] uppercase text-sm font-medium px-2 py-1 hover:bg-white/10 rounded ml-4 outline-none focus-visible:bg-white/10">Undo</button>
               </motion.div>
            ))}
         </AnimatePresence>
      </div>
    </MatWrapper>
  );
}

export function MatTooltip() {
  const [hover, setHover] = useState(false);
  return (
    <MatWrapper>
      <div className="relative inline-flex bg-white p-8 rounded shadow-sm">
        <button onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)} aria-describedby="m-tt" className={cn("p-2 rounded-full text-black/54 hover:bg-black/4 transition-colors outline-none", tokens.focus)}>
           <ArrowLeft size={24} />
        </button>
        <AnimatePresence>
           {hover && (
              <motion.div id="m-tt" role="tooltip" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.1 }}
                className="absolute bottom-[-32px] left-1/2 -translate-x-1/2 px-2 py-1 text-[10px] uppercase font-medium z-50 bg-[#616161]/90 text-white rounded whitespace-nowrap pointer-events-none"
              >
                Back
              </motion.div>
           )}
        </AnimatePresence>
      </div>
    </MatWrapper>
  );
}

export function MatBadge() {
  return (
    <MatWrapper className="gap-8">
      <div className="relative inline-block bg-white p-4 rounded-xl shadow-sm">
         <Mail size={24} className="text-black/54" />
         <span className="absolute top-3 right-3 shrink-0 rounded-full bg-red-600 text-white text-[10px] font-bold px-1.5 min-w-[18px] h-[18px] flex items-center justify-center shadow-sm">4</span>
      </div>
      <div className="relative inline-block bg-white p-4 rounded-xl shadow-sm">
         <Bell size={24} className="text-black/54" />
         <span className="absolute top-4 right-4 shrink-0 rounded-full bg-red-600 border-2 border-white w-3 h-3" />
      </div>
    </MatWrapper>
  );
}

export function MatAvatar() {
  return (
    <MatWrapper className="gap-6">
       {[ {i:'A', bg:'bg-blue-500'}, {i:'T', bg:'bg-orange-500'}, {i:<User size={20}/>, bg:'bg-[#BDBDBD] text-white'} ].map((u, i) => (
         <div key={i} className={cn("w-10 h-10 rounded-full flex items-center justify-center text-white text-lg font-normal", u.bg)}>
            {u.i}
         </div>
       ))}
    </MatWrapper>
  );
}

export function MatNavbar() {
  return (
    <MatWrapper className="p-0">
      <nav className={cn("w-full px-4 py-3 flex items-center justify-between bg-blue-600 text-white relative z-20", tokens.elevation2)}>
         <div className="flex items-center gap-6">
            <button className="p-2 -ml-2 rounded-full hover:bg-white/10 transition-colors"><Menu size={24}/></button>
            <span className="text-xl font-medium tracking-wide">Design Guidelines</span>
         </div>
         <div className="flex items-center gap-2">
            <button className="p-2 rounded-full hover:bg-white/10 transition-colors"><Search size={24}/></button>
            <button className="p-2 rounded-full hover:bg-white/10 transition-colors"><MoreVertical size={24}/></button>
         </div>
      </nav>
    </MatWrapper>
  );
}

export function MatTabs() {
  const [act, setAct] = useState(0);
  const tabs = ['Item One', 'Item Two', 'Item Three'];
  return (
    <MatWrapper className="flex-col pb-0 px-0 pt-0">
       <div className={cn("flex w-full bg-blue-600 pt-12 shadow relative z-10")} role="tablist">
          {tabs.map((t, i) => (
             <button key={t} role="tab" aria-selected={act===i} onClick={()=>setAct(i)} 
               className={cn("flex-1 py-3 text-sm font-medium uppercase transition-colors relative outline-none flex justify-center", act===i ? "text-white" : "text-white/70 hover:text-white/100 hover:bg-white/5")}
             >
                {t}
                {act === i && <motion.div layoutId="mat-tab" className="absolute bottom-0 left-0 right-0 h-[2px] bg-white mx-4" />}
             </button>
          ))}
       </div>
       <div className="w-full bg-gray-50 flex-1 p-6 relative">
          <AnimatePresence mode="wait">
            <motion.div key={act} initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-20}} transition={{ duration: 0.15 }} className="bg-white p-6 rounded shadow-sm">
               <h4 className="text-xl font-normal text-black/87 mb-2">Content {act+1}</h4>
               <p className="text-sm text-black/60 leading-relaxed">
                 Material tabs feature a solid background and an active indicator bar that slides horizontally.
               </p>
            </motion.div>
          </AnimatePresence>
       </div>
    </MatWrapper>
  );
}

export function MatAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <MatWrapper>
      <div className={cn("w-full max-w-lg bg-white rounded flex flex-col", tokens.elevation1)}>
        {[1, 2].map(i => (
          <div key={i} className="border-b border-black/12 last:border-b-0">
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className={cn("w-full flex justify-between items-center px-6 py-4 text-left text-[15px] text-black/87 bg-transparent hover:bg-black/4 transition-colors outline-none", tokens.focus)}>
               Expansion Panel {i} <ChevronDown className={cn("transition-transform duration-200 text-black/54", open === i && "rotate-180")} size={24} />
            </button>
            <AnimatePresence>
               {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                     <div className="px-6 pb-4 pt-1 text-[14px] text-black/60 leading-relaxed font-normal">
                       An expansion panel is a lightweight container that may either stand alone or be connected to a larger surface, such as a card.
                     </div>
                  </motion.div>
               )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </MatWrapper>
  );
}

export function MatProgressBar() {
  return (
    <MatWrapper className="flex-col">
      <div className="w-full max-w-sm bg-white p-8 rounded shadow-sm">
         <div className="w-full h-1 bg-blue-100 overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} className="h-full bg-blue-600 origin-left" />
         </div>
         <p className="mt-4 text-black/60 text-xs font-medium uppercase tracking-wide">Indeterminate Loading</p>
      </div>
    </MatWrapper>
  );
}

export function MatSkeletonLoader() {
  return (
    <MatWrapper>
      <div className={cn("max-w-md w-full p-4 bg-white rounded flex flex-col gap-4", tokens.elevation1)}>
         <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-black/12 animate-pulse" />
            <div className="flex-1 flex flex-col gap-2">
               <div className="w-1/3 h-2 bg-black/12 animate-pulse" />
               <div className="w-1/4 h-2 bg-black/12 animate-pulse" />
            </div>
         </div>
         <div className="w-full h-40 bg-black/12 animate-pulse m-[-16px] mt-2 mb-2 w-[calc(100%+32px)]" />
         <div className="flex gap-2">
            <div className="w-16 h-4 bg-black/12 animate-pulse" />
         </div>
      </div>
    </MatWrapper>
  );
}

export function MatBreadcrumb() {
  return (
    <MatWrapper>
      <nav aria-label="Breadcrumb" className="bg-white p-4 rounded shadow-sm">
        <ol className="flex items-center gap-1 text-sm font-normal">
          <li><a href="#" className="text-black/60 hover:underline p-1">Home</a></li>
          <li className="text-black/38"><ChevronRight size={16}/></li>
          <li><a href="#" className="text-black/60 hover:underline p-1">Core</a></li>
          <li className="text-black/38"><ChevronRight size={16}/></li>
          <li aria-current="page" className="text-black/87 p-1">Components</li>
        </ol>
      </nav>
    </MatWrapper>
  );
}

export function MatPagination() {
  const [p, setP] = useState(1);
  return (
    <MatWrapper>
      <div className="bg-white p-2 rounded shadow-sm inline-flex items-center gap-1">
        <MatBtn variant="ghost" size="icon" disabled={p===1} onClick={()=>setP(p-1)} className="text-black/54"><ChevronLeft size={20}/></MatBtn>
        {[1,2,3].map(n => (
           <button key={n} onClick={()=>setP(n)} className={cn("w-8 h-8 rounded-full flex items-center justify-center text-sm transition-colors", p===n ? "bg-black/12 text-black/87 font-bold outline-none" : "hover:bg-black/4 text-black/87")}>{n}</button>
        ))}
        <MatBtn variant="ghost" size="icon" disabled={p===3} onClick={()=>setP(p+1)} className="text-black/54"><ChevronRight size={20}/></MatBtn>
      </div>
    </MatWrapper>
  );
}

export function MatDataTable() {
  return (
    <MatWrapper>
      <div className={cn("w-full max-w-3xl overflow-hidden rounded bg-white", tokens.elevation1)}>
        <table className="w-full text-left font-normal text-sm">
           <thead className="border-b border-black/12">
             <tr className="text-black/54">
                <th className="px-4 py-3 font-medium">Dessert (100g serving)</th>
                <th className="px-4 py-3 font-medium text-right">Calories</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-black/12">
             {[ {id:'Frozen yogurt', c:'159'}, {id:'Ice cream sandwich', c:'237'}].map((row, i) => (
               <tr key={i} className="hover:bg-black/4 transition-colors">
                 <td className="px-4 py-3 text-black/87">{row.id}</td>
                 <td className="px-4 py-3 text-black/60 text-right">{row.c}</td>
               </tr>
             ))}
           </tbody>
        </table>
      </div>
    </MatWrapper>
  );
}

export function MatColorPicker() {
  const [c, setC] = useState('#2196F3');
  const cols = ['#F44336', '#E91E63', '#9C27B0', '#673AB7', '#3F51B5', '#2196F3', '#00BCD4', '#009688', '#4CAF50', '#FFEB3B'];
  return (
    <MatWrapper>
      <div className={cn("p-4 bg-white rounded w-full max-w-sm flex flex-wrap gap-2", tokens.elevation2)}>
         {cols.map(hex => (
            <button key={hex} onClick={() => setC(hex)} className={cn("w-8 h-8 rounded-full transition-transform outline-none focus-visible:ring-2 focus-visible:ring-offset-2 hover:scale-110", c===hex ? "scale-110 " + tokens.elevation2 : "")} style={{backgroundColor: hex}} aria-label={`Select color ${hex}`} />
         ))}
      </div>
    </MatWrapper>
  );
}

export function MatDatePicker() {
  return (
    <MatWrapper>
      <div className={cn("w-full max-w-[320px] bg-white rounded overflow-hidden", tokens.elevation2)}>
         <div className="bg-blue-600 text-white p-4 pb-2">
            <span className="text-sm font-medium opacity-80 uppercase tracking-widest block mb-6">Select Date</span>
            <span className="text-3xl font-medium tracking-tight">Nov 14, 2026</span>
         </div>
         <div className="p-4 pt-2">
            <div className="flex justify-between items-center mb-2">
               <button className="p-2 rounded-full hover:bg-black/5 transition-colors"><ChevronLeft size={20}/></button>
               <span className="font-medium text-sm text-black/87">November 2026</span>
               <button className="p-2 rounded-full hover:bg-black/5 transition-colors"><ChevronRight size={20}/></button>
            </div>
            <div className="grid grid-cols-7 gap-1 mb-1 text-center text-[10px] uppercase tracking-wider font-medium text-black/38">
               {['S','M','T','W','T','F','S'].map((d,i)=><div key={i}>{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
               {Array.from({length:31}).map((_, i) => (
                  <button key={i} className={cn("w-8 h-8 mx-auto rounded-full flex items-center justify-center text-xs transition-colors outline-none focus-visible:ring-2", i===13 ? "bg-blue-600 text-white font-medium" : "text-black/87 hover:bg-black/4")}>
                     {i+1}
                  </button>
               ))}
            </div>
         </div>
      </div>
    </MatWrapper>
  );
}

// ── Export Map ───────────────────────────────────────────────────────────
export const MaterialComponents = {
  'primary-button': { Component: MatPrimaryButton, name: 'Primary Button' },
  'secondary-button': { Component: MatSecondaryButton, name: 'Secondary Button' },
  'icon-button': { Component: MatIconButton, name: 'Icon Button' },
  'card': { Component: MatCard, name: 'Card' },
  'product-card': { Component: MatProductCard, name: 'Product Card' },
  'profile-card': { Component: MatProfileCard, name: 'Profile Card' },
  'text-input': { Component: MatTextInput, name: 'Text Input' },
  'password-input': { Component: MatPasswordInput, name: 'Password Input' },
  'search-input': { Component: MatSearchInput, name: 'Search Input' },
  'dropdown': { Component: MatDropdown, name: 'Dropdown / Select' },
  'checkbox': { Component: MatCheckbox, name: 'Checkbox' },
  'radio-button': { Component: MatRadioButton, name: 'Radio Button' },
  'toggle-switch': { Component: MatToggleSwitch, name: 'Toggle Switch' },
  'slider': { Component: MatSlider, name: 'Slider / Range' },
  'modal': { Component: MatModal, name: 'Modal / Dialog' },
  'drawer': { Component: MatDrawer, name: 'Drawer / Side Panel' },
  'toast': { Component: MatToast, name: 'Toast / Notification' },
  'tooltip': { Component: MatTooltip, name: 'Tooltip' },
  'badge': { Component: MatBadge, name: 'Badge / Tag' },
  'avatar': { Component: MatAvatar, name: 'Avatar' },
  'navbar': { Component: MatNavbar, name: 'Navigation Bar' },
  'tabs': { Component: MatTabs, name: 'Tabs' },
  'accordion': { Component: MatAccordion, name: 'Accordion / FAQ' },
  'progress-bar': { Component: MatProgressBar, name: 'Progress Bar' },
  'skeleton-loader': { Component: MatSkeletonLoader, name: 'Skeleton Loader' },
  'breadcrumb': { Component: MatBreadcrumb, name: 'Breadcrumb' },
  'pagination': { Component: MatPagination, name: 'Pagination' },
  'data-table': { Component: MatDataTable, name: 'Data Table' },
  'color-picker': { Component: MatColorPicker, name: 'Color Picker' },
  'date-picker': { Component: MatDatePicker, name: 'Date Picker / Calendar' },
};
