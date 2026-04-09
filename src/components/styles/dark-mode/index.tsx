import React, { useState, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, ShoppingCart, Star, Search, Eye, EyeOff, X, ChevronDown,
  ChevronLeft, ChevronRight, Check, Share2, Bookmark, Bell, User,
  Mail, Menu, Terminal, Moon, Command
} from 'lucide-react';

/* ==========================================================================
   DARK MODE / MIDNIGHT STYLE - PRODUCTION DEPLOYMENT
   A highly calibrated dark theme mimicking modern dev tools. 
   Uses extremely subtle borders, rich dark grays, and luminous glowing accents.
   ========================================================================== */

const tokens = {
  bg: 'bg-[#0d1117]',
  surfaceLine: 'bg-[#161b22] border border-[#30363d]',
  surfaceFill: 'bg-[#21262d] border border-transparent',
  text: 'text-[#c9d1d9]',
  textMuted: 'text-[#8b949e]',
  textBright: 'text-[#f0f6fc]',
  
  focus: 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58a6ff] focus-visible:border-transparent',
  font: 'font-sans antialiased text-sm',
  transition: 'transition-all duration-200 ease-in-out',
  
  // Palette
  primary: 'bg-[#238636] hover:bg-[#2ea043] border border-[rgba(240,246,252,0.1)] text-white shadow-[0_0_transparent,0_0_transparent]',
  secondary: 'bg-[#21262d] hover:bg-[#30363d] border border-[#363b42] text-[#c9d1d9]',
  danger: 'bg-transparent border border-[#f85149] text-[#f85149] hover:bg-[#f85149] hover:text-white',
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

