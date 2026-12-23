import { Component, ChangeDetectionStrategy } from '@angular/core';
import { AuthService } from './000_core/service/auth.service';
import { ServiceThesaService } from './000_core/service/service-thesa.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrl: './app.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AppComponent {
  title = 'AppThesa';
  user: Array<any> = [];

  constructor(
    private auth: AuthService,
    public serviceThesa: ServiceThesaService,
  ) {}

  ngOnInit(){
    this.user = this.auth.getUser();
  }
}
