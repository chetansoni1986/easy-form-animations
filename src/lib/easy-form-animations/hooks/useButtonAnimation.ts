import { useState, useCallback } from 'react';
import { ButtonAnimationConfig } from '../types';

export interface UseButtonAnimationReturn {
  isLoading: boolean;
  isHovered: boolean;
  isPressed: boolean;
  setLoading: (loading: boolean) => void;
  handleMouseEnter: () => void;
  handleMouseLeave: () => void;
  handleMouseDown: () => void;
  handleMouseUp: () => void;
  getAnimationState: () => 'idle' | 'hover' | 'tap' | 'loading';
  getButtonProps: () => {
    onMouseEnter: () => void;
    onMouseLeave: () => void;
    onMouseDown: () => void;
    onMouseUp: () => void;
    onTouchStart: () => void;
    onTouchEnd: () => void;
  };
}

export function useButtonAnimation(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  config: ButtonAnimationConfig = {}
): UseButtonAnimationReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const setLoading = useCallback((loading: boolean) => {
    setIsLoading(loading);
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (!isLoading) setIsHovered(true);
  }, [isLoading]);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setIsPressed(false);
  }, []);

  const handleMouseDown = useCallback(() => {
    if (!isLoading) setIsPressed(true);
  }, [isLoading]);

  const handleMouseUp = useCallback(() => {
    setIsPressed(false);
  }, []);

  const getAnimationState = useCallback((): 'idle' | 'hover' | 'tap' | 'loading' => {
    if (isLoading) return 'loading';
    if (isPressed) return 'tap';
    if (isHovered) return 'hover';
    return 'idle';
  }, [isLoading, isHovered, isPressed]);

  const getButtonProps = useCallback(() => ({
    onMouseEnter: handleMouseEnter,
    onMouseLeave: handleMouseLeave,
    onMouseDown: handleMouseDown,
    onMouseUp: handleMouseUp,
    onTouchStart: handleMouseDown,
    onTouchEnd: handleMouseUp,
  }), [handleMouseEnter, handleMouseLeave, handleMouseDown, handleMouseUp]);

  return {
    isLoading,
    isHovered,
    isPressed,
    setLoading,
    handleMouseEnter,
    handleMouseLeave,
    handleMouseDown,
    handleMouseUp,
    getAnimationState,
    getButtonProps,
  };
}