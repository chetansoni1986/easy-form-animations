// Main export file for Ease-Kit Animation Library

// Export components
export { AnimatedButton } from './components/AnimatedButton';
export { AnimatedInput } from './components/AnimatedInput';
export { AnimatedForm } from './components/AnimatedForm';
export { AnimatedSelect } from './components/AnimatedSelect';
export { AnimatedTextarea } from './components/AnimatedTextarea';
export { AnimatedCheckbox } from './components/AnimatedCheckbox';
export { AnimatedRadio, AnimatedRadioGroup } from './components/AnimatedRadio';

// Export animation variants
export { 
  fadeIn, 
  slideUp, 
  slideDown, 
  scaleIn, 
  bounceIn, 
  buttonVariants, 
  inputVariants,
  labelVariants 
} from './animations/variants';

// Export hooks
export { useFormAnimation } from './hooks/useFormAnimation';
export { useButtonAnimation } from './hooks/useButtonAnimation';

// Export types
export type {
  AnimationVariant,
  EaseKitProps,
  FormAnimationConfig,
  ButtonAnimationConfig,
  AnimatedButtonProps,
  AnimatedInputProps,
  AnimatedFormProps,
  AnimatedSelectProps,
  AnimatedTextareaProps,
  AnimatedCheckboxProps,
  AnimatedRadioProps,
  AnimatedRadioGroupProps,
} from './types';