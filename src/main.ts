import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Key } from '@app/key-gen/key-gen';

@Component({
  selector: 'app-root',
  template: `<app-key-gen />`,
  imports: [Key],
})
export class App {}

bootstrapApplication(App);
