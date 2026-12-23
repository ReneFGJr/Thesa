import { LanguageService } from '../../../000_core/service/language.service';
import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ServiceThesaService } from '../../../000_core/service/service-thesa.service';
import { ServiceStorageService } from '../../../000_core/service/service-storage.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-thesa-my',
  templateUrl: '../../widget/th-open/th-open.component.html',
  styleUrls: ['../../widget/th-open/th-open.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ThesaMyComponent {
  data: Array<any> | any;
  thesa: Array<any> | any;
  dataCheck: Array<any> | any;
  searchTerm: string = '';
  get title(): string { return this.language.labels().mine; }
  create: boolean = false;
  allow: boolean = false; // permite criar nova thesa
  @Input() editMode: boolean = false; // modo de edição

  constructor(
    public readonly language: LanguageService,
    private serviceThesa: ServiceThesaService,
    private serviceStorage: ServiceStorageService,
    private router: Router
  ) {}

  ngOnInit() {
    this.serviceThesa.api_post('thmy', []).subscribe((res) => {
      this.data = res;
      this.thesa = this.data.th;
    });

    /***************************************** Permite criar nova thesa */
    this.serviceThesa.api_post('canCreateNewThesa', []).subscribe((res) => {
      this.dataCheck = res;
      if (this.dataCheck.total < 1) {
        this.allow = true; // permite criar nova thesa
      }
      if (this.dataCheck.multiples == 1) {
        this.allow = true; // permite criar nova thesa
      }
    });
    /*********************************************************************/
  }

  // retorna lista filtrada
  filteredThesa(): any[] {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      return this.thesa;
    }
    return this.thesa.filter((t: Array<any> | any) =>
      t.th_name.toLowerCase().includes(term)
    );
  }

  selectThesa(thesa: any) {
    // Guardar o ID do thesaurus selecionado em localStorage
    this.serviceStorage.set('thesaActual', thesa);

    // Guardar a thesa completa também
    this.serviceStorage.set('thesa', thesa);

    this.router.navigate(['/thesa/' + thesa]);
  }
}