export const DarkBtn = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary', size = 'md', isLoading, className, children, disabled, ...props
}, ref) => {
  const sizeClasses = {
    sm: 'px-3 py-1 text-xs rounded-md',
    md: 'px-4 py-1.5 text-sm rounded-md',
    lg: 'px-6 py-2.5 text-base rounded-lg',
    icon: 'p-2 rounded-md'
  };

  const isInteractive = !disabled && !isLoading;
  const { onAnimationStart, onDrag, onDragStart, onDragEnd, ...restProps } = props as any;

  let vClass = "";
  if (variant === 'primary') vClass = tokens.primary;
  else if (variant === 'secondary') vClass = tokens.secondary;
  else if (variant === 'danger') vClass = tokens.danger;
  else if (variant === 'ghost') vClass = "bg-transparent text-[#58a6ff] hover:underline border border-transparent";
  else if (variant === 'icon') vClass = "bg-transparent hover:bg-[#21262d] text-[#8b949e] hover:text-[#c9d1d9] border border-transparent";

  return (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      aria-disabled={disabled || isLoading}
      className={cn(
        'relative inline-flex items-center justify-center font-medium',
        tokens.font, tokens.focus, sizeClasses[size], vClass,
        tokens.transition,
        disabled && 'opacity-50 cursor-not-allowed hover:bg-transparent',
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
DarkBtn.displayName = 'DarkBtn';


export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const DarkInput = forwardRef<HTMLInputElement, InputProps>(({
  error, leftIcon, rightIcon, className, disabled, ...props
}, ref) => {
  return (
    <div className="w-full flex flex-col gap-1.5 text-left relative">
      <div className={cn("relative flex items-center bg-[#0d1117] rounded-md border transition-colors", error ? "border-[#f85149]" : "border-[#30363d] focus-within:border-[#58a6ff] focus-within:ring-1 ring-[#58a6ff]")}>
        {leftIcon && <div className={cn("pl-3 pr-2", disabled ? "text-[#484f58]" : "text-[#8b949e]")}>{leftIcon}</div>}
        <input
          ref={ref}
          disabled={disabled}
          className={cn(
            'w-full py-1.5 bg-transparent text-[#c9d1d9] outline-none placeholder:text-[#484f58]',
            leftIcon ? "pl-0" : "pl-3", rightIcon && 'pr-9',
            disabled && 'cursor-not-allowed',
            className
          )}
          {...props}
        />
        {rightIcon && <div className="absolute right-3 text-[#8b949e]">{rightIcon}</div>}
      </div>
      <AnimatePresence>
        {error && (
           <motion.span initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="text-xs text-[#f85149] font-medium">
              {error}
           </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
});
DarkInput.displayName = 'DarkInput';

const DarkWrapper = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={cn("p-10 w-full flex items-center justify-center bg-[#0d1117]", className)}>
     <div className="w-full flex justify-center items-center gap-6 flex-wrap">
       {children}
     </div>
  </div>
);

// ============================================================================
// 2. SHOWCASE EXPORTS
// ============================================================================

export function DarkPrimaryButton() {
  const [loading, setLoading] = useState(false);
  return (
    <DarkWrapper>
      <DarkBtn>Commit Changes</DarkBtn>
      <DarkBtn variant="danger" isLoading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}>Delete Repo</DarkBtn>
      <DarkBtn disabled>Disabled</DarkBtn>
    </DarkWrapper>
  );
}

export function DarkSecondaryButton() {
  return (
    <DarkWrapper>
      <DarkBtn variant="secondary">Cancel</DarkBtn>
      <DarkBtn variant="secondary" className="gap-2">
        <Terminal size={16} /> Run Build
      </DarkBtn>
    </DarkWrapper>
  );
}

export function DarkIconButton() {
  const [liked, setLiked] = useState(false);
  return (
    <DarkWrapper>
      <DarkBtn variant="icon" size="icon" aria-label="Like" onClick={() => setLiked(!liked)}>
        <Heart size={18} className={cn("transition-colors", liked ? 'fill-[#f85149] text-[#f85149]' : '')} />
      </DarkBtn>
      <DarkBtn variant="icon" size="icon" aria-label="Bookmark"><Bookmark size={18} /></DarkBtn>
      <DarkBtn variant="icon" size="icon" aria-label="Star"><Star size={18} /></DarkBtn>
    </DarkWrapper>
  );
}

export function DarkCard() {
  return (
    <DarkWrapper>
      <div className={cn("max-w-sm flex flex-col p-6 rounded-xl relative overflow-hidden", tokens.surfaceLine)}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#58a6ff] mix-blend-screen opacity-[0.03] blur-2xl" />
        <div className="w-10 h-10 rounded-md bg-[#21262d] border border-[#30363d] flex items-center justify-center mb-4 text-[#58a6ff]">
           <Moon size={20} />
        </div>
        <h3 className="text-lg font-semibold text-[#f0f6fc] mb-2 tracking-tight">Dark Mode Design</h3>
        <p className="text-[#8b949e] font-normal leading-relaxed text-sm">
          A design style optimized for prolonged viewing in low-light environments. It features rich, deep backgrounds with high-contrast, luminous primary color accents to guide attention.
        </p>
      </div>
    </DarkWrapper>
  );
}

export function DarkProductCard() {
  const [added, setAdded] = useState(false);
  return (
    <DarkWrapper>
      <div className={cn("p-5 max-w-[280px] rounded-xl flex flex-col", tokens.surfaceLine)}>
        <div className={cn("w-full aspect-square rounded-lg flex items-center justify-center mb-4 relative", tokens.surfaceFill)}>
           <span className="text-5xl drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">⌨️</span>
        </div>
        <div>
           <h3 className="text-base font-semibold text-[#f0f6fc]">Mechanical Switch</h3>
           <span className="text-[#8b949e] text-xs block mb-3">Tactile clear housing</span>
           <div className="flex justify-between items-center mt-4">
              <span className="text-[#c9d1d9] font-medium">$1.20 <span className="text-[#484f58] text-xs">/ ea</span></span>
              <DarkBtn 
                variant={added ? 'secondary' : 'primary'} 
                size="sm"
                onClick={() => setAdded(!added)}
              >
                {added ? 'Added' : 'Add'}
              </DarkBtn>
           </div>
        </div>
      </div>
    </DarkWrapper>
  );
}

export function DarkProfileCard() {
  return (
    <DarkWrapper>
      <div className={cn("max-w-sm w-full p-6 flex items-start gap-4 rounded-xl", tokens.surfaceLine)}>
        <div className="w-16 h-16 rounded-full bg-[#30363d] shrink-0 border border-[#484f58] flex items-center justify-center">
           <User size={32} className="text-[#8b949e]" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-semibold text-[#f0f6fc] tracking-tight">sys-admin</h3>
          <span className="text-[#8b949e] text-xs mb-3 block">@root_override</span>
          <p className="text-[#c9d1d9] text-sm mb-4 leading-relaxed">Maintaining the deployment infrastructure and ensuring CI/CD flows cleanly.</p>
          <DarkBtn variant="secondary" size="sm" className="w-full">Follow</DarkBtn>
        </div>
      </div>
    </DarkWrapper>
  );
}

export function DarkTextInput() {
  const [val, setVal] = useState('');
  return (
    <DarkWrapper>
      <div className="w-full max-w-sm space-y-2">
        <label className="font-semibold text-[#f0f6fc] text-sm">Repository name <span className="text-[#f85149]">*</span></label>
        <DarkInput value={val} onChange={e=>setVal(e.target.value)} placeholder="hello-world" />
        <p className="text-[#8b949e] text-xs">Great repository names are short and memorable.</p>
      </div>
    </DarkWrapper>
  );
}

export function DarkPasswordInput() {
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState('');
  return (
    <DarkWrapper>
      <div className="w-full max-w-sm flex flex-col gap-2">
        <label className="font-semibold text-[#f0f6fc] text-sm flex justify-between">
           Password
           <a href="#" className="font-normal text-[#58a6ff] hover:underline text-xs">Forgot password?</a>
        </label>
        <DarkInput 
          type={show ? 'text' : 'password'} value={pw} onChange={e=>setPw(e.target.value)}
          rightIcon={<button onClick={() => setShow(!show)} className="hover:text-[#c9d1d9] transition-colors">{show ? <EyeOff size={16}/> : <Eye size={16}/>}</button>}
        />
      </div>
    </DarkWrapper>
  );
}

export function DarkSearchInput() {
  const [q, setQ] = useState('');
  return (
    <DarkWrapper>
      <div className="w-full max-w-sm">
        <DarkInput 
           value={q} onChange={e=>setQ(e.target.value)}
           leftIcon={<Search size={16}/>}
           placeholder="Search or jump to..."
           rightIcon={<div className="flex items-center text-xs px-1.5 py-0.5 border border-[#30363d] rounded text-[#8b949e]"><Command size={10} className="mr-0.5"/> K</div>}
        />
      </div>
    </DarkWrapper>
  );
}

export function DarkDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('main');
  const opts = ['main', 'develop', 'feature/auth'];
  
  return (
    <DarkWrapper>
      <div className="relative max-w-[240px] w-full z-10">
        <button
          onClick={() => setOpen(!open)}
          className={cn("w-full flex items-center justify-between px-3 py-1.5 rounded-md text-sm font-medium", tokens.surfaceLine, tokens.text, "hover:bg-[#30363d] transition-colors outline-none focus-visible:ring-2 ring-[#58a6ff]")}
        >
          <span className="flex items-center gap-2 text-[#8b949e]">Branch: <span className="font-semibold text-[#c9d1d9]">{selected}</span></span>
          <ChevronDown size={16} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.15 }}
              className={cn("absolute top-full left-0 mt-1 w-64 rounded-md overflow-hidden z-50 flex flex-col py-2 shadow-[0_8px_24px_rgba(1,4,9,1)]", tokens.surfaceLine)}
            >
              <div className="px-3 pb-2 mb-2 border-b border-[#30363d] text-xs font-semibold text-[#f0f6fc]">Switch branches</div>
              {opts.map((opt) => (
                <button
                  key={opt}
                  onClick={() => { setSelected(opt); setOpen(false); }}
                  className={cn(
                    'w-full text-left px-4 py-2 text-sm font-medium transition-colors outline-none flex items-center',
                    selected === opt ? 'bg-[#1f6feb] text-white' : 'text-[#c9d1d9] hover:bg-[#161b22] hover:text-white'
                  )}
                >
                  <Check size={16} className={cn("mr-2", selected === opt ? "opacity-100" : "opacity-0")} />
                  {opt}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DarkWrapper>
  );
}

export function DarkCheckbox() {
  const [on, setOn] = useState(false);
  return (
    <DarkWrapper>
      <label className="flex items-start gap-3 cursor-pointer group p-2">
        <div className={cn('w-[16px] h-[16px] mt-0.5 rounded-[3px] flex items-center justify-center transition-colors border', on ? 'bg-[#1f6feb] border-[#1f6feb]' : 'bg-[#0d1117] border-[#30363d] group-hover:border-[#8b949e]')}>
          <input type="checkbox" className="sr-only peer" checked={on} onChange={e => setOn(e.target.checked)} />
          <AnimatePresence>
             {on && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="text-white"><Check strokeWidth={4} size={12} /></motion.div>}
          </AnimatePresence>
        </div>
        <div>
           <span className="font-medium text-[#c9d1d9] text-sm block leading-none mb-1">Watch repository</span>
           <span className="text-[#8b949e] text-xs">Notifies you of all activity in this repository.</span>
        </div>
      </label>
    </DarkWrapper>
  );
}

export function DarkRadioButton() {
  const [val, setVal] = useState('Public');
  return (
    <DarkWrapper className="flex-col gap-4">
      <div className="flex flex-col gap-3 w-full max-w-sm">
        {['Public', 'Private'].map((opt, i) => (
          <label key={opt} className={"flex items-start gap-3 cursor-pointer group"}>
             <div className={cn('w-[16px] h-[16px] mt-0.5 rounded-full flex items-center justify-center border transition-colors', val === opt ? 'bg-[#1f6feb] border-[#1f6feb]' : 'bg-[#0d1117] border-[#30363d] group-hover:border-[#8b949e]')}>
               <input type="radio" value={opt} checked={val === opt} onChange={() => setVal(opt)} className="sr-only peer" />
               <AnimatePresence>
                  {val === opt && <motion.div initial={{scale:0}} animate={{scale:1}} exit={{scale:0}} className="w-1.5 h-1.5 rounded-full bg-white" />}
               </AnimatePresence>
             </div>
             <div>
                <span className="font-semibold text-[#f0f6fc] text-sm flex items-center gap-2">
                   {opt === 'Public' ? <Eye size={14} className="text-[#8b949e]"/> : <EyeOff size={14} className="text-[#8b949e]"/>}
                   {opt}
                </span>
                <span className="text-[#8b949e] text-xs mt-1 block">
                   {opt === 'Public' ? 'Anyone on the internet can see this repository.' : 'You choose who can see and commit to this repository.'}
                </span>
             </div>
          </label>
        ))}
      </div>
    </DarkWrapper>
  );
}

export function DarkToggleSwitch() {
  const [on, setOn] = useState(false);
  return (
    <DarkWrapper>
      <label className="flex items-center gap-4 cursor-pointer">
        <span className="font-medium text-[#c9d1d9] text-sm">GitHub Actions</span>
        <button
          role="switch"
          aria-checked={on}
          onClick={() => setOn(!on)}
          className={cn('relative w-9 h-5 rounded-full transition-colors duration-200 outline-none focus-visible:ring-2 ring-offset-2 ring-offset-[#0d1117] ring-[#58a6ff] border', on ? "bg-[#238636] border-transparent" : "bg-[#21262d] border-[#484f58]")}
        >
          <motion.div animate={{ x: on ? 16 : 2 }} className={cn("absolute top-0.5 w-3.5 h-3.5 rounded-full transition-colors", on ? "bg-white" : "bg-[#8b949e]")} />
        </button>
      </label>
    </DarkWrapper>
  );
}

export function DarkSlider() {
  const [val, setVal] = useState(40);
  return (
    <DarkWrapper className="flex-col pb-12">
      <div className="w-full max-w-sm relative flex items-center h-5">
        <div className="absolute inset-x-0 h-[4px] bg-[#30363d] rounded-full overflow-hidden">
           <motion.div className="h-full bg-[#58a6ff]" style={{ width: `${val}%` }} />
        </div>
        <input 
          type="range" min="0" max="100" value={val} onChange={e => setVal(Number(e.target.value))}
          className="absolute inset-x-0 inset-y-0 h-full opacity-0 cursor-pointer z-10"
        />
        <motion.div 
          animate={{ left: `calc(${val}% - 8px)` }}
          className="absolute w-4 h-4 rounded-full bg-[#f0f6fc] border-[3px] border-[#21262d] shadow pointer-events-none z-20"
        />
      </div>
    </DarkWrapper>
  );
}

export function DarkModal() {
  const [open, setOpen] = useState(false);
  return (
    <DarkWrapper>
      <DarkBtn onClick={() => setOpen(true)}>Open Action</DarkBtn>
      <AnimatePresence>
        {open && (
           <motion.div
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}
             className="fixed inset-0 z-50 bg-[#010409]/80 flex items-center justify-center p-4 backdrop-blur-[2px]"
           >
             <motion.div
               role="dialog" aria-modal="true"
               initial={{ scale: 0.98, opacity: 0, y: 10 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.98, opacity: 0, y: 10 }}
               className={cn("w-full max-w-sm rounded-xl overflow-hidden flex flex-col shadow-[0_16px_32px_rgba(1,4,9,0.8)]", tokens.surfaceLine)}
             >
                 <div className="p-4 border-b border-[#30363d] flex justify-between items-center bg-[#161b22]">
                    <h2 className="text-sm font-bold text-[#f0f6fc]">Rename branch</h2>
                    <button onClick={() => setOpen(false)} className="text-[#8b949e] hover:text-[#c9d1d9] transition-colors outline-none rounded p-1"><X size={16} /></button>
                 </div>
                 <div className="p-4 bg-[#0d1117] flex flex-col gap-4">
                    <p className="text-[#c9d1d9] text-sm">
                       Renaming this branch will not update your members' local environments.
                    </p>
                    <DarkInput value="main" onChange={()=>{}} />
                    <div className="flex justify-end gap-2 mt-2">
                       <DarkBtn variant="secondary" onClick={() => setOpen(false)}>Cancel</DarkBtn>
                       <DarkBtn onClick={() => setOpen(false)}>Rename branch</DarkBtn>
                    </div>
                 </div>
             </motion.div>
           </motion.div>
        )}
      </AnimatePresence>
    </DarkWrapper>
  );
}

export function DarkDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <DarkWrapper>
      <DarkBtn variant="secondary" onClick={() => setOpen(true)} className="gap-2"><Menu size={16}/> Settings</DarkBtn>
      <AnimatePresence>
        {open && (
           <>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-[#010409]/60" onClick={() => setOpen(false)} />
             <motion.div role="dialog" aria-modal="true" initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} transition={{ type: 'tween', ease: 'circOut', duration: 0.2 }}
               className={cn("fixed top-0 left-0 bottom-0 w-[280px] z-50 flex flex-col", tokens.surfaceLine)}
             >
               <div className="flex items-center gap-2 px-4 py-4 border-b border-[#30363d] bg-[#0d1117]">
                  <div className="w-6 h-6 bg-[#21262d] rounded-md border border-[#30363d] flex items-center justify-center text-[#c9d1d9]"><User size={14}/></div>
                  <span className="text-[#f0f6fc] font-semibold text-sm">Personal settings</span>
               </div>
               <div className="flex-1 flex flex-col pt-2 bg-[#0d1117] overflow-y-auto w-full">
                 {['Profile', 'Account', 'Appearance', 'Accessibility', 'Notifications'].map((link, i) => (
                   <button key={i} className={cn("w-full text-left px-4 py-1.5 text-sm font-medium border-l-[3px] outline-none", i===2 ? "border-[#f78166] text-[#c9d1d9] bg-[#161b22]" : "border-transparent text-[#c9d1d9] hover:bg-[#161b22] hover:text-[#f0f6fc]")}>
                     {link}
                   </button>
                 ))}
               </div>
             </motion.div>
           </>
        )}
      </AnimatePresence>
    </DarkWrapper>
  );
}

export function DarkToast() {
  const [toasts, setToasts] = useState<{id:number; msg:string}[]>([]);
  return (
    <DarkWrapper>
      <DarkBtn onClick={() => setToasts(p => [...p, { id: Date.now(), msg: 'Workflow run completed successfully.' }])}>Test Workflow</DarkBtn>
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 pointer-events-none">
         <AnimatePresence>
            {toasts.map(t => (
               <motion.div key={t.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} 
                 className={cn("px-4 py-3 text-sm rounded-lg pointer-events-auto w-[320px] flex items-start gap-3 shadow-[0_8px_24px_rgba(1,4,9,1)]", tokens.surfaceLine)}
               >
                 <Check size={16} className="text-[#3fb950] mt-0.5 shrink-0" />
                 <div className="flex-1 text-[#c9d1d9] pt-px">{t.msg}</div>
                 <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className="text-[#8b949e] hover:text-[#c9d1d9]"><X size={16} /></button>
               </motion.div>
            ))}
         </AnimatePresence>
      </div>
    </DarkWrapper>
  );
}

export function DarkTooltip() {
  const [hover, setHover] = useState(false);
  return (
    <DarkWrapper>
      <div className="relative inline-flex">
        <span onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)} aria-describedby="d-tt" className="text-[#8b949e] border-b border-dashed border-[#8b949e] cursor-help text-sm">
           Hover for detail
        </span>
        <AnimatePresence>
           {hover && (
              <motion.div id="d-tt" role="tooltip" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.1 }}
                className={cn("absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-3 py-1.5 text-xs z-50 rounded whitespace-nowrap pointer-events-none shadow-[0_4px_12px_rgba(1,4,9,1)] text-[#c9d1d9]", tokens.surfaceLine)}
              >
                More technical information here.
              </motion.div>
           )}
        </AnimatePresence>
      </div>
    </DarkWrapper>
  );
}

