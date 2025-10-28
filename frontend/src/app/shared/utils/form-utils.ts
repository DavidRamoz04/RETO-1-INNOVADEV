import { FormGroup, AbstractControl } from '@angular/forms';

export class FormUtils {
  
  static markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      if (control) {
        control.markAsTouched();
        
        if (control instanceof FormGroup) {
          this.markFormGroupTouched(control);
        }
      }
    });
  }

  static getFieldError(control: AbstractControl | null): string | null {
    if (!control || !control.errors || !control.touched) {
      return null;
    }

    const errors = control.errors;

    if (errors['required']) {
      return 'Este campo es requerido';
    }

    if (errors['email']) {
      return 'Ingrese un email válido';
    }

    if (errors['minLength']) {
      return `Mínimo ${errors['minLength'].requiredLength} caracteres`;
    }

    if (errors['maxLength']) {
      return `Máximo ${errors['maxLength'].requiredLength} caracteres`;
    }

    if (errors['pattern']) {
      return 'Formato inválido';
    }

    if (errors['url']) {
      return 'Ingrese una URL válida';
    }

    if (errors['dateRange']) {
      return 'La fecha de inicio debe ser anterior a la fecha de fin';
    }

    if (errors['whitespace']) {
      return 'Este campo no puede estar vacío';
    }

    if (errors['alphanumeric']) {
      return 'Solo se permiten letras y números';
    }

    if (errors['strongPassword']) {
      const requirements = [];
      const passwordErrors = errors['strongPassword'];
      
      if (!passwordErrors.hasUpperCase) requirements.push('una mayúscula');
      if (!passwordErrors.hasLowerCase) requirements.push('una minúscula');
      if (!passwordErrors.hasNumeric) requirements.push('un número');
      if (!passwordErrors.hasSpecialChar) requirements.push('un carácter especial');
      if (!passwordErrors.isValidLength) requirements.push('mínimo 8 caracteres');
      
      return `La contraseña debe contener: ${requirements.join(', ')}`;
    }

    return 'Campo inválido';
  }

  static hasFieldError(control: AbstractControl | null): boolean {
    return !!(control && control.errors && control.touched);
  }

  static isFieldValid(control: AbstractControl | null): boolean {
    return !!(control && control.valid && control.touched);
  }

  static getFieldClasses(control: AbstractControl | null): string {
    if (!control) return '';
    
    if (this.hasFieldError(control)) {
      return 'is-invalid';
    }
    
    if (this.isFieldValid(control)) {
      return 'is-valid';
    }
    
    return '';
  }

  static resetForm(formGroup: FormGroup): void {
    formGroup.reset();
    this.clearFormErrors(formGroup);
  }

  static clearFormErrors(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      if (control) {
        control.setErrors(null);
        control.markAsUntouched();
        control.markAsPristine();
        
        if (control instanceof FormGroup) {
          this.clearFormErrors(control);
        }
      }
    });
  }

  static getFormData<T>(formGroup: FormGroup): T {
    return formGroup.value as T;
  }

  static patchFormData<T>(formGroup: FormGroup, data: Partial<T>): void {
    formGroup.patchValue(data);
  }
}
