import React, { useState } from 'react'

const Dialog = ({ open, onOpenChange, children }) => {
  return (
    <>
      {React.Children.map(children, (child) => {
        if (child.type === DialogTrigger) {
          return React.cloneElement(child, { onOpenChange })
        }
        if (child.type === DialogContent) {
          return open ? React.cloneElement(child, { onOpenChange }) : null
        }
        return child
      })}
    </>
  )
}

const DialogTrigger = React.forwardRef(({ asChild, onClick, onOpenChange, ...props }, ref) => {
  const handleClick = (e) => {
    onOpenChange?.(true)
    onClick?.(e)
  }
  
  if (asChild) {
    return React.cloneElement(props.children, { onClick: handleClick })
  }
  
  return (
    <button ref={ref} onClick={handleClick} {...props} />
  )
})
DialogTrigger.displayName = 'DialogTrigger'

const DialogContent = React.forwardRef(({ className = '', onOpenChange, ...props }, ref) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center">
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={() => onOpenChange?.(false)} />
    <div
      ref={ref}
      className={`relative z-50 w-full max-w-lg rounded-lg border border-border bg-card p-6 shadow-lg duration-200 sm:rounded-lg ${className}`}
      {...props}
    />
  </div>
))
DialogContent.displayName = 'DialogContent'

const DialogHeader = ({ className = '', ...props }) => (
  <div className={`flex flex-col space-y-1.5 text-center sm:text-left ${className}`} {...props} />
)

const DialogTitle = React.forwardRef(({ className = '', ...props }, ref) => (
  <h2 ref={ref} className={`text-lg font-semibold leading-none tracking-tight ${className}`} {...props} />
))
DialogTitle.displayName = 'DialogTitle'

const DialogDescription = React.forwardRef(({ className = '', ...props }, ref) => (
  <p ref={ref} className={`text-sm text-muted-foreground ${className}`} {...props} />
))
DialogDescription.displayName = 'DialogDescription'

export { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription }
