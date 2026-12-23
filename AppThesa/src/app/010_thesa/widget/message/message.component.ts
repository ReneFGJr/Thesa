import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-message',
  standalone: false,
  templateUrl: './message.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './message.component.scss'
})
export class MessageComponent {
  @Input() message: Array<string> | any;
}
