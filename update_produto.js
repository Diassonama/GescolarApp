const fs = require('fs');

const data = fs.readFileSync('src/app/components/produtos/produto-gridview/produto-gridview.component.html', 'utf8');

// Find all start and end tags for tables
const tableStartRegex = /<table class="content-table"/g;
const tableEndRegex = /<\/table>/g;

let matches = [];
let match;
while ((match = tableStartRegex.exec(data)) !== null) {
  matches.push({ start: match.index });
}

let endMatches = [];
while ((match = tableEndRegex.exec(data)) !== null) {
  endMatches.push({ end: match.index + '</table>'.length });
}

if (matches.length >= 2 && endMatches.length >= 2) {
  const secondTableStart = matches[1].start;
  const secondTableEnd = endMatches[1].end;
  
  const newData = data.slice(0, secondTableStart) + data.slice(secondTableEnd);
  fs.writeFileSync('src/app/components/produtos/produto-gridview/produto-gridview.component.html', newData);
  console.log('Second table removed in produto-gridview');
} else {
  console.log('Could not find two tables in produto-gridview');
}
