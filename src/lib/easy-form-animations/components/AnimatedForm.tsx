'use client';

import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { AnimatedFormProps } from '../types';

const AnimatedForm = forwardRef<HTMLFormElement, AnimatedFormProps>(
  ({ 
    children, 
    config = {},
    disabled = false,
    className,
    ...props 
  }, ref) => {
    const formVariants = {
      hidden: {},
      visible: {
        transition: {
          staggerChildren: config.staggerChildren || 0.1,
          delayChildren: config.delayChildren || 0.1,
        },
      },
      exit: {
        transition: {
          staggerChildren: 0.05,
          staggerDirection: -1,
        },
      },
    };

    // Filter out Framer Motion specific props to prevent DOM warnings
    const restProps = (({ onDrag, onDragStart, onDragEnd, onAnimationStart, onAnimationEnd, onAnimationIteration, ...rest }) => rest)(props);

    return (
      <motion.form
        ref={ref}
        className={clsx(
          'space-y-4',
          {
            'opacity-60 pointer-events-none': disabled,
          },
          className
        )}
        variants={formVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        {...restProps}
      >
        {children}
      </motion.form>
    );
  }
);

AnimatedForm.displayName = 'AnimatedForm';

export { AnimatedForm };