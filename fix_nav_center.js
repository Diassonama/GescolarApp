const fs = require('fs');
let html = fs.readFileSync('src/app/pages/nav/nav.component.html', 'utf8');

html = html.replace(
  '<div class="h-full p-4 md:p-8 animate-fade-in-up">',
  '<div class="h-full p-4 md:p-8 animate-fade-in-up flex flex-col items-center">'
);

fs.writeFileSync('src/app/pages/nav/nav.component.html', html);
