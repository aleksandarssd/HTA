const fs = require('fs');
const files = [
  'WhyChooseUs',
  'HowItWorks',
  'Testimonials',
  'TunisiaMap',
  'FAQ',
  'Contact',
  'Services',
  'Destinations',
  'Hero'
];
files.forEach(name => {
  const path = './src/components/' + name + '.tsx';
  if (!fs.existsSync(path)) return;
  let content = fs.readFileSync(path, 'utf8');

  // Center sections
  if (!content.includes('min-h-screen flex items-center justify-center')) {
    content = content.replace(/className=\"section-padding([^"]*)\"/g, 'className=\"section-padding$1 min-h-screen flex items-center justify-center w-full\"');
  }
  
  // Make sure the inner container takes full width when flexed
  content = content.replace(/className=\"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8\"/g, 'className=\"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full\"');

  // Increase spacing globally
  content = content.replace(/mb-4/g, 'mb-8');
  content = content.replace(/mb-5/g, 'mb-8');
  content = content.replace(/mb-6/g, 'mb-10');
  content = content.replace(/mb-16/g, 'mb-20');
  content = content.replace(/leading-relaxed/g, 'leading-loose');
  content = content.replace(/gap-4/g, 'gap-8');
  content = content.replace(/gap-6/g, 'gap-10');

  fs.writeFileSync(path, content);
});
