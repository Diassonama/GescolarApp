import { Component, ViewChild } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { MatSidenav } from '@angular/material/sidenav';
import { delay } from 'rxjs/operators';
import { Title } from '@angular/platform-browser';
import { BreadcrumbService, Breadcrumb } from 'angular-crumbs';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from './core/services/theme/theme.service';
import staticThemeData from '../assets/static/theme-config.json';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  @ViewChild(MatSidenav)
  sidenav!: MatSidenav;

  constructor(
    private observer: BreakpointObserver,
    private titleService: Title,
    private breadcrumbService: BreadcrumbService,
    private themeService: ThemeService
  ) {}

  ngOnInit(): void {
    // Simulação da chamada da API ao Banco de Dados (quando a escola logar)
    this.aplicarTemaDaEscola(staticThemeData);

    /* this.breadcrumbService.breadcrumbChanged.subscribe( crumbs => {
      this.titleService.setTitle(this.createTitle(crumbs));
    }) */
  }

  // Método que será chamado após o login com os dados da BD
  private aplicarTemaDaEscola(dadosDaEscola: any) {
    if(dadosDaEscola.activeTheme === 'custom') {
      this.themeService.setCustomTheme(dadosDaEscola.properties);
    } else {
      this.themeService.setTheme(dadosDaEscola.activeTheme);
    }
  }

  ngAfterViewInit() {
    this.observer
      .observe(['(max-width: 800px)'])
      .pipe(delay(1))
      .subscribe((res) => {
        if (res.matches) {
         /*  this.sidenav.mode = 'over';
          this.sidenav.close(); */
        } else {
         /*  this.sidenav.mode = 'side';
          this.sidenav.open(); */
        }
      });
  }

  title = 'Gescola';
  sideBarOpen = true;

  isThemePanelOpen = false;

  sideBarToggler() {
    this.sideBarOpen = !this.sideBarOpen;
  }

  toggleThemePanel() {
    this.isThemePanelOpen = !this.isThemePanelOpen;
  }

  testTheme(themeName: string) {
    this.themeService.setTheme(themeName);
  }

  testCustomTheme(color: string) {
    if (color === 'purple') {
      this.themeService.setCustomTheme({
        '--color-primary': '#8b5cf6',
        '--color-primary-hover': '#7c3aed',
        '--color-background': '#f5f3ff',
        '--color-surface': '#ffffff',
        '--color-text-main': '#2e1065',
        '--color-text-muted': '#5b21b6',
        '--color-border': '#ddd6fe'
      });
    } else if (color === 'red') {
      this.themeService.setCustomTheme({
        '--color-primary': '#ef4444',
        '--color-primary-hover': '#dc2626',
        '--color-background': '#fef2f2',
        '--color-surface': '#ffffff',
        '--color-text-main': '#7f1d1d',
        '--color-text-muted': '#b91c1c',
        '--color-border': '#fecaca'
      });
    } else if (color === 'orange') {
      this.themeService.setCustomTheme({
         '--color-primary': '#f97316',
        '--color-primary-hover': '#ea580c',
        '--color-background': '#fff7ed',
        '--color-surface': '#ffffff',
        '--color-text-main': '#7c2d12',
        '--color-text-muted': '#c2410c',
        '--color-border': '#ffedd5'
      });
    } else if (color === 'blue') {
      this.themeService.setCustomTheme({
        '--color-primary': '#3b82f6',
        '--color-primary-hover': '#2563eb',
        '--color-background': '#eff6ff',
        '--color-surface': '#ffffff',
        '--color-text-main': '#1e3a8a',
        '--color-text-muted': '#1d4ed8',
        '--color-border': '#bfdbfe'
      });
    }
  }

  /* private createTitle(routesCollection: Breadcrumb[]) {
    const title = 'Angular Demo';
    const titles = routesCollection.filter((route) => route.displayName);

    if (!titles.length) { return title; }

    const routeTitle = this.titlesToString(titles);
    return `${routeTitle} ${title}`;
}

private titlesToString(titles) {
    return titles.reduce((prev, curr) => {
        return `${curr.displayName} - ${prev}`;
    }, '');
}

  getAnimationData(outlet: RouterOutlet) {
    return outlet && outlet.activatedRouteData && outlet.activatedRouteData['animation'];
  } */
}
