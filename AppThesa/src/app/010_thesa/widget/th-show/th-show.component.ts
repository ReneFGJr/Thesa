import { LanguageService } from '../../../000_core/service/language.service';
import { Component, Input, OnInit, OnChanges, SimpleChanges, ChangeDetectionStrategy } from '@angular/core';
import { ServiceThesaService } from '../../../000_core/service/service-thesa.service';
import { ServiceStorageService } from '../../../000_core/service/service-storage.service';

@Component({
  selector: 'app-th-show',
  templateUrl: './th-show.component.html',
  styleUrl: './th-show.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ThShowComponent implements OnInit, OnChanges {
  @Input() thesa: any;
  @Input() thesaID: number = 0;
  @Input() tab: string = '';
  @Input() editMode: boolean = false;
  @Input() thStatus: string = ''; // Status do thesa

  editModeLocal: boolean = false;
  data: Array<any> | any;

  constructor(
    public readonly language: LanguageService,
    private serviceThesa: ServiceThesaService, // private serviceStorage: ServiceStorageService,
    private serviceStorage: ServiceStorageService
  ) {}

  ngOnInit() {
    this.loadEditMode();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['thesaID'] && !changes['thesaID'].firstChange) {
      this.loadEditMode();
    }
  }

  loadEditMode() {
    setTimeout(() => {
      this.editModeLocal = this.serviceStorage.getEditMode();
      if (this.thesaID > 0) {
        this.serviceThesa.api_post('th/' + this.thesaID, {}).subscribe(
          (res) => {
            this.data = res;
            if (this.data.editMode == 'allow') {
              this.editMode = true;
            } else {
              this.editMode = false;
            }
          },
          (error) => error
        );
      }
    }, 100); // Delay de 100 milissegundos
  }
}
