import React, { useState, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, ShoppingCart, Star, Search, Eye, EyeOff, X, ChevronDown,
  ChevronLeft, ChevronRight, Check, Share2, Bookmark, Bell, User,
  Mail, Menu, Send, AlertCircle
} from 'lucide-react';

/* ==========================================================================
   FLAT DESIGN STYLE - PRODUCTION DEPLOYMENT
   Zero shadows, zero gradients. Pure solid colors, stark contrast, 
   crisp geometry, and highly readable typography.
   ========================================================================== */

const tokens = {
  bg: 'bg-[#ecf0f1]',
  text: 'text-[#2c3e50]',
  surface: 'bg-white',
  
  focus: 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3498db] focus-visible:ring-offset-2',
  font: 'font-sans antialiased font-semibold',
  transition: 'transition-colors duration-200',
  
  // Flat UI Palette
  primary: '#3498db',   // Peter River
  primaryDark: '#2980b9', // Belize Hole
  secondary: '#95a5a6', // Concrete
  secondaryDark: '#7f8c8d', // Asbestos
  success: '#2ecc71',   // Emerald
  successDark: '#27ae60', // Nephritis
  danger: '#e74c3c',    // Alizarin
  dangerDark: '#c0392b',  // Pomegranate
  warning: '#f1c40f',   // Sunflower
  warningDark: '#f39c12', // Orange
  dark: '#34495e',      // Wet Asphalt
  darker: '#2c3e50',    // Midnight Blue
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

export const FlatBtn = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary', size = 'md', isLoading, className, children, disabled, ...props
}, ref) => {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
    icon: 'p-3'
  };

  const isInteractive = !disabled && !isLoading;
  const { onAnimationStart, onDrag, onDragStart, onDragEnd, ...restProps } = props as any;

  let vClass = "";
  if (variant === 'primary') vClass = "bg-[#3498db] hover:bg-[#2980b9] text-white";
  else if (variant === 'secondary') vClass = "bg-[#ecf0f1] hover:bg-[#bdc3c7] text-[#2c3e50]";
  else if (variant === 'danger') vClass = "bg-[#e74c3c] hover:bg-[#c0392b] text-white";
  else if (variant === 'success') vClass = "bg-[#2ecc71] hover:bg-[#27ae60] text-white";
  else if (variant === 'ghost') vClass = "bg-transparent hover:bg-[#ecf0f1] text-[#2c3e50]";

  return (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      aria-disabled={disabled || isLoading}
      className={cn(
        'relative overflow-hidden inline-flex items-center justify-center rounded-md font-bold uppercase tracking-wider',
        tokens.font, tokens.focus, sizeClasses[size], vClass,
        tokens.transition,
        isInteractive && 'active:bg-opacity-80 active:scale-[0.98] transform transition-transform duration-100',
        disabled && 'opacity-50 cursor-not-allowed active:scale-100',
        className
      )}
      {...restProps}
    >
      <span className="flex items-center justify-center gap-2">
        {isLoading ? <div className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" /> : children}
      </span>
    </button>
  );
});
FlatBtn.displayName = 'FlatBtn';


export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const FlatInput = forwardRef<HTMLInputElement, InputProps>(({
  error, leftIcon, rightIcon, className, disabled, ...props
}, ref) => {
  return (
    <div className="w-full flex flex-col gap-1 text-left relative">
      <div className={cn("relative flex items-center bg-white rounded-md border-2 transition-colors", error ? "border-[#e74c3c]" : "border-[#bdc3c7] focus-within:border-[#3498db]")}>
        {leftIcon && <div className={cn("pl-4 pr-2", disabled ? "text-[#bdc3c7]" : "text-[#7f8c8d]")}>{leftIcon}</div>}
        <input
          ref={ref}
          disabled={disabled}
          className={cn(
            'w-full py-3 bg-transparent text-[#2c3e50] outline-none placeholder:text-[#95a5a6] font-semibold text-sm',
            leftIcon ? "pl-0" : "pl-4", rightIcon && 'pr-10',
            disabled && 'cursor-not-allowed opacity-60',
            className
          )}
          {...props}
        />
        {rightIcon && <div className="absolute right-4 text-[#7f8c8d]">{rightIcon}</div>}
      </div>
      {error && (
         <span className="text-xs text-[#e74c3c] font-bold mt-1">
            {error}
         </span>
      )}
    </div>
  );
});
FlatInput.displayName = 'FlatInput';

