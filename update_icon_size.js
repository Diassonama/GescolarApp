const fs = require('fs');
const file = 'src/app/pages/nav/nav.component.html';
let content = fs.readFileSync(file, 'utf8');

// Replace standard sidebar icons text size or add styles
content = content.replace(/class="text-gray-400 group-hover:text-white group-hover:scale-110 transition-transform duration-200 mr-3"/g, 'class="text-gray-400 group-hover:text-white group-hover:scale-110 transition-transform duration-200 mr-3" style="font-size: 26px; width: 26px; height: 26px;"');
content = content.replace(/class="text-gray-400 group-hover:text-white mr-3"/g, 'class="text-gray-400 group-hover:text-white mr-3" style="font-size: 26px; width: 26px; height: 26px;"');
fs.writeFileSync(file, content);
console.log('Done');
