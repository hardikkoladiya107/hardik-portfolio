import fs from 'fs';
import { execSync } from 'child_process';

const files = execSync('find src -name "*.tsx"').toString().split('\n').filter(Boolean);

files.forEach(file => {
  let code = fs.readFileSync(file, 'utf8');
  let changed = false;

  // Fix multiple classNames
  if (code.includes('className="w-full h-full absolute top-0 left-0" className="')) {
    code = code.replace(/className="w-full h-full absolute top-0 left-0" className="/g, 'className="w-full h-full absolute top-0 left-0 ');
    changed = true;
  }
  
  if (code.includes('className="w-full h-full absolute top-0 left-0" className={')) {
    code = code.replace(/className="w-full h-full absolute top-0 left-0" className={([^}]+)}/g, 'className={`w-full h-full absolute top-0 left-0 ${$1}`}');
    changed = true;
  }

  // Next.js Image fill replacement can sometimes just add the class next to nothing if there was no className... handled already
  
  // Fix newsletter-signup.tsx unused
  if (file.includes('newsletter-signup.tsx')) {
      code = code.replace(/import { Button } from "@\/components\/ui\/button"\r?\nimport { Input } from "@\/components\/ui\/input"\r?\n/, '');
      changed = true;
  }
  
  // Fix theme-provider.tsx unused React
  if (file.includes('theme-provider.tsx')) {
      code = code.replace(/import \* as React from "react"\r?\n/, '');
      changed = true;
      // also if `...props` has `React.ComponentProps`
      code = code.replace(/React\.ComponentProps/g, 'import("react").ComponentProps');
  }

  if (changed) {
    fs.writeFileSync(file, code);
    console.log(`Updated ${file}`);
  }
});