const FlatWrapper = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={cn("p-10 w-full flex items-center justify-center bg-[#ecf0f1]", className)}>
     <div className="w-full flex justify-center items-center gap-6 flex-wrap">
       {children}
     </div>
  </div>
);

// ============================================================================
// 2. SHOWCASE EXPORTS
// ============================================================================

export function FlatPrimaryButton() {
  const [loading, setLoading] = useState(false);
  return (
    <FlatWrapper>
      <FlatBtn>Submit Data</FlatBtn>
      <FlatBtn variant="danger" isLoading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}>Delete</FlatBtn>
      <FlatBtn disabled>Disabled</FlatBtn>
    </FlatWrapper>
  );
}

export function FlatSecondaryButton() {
  return (
    <FlatWrapper>
      <FlatBtn variant="secondary">Cancel Action</FlatBtn>
      <FlatBtn variant="ghost" className="gap-2 text-[#34495e]">
        <Share2 size={18} /> Share
      </FlatBtn>
    </FlatWrapper>
  );
}

export function FlatIconButton() {
  const [liked, setLiked] = useState(false);
  return (
    <FlatWrapper>
      <FlatBtn size="icon" variant="secondary" aria-label="Like" onClick={() => setLiked(!liked)}>
        <Heart size={20} className={cn("transition-colors", liked ? 'fill-[#e74c3c] text-[#e74c3c]' : 'text-[#7f8c8d]')} />
      </FlatBtn>
      <FlatBtn size="icon" variant="primary" aria-label="Bookmark"><Bookmark size={20} /></FlatBtn>
    </FlatWrapper>
  );
}

export function FlatCard() {
  return (
    <FlatWrapper>
      <div className={cn("max-w-sm flex flex-col p-8 bg-white rounded-lg")}>
        <div className="w-16 h-16 bg-[#3498db] text-white rounded-md flex items-center justify-center mb-6">
           <AlertCircle size={32} />
        </div>
        <h3 className="text-xl font-bold text-[#2c3e50] mb-3 uppercase tracking-wide">Flat Design</h3>
        <p className="text-[#7f8c8d] font-semibold text-sm leading-relaxed">
          A minimalist UI design genre, or design language, that uses two-dimensional elements and bright colors without shadows or gradients.
        </p>
      </div>
    </FlatWrapper>
  );
}

export function FlatProductCard() {
  const [added, setAdded] = useState(false);
  return (
    <FlatWrapper>
      <div className="bg-white p-6 max-w-[280px] rounded-lg">
        <div className="w-full aspect-square bg-[#ecf0f1] rounded flex items-center justify-center mb-6">
           <span className="text-6xl">🎧</span>
        </div>
        <div className="text-center">
           <h3 className="text-lg font-bold text-[#2c3e50] mb-1">Studio Headphones</h3>
           <span className="text-[#34495e] font-bold block mb-4">$150.00</span>
           <FlatBtn 
             variant={added ? 'success' : 'primary'} 
             className="w-full"
             onClick={() => setAdded(!added)}
           >
             {added ? 'ADDED' : 'BUY NOW'}
           </FlatBtn>
        </div>
      </div>
    </FlatWrapper>
  );
}

export function FlatProfileCard() {
  return (
    <FlatWrapper>
      <div className="max-w-xs p-8 flex flex-col items-center bg-white rounded-lg w-full">
        <div className="w-24 h-24 rounded-full bg-[#f39c12] text-white mb-4 flex items-center justify-center text-4xl font-bold">
           SJ
        </div>
        <h3 className="text-xl font-bold text-[#2c3e50]">Sarah Jenkins</h3>
        <span className="text-[#95a5a6] font-bold text-xs uppercase tracking-widest mt-1 mb-6">Product Manager</span>
        <div className="flex gap-4 w-full">
           <FlatBtn variant="secondary" className="flex-1"><Mail size={16}/></FlatBtn>
           <FlatBtn className="flex-1">Follow</FlatBtn>
        </div>
      </div>
    </FlatWrapper>
  );
}

