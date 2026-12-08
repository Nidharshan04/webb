const fs = require('fs');
const path = require('path');

// 1. UPDATE script.js
let js = fs.readFileSync('script.js', 'utf8');

js = js.replace(
  /this\.colorType\s*=\s*Math\.random\(\)\s*>\s*0\.45\s*\?\s*'indigo'\s*:\s*'cyan';/g,
  "const rand = Math.random();\n        this.colorType = rand < 0.45 ? 'cyan' : (rand < 0.8 ? 'magenta' : 'gold');"
);

js = js.replace(
  /const fillStyle = this\.colorType === 'indigo' \? '#818CF8' : '#22D3EE';\s*const strokeStyle = this\.colorType === 'indigo' \? '#6366F1' : '#06B6D4';/g,
  `let fillStyle = '#00D2FF';
        let strokeStyle = '#00B4D8';
        if (this.colorType === 'magenta') {
          fillStyle = '#FF4D9E';
          strokeStyle = '#FF2A85';
        } else if (this.colorType === 'gold') {
          fillStyle = '#FBBF24';
          strokeStyle = '#E5A93B';
        }`
);

js = js.replace(/ctx\.strokeStyle\s*=\s*'#6366F1';/g, "ctx.strokeStyle = '#00D2FF';");

fs.writeFileSync('script.js', js, 'utf8');
console.log('script.js updated with logo particle colors!');

// 2. UPDATE HTML FILES (index, services, case-studies, about, contact)
const htmlFiles = ['index.html', 'services.html', 'case-studies.html', 'about.html', 'contact.html'];

htmlFiles.forEach(file => {
  if (!fs.existsSync(file)) return;
  let html = fs.readFileSync(file, 'utf8');

  // Replace favicon with logo.png
  html = html.replace(
    /<link rel="icon" type="image\/svg\+xml"[^>]+>/g,
    '<link rel="icon" type="image/png" href="logo.png">'
  );

  // Replace SVG logo glyph in navbar & footer with logo.png
  const svgLogoRegex = /<div class="logo-icon-wrapper">[\s\S]*?<\/svg>\s*<\/div>/g;
  html = html.replace(svgLogoRegex, '<img src="logo.png" alt="Webbird Groups Logo" class="brand-logo-img">');

  fs.writeFileSync(file, html, 'utf8');
  console.log(file + ' updated successfully with real logo!');
});

console.log('ALL BRANDING & LOGO UPDATES COMPLETED SUCCESSFULLY!');
