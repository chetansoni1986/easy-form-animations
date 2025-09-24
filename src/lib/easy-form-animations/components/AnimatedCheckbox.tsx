'use client';

import React, { forwardRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

export interface AnimatedCheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  label?: string;
  error?: string;
  helperText?: string;
  animation?: 'gentle' | 'bounce' | 'scale' | 'slide';
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  disabled?: boolean;
  delay?: number;
  duration?: number;
}

const AnimatedCheckbox = forwardRef<HTMLInputElement, AnimatedCheckboxProps>(
  ({ 
    label, 
    error, 
    helperText, 
    animation = 'gentle',
    size = 'md',
    color = 'primary',
    disabled = false,
    delay = 0,
    duration = 0.3,
    className,
    checked,
    onChange,
    ...props 
  }, ref) => {
    const [isChecked, setIsChecked] = useState(checked || false);

    React.useEffect(() => {
      setIsChecked(checked || false);
    }, [checked]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setIsChecked(e.target.checked);
      onChange?.(e);
    };

    const sizeStyles = {
      sm: 'w-4 h-4',
      md: 'w-5 h-5',
      lg: 'w-6 h-6',
    };

    const colorStyles = {
      primary: {
        checked: 'bg-blue-600 border-blue-600',
        unchecked: 'bg-white border-gray-300 hover:border-blue-400',
        checkColor: 'text-white',
      },
      secondary: {
        checked: 'bg-gray-600 border-gray-600',
        unchecked: 'bg-white border-gray-300 hover:border-gray-400',
        checkColor: 'text-white',
      },
      success: {
        checked: 'bg-green-600 border-green-600',
        unchecked: 'bg-white border-gray-300 hover:border-green-400',
        checkColor: 'text-white',
      },
      warning: {
        checked: 'bg-yellow-500 border-yellow-500',
        unchecked: 'bg-white border-gray-300 hover:border-yellow-400',
        checkColor: 'text-white',
      },
      error: {
        checked: 'bg-red-600 border-red-600',
        unchecked: 'bg-white border-gray-300 hover:border-red-400',
        checkColor: 'text-white',
      },
    };

    const checkmarkVariants = {
      gentle: {
        hidden: { 
          pathLength: 0,
          opacity: 0,
        },
        visible: { 
          pathLength: 1,
          opacity: 1,
          transition: {
            duration: duration,
            ease: "easeOut" as const,
          },
        },
        exit: {
          pathLength: 0,
          opacity: 0,
          transition: {
            duration: duration * 0.5,
            ease: "easeIn" as const,
          },
        },
      },
      bounce: {
        hidden: { 
          pathLength: 0,
          opacity: 0,
          scale: 0.5,
        },
        visible: { 
          pathLength: 1,
          opacity: 1,
          scale: 1,
          transition: {
            duration: duration * 1.2,
            ease: "backOut" as const,
          },
        },
        exit: {
          pathLength: 0,
          opacity: 0,
          scale: 0.5,
          transition: {
            duration: duration * 0.6,
            ease: "backIn" as const,
          },
        },
      },
      scale: {
        hidden: { 
          pathLength: 0,
          opacity: 0,
          scale: 0,
        },
        visible: { 
          pathLength: 1,
          opacity: 1,
          scale: 1,
          transition: {
            duration: duration,
            ease: "easeOut" as const,
          },
        },
        exit: {
          pathLength: 0,
          opacity: 0,
          scale: 0,
          transition: {
            duration: duration * 0.5,
            ease: "easeIn" as const,
          },
        },
      },
      slide: {
        hidden: { 
          pathLength: 0,
          opacity: 0,
          x: -10,
        },
        visible: { 
          pathLength: 1,
          opacity: 1,
          x: 0,
          transition: {
            duration: duration,
            ease: "easeOut" as const,
          },
        },
        exit: {
          pathLength: 0,
          opacity: 0,
          x: 10,
          transition: {
            duration: duration * 0.5,
            ease: "easeIn" as const,
          },
        },
      },
    };

    const containerVariants = {
      hidden: { opacity: 0, y: 10 },
      visible: { 
        opacity: 1, 
        y: 0,
        transition: {
          duration: duration,
          delay: delay,
          ease: "easeOut" as const,
        },
      },
    };

    const boxVariants = {
      unchecked: { 
        scale: 1,
        transition: { duration: 0.2 }
      },
      checked: { 
        scale: animation === 'bounce' ? 1.1 : 1.05,
        transition: { 
          duration: 0.2,
          ease: animation === 'bounce' ? "backOut" as const : "easeOut" as const
        }
      },
    };

    const currentColorStyle = error ? colorStyles.error : colorStyles[color];

    return (
      <motion.div
        className={clsx("flex items-start space-x-3", className)}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="flex items-center">
          <div className="relative">
            <input
              ref={ref}
              type="checkbox"
              className="absolute opacity-0 w-0 h-0"
              checked={isChecked}
              onChange={handleChange}
              disabled={disabled}
              {...props}
            />
            
            <motion.div
              className={clsx(
                'border-2 rounded-md cursor-pointer transition-colors duration-200',
                sizeStyles[size],
                {
                  [currentColorStyle.checked]: isChecked,
                  [currentColorStyle.unchecked]: !isChecked,
                  'opacity-50 cursor-not-allowed': disabled,
                }
              )}
              variants={boxVariants}
              animate={isChecked ? 'checked' : 'unchecked'}
              whileHover={!disabled ? { scale: 1.05 } : {}}
              whileTap={!disabled ? { scale: 0.95 } : {}}
              onClick={() => {
                if (!disabled) {
                  const newChecked = !isChecked;
                  setIsChecked(newChecked);
                  if (onChange) {
                    onChange({ target: { checked: newChecked } } as React.ChangeEvent<HTMLInputElement>);
                  }
                }
              }}
            >
              <AnimatePresence mode="wait">
                {isChecked && (
                  <motion.svg
                    className={clsx(
                      'absolute inset-0',
                      currentColorStyle.checkColor,
                      sizeStyles[size]
                    )}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <motion.path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                      variants={checkmarkVariants[animation]}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                    />
                  </motion.svg>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {(label || helperText || error) && (
          <div className="flex-1">
            {label && (
              <motion.label
                className={clsx(
                  'block text-sm font-medium cursor-pointer',
                  {
                    'text-gray-900': !error && !disabled,
                    'text-red-500': error,
                    'text-gray-400': disabled,
                  }
                )}
                onClick={() => {
                  if (!disabled) {
                    const newChecked = !isChecked;
                    setIsChecked(newChecked);
                    if (onChange) {
                      onChange({ target: { checked: newChecked } } as React.ChangeEvent<HTMLInputElement>);
                    }
                  }
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: delay + 0.1 }}
              >
                {label}
              </motion.label>
            )}
            
            {(helperText || error) && (
              <motion.p
                className={clsx(
                  'mt-1 text-xs',
                  {
                    'text-red-500': error,
                    'text-gray-500': !error,
                  }
                )}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  delay: delay + 0.15,
                  duration: 0.2,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
              >
                {error || helperText}
              </motion.p>
            )}
          </div>
        )}
      </motion.div>
    );
  }
);

AnimatedCheckbox.displayName = 'AnimatedCheckbox';

export { AnimatedCheckbox };