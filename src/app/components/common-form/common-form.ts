import { Component, input, OnInit, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

export interface CommonFormField {
  key: string;
  label: string;
  required?: boolean;
}

@Component({
  selector: 'common-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './common-form.html',
  styleUrl: './common-form.css',
})
export class CommonFormComponent {
  closeModal = output<void>();
  fields = input<CommonFormField[]>();

  form!: FormGroup;

  ngOnInit() {
    const formGroup: { [key: string]: FormControl } = {};
    const fields = this.fields();
    if (fields) {
      fields.forEach((field) => {
        formGroup[field.key] = new FormControl('', field.required ? Validators.required : []);
      });
    }
    this.form = new FormGroup(formGroup);
  }

  cancelAction() {
    this.closeModal.emit();
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    console.log(this.form.value);
  }
}
