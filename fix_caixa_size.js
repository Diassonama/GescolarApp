const fs = require('fs');

let html = fs.readFileSync('src/app/components/caixa/caixa.component.html', 'utf8');

// Header
html = html.replace(
  /<h4 class="text-white font-black text-3xl m-0">/g, 
  '<h4 class="text-white font-black text-4xl lg:text-5xl tracking-tighter drop-shadow-md m-0">'
);

// Dashboard main 4 metrics
html = html.replace(
  /class="text-3xl lg:text-4xl font-black text-gray-800 m-0 tracking-tight"/g, 
  'class="text-4xl lg:text-5xl font-black text-gray-900 m-0 tracking-tighter drop-shadow-sm"'
);

// Dashboard small 4 metrics
html = html.replace(
  /class="text-2xl font-black text-gray-700 m-0 tracking-tight"/g, 
  'class="text-3xl lg:text-4xl font-black text-gray-900 m-0 tracking-tighter drop-shadow-sm"'
);

fs.writeFileSync('src/app/components/caixa/caixa.component.html', html);
