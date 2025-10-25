/* @jsxRuntime classic */
import React from 'react'
export function Button({ className = '', children, variant = 'solid', ...props }){
  const base = 'inline-flex items-center justify-center px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-md'
  const styles = variant === 'outline'
    ? 'border bg-transparent'
    : ''
  return <button className={`${base} ${styles} ${className}`} {...props}>{children}</button>
}
