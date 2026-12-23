import { LanguageService } from '../../../000_core/service/language.service';
import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ServiceThesaService } from '../../../000_core/service/service-thesa.service';
import { ServiceStorageService } from '../../../000_core/service/service-storage.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-th-open',
  templateUrl: './th-open.component.html',
  styleUrls: ['./th-open.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ThOpenComponent implements OnInit {
  get title(): string { return this.language.labels().openThesaTitle; }
  public data: any;
  public dataCheck: any;
  public thesa: any[] = [];
  public searchTerm: string = ''; // termo de busca
  public allow: boolean = false; // permite criar nova thesa

  @Input() editMode: boolean = false; // modo de edição
  @Input() canCreate: string = ''; // ID do modo de edição

  constructor(
    public readonly language: LanguageService,
    private serviceThesa: ServiceThesaService,
    private serviceStorage: ServiceStorageService,
    private router: Router
  ) {}

  ngOnInit() {
    this.serviceThesa.api_post('thopen', []).subscribe((res) => {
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
    return this.thesa.filter((t) => t.th_name.toLowerCase().includes(term));
  }

  selectThesa(id: any) {
    // Guardar o ID do thesaurus selecionado em localStorage
    this.serviceStorage.set('thesaActual', id);

    // Guardar a thesa também
    this.serviceStorage.set('thesa', id);

    this.router.navigate(['/thesa/' + id]);
  }
}
