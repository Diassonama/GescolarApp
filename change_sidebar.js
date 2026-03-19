const fs = require('fs');

// READ nav.component.ts and add isCollapsed
let tsContent = fs.readFileSync('src/app/pages/nav/nav.component.ts', 'utf8');
if (!tsContent.includes('isCollapsed = false;')) {
    tsContent = tsContent.replace('export class NavComponent extends BasePage implements OnInit {', 'export class NavComponent extends BasePage implements OnInit {\n  isCollapsed = false;\n');
    tsContent = tsContent.replace('toggleSidebar() {', ''); // Ensure no dup
    tsContent = tsContent.replace(/ngAfterViewInit\(\) {/g, `
  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
  }

  ngAfterViewInit() {`);
    fs.writeFileSync('src/app/pages/nav/nav.component.ts', tsContent);
}

// READ nav.component.html and adjust it to just hide text and reduce width instead of closing
let htmlContent = fs.readFileSync('src/app/pages/nav/nav.component.html', 'utf8');

// Change sidenav toggle call
htmlContent = htmlContent.replace('(click)="sidenav.toggle()"', '(click)="toggleSidebar()"');

// Make side nav dynamic width
htmlContent = htmlContent.replace(
    /class="w-64 bg-slate-900 !rounded-none/g, 
    '[ngClass]="isCollapsed ? \'w-20\' : \'w-64\'" class="bg-slate-900 !rounded-none'
);

// Menu Principal text
htmlContent = htmlContent.replace(
    /> Menu Principal\n\s*<\/div>/g, 
    '><span *ngIf="!isCollapsed">Menu Principal</span>\n        </div>'
);

// user routes texts (the span inside the button)
htmlContent = htmlContent.replace(
    /<span class="font-medium font-sans text-sm">{{route\.Menus\.Nome}}<\/span>/g,
    '<span *ngIf="!isCollapsed" class="font-medium font-sans text-sm">{{route.Menus.Nome}}</span>'
);

// Financeiro & Relatórios title
htmlContent = htmlContent.replace(
    /<div class="mt-4 mb-2 px-4 text-xs font-semibold text-gray-400 uppercase tracking-widest">Financeiro & Relatórios<\/div>/g,
    '<div *ngIf="!isCollapsed" class="mt-4 mb-2 px-4 text-xs font-semibold text-gray-400 uppercase tracking-widest whitespace-nowrap">Financeiro & Relatórios</div>'
);

// Relatórios text inside trigger button
htmlContent = htmlContent.replace(
    /<span class="font-medium text-sm flex-1 text-left">Relatórios<\/span>/g,
    '<span *ngIf="!isCollapsed" class="font-medium text-sm flex-1 text-left">Relatórios</span>'
);

// Chevron right icons - hide them if collapsed
htmlContent = htmlContent.replace(
    /<mat-icon class="text-gray-400 text-sm">chevron_right<\/mat-icon>/g,
    '<mat-icon *ngIf="!isCollapsed" class="text-gray-400 text-sm">chevron_right</mat-icon>'
);

// Acadêmico title
htmlContent = htmlContent.replace(
    /<div class="mt-4 mb-2 px-4 text-xs font-semibold text-gray-400 uppercase tracking-widest">Acadêmico<\/div>/g,
    '<div *ngIf="!isCollapsed" class="mt-4 mb-2 px-4 text-xs font-semibold text-gray-400 uppercase tracking-widest">Acadêmico</div>'
);

// Boletim de notas
htmlContent = htmlContent.replace(
    /<span class="font-medium text-sm flex-1 text-left">Boletim de notas\s*<\/span>/g,
    '<span *ngIf="!isCollapsed" class="font-medium text-sm flex-1 text-left whitespace-nowrap">Boletim de notas</span>'
);

// Pautas text
htmlContent = htmlContent.replace(
    /<span class="font-medium text-sm flex-1 text-left">Pautas<\/span>/g,
    '<span *ngIf="!isCollapsed" class="font-medium text-sm flex-1 text-left">Pautas</span>'
);

// Pautas sem notas
htmlContent = htmlContent.replace(
    /<span class="font-medium text-sm flex-1 text-left">Pautas sem notas\s*<\/span>/g,
    '<span *ngIf="!isCollapsed" class="font-medium text-sm flex-1 text-left whitespace-nowrap">Pautas sem notas</span>'
);

// Geral title
htmlContent = htmlContent.replace(
    /<div class="px-4 text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Geral<\/div>/g,
    '<div *ngIf="!isCollapsed" class="px-4 text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Geral</div>'
);

// Pautas (Gerais)
htmlContent = htmlContent.replace(
    /<span class="font-medium text-sm flex-1 text-left">Pautas \(Gerais\)\s*<\/span>/g,
    '<span *ngIf="!isCollapsed" class="font-medium text-sm flex-1 text-left whitespace-nowrap">Pautas (Gerais)</span>'
);

// expand_more icon
htmlContent = htmlContent.replace(
    /<mat-icon class="text-gray-400 text-sm transform transition-transform duration-200 group-hover:translate-y-1">expand_more<\/mat-icon>/g,
    '<mat-icon *ngIf="!isCollapsed" class="text-gray-400 text-sm transform transition-transform duration-200 group-hover:translate-y-1">expand_more</mat-icon>'
);

// change the menu-item width dynamically to avoid breaking the padding (w-[calc(100%-1rem)]) -> conditional
htmlContent = htmlContent.replace(
    /class="w-\[calc\(100%-1rem\)\]/g,
    '[ngClass]="isCollapsed ? \'w-full justify-center px-0\' : \'w-[calc(100%-1rem)] px-4\'" class="'
);

// In collapse button remove px-4 from static classes since we made it dynamic
htmlContent = htmlContent.replace(/class="(.*?) px-4/g, 'class="$1');


fs.writeFileSync('src/app/pages/nav/nav.component.html', htmlContent);

console.log('Update finished');
