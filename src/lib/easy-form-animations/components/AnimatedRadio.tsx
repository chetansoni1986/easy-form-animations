'use client';

import React, { forwardRef, useContext, createContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

// Radio Group Context
interface RadioGroupContextType {
  value: string;
  onChange: (value: string) => void;
  name: string;
  disabled?: boolean;
}

const RadioGroupContext = createContext<RadioGroupContextType | null>(null);

// Radio Group Component
export interface AnimatedRadioGroupProps {
  value: string;
  onChange: (value: string) => void;
  name: string;
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
  spacing?: 'sm' | 'md' | 'lg';
}

export const AnimatedRadioGroup: React.FC<AnimatedRadioGroupProps> = ({
  value,
  onChange,
  name,
  disabled = false,
  children,
  className,
  orientation = 'vertical',
  spacing = 'md',
}) => {
  const spacingStyles = {
    sm: orientation === 'vertical' ? 'space-y-2' : 'space-x-2',
    md: orientation === 'vertical' ? 'space-y-4' : 'space-x-4',
    lg: orientation === 'vertical' ? 'space-y-6' : 'space-x-6',
  };

  return (
    <RadioGroupContext.Provider value={{ value, onChange, name, disabled }}>
      <div 
        className={clsx(
          'flex',
          orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap items-center',
          spacingStyles[spacing],
          className
        )}
        role="radiogroup"
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
};

// Individual Radio Component
export interface AnimatedRadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  label?: string;
  description?: string;
  error?: string;
  animation?: 'gentle' | 'bounce' | 'scale' | 'pulse';
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  delay?: number;
  duration?: number;
}

const AnimatedRadio = forwardRef<HTMLInputElement, AnimatedRadioProps>(
  ({ 
    label, 
    description,
    error, 
    animation = 'gentle',
    size = 'md',
    color = 'primary',
    disabled: propDisabled = false,
    delay = 0,
    duration = 0.3,
    className,
    value,
    onChange,
    ...restProps 
  }, ref) => {
    const context = useContext(RadioGroupContext);
    const disabled = propDisabled || context?.disabled;
    const isSelected = context ? context.value === value : false;
    const name = context?.name || restProps.name;

    // Filter out animation-related props that shouldn't go to DOM
    const inputProps = (({ onDrag, onDragStart, onDragEnd, onAnimationStart, onAnimationEnd, onAnimationIteration, ...rest }) => rest)(restProps);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (context) {
        context.onChange(e.target.value);
      } else {
        onChange?.(e);
      }
    };

    const sizeStyles = {
      sm: 'w-4 h-4',
      md: 'w-5 h-5',
      lg: 'w-6 h-6',
    };

    const colorStyles = {
      primary: {
        selected: 'border-blue-600',
        unselected: 'border-gray-300 hover:border-blue-400',
        dot: 'bg-blue-600',
      },
      secondary: {
        selected: 'border-gray-600',
        unselected: 'border-gray-300 hover:border-gray-400',
        dot: 'bg-gray-600',
      },
      success: {
        selected: 'border-green-600',
        unselected: 'border-gray-300 hover:border-green-400',
        dot: 'bg-green-600',
      },
      warning: {
        selected: 'border-yellow-500',
        unselected: 'border-gray-300 hover:border-yellow-400',
        dot: 'bg-yellow-500',
      },
      error: {
        selected: 'border-red-600',
        unselected: 'border-gray-300 hover:border-red-400',
        dot: 'bg-red-600',
      },
    };

    const dotVariants = {
      gentle: {
        hidden: { 
          scale: 0,
          opacity: 0,
        },
        visible: { 
          scale: 1,
          opacity: 1,
          transition: {
            duration: duration,
            ease: "easeOut" as const,
          },
        },
        exit: {
          scale: 0,
          opacity: 0,
          transition: {
            duration: duration * 0.5,
            ease: "easeIn" as const,
          },
        },
      },
      bounce: {
        hidden: { 
          scale: 0,
          opacity: 0,
        },
        visible: { 
          scale: 1,
          opacity: 1,
          transition: {
            duration: duration * 1.2,
            ease: "backOut" as const,
          },
        },
        exit: {
          scale: 0,
          opacity: 0,
          transition: {
            duration: duration * 0.6,
            ease: "backIn" as const,
          },
        },
      },
      scale: {
        hidden: { 
          scale: 0,
          opacity: 0,
        },
        visible: { 
          scale: 1,
          opacity: 1,
          transition: {
            duration: duration,
            ease: "easeOut" as const,
          },
        },
        exit: {
          scale: 0,
          opacity: 0,
          transition: {
            duration: duration * 0.5,
            ease: "easeIn" as const,
          },
        },
      },
      pulse: {
        hidden: { 
          scale: 0,
          opacity: 0,
        },
        visible: { 
          scale: 1,
          opacity: 1,
          transition: {
            duration: duration,
            ease: "easeOut" as const,
          },
        },
        exit: {
          scale: 0,
          opacity: 0,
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

    const circleVariants = {
      unselected: { 
        scale: 1,
        transition: { duration: 0.2 }
      },
      selected: { 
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
              type="radio"
              name={name}
              value={value}
              className="absolute opacity-0 w-0 h-0"
              checked={isSelected}
              onChange={handleChange}
              disabled={disabled}
              {...inputProps}
            />
            
            <motion.div
              className={clsx(
                'border-2 rounded-full cursor-pointer bg-white transition-colors duration-200',
                sizeStyles[size],
                {
                  [currentColorStyle.selected]: isSelected,
                  [currentColorStyle.unselected]: !isSelected,
                  'opacity-50 cursor-not-allowed': disabled,
                }
              )}
              variants={circleVariants}
              animate={isSelected ? 'selected' : 'unselected'}
              whileHover={!disabled ? { scale: 1.05 } : {}}
              whileTap={!disabled ? { scale: 0.95 } : {}}
              onClick={() => {
                if (!disabled && value) {
                  if (context) {
                    context.onChange(value as string);
                  } else if (onChange) {
                    onChange({ target: { value } } as React.ChangeEvent<HTMLInputElement>);
                  }
                }
              }}
            >
              <div className="relative w-full h-full flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {isSelected && (
                    <motion.div
                      className={clsx(
                        'rounded-full',
                        currentColorStyle.dot,
                        {
                          'w-2 h-2': size === 'sm',
                          'w-2.5 h-2.5': size === 'md',
                          'w-3 h-3': size === 'lg',
                        }
                      )}
                      variants={dotVariants[animation]}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                    />
                  )}
                </AnimatePresence>
                
                {animation === 'pulse' && isSelected && (
                  <motion.div
                    className={clsx(
                      'absolute rounded-full opacity-30',
                      currentColorStyle.dot,
                      sizeStyles[size]
                    )}
                    initial={{ scale: 1, opacity: 0.3 }}
                    animate={{ scale: 2, opacity: 0 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      repeatType: "loop",
                    }}
                  />
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {(label || description || error) && (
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
                  if (!disabled && value) {
                    if (context) {
                      context.onChange(value as string);
                    } else if (onChange) {
                      onChange({ target: { value } } as React.ChangeEvent<HTMLInputElement>);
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
            
            {description && (
              <motion.p
                className={clsx(
                  'mt-1 text-xs text-gray-500',
                  {
                    'text-gray-300': disabled,
                  }
                )}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  delay: delay + 0.12,
                  duration: 0.2,
                  ease: "easeOut" as const,
                }}
              >
                {description}
              </motion.p>
            )}
            
            {error && (
              <motion.p
                className="mt-1 text-xs text-red-500"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  delay: delay + 0.15,
                  duration: 0.2,
                  ease: "easeOut" as const,
                }}
              >
                {error}
              </motion.p>
            )}
          </div>
        )}
      </motion.div>
    );
  }
);

AnimatedRadio.displayName = 'AnimatedRadio';

export { AnimatedRadio };