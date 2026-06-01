import { forwardRef } from 'react'
import { motion } from 'framer-motion'

const variants = {
  primary: 'btn-primary',
  success: 'btn-success',
  danger: 'btn-danger',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost',
  warning: 'btn-warning',
}

const sizes = {
  sm: 'btn-sm',
  md: 'btn-md',
  lg: 'btn-lg',
}

export const Button = forwardRef(function Button(
  { children, variant = 'primary', size = 'md', className = '', fullWidth = false, ...props },
  ref
) {
  return (
    <motion.button
      ref={ref}
      whileTap={{ scale: props.disabled ? 1 : 0.95 }}
      transition={{ duration: 0.1 }}
      className={`btn ${variants[variant] || ''} ${sizes[size] || ''} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
})
