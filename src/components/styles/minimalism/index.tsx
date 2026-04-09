import React, { useState, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, ShoppingCart, Star, Search, Eye, EyeOff, X, ChevronDown,
  ChevronLeft, ChevronRight, Check, Share2, Bookmark, Bell, User,
  Mail, Menu, ArrowRight, UploadCloud, Info
} from 'lucide-react';

/* ==========================================================================
   MINIMALISM STYLE - PRODUCTION DEPLOYMENT
   A robust, strictly typed UI library for Minimalist web applications.
   Focus: High negative space, hairline borders, stark monochrome palette, 
   typographical hierarchy, and subtle fade interactions.
   ========================================================================== */

const tokens = {
  container: 'bg-white text-gray-900 border border-gray-200',
  focus: 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2',
  font: 'font-sans antialiased',
  transition: 'transition-colors duration-200 ease-in-out',
  colors: {
    primary: 'bg-black text-white hover:bg-gray-800',
    secondary: 'bg-white text-gray-900 border border-gray-200 hover:bg-gray-50',
    danger: 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-100',
    success: 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-100',
    ghost: 'bg-transparent text-gray-600 hover:text-black hover:bg-gray-100',
  }
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

// ============================================================================
// 1. PRIMITIVE COMPONENTS
// ============================================================================

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof tokens.colors;
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
}

