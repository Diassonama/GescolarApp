const fs = require('fs');
const filepath = 'src/app/pages/nav/nav.component.html';
let data = fs.readFileSync(filepath, 'utf8');

// Replace class to ensure routerLinkActive stands out if needed
data = data.replace('routerLink="{{route.Menus.Path}}"', 'routerLink="{{route.Menus.Path}}" routerLinkActive="!border-blue-500 !bg-slate-700 !text-white"');

fs.writeFileSync(filepath, data);
