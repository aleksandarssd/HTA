const fs = require('fs');
const files = fs.readdirSync('./src/components').filter(f => f.endsWith('.tsx'));
files.forEach(file => {
  const path = './src/components/' + file;
  let content = fs.readFileSync(path, 'utf8');
  
  // Also check for mx-auto
  content = content.replace(/<p\s+className="([^"]*?mx-auto[^"]*?)"/g, (match, p1) => {
    if (!p1.includes('text-center')) {
      return `<p className="${p1} text-center"`;
    }
    return match;
  });

  fs.writeFileSync(path, content);
});