export function FlatTextInput() {
  const [val, setVal] = useState('');
  return (
    <FlatWrapper>
      <div className="w-full max-w-sm space-y-4 bg-white p-6 rounded-lg">
        <label className="font-bold text-[#2c3e50] text-sm uppercase tracking-wide">Email Address</label>
        <FlatInput value={val} onChange={e=>setVal(e.target.value)} leftIcon={<Mail size={18}/>} placeholder="hello@example.com" />
      </div>
    </FlatWrapper>
  );
}

export function FlatPasswordInput() {
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState('');
  return (
    <FlatWrapper>
      <div className="w-full max-w-sm flex flex-col gap-4 bg-white p-6 rounded-lg">
        <label className="font-bold text-[#2c3e50] text-sm uppercase tracking-wide">Password</label>
        <FlatInput 
          type={show ? 'text' : 'password'} value={pw} onChange={e=>setPw(e.target.value)}
          placeholder="Enter password..."
          rightIcon={<button onClick={() => setShow(!show)} className="hover:text-[#34495e] transition-colors">{show ? <EyeOff size={18}/> : <Eye size={18}/>}</button>}
        />
      </div>
    </FlatWrapper>
  );
}

export function FlatSearchInput() {
  const [q, setQ] = useState('');
  return (
    <FlatWrapper>
      <div className="w-full max-w-sm">
        <FlatInput 
           value={q} onChange={e=>setQ(e.target.value)}
           leftIcon={<Search size={18}/>}
           placeholder="Search database..."
           className="rounded-full"
        />
      </div>
    </FlatWrapper>
  );
}

