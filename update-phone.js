const fs = require('fs');
const files = fs.readdirSync('./src/components').filter(f => f.endsWith('.tsx'));
files.forEach(file => {
  const path = './src/components/' + file;
  let content = fs.readFileSync(path, 'utf8');
  
  // Replace WhatsApp links
  content = content.replace(/21699400400/g, '21642580002');
  
  // Replace formatted display numbers
  content = content.replace(/\+216\s*99\s*400\s*400/g, '+216 42 580 002');

  fs.writeFileSync(path, content);
});
