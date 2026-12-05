import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-expand-module',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './expand-module.component.html',
  styleUrl: './expand-module.component.css',
})
export class ExpandModuleComponent {}