export function FlatDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('Production');
  const opts = ['Development', 'Staging', 'Production'];
  
  return (
    <FlatWrapper>
      <div className="relative max-w-[240px] w-full z-10">
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between px-5 py-4 bg-white border-2 border-[#bdc3c7] rounded-md font-bold text-[#2c3e50] uppercase text-sm tracking-wide focus:border-[#3498db] transition-colors outline-none"
        >
          {selected}
          <ChevronDown size={18} className={cn('transition-transform', open && 'rotate-180 text-[#3498db]')} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 mt-2 rounded-md bg-white border-2 border-[#bdc3c7] overflow-hidden z-50 flex flex-col"
            >
              {opts.map((opt) => (
                <button
                  key={opt}
                  onClick={() => { setSelected(opt); setOpen(false); }}
                  className={cn(
                    'w-full text-left px-5 py-3 text-sm font-bold uppercase tracking-wide transition-colors outline-none',
                    selected === opt ? 'bg-[#3498db] text-white' : 'text-[#2c3e50] hover:bg-[#ecf0f1] focus:bg-[#ecf0f1]'
                  )}
                >
                  {opt}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </FlatWrapper>
  );
}

export function FlatCheckbox() {
  const [on, setOn] = useState(false);
  return (
    <FlatWrapper>
      <label className="flex items-center gap-4 cursor-pointer group bg-white p-4 rounded-md">
        <div className={cn('w-6 h-6 rounded flex items-center justify-center transition-colors border-2', on ? 'bg-[#2ecc71] border-[#2ecc71]' : 'bg-transparent border-[#bdc3c7] group-hover:border-[#95a5a6]')}>
          <input type="checkbox" className="sr-only peer" checked={on} onChange={e => setOn(e.target.checked)} />
          <AnimatePresence>
             {on && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="text-white"><Check strokeWidth={4} size={16} /></motion.div>}
          </AnimatePresence>
        </div>
        <span className="font-bold text-[#2c3e50] uppercase text-sm tracking-wide">Remember Me</span>
      </label>
    </FlatWrapper>
  );
}

export function FlatRadioButton() {
  const [val, setVal] = useState('Standard');
  return (
    <FlatWrapper className="flex-col gap-4">
      <div className="p-6 rounded-md bg-white flex flex-col gap-4 w-full max-w-sm">
        {['Standard', 'Express'].map(opt => (
          <label key={opt} className={"flex items-center gap-4 cursor-pointer group"}>
             <div className={cn('w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors', val === opt ? 'border-[#3498db]' : 'border-[#bdc3c7] group-hover:border-[#95a5a6]')}>
               <input type="radio" value={opt} checked={val === opt} onChange={() => setVal(opt)} className="sr-only peer" />
               <AnimatePresence>
                  {val === opt && <motion.div initial={{scale:0}} animate={{scale:1}} exit={{scale:0}} className="w-3 h-3 rounded-full bg-[#3498db]" />}
               </AnimatePresence>
             </div>
             <span className="font-bold text-[#2c3e50] text-sm uppercase tracking-wide">{opt} Delivery</span>
          </label>
        ))}
      </div>
    </FlatWrapper>
  );
}

export function FlatToggleSwitch() {
  const [on, setOn] = useState(false);
  return (
    <FlatWrapper>
      <label className="flex items-center gap-6 cursor-pointer bg-white px-6 py-4 rounded-md">
        <span className="font-bold text-[#2c3e50] uppercase text-sm tracking-wide">Notifications</span>
        <button
          role="switch"
          aria-checked={on}
          onClick={() => setOn(!on)}
          className={cn('relative w-14 h-8 rounded-full transition-colors duration-200 outline-none focus-visible:ring-2 ring-offset-2 ring-[#3498db]', on ? "bg-[#2ecc71]" : "bg-[#bdc3c7]")}
        >
          <motion.div animate={{ x: on ? 24 : 0 }} className="absolute top-1 left-1 w-6 h-6 rounded-full bg-white transition-transform" />
        </button>
      </label>
    </FlatWrapper>
  );
}

export function FlatSlider() {
  const [val, setVal] = useState(40);
  return (
    <FlatWrapper className="flex-col pb-12">
      <div className="w-full max-w-sm bg-white p-8 rounded-md relative flex items-center">
        <div className="absolute inset-x-8 h-2 bg-[#ecf0f1] rounded-full overflow-hidden">
           <motion.div className="h-full bg-[#3498db]" style={{ width: `${val}%` }} />
        </div>
        <input 
          type="range" min="0" max="100" value={val} onChange={e => setVal(Number(e.target.value))}
          className="absolute inset-x-8 inset-y-0 h-full opacity-0 cursor-pointer z-10"
        />
        <motion.div 
          animate={{ left: `calc(2rem + ${val}% * ((100% - 4rem) / 100) - 10px)` }}
          className="absolute w-5 h-5 rounded-full bg-[#3498db] z-20 pointer-events-none"
        />
      </div>
    </FlatWrapper>
  );
}

export function FlatModal() {
  const [open, setOpen] = useState(false);
  return (
    <FlatWrapper>
      <FlatBtn onClick={() => setOpen(true)}>Open Modal</FlatBtn>
      <AnimatePresence>
        {open && (
           <motion.div
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
             className="fixed inset-0 z-50 bg-[#2c3e50]/80 flex items-center justify-center p-4"
           >
             <motion.div
               role="dialog" aria-modal="true"
               initial={{ scale: 0.95, opacity: 0, y: 10 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 10 }}
               className="w-full max-w-sm bg-white rounded-md overflow-hidden flex flex-col"
             >
                 <div className="bg-[#e74c3c] text-white p-6 flex justify-between items-center">
                    <h2 className="text-lg font-bold uppercase tracking-wide">Danger Zone</h2>
                    <button onClick={() => setOpen(false)} className="hover:text-black/50 transition-colors outline-none"><X size={20} /></button>
                 </div>
                 <div className="p-6 bg-white">
                    <p className="text-[#34495e] font-semibold text-sm leading-relaxed mb-8">
                       Are you absolutely sure you want to delete this repository? This action cannot be undone.
                    </p>
                    <div className="flex gap-4">
                       <FlatBtn variant="secondary" className="flex-1" onClick={() => setOpen(false)}>Cancel</FlatBtn>
                       <FlatBtn variant="danger" className="flex-1" onClick={() => setOpen(false)}>Delete</FlatBtn>
                    </div>
                 </div>
             </motion.div>
           </motion.div>
        )}
      </AnimatePresence>
    </FlatWrapper>
  );
}

export function FlatDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <FlatWrapper>
      <FlatBtn onClick={() => setOpen(true)} className="gap-2"><Menu size={18}/> Menu</FlatBtn>
      <AnimatePresence>
        {open && (
           <>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-[#34495e]/80" onClick={() => setOpen(false)} />
             <motion.div role="dialog" aria-modal="true" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', ease: 'easeOut', duration: 0.2 }}
               className="fixed top-0 right-0 bottom-0 w-[280px] z-50 bg-[#2c3e50] flex flex-col pt-4"
             >
               <div className="flex justify-between items-center px-6 py-4 border-b border-[#34495e]">
                  <span className="text-white font-bold uppercase tracking-wide">Menu Panel</span>
                  <button onClick={() => setOpen(false)} className="text-[#95a5a6] hover:text-white transition-colors outline-none"><X size={20} /></button>
               </div>
               <div className="flex-1 flex flex-col">
                 {['Dashboard', 'Analytics', 'Customers', 'Settings'].map((link, i) => (
                   <button key={i} className="w-full text-left px-6 py-4 font-bold text-[#ecf0f1] hover:bg-[#34495e] transition-colors border-b border-[#34495e] uppercase text-sm tracking-wide outline-none focus-visible:bg-[#3498db]">
                     {link}
                   </button>
                 ))}
               </div>
             </motion.div>
           </>
        )}
      </AnimatePresence>
    </FlatWrapper>
  );
}

export function FlatToast() {
  const [toasts, setToasts] = useState<{id:number; msg:string}[]>([]);
  return (
    <FlatWrapper>
      <FlatBtn variant="success" onClick={() => setToasts(p => [...p, { id: Date.now(), msg: 'Record Saved Successfully' }])}>Save</FlatBtn>
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
         <AnimatePresence>
            {toasts.map(t => (
               <motion.div key={t.id} layout initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, scale: 0.9 }} 
                 className="px-6 py-4 bg-[#2ecc71] text-white font-bold uppercase tracking-wide text-xs rounded pointer-events-auto min-w-[280px] flex justify-between items-center"
               >
                 {t.msg}
                 <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className="hover:text-black/50 transition-colors"><X size={16} /></button>
               </motion.div>
            ))}
         </AnimatePresence>
      </div>
    </FlatWrapper>
  );
}

export function FlatTooltip() {
  const [hover, setHover] = useState(false);
  return (
    <FlatWrapper>
      <div className="relative inline-flex">
        <button onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)} aria-describedby="f-tt" className="p-4 bg-white text-[#2c3e50] font-bold uppercase tracking-wide text-sm rounded outline-none focus-visible:ring-2 ring-[#3498db]">
           Hover Over Me
        </button>
        <AnimatePresence>
           {hover && (
              <motion.div id="f-tt" role="tooltip" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.1 }}
                className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-3 py-2 text-[10px] uppercase tracking-widest font-bold z-50 bg-[#34495e] text-white rounded whitespace-nowrap pointer-events-none"
              >
                Top Directional Info
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-[#34495e]" />
              </motion.div>
           )}
        </AnimatePresence>
      </div>
    </FlatWrapper>
  );
}

