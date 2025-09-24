'use client';

import React, { forwardRef, useState } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { AnimatedSelectProps } from '../types';
import { inputVariants, labelVariants } from '../animations/variants';

const AnimatedSelect = forwardRef<HTMLSelectElement, AnimatedSelectProps>(
  ({ 
    label, 
    error, 
    helperText, 
    options,
    disabled = false,
    className,
    onFocus,
    onBlur,
    onChange,
    value,
    ...props 
  }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(Boolean(value));

    React.useEffect(() => {
      setHasValue(Boolean(value));
    }, [value]);

    const handleFocus = (e: React.FocusEvent<HTMLSelectElement>) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLSelectElement>) => {
      setIsFocused(false);
      onBlur?.(e);
    };

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      setHasValue(Boolean(e.target.value));
      onChange?.(e);
    };

    const baseStyles = 'w-full border rounded-md bg-white transition-colors duration-200 focus:outline-none appearance-none cursor-pointer';

    const getAnimationState = () => {
      if (error) return 'error';
      if (isFocused) return 'focus';
      return 'idle';
    };

    const getLabelState = () => {
      if (error) return 'error';
      if (isFocused) return 'focus';
      if (hasValue) return 'filled';
      return 'idle';
    };

    // Filter out Framer Motion specific props to prevent DOM warnings
    const restProps = (({ onDrag, onDragStart, onDragEnd, onAnimationStart, onAnimationEnd, onAnimationIteration, animation, ...rest }) => rest)(props);

    return (
      <motion.div
        className="relative"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 0.3,
          delay: 0,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
      >
        {/* Floating Label */}
        {label && (
          <motion.label
            className="absolute left-4 top-2 pointer-events-none origin-left transition-colors duration-200 z-10 bg-white px-1"
            variants={labelVariants}
            initial="idle"
            animate={getLabelState()}
            htmlFor={restProps.id}
          >
            {label}
          </motion.label>
        )}

        {/* Select Field */}
        <div className="relative">
          <motion.select
            ref={ref}
            className={clsx(
              baseStyles,
              'px-4 py-2 text-base pr-10',
              {
                'opacity-60 cursor-not-allowed bg-gray-50': disabled,
                'pt-8': label, // Changed from pt-6 to pt-8 to accommodate label at top-3
              },
              className
            )}
            variants={inputVariants}
            initial="idle"
            animate={getAnimationState()}
            disabled={disabled}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={handleChange}
            value={value || ''}
            {...restProps}
          >
            <option value="" disabled>
              Select an option...
            </option>
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
          </motion.select>

          {/* Custom Dropdown Arrow */}
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <motion.svg
              className="w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              animate={{ rotate: isFocused ? 180 : 0 }}
              transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </motion.svg>
          </div>
        </div>

        {/* Helper Text or Error Message */}
        {(helperText || error) && (
          <motion.p
            className={clsx(
              'mt-1 text-sm',
              {
                'text-red-500': error,
                'text-gray-600': !error,
              }
            )}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.2,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            {error || helperText}
          </motion.p>
        )}
      </motion.div>
    );
  }
);

AnimatedSelect.displayName = 'AnimatedSelect';

export { AnimatedSelect };