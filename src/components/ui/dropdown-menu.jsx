import React from 'react'

const DropdownMenu = ({ open, onOpenChange, children }) => {
  return (
    <>
      {React.Children.map(children, (child) => {
        if (child.type === DropdownMenuTrigger) {
          return React.cloneElement(child, { onOpenChange })
        }
        if (child.type === DropdownMenuContent) {
          return open ? React.cloneElement(child, { onOpenChange }) : null
        }
        return child
      })}
    </>
  )
}

const DropdownMenuTrigger = React.forwardRef(({ asChild, onClick, onOpenChange, ...props }, ref) => {
  const [open, setOpen] = React.useState(false)
  
  const handleClick = (e) => {
    setOpen(!open)
    onOpenChange?.(!open)
    onClick?.(e)
  }
  
  if (asChild && props.children) {
    return React.cloneElement(props.children, { ref, onClick: handleClick })
  }
  
  return (
    <button ref={ref} onClick={handleClick} {...props} />
  )
})
DropdownMenuTrigger.displayName = 'DropdownMenuTrigger'

const DropdownMenuContent = React.forwardRef(({ className = '', align = 'start', onOpenChange, ...props }, ref) => (
  <div
    ref={ref}
    className={`absolute right-0 z-50 min-w-[8rem] overflow-hidden rounded-md border border-border bg-card p-1 text-card-foreground shadow-md ${className}`}
    {...props}
  />
))
DropdownMenuContent.displayName = 'DropdownMenuContent'

const DropdownMenuItem = React.forwardRef(({ className = '', onClick, ...props }, ref) => (
  <div
    ref={ref}
    className={`relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 ${className}`}
    onClick={onClick}
    {...props}
  />
))
DropdownMenuItem.displayName = 'DropdownMenuItem'

export { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem }
