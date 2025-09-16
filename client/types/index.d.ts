// Comprehensive type definitions for NeuroWeave

// React and ReactDOM types are handled by @types/react and @types/react-dom
// No need to redeclare them here

declare module 'framer-motion' {
  export const motion: any
  export const AnimatePresence: any
}

declare module 'lucide-react' {
  export const Brain: any
  export const Sparkles: any
  export const Zap: any
  export const Rocket: any
  export const Send: any
  export const Lightbulb: any
  export const Download: any
  export const RefreshCw: any
  export const ExternalLink: any
  export const Code: any
  export const Palette: any
  export const DollarSign: any
  export const TrendingUp: any
  export const CheckCircle: any
  export const X: any
  export const Copy: any
  export const Server: any
  export const Globe: any
  export const Database: any
}

declare module 'next/font/google' {
  export function Inter(options: any): any
}

declare module 'axios' {
  const axios: any
  export = axios
}

declare module 'clsx' {
  const clsx: any
  export = clsx
}

// Global declarations
declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any
    }
  }
  
  interface Window {
    [key: string]: any
  }
}

export {}