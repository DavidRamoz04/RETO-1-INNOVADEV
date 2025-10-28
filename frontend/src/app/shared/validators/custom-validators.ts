import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CustomValidators {
  
  static minLength(min: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value || control.value.length >= min) {
        return null;
      }
      return { 
        minLength: { 
          requiredLength: min, 
          actualLength: control.value.length 
        } 
      };
    };
  }

  static maxLength(max: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value || control.value.length <= max) {
        return null;
      }
      return { 
        maxLength: { 
          requiredLength: max, 
          actualLength: control.value.length 
        } 
      };
    };
  }

  static email(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }
    
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(control.value) ? null : { email: true };
  }

  static url(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }
    
    try {
      new URL(control.value);
      return null;
    } catch {
      return { url: true };
    }
  }

  static dateRange(startDateField: string, endDateField: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const startDate = control.get(startDateField)?.value;
      const endDate = control.get(endDateField)?.value;
      
      if (!startDate || !endDate) {
        return null;
      }
      
      const start = new Date(startDate);
      const end = new Date(endDate);
      
      return start <= end ? null : { dateRange: true };
    };
  }

  static noWhitespace(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }
    
    return control.value.trim().length === 0 ? { whitespace: true } : null;
  }

  static alphanumeric(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }
    
    const alphanumericRegex = /^[a-zA-Z0-9]+$/;
    return alphanumericRegex.test(control.value) ? null : { alphanumeric: true };
  }

  static strongPassword(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }
    
    const hasUpperCase = /[A-Z]/.test(control.value);
    const hasLowerCase = /[a-z]/.test(control.value);
    const hasNumeric = /[0-9]/.test(control.value);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(control.value);
    const isValidLength = control.value.length >= 8;
    
    const valid = hasUpperCase && hasLowerCase && hasNumeric && hasSpecialChar && isValidLength;
    
    if (!valid) {
      return {
        strongPassword: {
          hasUpperCase,
          hasLowerCase,
          hasNumeric,
          hasSpecialChar,
          isValidLength
        }
      };
    }
    
    return null;
  }
}
