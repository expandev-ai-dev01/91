import { z } from 'zod';

/**
 * @summary
 * Standard Zod validation schemas for common data types
 *
 * @module utils/validation
 */

// Basic string validations
export const zString = z.string().min(1, 'Field is required');
export const zName = z.string().min(1, 'Name is required').max(200, 'Name too long');
export const zEmail = z.string().email('Invalid email format').max(200, 'Email too long');
export const zPhone = z.string().min(10, 'Invalid phone number').max(20, 'Phone number too long');
export const zCPF = z
  .string()
  .length(11, 'CPF must have 11 digits')
  .regex(/^\d+$/, 'CPF must contain only numbers');

// Date and time validations
export const zDate = z.date();
export const zDateString = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format (YYYY-MM-DD)');
export const zTime = z.string().regex(/^\d{2}:\d{2}$/, 'Invalid time format (HH:MM)');

// Numeric validations
export const zBit = z.number().int().min(0).max(1);
export const zFK = z.number().int().positive('Invalid ID');

// Nullable validations
export const zNullableString = (maxLength?: number): z.ZodNullable<z.ZodString> => {
  let schema = z.string();
  if (maxLength) {
    schema = schema.max(maxLength);
  }
  return schema.nullable();
};

export const zNullableDescription = z.string().max(500, 'Description too long').nullable();
export const zNullableFK = z.number().int().positive().nullable();
export const zNullableDate = z.date().nullable();
export const zNullableEmail = z
  .string()
  .email('Invalid email format')
  .max(200, 'Email too long')
  .nullable();
export const zNullablePhone = z
  .string()
  .min(10, 'Invalid phone number')
  .max(20, 'Phone number too long')
  .nullable();
