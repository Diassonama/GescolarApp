const fs = require('fs');
let html = fs.readFileSync('src/app/pages/nav/nav.component.html', 'utf8');

html = html.replace(
  '<mat-sidenav-content class="bg-indigo-50/30 flex-1 overflow-x-hidden min-h-screen">',
  '<mat-sidenav-content class="bg-indigo-50/30 flex-1 overflow-x-hidden min-h-screen transition-all duration-300 ease-in-out">'
);

fs.writeFileSync('src/app/pages/nav/nav.component.html', html);
