export type DesignStyle =
  | 'glassmorphism'
  | 'minimalism'
  | 'neumorphism'
  | 'brutalism'
  | 'material'
  | 'skeuomorphism'
  | 'flat'
  | 'dark-mode'
  | 'cyberpunk'
  | 'claymorphism'
  | 'aurora'
  | 'swiss'
  | 'retro'
  | 'organic'
  | 'bento';

export interface StyleMeta {
  id: DesignStyle;
  name: string;
  description: string;
  era: string;
  category: string;
  complexity: 'Low' | 'Medium' | 'High';
  industries: string[];
  colors: string[];
  bgClass: string;
  textClass: string;
  accentClass: string;
  icon: string;
  isComplete: boolean;
}

export type ComponentName =
  | 'primary-button'
  | 'secondary-button'
  | 'icon-button'
  | 'card'
  | 'product-card'
  | 'profile-card'
  | 'text-input'
  | 'password-input'
  | 'search-input'
  | 'dropdown'
  | 'checkbox'
  | 'radio-button'
  | 'toggle-switch'
  | 'slider'
  | 'modal'
  | 'drawer'
  | 'toast'
  | 'tooltip'
  | 'badge'
  | 'avatar'
  | 'navbar'
  | 'tabs'
  | 'accordion'
  | 'progress-bar'
  | 'skeleton-loader'
  | 'breadcrumb'
  | 'pagination'
  | 'data-table'
  | 'color-picker'
  | 'date-picker';

export interface ComponentMeta {
  id: ComponentName;
  name: string;
  description: string;
  category: 'Buttons' | 'Cards' | 'Inputs' | 'Selection' | 'Feedback' | 'Navigation' | 'Data Display' | 'Overlays';
}

export interface CodeSnippet {
  html: string;
  jsx: string;
  tsx: string;
}

export interface ToastItem {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
}

export interface BookmarkItem {
  styleId: DesignStyle;
  componentId: ComponentName;
  timestamp: number;
}