export const MinimalBtn = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary', size = 'md', isLoading, className, children, disabled, ...props
}, ref) => {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base',
    icon: 'p-2'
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
        'relative inline-flex items-center justify-center font-medium rounded-md',
        tokens.font, tokens.focus, sizeClasses[size], tokens.colors[variant],
        tokens.transition,
        disabled && 'opacity-50 cursor-not-allowed hover:bg-inherit hover:text-inherit',
        className
      )}
      {...restProps}
    >
      {isLoading ? (
        <span className="flex items-center justify-center gap-2">
          <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
        </span>
      ) : children}
    </motion.button>
  );
});
MinimalBtn.displayName = 'MinimalBtn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const MinimalInput = forwardRef<HTMLInputElement, InputProps>(({
  error, leftIcon, rightIcon, className, disabled, ...props
}, ref) => {
  return (
    <div className="w-full flex flex-col gap-1.5 text-left">
      <div className="relative group">
        {leftIcon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors">{leftIcon}</div>}
        <input
          ref={ref}
          disabled={disabled}
          aria-invalid={!!error}
          className={cn(
            'w-full px-4 py-2.5 bg-white border border-gray-200 text-gray-900 rounded-md',
            tokens.font, tokens.transition,
            'placeholder:text-gray-400',
            !disabled && 'focus:outline-none focus:border-black focus:ring-1 focus:ring-black',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500',
            leftIcon && 'pl-10', rightIcon && 'pr-10',
            disabled && 'bg-gray-50 text-gray-500 cursor-not-allowed border-gray-100',
            className
          )}
          {...props}
        />
        {rightIcon && <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-900 transition-colors">{rightIcon}</div>}
      </div>
      <AnimatePresence>
        {error && (
           <motion.span initial={{opacity:0, height:0}} animate={{opacity:1, height:'auto'}} exit={{opacity:0, height:0}} className="text-xs text-red-600">
              {error}
           </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
});
MinimalInput.displayName = 'MinimalInput';

export const MinimalBox = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { 
  interactive?: boolean, padding?: 'none'|'sm'|'md'|'lg'
}>(({ interactive, padding = 'lg', className, children, ...props }, ref) => {
  const pList = { none:'', sm:'p-4', md:'p-6', lg:'p-8' };
  const { onAnimationStart, onDrag, onDragStart, onDragEnd, ...restProps } = props as any;
  
  return (
    <div
      ref={ref}
      tabIndex={interactive ? 0 : undefined}
      role={interactive ? 'button' : 'region'}
      className={cn(
        tokens.container, 'rounded-xl shadow-sm', pList[padding],
        interactive && tokens.focus,
        interactive && 'cursor-pointer hover:shadow-md hover:border-gray-300 transition-all duration-300',
        className
      )}
      {...restProps}
    >
      {children}
    </div>
  );
});
MinimalBox.displayName = 'MinimalBox';

// ============================================================================
// 2. SHOWCASE EXPORTS
// ============================================================================

export function MinimalPrimaryButton() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="flex flex-wrap gap-4 items-center p-4">
      <MinimalBtn>Continue</MinimalBtn>
      <MinimalBtn 
        variant="primary" 
        isLoading={loading} 
        onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}
      >
        Submit Changes
      </MinimalBtn>
      <MinimalBtn disabled>Disabled</MinimalBtn>
    </div>
  );
}

export function MinimalSecondaryButton() {
  return (
    <div className="flex flex-wrap gap-4 p-4">
      <MinimalBtn variant="secondary">Cancel</MinimalBtn>
      <MinimalBtn variant="secondary" className="gap-2 flex items-center">
        <UploadCloud size={16} /> Upload
      </MinimalBtn>
      <MinimalBtn variant="ghost">Learn more</MinimalBtn>
    </div>
  );
}

export function MinimalIconButton() {
  const [liked, setLiked] = useState(false);
  return (
    <div className="flex flex-wrap gap-3 p-4">
      <MinimalBtn variant="ghost" size="icon" aria-label="Like" onClick={() => setLiked(!liked)}>
        <Heart size={20} className={cn("transition-colors", liked ? 'fill-black text-black' : 'text-gray-500')} />
      </MinimalBtn>
      <MinimalBtn variant="secondary" size="icon" aria-label="Bookmark"><Bookmark size={18} className="text-gray-700"/></MinimalBtn>
      <MinimalBtn variant="secondary" size="icon" aria-label="Share"><Share2 size={18} className="text-gray-700"/></MinimalBtn>
    </div>
  );
}

export function MinimalCard() {
  return (
    <MinimalBox interactive className="max-w-sm flex flex-col gap-6">
      <div>
         <span className="text-xs font-semibold tracking-wider text-gray-500 uppercase">Design Philosophy</span>
         <h3 className="text-xl font-medium text-gray-900 mt-1 mb-3 tracking-tight">Less, but better.</h3>
         <p className="text-gray-500 text-sm leading-relaxed">
           Minimalism strips away the unnecessary, focusing deeply on typography, rigid grid alignments, and a stark monochromatic palette.
         </p>
      </div>
      <div className="flex items-center gap-2 text-sm font-medium text-black group w-max mt-auto">
         Read Article <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
      </div>
    </MinimalBox>
  );
}

export function MinimalProductCard() {
  const [added, setAdded] = useState(false);
  return (
    <MinimalBox padding="none" className="overflow-hidden max-w-[280px] flex flex-col hover:shadow-lg transition-shadow duration-300">
      <div className="h-64 bg-gray-50 flex items-center justify-center border-b border-gray-100 p-8">
        <div className="w-full h-full bg-white rounded-full shadow-sm flex items-center justify-center border border-gray-100">
           <span className="text-6xl text-gray-900 font-light">E</span>
        </div>
      </div>
      <div className="p-6 flex flex-col items-center text-center gap-4 bg-white">
        <div>
           <h3 className="text-base font-medium text-gray-900">Essential Chair</h3>
           <p className="text-gray-400 text-xs mt-1">Matte Black / Ash</p>
        </div>
        <span className="text-gray-900 font-medium">$399</span>
        <MinimalBtn 
          variant={added ? 'secondary' : 'primary'} 
          className="w-full mt-2"
          onClick={() => setAdded(!added)}
        >
          {added ? 'In Cart' : 'Add to Cart'}
        </MinimalBtn>
      </div>
    </MinimalBox>
  );
}

export function MinimalProfileCard() {
  return (
    <MinimalBox className="max-w-xs flex flex-col items-center text-center gap-4">
      <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-900 font-medium text-xl">
        SJ
      </div>
      <div>
        <h3 className="text-base font-medium text-gray-900">Sarah Jenkins</h3>
        <p className="text-gray-500 text-sm">Industrial Designer</p>
      </div>
      <div className="flex w-full gap-4 mt-2 mb-2">
        <div className="flex flex-col flex-1 items-center">
          <span className="font-medium text-gray-900">142</span>
          <span className="text-xs text-gray-400 uppercase tracking-wider">Posts</span>
        </div>
        <div className="w-px h-8 bg-gray-200" />
        <div className="flex flex-col flex-1 items-center">
          <span className="font-medium text-gray-900">12k</span>
          <span className="text-xs text-gray-400 uppercase tracking-wider">Followers</span>
        </div>
      </div>
      <MinimalBtn variant="secondary" className="w-full">Follow</MinimalBtn>
    </MinimalBox>
  );
}

export function MinimalTextInput() {
  const [val, setVal] = useState('');
  const [err, setErr] = useState('');
  return (
    <div className="space-y-6 max-w-sm w-full p-4">
      <label className="block w-full">
        <span className="block mb-1.5 text-sm font-medium text-gray-700">Email address</span>
        <MinimalInput 
          value={val} 
          onChange={e => { setVal(e.target.value); setErr(!e.target.value.includes('@') && e.target.value.length > 0 ? 'Please enter a valid email.' : ''); }}
          placeholder="name@company.com" 
          error={err}
        />
      </label>
      <label className="block w-full">
        <span className="block mb-1.5 text-sm font-medium text-gray-700">Workspace URL</span>
        <MinimalInput disabled placeholder="company.minimal.app" value="acme.minimal.app" />
      </label>
    </div>
  );
}

export function MinimalPasswordInput() {
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState('');
  return (
    <div className="max-w-sm w-full p-4">
      <label className="block w-full">
        <span className="block mb-1.5 text-sm font-medium text-gray-700">Password</span>
        <MinimalInput 
          type={show ? 'text' : 'password'}
          value={pw}
          onChange={e => setPw(e.target.value)}
          placeholder=""
          rightIcon={
            <button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)} className="text-gray-400 hover:text-black transition-colors">
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
        />
      </label>
    </div>
  );
}

