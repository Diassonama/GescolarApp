const fs = require('fs');
const filepath = 'src/app/pages/nav/nav.component.html';
let data = fs.readFileSync(filepath, 'utf8');

// 1. Toolbar modifications: decrease height, remove flex-col
data = data.replace(
  '<div class="flex flex-col md:flex-row items-center justify-between py-2 px-4\n bg-white shadow-md border-b border-gray-200 sticky top-0 z-50 nav">',
  '<div class="flex items-center justify-between h-14 px-4 bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50 nav">'
);
// In case the line splits differently:
data = data.replace(
  /<div class="flex flex-col md:flex-row items-center justify-between py-2 px-4[ \n]*bg-white shadow-md border-b border-gray-200 sticky top-0 z-50 nav">/g,
  '<div class="flex items-center justify-between h-14 px-4 bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50 nav">'
);

data = data.replace(
  '<div class="flex items-center space-x-4 mb-4 md:mb-0">',
  '<div class="flex items-center space-x-4">'
);

// 2. Sidebar background color to match a dark theme, and remove rounded container corners if any
data = data.replace('class="w-72 bg-gray-900 shadow-xl border-r border-gray-800 flex flex-col h-full transition-all duration-300"', 'class="w-64 bg-slate-900 !rounded-none shadow-xl border-r border-slate-800 flex flex-col h-full transition-all duration-300"');
data = data.replace('class="p-6 border-b border-gray-100 flex items-center justify-center \nbg-gray-900 border-gray-800"', 'class="p-6 border-b border-gray-100 flex items-center justify-center bg-slate-900 border-slate-800 !rounded-none"');

// 3. Remove rounded-xl from buttons, apply active state classes if not exist or match image (square on left, round on right)
data = data.replace(/rounded-xl/g, 'rounded-none rounded-r-lg');
// In buttons with w-full, remove padding left perhaps or add border-l-4
data = data.replace(/class="w-full flex items-center px-4 py-3/g, 'class="w-[calc(100%-1rem)] flex items-center px-4 py-2 border-l-4 border-transparent text-sm hover:border-slate-500 hover:bg-slate-800 m-0');

fs.writeFileSync(filepath, data);