export function DarkBadge() {
  return (
    <DarkWrapper className="gap-4">
      <span className="px-2 py-0.5 text-xs font-semibold rounded-full border border-transparent bg-[rgba(63,185,80,0.1)] text-[#3fb950] inline-flex items-center gap-1">
         <div className="w-2 h-2 rounded-full bg-[#3fb950]"/> Open
      </span>
      <span className="px-2 py-0.5 text-xs font-semibold rounded-full border border-transparent bg-[rgba(163,113,247,0.1)] text-[#a371f7] inline-flex items-center gap-1">
         <div className="w-2 h-2 rounded-full bg-[#a371f7]"/> Merged
      </span>
      <span className="px-2 py-0.5 text-xs font-medium rounded-full border border-[#30363d] bg-transparent text-[#8b949e]">
         v2.4.1
      </span>
    </DarkWrapper>
  );
}

export function DarkAvatar() {
  return (
    <DarkWrapper className="gap-4">
      <div className="flex -space-x-2">
         {[ 1,2,3 ].map(i => (
           <div key={i} className={cn("w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ring-2 ring-[#0d1117] bg-[#21262d] border border-[#30363d]")}>
              U{i}
           </div>
         ))}
      </div>
    </DarkWrapper>
  );
}

export function DarkNavbar() {
  return (
    <DarkWrapper className="p-0">
      <nav className={cn("w-full px-6 py-4 flex items-center justify-between text-sm bg-[#161b22] border-b border-[#30363d]")}>
         <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-[#f0f6fc] text-[#0d1117] flex items-center justify-center -ml-2 shadow-sm"><User size={18}/></div>
            <span className="font-semibold text-[#f0f6fc]">Dashboard</span>
         </div>
         <div className="hidden md:flex items-center gap-4">
            <DarkInput placeholder="Search" rightIcon={<div className="px-1 text-[10px] border border-[#30363d] rounded">/</div>} className="py-1 w-64" />
            <a href="#" className="font-semibold text-[#c9d1d9] hover:text-[#58a6ff]">Pull requests</a>
            <a href="#" className="font-semibold text-[#c9d1d9] hover:text-[#58a6ff]">Issues</a>
         </div>
      </nav>
    </DarkWrapper>
  );
}

export function DarkTabs() {
  const [act, setAct] = useState(0);
  const tabs = ['Code', 'Issues', 'Pull Requests'];
  return (
    <DarkWrapper className="flex-col pb-0 px-0 pt-10 border-b border-[#30363d]">
       <div className="flex w-full px-8 gap-2" role="tablist">
          {tabs.map((t, i) => (
             <button key={t} role="tab" aria-selected={act===i} onClick={()=>setAct(i)} 
               className={cn("px-4 py-2 text-sm font-medium transition-colors outline-none rounded-t-[6px] border border-b-0", act===i ? "bg-[#0d1117] text-[#c9d1d9] border-[#30363d] border-t-[#f78166] border-t-2 translate-y-px z-10" : "bg-transparent text-[#8b949e] border-transparent hover:bg-[#161b22] hover:text-[#c9d1d9]")}
             >
                {t} {i===1 && <span className="ml-1 px-1.5 py-0.5 rounded-full bg-[rgba(110,118,129,0.4)] text-[#c9d1d9] text-[10px]">14</span>}
             </button>
          ))}
       </div>
    </DarkWrapper>
  );
}

export function DarkAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <DarkWrapper>
      <div className={cn("w-full max-w-xl rounded-md overflow-hidden flex flex-col", tokens.surfaceLine)}>
        {[1, 2].map(i => (
          <div key={i} className="border-b border-[#30363d] last:border-0 bg-[#0d1117]">
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className={cn("w-full flex justify-between items-center px-4 py-3 text-left font-semibold text-sm outline-none hover:bg-[#161b22] transition-colors", tokens.text)}>
               Fix memory leak in web worker renderer <span className="text-[#8b949e] font-normal font-mono text-xs ml-2">#90{i}</span>
               <ChevronDown className={cn("transition-transform duration-200 ml-auto text-[#8b949e]", open === i && "rotate-180")} size={16} />
            </button>
            <AnimatePresence>
               {open === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                     <div className="p-4 text-sm text-[#8b949e] bg-[#0d1117] border-t border-[#30363d]">
                       The previous implementation caused rapid DOM node growth during re-renders. We attached the ref specifically to prevent GC pauses.
                     </div>
                  </motion.div>
               )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </DarkWrapper>
  );
}

export function DarkProgressBar() {
  return (
    <DarkWrapper className="flex-col">
      <div className="w-full max-w-sm flex items-center gap-4">
         <div className="flex-1 h-[8px] bg-[#21262d] rounded-full overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: '45%' }} transition={{ duration: 1 }} className="h-full bg-[#238636]" />
         </div>
         <span className="text-xs font-semibold text-[#8b949e]">45% complete</span>
      </div>
    </DarkWrapper>
  );
}

export function DarkSkeletonLoader() {
  return (
    <DarkWrapper>
      <div className={cn("max-w-md w-full p-4 rounded-md flex flex-col gap-4", tokens.surfaceLine)}>
         <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#30363d] animate-pulse" />
            <div className="flex-1 flex flex-col gap-1">
               <div className="w-1/2 h-2.5 bg-[#30363d] animate-pulse rounded" />
               <div className="w-1/3 h-2 bg-[#21262d] animate-pulse rounded" />
            </div>
         </div>
      </div>
    </DarkWrapper>
  );
}

export function DarkBreadcrumb() {
  return (
    <DarkWrapper>
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-1 text-sm font-semibold">
          <li><a href="#" className="text-[#58a6ff] hover:underline p-1">organization</a></li>
          <li className="text-[#8b949e]">/</li>
          <li><a href="#" className="text-[#58a6ff] hover:underline p-1">repository</a></li>
          <li className="text-[#8b949e]">/</li>
          <li aria-current="page" className="text-[#c9d1d9] p-1 font-bold">src</li>
        </ol>
      </nav>
    </DarkWrapper>
  );
}

export function DarkPagination() {
  const [p, setP] = useState(2);
  return (
    <DarkWrapper>
      <div className="flex gap-1 items-center">
        <DarkBtn variant="ghost" className="text-[#58a6ff] hover:text-[#f0f6fc] disabled:text-[#484f58]" disabled={p===1} onClick={()=>setP(p-1)}>Previous</DarkBtn>
        {[1,2,3].map(n => (
           <button key={n} onClick={()=>setP(n)} className={cn("min-w-[32px] h-[32px] rounded-md text-sm font-medium transition-colors outline-none", p===n ? "bg-[#1f6feb] text-white" : "hover:bg-[#161b22] text-[#c9d1d9] border border-transparent hover:border-[#30363d]")}>{n}</button>
        ))}
        <DarkBtn variant="ghost" className="text-[#58a6ff] hover:text-[#f0f6fc]" disabled={p===3} onClick={()=>setP(p+1)}>Next</DarkBtn>
      </div>
    </DarkWrapper>
  );
}

export function DarkDataTable() {
  return (
    <DarkWrapper>
      <div className={cn("w-full max-w-2xl rounded-md overflow-hidden", tokens.surfaceLine)}>
        <table className="w-full text-left font-normal text-sm">
           <thead className="bg-[#161b22] border-b border-[#30363d]">
             <tr className="text-[#8b949e] text-xs">
                <th className="px-4 py-2 font-semibold">File</th>
                <th className="px-4 py-2 font-semibold">Message</th>
                <th className="px-4 py-2 text-right font-semibold">Date</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-[#30363d] bg-[#0d1117]">
             {[ {f:'index.tsx', m:'Init dark mode styles', d:'2 days ago'}, {f:'utils.ts', m:'Fix color contrast', d:'5 days ago'}].map((row, i) => (
               <tr key={i} className="hover:bg-[#161b22] transition-colors group">
                 <td className="px-4 py-2 text-[#c9d1d9] font-medium flex items-center gap-2"><div className="w-3 h-3 text-[#8b949e]"><Terminal size={12}/></div> {row.f}</td>
                 <td className="px-4 py-2 text-[#8b949e] group-hover:text-[#58a6ff] truncate max-w-[150px]"><a href="#" className="hover:underline">{row.m}</a></td>
                 <td className="px-4 py-2 text-right text-[#8b949e]">{row.d}</td>
               </tr>
             ))}
           </tbody>
        </table>
      </div>
    </DarkWrapper>
  );
}

export function DarkColorPicker() {
  const [c, setC] = useState('#238636');
  const cols = ['#f85149', '#db6d28', '#d29922', '#238636', '#1f6feb', '#8957e5'];
  return (
    <DarkWrapper>
      <div className={cn("p-4 rounded-md flex gap-2", tokens.surfaceLine)}>
         {cols.map(hex => (
            <button key={hex} onClick={() => setC(hex)} className={cn("w-6 h-6 rounded-full transition-transform outline-none ring-offset-2 ring-offset-[#0d1117]", c===hex ? "ring-2 ring-white scale-110" : "hover:scale-110")} style={{backgroundColor: hex}} aria-label={`Select ${hex}`} />
         ))}
      </div>
    </DarkWrapper>
  );
}

export function DarkDatePicker() {
  return (
    <DarkWrapper>
      <div className={cn("w-full max-w-[280px] rounded-md p-3", tokens.surfaceLine)}>
         <div className="flex justify-between items-center mb-4 px-1">
            <span className="font-semibold text-sm text-[#c9d1d9]">October 2026</span>
            <div className="flex gap-1">
               <button className="p-1 text-[#8b949e] hover:text-[#c9d1d9] rounded hover:bg-[#21262d]"><ChevronLeft size={16}/></button>
               <button className="p-1 text-[#8b949e] hover:text-[#c9d1d9] rounded hover:bg-[#21262d]"><ChevronRight size={16}/></button>
            </div>
         </div>
         <div className="grid grid-cols-7 gap-y-1 mb-1 text-center text-xs font-semibold text-[#8b949e]">
            {['Su','Mo','Tu','We','Th','Fr','Sa'].map((d,i)=><div key={i}>{d}</div>)}
         </div>
         <div className="grid grid-cols-7 gap-y-1 text-center">
            {Array.from({length:31}).map((_, i) => (
               <button key={i} className={cn("w-8 h-8 mx-auto rounded-md flex items-center justify-center text-sm transition-colors outline-none focus-visible:ring-2 ring-[#58a6ff]", i===14 ? "bg-[#1f6feb] text-white font-semibold" : "text-[#c9d1d9] hover:bg-[#21262d]")}>
                  {i+1}
               </button>
            ))}
         </div>
      </div>
    </DarkWrapper>
  );
}

// ── Export Map ───────────────────────────────────────────────────────────
export const DarkModeComponents = {
  'primary-button': { Component: DarkPrimaryButton, name: 'Primary Button' },
  'secondary-button': { Component: DarkSecondaryButton, name: 'Secondary Button' },
  'icon-button': { Component: DarkIconButton, name: 'Icon Button' },
  'card': { Component: DarkCard, name: 'Card' },
  'product-card': { Component: DarkProductCard, name: 'Product Card' },
  'profile-card': { Component: DarkProfileCard, name: 'Profile Card' },
  'text-input': { Component: DarkTextInput, name: 'Text Input' },
  'password-input': { Component: DarkPasswordInput, name: 'Password Input' },
  'search-input': { Component: DarkSearchInput, name: 'Search Input' },
  'dropdown': { Component: DarkDropdown, name: 'Dropdown / Select' },
  'checkbox': { Component: DarkCheckbox, name: 'Checkbox' },
  'radio-button': { Component: DarkRadioButton, name: 'Radio Button' },
  'toggle-switch': { Component: DarkToggleSwitch, name: 'Toggle Switch' },
  'slider': { Component: DarkSlider, name: 'Slider / Range' },
  'modal': { Component: DarkModal, name: 'Modal / Dialog' },
  'drawer': { Component: DarkDrawer, name: 'Drawer / Side Panel' },
  'toast': { Component: DarkToast, name: 'Toast / Notification' },
  'tooltip': { Component: DarkTooltip, name: 'Tooltip' },
  'badge': { Component: DarkBadge, name: 'Badge / Tag' },
  'avatar': { Component: DarkAvatar, name: 'Avatar' },
  'navbar': { Component: DarkNavbar, name: 'Navigation Bar' },
  'tabs': { Component: DarkTabs, name: 'Tabs' },
  'accordion': { Component: DarkAccordion, name: 'Accordion / FAQ' },
  'progress-bar': { Component: DarkProgressBar, name: 'Progress Bar' },
  'skeleton-loader': { Component: DarkSkeletonLoader, name: 'Skeleton Loader' },
  'breadcrumb': { Component: DarkBreadcrumb, name: 'Breadcrumb' },
  'pagination': { Component: DarkPagination, name: 'Pagination' },
  'data-table': { Component: DarkDataTable, name: 'Data Table' },
  'color-picker': { Component: DarkColorPicker, name: 'Color Picker' },
  'date-picker': { Component: DarkDatePicker, name: 'Date Picker / Calendar' },
};
