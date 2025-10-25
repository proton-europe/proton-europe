/* @jsxRuntime classic */
import React from 'react'
export function Card({ className = '', children }){
  return <div className={`bg-white dark:bg-neutral-900 border rounded-2xl ${className}`}>{children}</div>
}
export function CardHeader({ className = '', children, ...props }){
  return <div className={`px-6 pt-6 ${className}`} {...props}>{children}</div>
}
export function CardTitle({ className = '', children }){
  return <h3 className={`text-lg font-semibold ${className}`}>{children}</h3>
}
export function CardContent({ className = '', children }){
  return <div className={`px-6 pb-6 ${className}`}>{children}</div>
}
