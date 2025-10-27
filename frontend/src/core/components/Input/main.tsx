import { clsx } from 'clsx';
import type { InputProps } from './types';

/**
 * @component Input
 * @summary Form input component with label, error, and helper text support
 * @domain core
 * @type ui-component
 * @category form
 */
export const Input = (props: InputProps) => {
  const {
    id,
    name,
    type = 'text',
    label,
    placeholder,
    value,
    defaultValue,
    error,
    helperText,
    required = false,
    disabled = false,
    onChange,
    onBlur,
    className,
  } = props;

  const inputId = id || name;

  return (
    <div className={clsx('w-full', className)}>
      {label && (
        <label htmlFor={inputId} className="mb-2 block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}
      <input
        id={inputId}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        defaultValue={defaultValue}
        required={required}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
        onBlur={onBlur}
        className={clsx(
          'w-full rounded-md border px-3 py-2 text-sm transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-offset-2',
          {
            'border-gray-300 focus:border-blue-500 focus:ring-blue-500': !error,
            'border-red-500 focus:border-red-500 focus:ring-red-500': error,
            'bg-gray-100 cursor-not-allowed': disabled,
          }
        )}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {helperText && !error && <p className="mt-1 text-sm text-gray-500">{helperText}</p>}
    </div>
  );
};
