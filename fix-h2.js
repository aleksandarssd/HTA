const fs = require('fs');
const files = fs.readdirSync('./src/components').filter(f => f.endsWith('.tsx'));
files.forEach(file => {
  const path = './src/components/' + file;
  let content = fs.readFileSync(path, 'utf8');
  
  content = content.replace(/<h2\s+className="([^"]*?font-display[^"]*?)"/g, (match, p1) => {
    if (!p1.includes('text-center')) {
      return `<h2 className="${p1} text-center"`;
    }
    return match;
  });

  fs.writeFileSync(path, content);
});
