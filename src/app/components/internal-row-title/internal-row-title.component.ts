import { Component, Input } from '@angular/core';
import { MeridianWebModule } from '@meridian/angular';

@Component({
  selector: 'internal-row-title',
  standalone: true,
  imports: [MeridianWebModule],
  templateUrl: './internal-row-title.component.html',
  styleUrl: './internal-row-title.component.css'
})
export class InternalRowTitleComponent {
  @Input() title = '';
  @Input() noPadding = false;
  @Input() description = '';
}
