import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-linkedata-list',
  standalone: false,
  templateUrl: './linkedata-list.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './linkedata-list.component.scss'
})
export class LinkedataListComponent {
  @Input() linkedData: Array<any> = [];
  @Input() editMode: boolean = false;
}