export function FlatBadge() {
  return (
    <FlatWrapper className="gap-6 bg-white">
      <span className="px-3 py-1 text-[10px] uppercase tracking-widest font-bold bg-[#3498db] text-white rounded">New</span>
      <span className="px-3 py-1 text-[10px] uppercase tracking-widest font-bold bg-[#e74c3c] text-white rounded-full">Error 404</span>
      <span className="px-3 py-1 text-[10px] uppercase tracking-widest font-bold bg-[#f1c40f] text-[#2c3e50] rounded border-2 border-[#f39c12]">Pending</span>
    </FlatWrapper>
  );
}

export function FlatAvatar() {
  return (
    <FlatWrapper className="gap-6">
       {[ {n:'A', c:'bg-[#3498db]'}, {n:'B', c:'bg-[#e74c3c]'}, {n:'C', c:'bg-[#2ecc71]'} ].map((u, i) => (
         <div key={i} className={cn("w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold uppercase", u.c)}>
            {u.n}
         </div>
       ))}
    </FlatWrapper>
  );
}

export function FlatNavbar() {
  return (
    <FlatWrapper className="p-0">
      <nav className="w-full px-6 py-4 bg-[#2c3e50] text-white flex justify-between items-center">
         <span className="text-xl font-bold uppercase tracking-widest text-[#ecf0f1]">FlatUI</span>
         <div className="hidden md:flex gap-2">
            {['Home', 'Features', 'Pricing'].map((l, i) => (
               <a href="#" key={l} className={cn("px-4 py-2 font-bold uppercase text-xs tracking-wider rounded transition-colors outline-none", i===0 ? "bg-[#3498db] text-white" : "text-[#bdc3c7] hover:bg-[#34495e] focus-visible:bg-[#3498db]")}>{l}</a>
            ))}
         </div>
         <FlatBtn size="sm" variant="primary" className="hidden md:flex">Sign Up</FlatBtn>
      </nav>
    </FlatWrapper>
  );
}

