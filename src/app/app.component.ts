import { Component } from '@angular/core';
import { MeridianWebModule } from '@meridian/angular';
import { InternalRowTitleComponent } from './components/internal-row-title/internal-row-title.component';
import { InternalRowItemComponent } from './components/internal-row-item/internal-row-item.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MeridianWebModule, InternalRowTitleComponent, InternalRowItemComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  showBreakdown = false;

  breakdownData = [
    { id: 1, name: 'Ad Group 1 — Sunday Circular', circulation: '612,400', cost: '$1,040,200' },
    { id: 2, name: 'Ad Group 2 — Digital Weekly', circulation: '389,750', cost: '$742,500' },
    { id: 3, name: 'Ad Group 3 — In-Store Feature', circulation: '275,100', cost: '$524,800' },
  ];

  get totalCirculation(): string {
    const total = this.breakdownData.reduce((sum, row) => {
      return sum + parseInt(row.circulation.replace(/,/g, ''), 10);
    }, 0);
    return total.toLocaleString('en-US');
  }

  get totalCost(): string {
    const total = this.breakdownData.reduce((sum, row) => {
      return sum + parseInt(row.cost.replace(/[$,]/g, ''), 10);
    }, 0);
    return '$' + total.toLocaleString('en-US');
  }
}
