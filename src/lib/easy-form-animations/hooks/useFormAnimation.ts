import { useState, useCallback } from 'react';
import { AnimationVariant, FormAnimationConfig } from '../types';
import { Variants } from 'framer-motion';

export interface UseFormAnimationReturn {
  isVisible: boolean;
  showForm: () => void;
  hideForm: () => void;
  toggleForm: () => void;
  getContainerProps: () => {
    initial: string;
    animate: string;
    exit: string;
    variants: Variants;
  };
  getFieldProps: (index?: number) => {
    initial: string;
    animate: string;
    exit: string;
    variants: Variants;
    transition: {
      delay: number;
    };
  };
}

export function useFormAnimation(
  animation: AnimationVariant = 'slideUp',
  config: FormAnimationConfig = {}
): UseFormAnimationReturn {
  const [isVisible, setIsVisible] = useState(true);

  const showForm = useCallback(() => setIsVisible(true), []);
  const hideForm = useCallback(() => setIsVisible(false), []);
  const toggleForm = useCallback(() => setIsVisible(prev => !prev), []);

  const getVariant = (variant: AnimationVariant) => {
    const variants = {
      fadeIn: {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
        exit: { opacity: 0 },
      },
      slideUp: {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -10 },
      },
      slideDown: {
        hidden: { opacity: 0, y: -20 },
        visible: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 10 },
      },
      scaleIn: {
        hidden: { opacity: 0, scale: 0.95 },
        visible: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.98 },
      },
      bounceIn: {
        hidden: { opacity: 0, scale: 0.3 },
        visible: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.95 },
      },
      gentle: {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -5 },
      },
      smooth: {
        hidden: { opacity: 0, scale: 0.98 },
        visible: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.99 },
      },
    };
    return variants[variant];
  };

  const getContainerProps = useCallback(() => ({
    initial: 'hidden',
    animate: isVisible ? 'visible' : 'hidden',
    exit: 'exit',
    variants: {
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
    },
  }), [isVisible, config]);

  const getFieldProps = useCallback((index: number = 0) => ({
    initial: 'hidden',
    animate: isVisible ? 'visible' : 'hidden',
    exit: 'exit',
    variants: getVariant(animation),
    transition: {
      delay: index * (config.staggerChildren || 0.1),
    },
  }), [isVisible, animation, config]);

  return {
    isVisible,
    showForm,
    hideForm,
    toggleForm,
    getContainerProps,
    getFieldProps,
  };
}