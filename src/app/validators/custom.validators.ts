import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/** Requires at least one uppercase letter, one number, and 6+ chars. */
export function strongPasswordValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value: string = control.value || '';
    if (!value) return null;
    const hasUpper = /[A-Z]/.test(value);
    const hasNumber = /[0-9]/.test(value);
    const longEnough = value.length >= 6;
    const valid = hasUpper && hasNumber && longEnough;
    return valid ? null : { strongPassword: { hasUpper, hasNumber, longEnough } };
  };
}

/** Confirms that `confirmField` matches `field` on the same form group. */
export function matchFieldValidator(field: string, confirmField: string): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const fieldValue = group.get(field)?.value;
    const confirmValue = group.get(confirmField)?.value;
    if (!confirmValue) return null;
    return fieldValue === confirmValue ? null : { fieldMismatch: true };
  };
}