export function MinimalSearchInput() {
  const [q, setQ] = useState('');
  return (
    <div className="max-w-sm w-full p-4">
      <MinimalInput 
         value={q} onChange={e => setQ(e.target.value)}
         leftIcon={<Search size={18} />}
         rightIcon={q ? <button onClick={() => setQ('')} className="text-gray-400 hover:text-black transition-colors"><X size={16} /></button> : undefined}
         placeholder="Search..."
         className="rounded-full shadow-sm bg-gray-50 focus:bg-white"
       />
    </div>
  );
}

export function MinimalDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('Newest first');
  const opts = ['Newest first', 'Oldest first', 'Most popular', 'A-Z'];
  
  return (
    <div className="relative max-w-[200px] w-full p-4">
      <button
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn(
          'w-full flex items-center justify-between text-sm font-medium',
          tokens.focus,
          'text-gray-700 hover:text-black transition-colors py-2 border-b border-gray-200'
        )}
      >
        <span>{selected}</span>
        <ChevronDown size={16} className={cn('transition-transform opacity-50', open && 'rotate-180')} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute top-full left-4 right-4 mt-2 z-50 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden py-1"
          >
            <ul role="listbox">
              {opts.map(opt => (
                <li key={opt}>
                  <button
                    role="option"
                    aria-selected={selected === opt}
                    onClick={() => { setSelected(opt); setOpen(false); }}
                    className={cn(
                      'w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between',
                      tokens.focus,
                      selected === opt ? 'bg-gray-50 text-black font-medium' : 'text-gray-600 hover:bg-gray-50 hover:text-black'
                    )}
                  >
                    {opt}
                    {selected === opt && <Check size={14} />}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MinimalCheckbox() {
  const [on, setOn] = useState(false);
  return (
    <label className="flex items-start gap-3 cursor-pointer group p-4 max-w-sm">
      <div className={cn('relative w-5 h-5 border rounded transition-colors mt-0.5', on ? 'border-black bg-black' : 'border-gray-300 bg-white group-hover:border-gray-400')}>
        <input type="checkbox" className="sr-only peer" checked={on} onChange={e => setOn(e.target.checked)} />
        <div className="absolute inset-[-3px] border-2 border-transparent peer-focus-visible:border-gray-300 rounded-md pointer-events-none" />
        <AnimatePresence>
           {on && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute inset-0 flex items-center justify-center"><Check strokeWidth={3} size={12} className="text-white" /></motion.div>}
        </AnimatePresence>
      </div>
      <div>
         <span className="text-sm font-medium text-gray-900 block">Subscribe to newsletter</span>
         <span className="text-xs text-gray-500 block mt-0.5">We only send updates once a month. No spam.</span>
      </div>
    </label>
  );
}

export function MinimalRadioButton() {
  const [val, setVal] = useState('Standard');
  return (
    <div className="flex flex-col gap-3 p-4 max-w-sm">
      {[{n:'Standard', p:'Free'}, {n:'Express', p:'$15.00'}].map(opt => (
        <label key={opt.n} className={cn("flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-colors", val === opt.n ? "border-black bg-gray-50" : "border-gray-200 hover:border-gray-300")}>
          <div className="flex items-center gap-3">
             <div className={cn('relative w-4 h-4 rounded-full border transition-colors', val === opt.n ? 'border-black' : 'border-gray-300')}>
               <input type="radio" value={opt.n} checked={val === opt.n} onChange={() => setVal(opt.n)} className="sr-only peer" />
               <div className="absolute inset-[-4px] border-2 border-transparent peer-focus-visible:border-gray-300 rounded-full pointer-events-none" />
               <AnimatePresence>
                  {val === opt.n && <motion.span initial={{scale:0}} animate={{scale:1}} exit={{scale:0}} className="absolute inset-[3px] rounded-full bg-black" />}
               </AnimatePresence>
             </div>
             <span className={cn('text-sm font-medium', val === opt.n ? 'text-black' : 'text-gray-600')}>{opt.n}</span>
          </div>
          <span className="text-sm text-gray-500">{opt.p}</span>
        </label>
      ))}
    </div>
  );
}

export function MinimalToggleSwitch() {
  const [on, setOn] = useState(false);
  return (
    <label className="flex items-center justify-between cursor-pointer p-4 w-full max-w-[240px]">
      <span className="text-sm font-medium text-gray-900">Notifications</span>
      <button
        role="switch"
        aria-checked={on}
        onClick={() => setOn(!on)}
        className={cn('relative w-11 h-6 rounded-full transition-colors duration-200', tokens.focus, on ? 'bg-black' : 'bg-gray-200')}
      >
        <motion.div
          animate={{ x: on ? 22 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-1 left-0 w-4 h-4 rounded-full bg-white shadow-sm border border-gray-100"
        />
      </button>
    </label>
  );
}

export function MinimalSlider() {
  const [val, setVal] = useState(50);
  return (
    <div className="w-full max-w-sm p-4">
      <div className="flex justify-between items-center mb-3 text-sm font-medium">
         <span className="text-gray-900">Radius</span>
         <span className="text-gray-500">{val}px</span>
      </div>
      <div className="relative w-full h-[3px] bg-gray-200 rounded-full">
        <div className="absolute top-0 left-0 bottom-0 bg-black rounded-full" style={{ width: `${val}%` }} />
        <input 
          type="range" min="0" max="100" value={val} onChange={e => setVal(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
        />
        <motion.div 
          animate={{ x: `calc(${val}% - 8px)` }}
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 border-black pointer-events-none"
        />
      </div>
    </div>
  );
}

export function MinimalModal() {
  const [open, setOpen] = useState(false);
  return (
    <div className="p-4">
      <MinimalBtn variant="secondary" onClick={() => setOpen(true)}>Open Dialog</MinimalBtn>
      <AnimatePresence>
        {open && (
           <motion.div
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}
             className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm flex items-center justify-center p-4"
           >
             <motion.div
               role="dialog" aria-modal="true"
               initial={{ scale: 0.98, opacity: 0, y: 10 }} 
               animate={{ scale: 1, opacity: 1, y: 0 }} 
               exit={{ scale: 0.98, opacity: 0, y: 10 }}
               transition={{ duration: 0.2, ease: 'easeOut' }}
               className="w-full max-w-md bg-white rounded-2xl p-8 shadow-xl border border-gray-100"
             >
                 <div className="flex justify-between items-start mb-4">
                    <h2 className="text-xl font-medium text-gray-900">Delete Account</h2>
                    <button onClick={() => setOpen(false)} className={cn("text-gray-400 hover:text-black transition-colors rounded-sm", tokens.focus)}><X size={20} /></button>
                 </div>
                 <p className="text-gray-500 text-sm leading-relaxed mb-8">
                   Are you sure you want to delete your account? This action cannot be undone and all data will be permanently removed.
                 </p>
                 <div className="flex justify-end gap-3 w-full">
                    <MinimalBtn variant="secondary" onClick={() => setOpen(false)}>Cancel</MinimalBtn>
                    <MinimalBtn variant="danger" onClick={() => setOpen(false)}>Delete</MinimalBtn>
                 </div>
             </motion.div>
           </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MinimalDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <div className="p-4">
      <MinimalBtn variant="ghost" size="icon" onClick={() => setOpen(true)}><Menu size={20} /></MinimalBtn>
      <AnimatePresence>
        {open && (
           <>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-40 bg-black/10 backdrop-blur-sm" onClick={() => setOpen(false)} />
             <motion.div role="dialog" aria-modal="true" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
               className="fixed top-0 left-0 bottom-0 w-[280px] bg-white z-50 flex flex-col border-r border-gray-200 shadow-2xl"
             >
               <div className="p-6 flex justify-between items-center bg-gray-50/50">
                  <span className="text-sm font-medium tracking-wide items-center flex gap-2"><div className="w-4 h-4 bg-black rounded-sm"/> Acme Corp</span>
                  <button onClick={() => setOpen(false)} className={cn("text-gray-400 hover:text-black transition-colors rounded-sm", tokens.focus)}><X size={18} /></button>
               </div>
               <div className="flex-1 p-4 flex flex-col gap-1 overflow-y-auto">
                 {['Overview', 'Customers', 'Products', 'Settings'].map((link, i) => (
                   <button key={i} className={cn("w-full text-left px-4 py-2.5 rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium text-gray-700 hover:text-black", tokens.focus, i===0 && "bg-gray-100 text-black")}>
                     {link} 
                   </button>
                 ))}
               </div>
             </motion.div>
           </>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MinimalToast() {
  const [toasts, setToasts] = useState<{id:number; msg:string}[]>([]);
  return (
    <div className="p-4">
      <MinimalBtn variant="secondary" onClick={() => setToasts(p => [...p, { id: Date.now(), msg: 'Link copied to clipboard.' }])}>Copy Link</MinimalBtn>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
         <AnimatePresence>
            {toasts.map(t => (
               <motion.div key={t.id} layout initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.2 }}
                 className="px-4 py-3 min-w-[280px] bg-gray-900 border border-gray-800 text-white rounded-lg shadow-xl text-sm font-medium flex items-center justify-between pointer-events-auto"
               >
                 <span>{t.msg}</span>
                 <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className={cn(tokens.focus, "text-gray-400 hover:text-white rounded-sm p-1")}><X size={14} /></button>
               </motion.div>
            ))}
         </AnimatePresence>
      </div>
    </div>
  );
}

export function MinimalTooltip() {
  const [hover, setHover] = useState(false);
  return (
    <div className="relative inline-flex p-4">
      <button onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)} aria-describedby="min-tt" className={cn("p-2 text-gray-400 hover:text-black transition-colors rounded-full", tokens.focus)}>
         <Info size={18} />
      </button>
      <AnimatePresence>
         {hover && (
            <motion.div id="min-tt" role="tooltip" initial={{ opacity: 0, y: -4, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.15 }}
              className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-3 py-1.5 text-xs font-medium z-50 bg-gray-900 text-white rounded-md shadow-lg whitespace-nowrap pointer-events-none"
            >
              Additional context
              <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-[0.5px] border-4 border-transparent border-t-gray-900" />
            </motion.div>
         )}
      </AnimatePresence>
    </div>
  );
}

export function MinimalBadge() {
  return (
    <div className="flex gap-3 p-4 items-center">
      <span className="px-2.5 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-md">Draft</span>
      <span className="px-2.5 py-1 text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-md">Active</span>
      <div className="relative">
         <Bell size={20} className="text-gray-600" />
         <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-white" />
      </div>
    </div>
  );
}

export function MinimalAvatar() {
  return (
    <div className="flex -space-x-3 p-4">
       {[ {i:'A', c:'bg-gray-100'}, {i:'B', c:'bg-gray-200'} ].map((u, i) => (
         <div key={i} className={cn("w-10 h-10 rounded-full flex items-center justify-center text-gray-900 text-sm font-medium relative z-10 ring-2 ring-white", u.c)}>
            {u.i}
         </div>
       ))}
       <div className="w-10 h-10 rounded-full flex items-center justify-center text-gray-500 text-sm font-medium relative z-0 ring-2 ring-white bg-gray-50 border border-gray-200">
          +3
       </div>
    </div>
  );
}

export function MinimalNavbar() {
  return (
    <nav className="w-full px-6 py-4 bg-white border-b border-gray-100 flex items-center justify-between">
       <div className="flex items-center gap-8">
          <span className="text-lg font-semibold tracking-tight text-black">Acme.</span>
          <div className="hidden md:flex gap-6">
             {['Products', 'Solutions', 'Resources'].map(l => <a href="#" key={l} className={cn(tokens.focus, "text-sm font-medium text-gray-500 hover:text-black transition-colors rounded-sm")}>{l}</a>)}
          </div>
       </div>
       <div className="flex items-center gap-4">
         <a href="#" className="hidden sm:block text-sm font-medium text-gray-500 hover:text-black transition-colors">Log in</a>
         <MinimalBtn size="sm" className="hidden sm:block">Sign up</MinimalBtn>
         <button className="md:hidden text-gray-900"><Menu size={20} /></button>
       </div>
    </nav>
  );
}

export function MinimalTabs() {
  const [act, setAct] = useState(0);
  const tabs = ['Account', 'Security', 'Billing'];
  return (
    <div className="w-full max-w-lg p-4">
       <div className="flex border-b border-gray-200 mb-6" role="tablist">
          {tabs.map((t, i) => (
             <button key={t} role="tab" aria-selected={act===i} onClick={()=>setAct(i)} 
               className={cn("px-4 py-3 text-sm font-medium transition-colors relative", tokens.focus, act===i ? "text-black" : "text-gray-500 hover:text-gray-900")}
             >
                {t}
                {act === i && <motion.div layoutId="min-tab" className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-black" />}
             </button>
          ))}
       </div>
       <div>
          <h4 className="text-lg font-medium text-gray-900 mb-2">{tabs[act]}</h4>
          <p className="text-sm text-gray-500 leading-relaxed">Manage your {tabs[act].toLowerCase()} settings and preferences. These minimalist tabs use a sliding layout border for subtle elegance.</p>
       </div>
    </div>
  );
}

export function MinimalAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="w-full max-w-lg flex flex-col p-4">
      {[1, 2, 3].map(i => (
        <div key={i} className="border-b border-gray-200 last:border-b-0">
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className={cn("w-full flex justify-between items-center py-4 text-left text-sm font-medium text-gray-900", tokens.focus)}>
             Minimalist principle {i} <ChevronDown className={cn("transition-transform duration-200 text-gray-400", open === i && "rotate-180")} size={16} />
          </button>
          <AnimatePresence>
             {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                   <div className="pb-4 text-sm text-gray-500 leading-relaxed">
                     White space is not empty space; it is the structural framework of minimalist design. It provides breathing room for the content.
                   </div>
                </motion.div>
             )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export function MinimalProgressBar() {
  return (
    <div className="w-full max-w-md p-4">
      <div className="flex justify-between items-end mb-2 text-sm font-medium">
         <span className="text-gray-900">Storage</span>
         <span className="text-gray-500">45 GB / 100 GB</span>
      </div>
      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
         <motion.div initial={{ width: 0 }} animate={{ width: '45%' }} transition={{ duration: 1, ease: 'easeOut' }} className="h-full bg-black rounded-full" />
      </div>
    </div>
  );
}

export function MinimalSkeletonLoader() {
  return (
    <div className="max-w-md w-full p-4 flex flex-col gap-4">
       <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gray-100 animate-pulse" />
          <div className="flex-1 flex flex-col gap-2">
             <div className="w-32 h-3.5 bg-gray-100 rounded-md animate-pulse" />
             <div className="w-20 h-3 bg-gray-100 rounded-md animate-pulse" />
          </div>
       </div>
       <div className="w-full h-20 bg-gray-50 rounded-xl animate-pulse" />
    </div>
  );
}

export function MinimalBreadcrumb() {
  return (
    <nav aria-label="Breadcrumb" className="p-4">
      <ol className="flex items-center gap-2 text-sm">
        <li><a href="#" className={cn(tokens.focus, "text-gray-500 hover:text-black transition-colors rounded-sm")}>Settings</a></li>
        <li className="text-gray-300">/</li>
        <li><a href="#" className={cn(tokens.focus, "text-gray-500 hover:text-black transition-colors rounded-sm")}>Billing</a></li>
        <li className="text-gray-300">/</li>
        <li aria-current="page" className="text-gray-900 font-medium">Invoices</li>
      </ol>
    </nav>
  );
}

export function MinimalPagination() {
  const [p, setP] = useState(2);
  return (
    <nav className="flex items-center gap-1 p-4">
      <MinimalBtn variant="ghost" size="icon" disabled={p===1} onClick={()=>setP(p-1)} className="text-gray-500"><ChevronLeft size={18}/></MinimalBtn>
      {[1,2,3].map(n => (
         <button key={n} onClick={()=>setP(n)} className={cn("w-9 h-9 rounded-md flex items-center justify-center text-sm font-medium transition-colors", tokens.focus, p===n ? "bg-gray-100 text-gray-900" : "text-gray-500 hover:text-gray-900 hover:bg-gray-50")}>{n}</button>
      ))}
      <MinimalBtn variant="ghost" size="icon" disabled={p===3} onClick={()=>setP(p+1)} className="text-gray-500"><ChevronRight size={18}/></MinimalBtn>
    </nav>
  );
}

export function MinimalDataTable() {
  return (
    <div className="w-full max-w-3xl overflow-hidden p-4">
      <div className="border border-gray-200 rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
           <thead className="bg-gray-50 border-b border-gray-200">
             <tr className="text-gray-500 font-medium">
                <th className="px-6 py-3 font-medium">Invoice</th>
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium text-right">Amount</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-gray-100">
             {[ {id:'INV-001', d:'Oct 24, 2026', a:'$250.00'}, {id:'INV-002', d:'Nov 24, 2026', a:'$120.00'}].map((row, i) => (
               <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                 <td className="px-6 py-4 text-gray-900 font-medium">{row.id}</td>
                 <td className="px-6 py-4 text-gray-500">{row.d}</td>
                 <td className="px-6 py-4 text-gray-900 text-right">{row.a}</td>
               </tr>
             ))}
           </tbody>
        </table>
      </div>
    </div>
  );
}

export function MinimalColorPicker() {
  const [c, setC] = useState('#000000');
  const cols = ['#000000', '#4b5563', '#3b82f6', '#10b981', '#f43f5e'];
  return (
    <div className="p-4 flex gap-3">
       {cols.map(hex => (
          <button key={hex} onClick={() => setC(hex)} className={cn("w-8 h-8 rounded-full border transition-transform duration-200", tokens.focus, c===hex ? "scale-110 border-gray-300 ring-2 ring-offset-2 ring-gray-200" : "border-transparent hover:scale-110")} style={{backgroundColor: hex}} aria-label="Select color" />
       ))}
    </div>
  );
}

export function MinimalDatePicker() {
  return (
    <div className="p-6 max-w-[300px] border border-gray-200 rounded-2xl bg-white shadow-sm m-4">
       <div className="flex justify-between items-center mb-6">
          <button className={cn("text-gray-400 hover:text-black transition-colors rounded-sm", tokens.focus)}><ChevronLeft size={16}/></button>
          <span className="font-medium text-sm text-gray-900">October 2026</span>
          <button className={cn("text-gray-400 hover:text-black transition-colors rounded-sm", tokens.focus)}><ChevronRight size={16}/></button>
       </div>
       <div className="grid grid-cols-7 gap-1 mb-2 text-center text-xs font-medium text-gray-400">
          {['Su','Mo','Tu','We','Th','Fr','Sa'].map((d,i)=><div key={i}>{d}</div>)}
       </div>
       <div className="grid grid-cols-7 gap-1">
          {Array.from({length:31}).map((_, i) => (
             <button key={i} className={cn("w-8 h-8 rounded-full flex items-center justify-center text-xs transition-colors", tokens.focus, i===14 ? "bg-black text-white font-medium" : "text-gray-700 hover:bg-gray-100")}>
                {i+1}
             </button>
          ))}
       </div>
    </div>
  );
}

// ── Export Map ───────────────────────────────────────────────────────────
export const MinimalismComponents = {
  'primary-button': { Component: MinimalPrimaryButton, name: 'Primary Button' },
  'secondary-button': { Component: MinimalSecondaryButton, name: 'Secondary Button' },
  'icon-button': { Component: MinimalIconButton, name: 'Icon Button' },
  'card': { Component: MinimalCard, name: 'Card' },
  'product-card': { Component: MinimalProductCard, name: 'Product Card' },
  'profile-card': { Component: MinimalProfileCard, name: 'Profile Card' },
  'text-input': { Component: MinimalTextInput, name: 'Text Input' },
  'password-input': { Component: MinimalPasswordInput, name: 'Password Input' },
  'search-input': { Component: MinimalSearchInput, name: 'Search Input' },
  'dropdown': { Component: MinimalDropdown, name: 'Dropdown / Select' },
  'checkbox': { Component: MinimalCheckbox, name: 'Checkbox' },
  'radio-button': { Component: MinimalRadioButton, name: 'Radio Button' },
  'toggle-switch': { Component: MinimalToggleSwitch, name: 'Toggle Switch' },
  'slider': { Component: MinimalSlider, name: 'Slider / Range' },
  'modal': { Component: MinimalModal, name: 'Modal / Dialog' },
  'drawer': { Component: MinimalDrawer, name: 'Drawer / Side Panel' },
  'toast': { Component: MinimalToast, name: 'Toast / Notification' },
  'tooltip': { Component: MinimalTooltip, name: 'Tooltip' },
  'badge': { Component: MinimalBadge, name: 'Badge / Tag' },
  'avatar': { Component: MinimalAvatar, name: 'Avatar' },
  'navbar': { Component: MinimalNavbar, name: 'Navigation Bar' },
  'tabs': { Component: MinimalTabs, name: 'Tabs' },
  'accordion': { Component: MinimalAccordion, name: 'Accordion / FAQ' },
  'progress-bar': { Component: MinimalProgressBar, name: 'Progress Bar' },
  'skeleton-loader': { Component: MinimalSkeletonLoader, name: 'Skeleton Loader' },
  'breadcrumb': { Component: MinimalBreadcrumb, name: 'Breadcrumb' },
  'pagination': { Component: MinimalPagination, name: 'Pagination' },
  'data-table': { Component: MinimalDataTable, name: 'Data Table' },
  'color-picker': { Component: MinimalColorPicker, name: 'Color Picker' },
  'date-picker': { Component: MinimalDatePicker, name: 'Date Picker / Calendar' },
};
