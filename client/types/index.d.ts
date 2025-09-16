// Comprehensive type definitions for NeuroWeave

declare module 'react' {
  export const useState: any
  export const useEffect: any
  export const useCallback: any
  export const useMemo: any
  export const useRef: any
  export namespace React {
    interface ReactNode {}
    interface FormEvent {}
  }
  const React: any
  export = React
}

declare module 'react-dom' {
  const ReactDOM: any
  export = ReactDOM
}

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