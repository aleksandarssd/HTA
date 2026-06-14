const fs = require('fs');
const path = require('path');
const dir = './src/components';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace motion tags
  content = content.replace(/<motion\.([a-zA-Z0-9]+)/g, '<$1');
  content = content.replace(/<\/motion\.([a-zA-Z0-9]+)>/g, '</$1>');

  // Remove framer-motion imports entirely
  content = content.replace(/import\s+.*?\s+from\s+['"]framer-motion['"];?\n?/g, '');

  // We also need to remove motion props.
  const propsToRemove = ['initial', 'animate', 'whileInView', 'whileHover', 'whileTap', 'viewport', 'transition', 'exit', 'variants'];
  propsToRemove.forEach(prop => {
    // This matches `prop={{ ... }}` or `prop={something}`
    const regex = new RegExp(`\\s*${prop}=\\{\\{[^}]*\\}\\}`, 'g');
    content = content.replace(regex, '');
    const regex2 = new RegExp(`\\s*${prop}=\\{[^}]*\\}`, 'g');
    content = content.replace(regex2, '');
    // Sometimes it's prop="something"
    const regex3 = new RegExp(`\\s*${prop}=['"][^'"]*['"]`, 'g');
    content = content.replace(regex3, '');
  });

  // Also remove AnimatePresence tags
  content = content.replace(/<AnimatePresence[^>]*>/g, '<>');
  content = content.replace(/<\/AnimatePresence>/g, '</>');

  // "center everything" globally: find text-left and replace with text-center
  content = content.replace(/text-left/g, 'text-center');
  
  // replace justify-start with justify-center, items-start with items-center if they are meant to align text
  content = content.replace(/items-start/g, 'items-center');
  content = content.replace(/justify-start/g, 'justify-center');

  fs.writeFileSync(filePath, content);
  console.log(`Processed ${file}`);
});
