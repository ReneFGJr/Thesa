import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-log-list-concept',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './log-list-concept.component.html'
})
export class LogListConceptComponent {
  @Input() data: any;
}
