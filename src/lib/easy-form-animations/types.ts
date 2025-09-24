import { ReactNode, HTMLAttributes, InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes, ButtonHTMLAttributes } from 'react';

export type AnimationVariant = 'fadeIn' | 'slideUp' | 'slideDown' | 'scaleIn' | 'bounceIn' | 'gentle' | 'smooth';

export interface EaseKitProps {
  animation?: AnimationVariant;
  delay?: number;
  duration?: number;
  disabled?: boolean;
  children?: ReactNode;
}

export interface FormAnimationConfig {
  staggerChildren?: number;
  delayChildren?: number;
  exitBeforeEnter?: boolean;
}

export interface ButtonAnimationConfig {
  hoverScale?: number;
  tapScale?: number;
  glowColor?: string;
  rippleEffect?: boolean;
}

export interface AnimatedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, EaseKitProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  config?: ButtonAnimationConfig;
}

export interface AnimatedInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>, EaseKitProps {
  label?: string;
  error?: string;
  helperText?: string;
  size?: 'sm' | 'md' | 'lg';
}

export interface AnimatedTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, EaseKitProps {
  label?: string;
  error?: string;
  helperText?: string;
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
}

export interface AnimatedSelectProps extends SelectHTMLAttributes<HTMLSelectElement>, EaseKitProps {
  label?: string;
  error?: string;
  helperText?: string;
  options: Array<{ value: string; label: string; disabled?: boolean }>;
}

export interface AnimatedFormProps extends HTMLAttributes<HTMLFormElement>, EaseKitProps {
  config?: FormAnimationConfig;
}

export interface AnimatedCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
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

export interface AnimatedRadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  label?: string;
  description?: string;
  error?: string;
  animation?: 'gentle' | 'bounce' | 'scale' | 'pulse';
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  disabled?: boolean;
  delay?: number;
  duration?: number;
}

export interface AnimatedRadioGroupProps {
  value: string;
  onChange: (value: string) => void;
  name: string;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
  spacing?: 'sm' | 'md' | 'lg';
}