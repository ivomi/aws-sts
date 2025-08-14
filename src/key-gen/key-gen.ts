import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { StsService } from '@app/sts.service';
import { Credentials } from '@aws-sdk/client-sts';

@Component({
  selector: 'app-key-gen',
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './key-gen.html',
})
export class Key {
  #service = inject(StsService);

  key = signal<Credentials | null>(null);
  error = signal('');
  isLoading = signal(false);
  form = new FormBuilder().nonNullable.group({
    keyId: '',
    secretKey: '',
    serial: '',
    token: '',
  });

  copy(text = '') {
    navigator.clipboard.writeText(text);
  }

  async submit() {
    this.error.set('');
    this.isLoading.set(true);
    const model = this.form.value;
    const result = await this.#service.getKey(
      model.keyId || '',
      model.secretKey || '',
      model.serial || '',
      model.token || ''
    );
    this.key.set(result.Credentials ?? null);
    this.error.set(result.error?.message ?? '');
    this.isLoading.set(false);
  }
}
