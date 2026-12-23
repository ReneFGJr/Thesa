import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-concept-show-terms',
    templateUrl: './concept-show-terms.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ConceptShowTermsComponent {
  @Input() data: Array<any> | any;
  @Input() editMode: boolean = false;
  @Output() actionAC: EventEmitter<any> = new EventEmitter<any>();
  action(ev: Event) {
    console.log("#4-actionupdate",ev)
    this.actionAC.emit(ev);
  }
}
