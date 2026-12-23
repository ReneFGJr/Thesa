import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-concept-show-concepts',
    templateUrl: './concept-show-concepts.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ConceptShowConceptsComponent {
  @Input() data: any = [];
  @Input() editMode: boolean = true;
  @Output() actionAC: EventEmitter<any> = new EventEmitter<any>();
  action(ev: Event) {
    this.actionAC.emit(ev);
  }
}