export function FlatTabs() {
  const [act, setAct] = useState(0);
  const tabs = ['Profile', 'Settings', 'Billing'];
  return (
    <FlatWrapper className="flex-col pb-0 px-0 pt-10 bg-white">
       <div className="flex w-full bg-[#ecf0f1] px-8 border-b-4 border-[#bdc3c7]" role="tablist">
          {tabs.map((t, i) => (
             <button key={t} role="tab" aria-selected={act===i} onClick={()=>setAct(i)} 
               className={cn("px-6 py-4 text-sm font-bold uppercase tracking-wide transition-colors outline-none", act===i ? "bg-white text-[#3498db] border-t-4 border-[#3498db] translate-y-[4px]" : "bg-transparent text-[#7f8c8d] hover:text-[#2c3e50]")}
             >
                {t}
             </button>
          ))}
       </div>
       <div className="w-full bg-white flex-1 p-8 text-center min-h-[150px]">
          <h4 className="text-xl font-bold text-[#2c3e50] mb-2 uppercase">{tabs[act]} Content</h4>
          <p className="text-[#7f8c8d] font-semibold text-sm">Solid color blocking and stark borders.</p>
       </div>
    </FlatWrapper>
  );
}

export function FlatAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <FlatWrapper>
      <div className="w-full max-w-lg bg-white rounded border-2 border-[#bdc3c7] overflow-hidden flex flex-col">
        {[1, 2].map(i => (
          <div key={i} className="border-b-2 border-[#bdc3c7] last:border-0">
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className={cn("w-full flex justify-between items-center px-6 py-4 text-left font-bold uppercase text-sm tracking-wide transition-colors outline-none", open===i ? "bg-[#3498db] text-white" : "bg-white text-[#2c3e50] hover:bg-[#ecf0f1]")}>
               Panel Section {i} <ChevronDown className={cn("transition-transform duration-200", open === i && "rotate-180")} size={20} />
            </button>
            <AnimatePresence>
               {open === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden bg-[#ecf0f1]">
                     <div className="p-6 text-sm text-[#34495e] font-semibold">
                       Flat design avoids any styling elements that give the illusion of three dimensions to create an interface minimalist aesthetic.
                     </div>
                  </motion.div>
               )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </FlatWrapper>
  );
}

export function FlatProgressBar() {
  return (
    <FlatWrapper className="flex-col">
      <div className="w-full max-w-sm">
         <div className="flex justify-between font-bold uppercase text-xs text-[#2c3e50] mb-2 tracking-wide">
            <span>Uploading</span>
            <span className="text-[#3498db]">65%</span>
         </div>
         <div className="w-full h-4 bg-white rounded-full overflow-hidden border-2 border-[#bdc3c7]">
            <motion.div initial={{ width: 0 }} animate={{ width: '65%' }} transition={{ duration: 1 }} className="h-full bg-[#3498db]" />
         </div>
      </div>
    </FlatWrapper>
  );
}

export function FlatSkeletonLoader() {
  return (
    <FlatWrapper>
      <div className="max-w-md w-full p-8 bg-white border-2 border-[#bdc3c7] rounded flex flex-col gap-6">
         <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded bg-[#ecf0f1] animate-pulse" />
            <div className="flex-1 flex flex-col gap-2">
               <div className="w-2/3 h-3 bg-[#ecf0f1] animate-pulse rounded" />
               <div className="w-1/3 h-3 bg-[#ecf0f1] animate-pulse rounded" />
            </div>
         </div>
         <div className="w-full h-24 bg-[#ecf0f1] animate-pulse rounded" />
      </div>
    </FlatWrapper>
  );
}

export function FlatBreadcrumb() {
  return (
    <FlatWrapper className="bg-white">
      <nav aria-label="Breadcrumb" className="bg-[#ecf0f1] px-4 py-2 rounded-md inline-block">
        <ol className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide">
          <li><a href="#" className="text-[#3498db] hover:text-[#2980b9] p-1">Index</a></li>
          <li className="text-[#95a5a6]">/</li>
          <li><a href="#" className="text-[#3498db] hover:text-[#2980b9] p-1">Category</a></li>
          <li className="text-[#95a5a6]">/</li>
          <li aria-current="page" className="text-[#2c3e50] p-1">Item</li>
        </ol>
      </nav>
    </FlatWrapper>
  );
}

export function FlatPagination() {
  const [p, setP] = useState(2);
  return (
    <FlatWrapper>
      <div className="flex gap-1 border-2 border-[#bdc3c7] rounded-md p-1 bg-white">
        <FlatBtn variant="ghost" size="icon" disabled={p===1} onClick={()=>setP(p-1)} className="text-[#7f8c8d]"><ChevronLeft size={18}/></FlatBtn>
        {[1,2,3].map(n => (
           <button key={n} onClick={()=>setP(n)} className={cn("w-10 h-10 rounded text-sm font-bold transition-colors outline-none", p===n ? "bg-[#3498db] text-white" : "hover:bg-[#ecf0f1] text-[#2c3e50]")}>{n}</button>
        ))}
        <FlatBtn variant="ghost" size="icon" disabled={p===3} onClick={()=>setP(p+1)} className="text-[#7f8c8d]"><ChevronRight size={18}/></FlatBtn>
      </div>
    </FlatWrapper>
  );
}

export function FlatDataTable() {
  return (
    <FlatWrapper>
      <div className="w-full max-w-3xl rounded border-2 border-[#bdc3c7] bg-white overflow-hidden">
        <table className="w-full text-left font-bold text-sm">
           <thead>
             <tr className="bg-[#34495e] text-white uppercase tracking-wide text-xs">
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4 text-right">Action</th>
             </tr>
           </thead>
           <tbody className="divide-y-2 divide-[#ecf0f1]">
             {[ {s:'Active', c:'bg-[#2ecc71]'}, {s:'Pending', c:'bg-[#f1c40f]'}].map((row, i) => (
               <tr key={i} className="text-[#2c3e50] hover:bg-[#ecf0f1] transition-colors">
                 <td className="px-6 py-4">
                    <span className={cn("px-2 py-1 text-[10px] uppercase text-white rounded", row.c)}>{row.s}</span>
                 </td>
                 <td className="px-6 py-4">Dataset Node {i+1}</td>
                 <td className="px-6 py-4 text-right"><button className="text-[#3498db] hover:underline uppercase text-xs">Edit</button></td>
               </tr>
             ))}
           </tbody>
        </table>
      </div>
    </FlatWrapper>
  );
}

export function FlatColorPicker() {
  const [c, setC] = useState('#e74c3c');
  const cols = ['#1abc9c', '#2ecc71', '#3498db', '#9b59b6', '#34495e', '#f1c40f', '#e67e22', '#e74c3c'];
  return (
    <FlatWrapper>
      <div className="p-6 bg-white rounded-md border-2 border-[#bdc3c7] max-w-[200px] flex flex-wrap gap-2 justify-center">
         {cols.map(hex => (
            <button key={hex} onClick={() => setC(hex)} className={cn("w-8 h-8 rounded transition-transform outline-none", c===hex ? "scale-110 ring-2 ring-offset-2 ring-[#34495e]" : "hover:scale-110")} style={{backgroundColor: hex}} aria-label={`Select ${hex}`} />
         ))}
      </div>
    </FlatWrapper>
  );
}

export function FlatDatePicker() {
  return (
    <FlatWrapper>
      <div className="w-full max-w-[320px] bg-white border-2 border-[#bdc3c7] rounded-md overflow-hidden">
         <div className="bg-[#3498db] text-white p-4 flex justify-between items-center">
            <button className="p-1 hover:bg-white/20 rounded-md transition-colors"><ChevronLeft size={20}/></button>
            <span className="font-bold uppercase tracking-wider text-sm">October 2026</span>
            <button className="p-1 hover:bg-white/20 rounded-md transition-colors"><ChevronRight size={20}/></button>
         </div>
         <div className="p-4">
            <div className="grid grid-cols-7 gap-1 mb-2 text-center text-[10px] font-bold uppercase tracking-wide text-[#7f8c8d]">
               {['S','M','T','W','T','F','S'].map((d,i)=><div key={i}>{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
               {Array.from({length:31}).map((_, i) => (
                  <button key={i} className={cn("w-8 h-8 mx-auto rounded-md flex items-center justify-center text-xs font-bold transition-colors outline-none", i===14 ? "bg-[#3498db] text-white" : "text-[#2c3e50] hover:bg-[#ecf0f1] focus-visible:bg-[#ecf0f1]")}>
                     {i+1}
                  </button>
               ))}
            </div>
         </div>
      </div>
    </FlatWrapper>
  );
}

// ── Export Map ───────────────────────────────────────────────────────────
export const FlatComponents = {
  'primary-button': { Component: FlatPrimaryButton, name: 'Primary Button' },
  'secondary-button': { Component: FlatSecondaryButton, name: 'Secondary Button' },
  'icon-button': { Component: FlatIconButton, name: 'Icon Button' },
  'card': { Component: FlatCard, name: 'Card' },
  'product-card': { Component: FlatProductCard, name: 'Product Card' },
  'profile-card': { Component: FlatProfileCard, name: 'Profile Card' },
  'text-input': { Component: FlatTextInput, name: 'Text Input' },
  'password-input': { Component: FlatPasswordInput, name: 'Password Input' },
  'search-input': { Component: FlatSearchInput, name: 'Search Input' },
  'dropdown': { Component: FlatDropdown, name: 'Dropdown / Select' },
  'checkbox': { Component: FlatCheckbox, name: 'Checkbox' },
  'radio-button': { Component: FlatRadioButton, name: 'Radio Button' },
  'toggle-switch': { Component: FlatToggleSwitch, name: 'Toggle Switch' },
  'slider': { Component: FlatSlider, name: 'Slider / Range' },
  'modal': { Component: FlatModal, name: 'Modal / Dialog' },
  'drawer': { Component: FlatDrawer, name: 'Drawer / Side Panel' },
  'toast': { Component: FlatToast, name: 'Toast / Notification' },
  'tooltip': { Component: FlatTooltip, name: 'Tooltip' },
  'badge': { Component: FlatBadge, name: 'Badge / Tag' },
  'avatar': { Component: FlatAvatar, name: 'Avatar' },
  'navbar': { Component: FlatNavbar, name: 'Navigation Bar' },
  'tabs': { Component: FlatTabs, name: 'Tabs' },
  'accordion': { Component: FlatAccordion, name: 'Accordion / FAQ' },
  'progress-bar': { Component: FlatProgressBar, name: 'Progress Bar' },
  'skeleton-loader': { Component: FlatSkeletonLoader, name: 'Skeleton Loader' },
  'breadcrumb': { Component: FlatBreadcrumb, name: 'Breadcrumb' },
  'pagination': { Component: FlatPagination, name: 'Pagination' },
  'data-table': { Component: FlatDataTable, name: 'Data Table' },
  'color-picker': { Component: FlatColorPicker, name: 'Color Picker' },
  'date-picker': { Component: FlatDatePicker, name: 'Date Picker / Calendar' },
};
