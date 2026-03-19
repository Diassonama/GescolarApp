const fs = require('fs');
let html = fs.readFileSync('src/app/pages/nav/nav.component.html', 'utf8');

const regexBtn = /<button \[ngClass\]="isCollapsed \? 'w-full justify-center px-0' : 'w-\[calc\(100%-1rem\)\] px-4'" class="flex items-center py-2 border-l-4 border-transparent text-sm hover:border-slate-500 hover:bg-slate-800 m-0 text-gray-300 rounded-none rounded-r-lg hover:text-white transition-all duration-200 group" data-toggle="collapse" data-target="#collapseRelatorios" aria-expanded="false">/;

html = html.replace(regexBtn, `<button (click)="isRelatoriosOpen = !isRelatoriosOpen" [ngClass]="isCollapsed ? 'w-full justify-center px-0' : 'w-[calc(100%-1rem)] px-4'" class="flex items-center py-2 border-l-4 border-transparent text-sm hover:border-slate-500 hover:bg-slate-800 m-0 text-gray-300 rounded-none rounded-r-lg hover:text-white transition-all duration-200 group">`);

const regexDiv = /<div id="collapseRelatorios" class="collapse mt-1 space-y-1 pl-4 mb-4" aria-labelledby="headingRelatorios" data-parent="#accordionExample">/;

html = html.replace(regexDiv, `<div *ngIf="isRelatoriosOpen && !isCollapsed" class="mt-1 space-y-1 pl-4 mb-4 transform origin-top transition-all duration-300 animate-fade-in-up">`);

// Replace the icon to animate when toggled
html = html.replace(
  '<mat-icon *ngIf="!isCollapsed" class="text-gray-400 text-sm transform transition-transform duration-200 group-hover:translate-y-1">expand_more</mat-icon>',
  '<mat-icon *ngIf="!isCollapsed" class="text-gray-400 text-sm transform transition-transform duration-200" [ngClass]="isRelatoriosOpen ? \'rotate-180\' : \'\'">expand_more</mat-icon>'
);

fs.writeFileSync('src/app/pages/nav/nav.component.html', html);
