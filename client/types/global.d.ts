// Global type declarations for NeuroWeave

declare module 'react' {
  import * as React from 'react'
  export = React
  export as namespace React
}

declare module 'react-dom' {
  import * as ReactDOM from 'react-dom'
  export = ReactDOM
  export as namespace ReactDOM
}

declare module 'framer-motion' {
  export const motion: any
  export const AnimatePresence: any
  export interface MotionProps {
    initial?: any
    animate?: any
    exit?: any
    transition?: any
    whileHover?: any
    whileTap?: any
    className?: string
    children?: React.ReactNode
    [key: string]: any
  }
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
  export function Inter(options: { subsets: string[] }): {
    className: string
  }
}

// CSS Module declarations
declare module '*.css' {
  const content: { [className: string]: string }
  export default content
}

// Global CSS classes
declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any
    }
  }
}

export {}