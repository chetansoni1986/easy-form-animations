'use client';

import React, { forwardRef, useState } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { AnimatedTextareaProps } from '../types';
import { inputVariants, labelVariants } from '../animations/variants';

const AnimatedTextarea = forwardRef<HTMLTextAreaElement, AnimatedTextareaProps>(
  ({ 
    label, 
    error, 
    helperText, 
    resize = 'vertical',
    disabled = false,
    className,
    onFocus,
    onBlur,
    onChange,
    value,
    rows = 4,
    ...props 
  }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(Boolean(value));

    React.useEffect(() => {
      setHasValue(Boolean(value));
    }, [value]);

    const handleFocus = (e: React.FocusEvent<HTMLTextAreaElement>) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
      setIsFocused(false);
      onBlur?.(e);
    };

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setHasValue(Boolean(e.target.value));
      onChange?.(e);
    };

    const baseStyles = 'w-full border rounded-md bg-white transition-colors duration-200 focus:outline-none';
    
    const resizeStyles = {
      none: 'resize-none',
      vertical: 'resize-y',
      horizontal: 'resize-x',
      both: 'resize',
    };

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
            className="absolute left-4 top-2 pointer-events-none origin-left transition-colors duration-200 bg-white px-1"
            variants={labelVariants}
            initial="idle"
            animate={getLabelState()}
            htmlFor={restProps.id}
          >
            {label}
          </motion.label>
        )}

        {/* Textarea Field */}
        <motion.textarea
          ref={ref}
          rows={rows}
          className={clsx(
            baseStyles,
            resizeStyles[resize],
            'px-4 py-3 text-base',
            {
              'border-red-500': error,
              'border-gray-300': !error,
              'opacity-60 cursor-not-allowed bg-gray-50': disabled,
              'pt-8': label,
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
          value={value}
          {...restProps}
        />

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

AnimatedTextarea.displayName = 'AnimatedTextarea';

export { AnimatedTextarea };