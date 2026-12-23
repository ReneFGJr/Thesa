import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { ServiceStorageService } from '../../../000_core/service/service-storage.service';
import { AuthService } from '../../../000_core/service/auth.service';
import { ServiceThesaService } from '../../../000_core/service/service-thesa.service';
import { environment } from '../../../../environments/environment';
import { LanguageService } from '../../../000_core/service/language.service';

declare var bootstrap: any;

@Component({
  selector: 'app-search-terms',
  templateUrl: './search-terms.component.html',
  styleUrl: './search-terms.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class SearchTermsComponent implements OnInit {
  searchTerm: string = '';
  selectedThesaurus: string = '';
  searchResults: any[] = [];
  isLoading: boolean = false;
  errorMessage: string = '';
  noResults: boolean = false;

  // Propriedades para o painel de detalhes
  showDetailPanel: boolean = false;
  conceptDetail: any = null;
  conceptLoading: boolean = false;
  conceptError: string = '';
  private detailModal: any = null; // Referência ao modal Bootstrap

  constructor(
    private router: Router,
    public readonly language: LanguageService,
    private serviceStorage: ServiceStorageService,
    private authService: AuthService,
    private serviceThesa: ServiceThesaService
  ) {}

  ngOnInit(): void {
    // Recuperar o ID do thesaurus do localStorage
    const thesaActual = this.serviceStorage.get('thesaActual');

    if (!thesaActual) {
      // Se não existe thesaActual, redirecionar
      const user = this.authService.getUser();
      if (user) {
        // Usuário logado - redirecionar para /thmy
        this.router.navigate(['/thmy']);
      } else {
        // Usuário não logado - redirecionar para /thopen
        this.router.navigate(['/thopen']);
      }
      return;
    }

    // Se existe thesaActual, carregar normalmente
    this.selectedThesaurus = thesaActual;
  }

  searchTerms(): void {
    if (!this.searchTerm.trim()) {
      this.errorMessage = this.language.labels().enterSearchTerm;
      this.searchResults = [];
      this.noResults = false;
      return;
    }

    if (!this.selectedThesaurus) {
      this.errorMessage = this.language.labels().selectThesaurusFirst;
      this.searchResults = [];
      this.noResults = false;
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.noResults = false;

    // Chamar a API para buscar o termo
    this.serviceThesa.api_post('search-term', {
      thesaID: this.selectedThesaurus,
      term_name: this.searchTerm
    }).subscribe({
      next: (response: any) => {
        this.isLoading = false;
        if (response.status === '200' && response.concept) {
          this.searchResults = Array.isArray(response.concept) ? response.concept : [response.concept];
        } else {
          this.noResults = true;
          this.searchResults = [];
        }
      },
      error: (error: any) => {
        this.isLoading = false;
        console.error('Erro na busca:', error);
        this.errorMessage = this.language.labels().searchFailed;
        this.searchResults = [];
      }
    });
  }

  openConcept(conceptId: string): void {
    if (!conceptId) {
      this.conceptError = this.language.labels().invalidConceptId;
      console.error('ID do conceito é inválido:', conceptId);
      return;
    }

    console.log('Abrindo conceito com ID:', conceptId);

    this.conceptLoading = true;
    this.conceptError = '';
    this.conceptDetail = null;

    // Buscar detalhes do conceito via API
    this.serviceThesa.getId(+conceptId, 'c').subscribe({
      next: (response: any) => {
        console.log('Resposta da API:', response);
        this.conceptLoading = false;

        if (response) {
          // Aceita qualquer resposta válida (não vazia)
          this.conceptDetail = response;
          this.showDetailPanel = true;

          // Usa setTimeout para garantir que o DOM foi renderizado antes de abrir o modal
          setTimeout(() => {
            this.openDetailModal();
          }, 100);
        } else {
          this.conceptError = this.language.labels().noConceptData;
          console.error('Resposta vazia da API');
        }
      },
      error: (error: any) => {
        this.conceptLoading = false;
        console.error('Erro ao buscar conceito:', error);
        this.conceptError = this.language.labels().loadConceptFailed;
      }
    });
  }

  openDetailModal(): void {
    console.log('Tentando abrir modal...');
    console.log('Bootstrap disponível:', typeof bootstrap !== 'undefined');

    const modalElement = document.getElementById('conceptDetailModal');
    console.log('Modal elemento encontrado:', !!modalElement);

    if (modalElement) {
      try {
        // Fechar modal anterior se existir
        if (this.detailModal) {
          this.detailModal.hide();
        }

        // Criar e armazenar nova instância do modal
        this.detailModal = new bootstrap.Modal(modalElement);
        this.detailModal.show();
        console.log('Modal aberto com sucesso');
      } catch (error) {
        console.error('Erro ao abrir modal:', error);
      }
    } else {
      console.error('Elemento do modal não encontrado');
    }
  }

  closeDetailPanel(): void {
    // Fechar o modal Bootstrap primeiro
    if (this.detailModal) {
      this.detailModal.hide();
    }

    // Depois limpar o estado Angular
    this.showDetailPanel = false;
    this.conceptDetail = null;
    this.conceptError = '';
  }

  copyTermToClipboard(term: string): void {
    if (!term) return;

    navigator.clipboard.writeText(term).then(() => {
      // Mostrar feedback visual
      alert(this.language.labels().termCopied + term);
    }).catch((error) => {
      console.error('Erro ao copiar:', error);
      alert(this.language.labels().copyTermFailed);
    });
  }

  getPropertyColor(propertyName: string): string {
    if (!propertyName) return 'bg-secondary';

    const name = propertyName.toLowerCase();

    // Mapa de cores para diferentes tipos de propriedades
    const colorMap: { [key: string]: string } = {
      'preferred': 'bg-success',
      'preferido': 'bg-success',
      'preferred term': 'bg-success',
      'termo preferencial': 'bg-success',

      'alternative': 'bg-info',
      'alternativo': 'bg-info',
      'alternative term': 'bg-info',
      'termo alternativo': 'bg-info',

      'hidden': 'bg-warning',
      'oculto': 'bg-warning',
      'hidden term': 'bg-warning',
      'termo oculto': 'bg-warning',

      'non preferred': 'bg-danger',
      'não preferencial': 'bg-danger',
      'non preferred term': 'bg-danger',

      'broader': 'bg-primary',
      'mais amplo': 'bg-primary',

      'narrower': 'bg-primary',
      'mais específico': 'bg-primary',

      'related': 'bg-info',
      'relacionado': 'bg-info',
    };

    // Procurar correspondência exata ou parcial
    for (const [key, color] of Object.entries(colorMap)) {
      if (name.includes(key) || key.includes(name)) {
        return color;
      }
    }

    // Cor padrão
    return 'bg-secondary';
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.searchResults = [];
    this.errorMessage = '';
    this.noResults = false;
    this.closeDetailPanel();
  }
}
