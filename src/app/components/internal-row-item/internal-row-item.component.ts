import { Component, Input } from '@angular/core';
import { MeridianWebModule } from '@meridian/angular';

@Component({
  selector: 'internal-row-item',
  standalone: true,
  imports: [MeridianWebModule],
  templateUrl: './internal-row-item.component.html',
  styleUrl: './internal-row-item.component.css'
})
export class InternalRowItemComponent {
  @Input() title = '';
  @Input() tooltip = '';
}
