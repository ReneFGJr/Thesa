import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-related',
    templateUrl: './related.component.html',
    styleUrl: './related.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class RelatedComponent {
  @Input() terms: Array<any> | any;
  @Input() editMode: boolean = false;

  newRelated()
    {
      alert("RelatedComponent: newRelated() is not implemented yet")
    }
}
