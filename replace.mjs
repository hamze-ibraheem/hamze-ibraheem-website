import fs from 'fs';
import path from 'path';

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else { 
            results.push(file);
        }
    });
    return results;
}

const files = walk('src').filter(f => f.endsWith('.tsx'));

const replacements = [
  { from: /bg-\[\#0a0a0a\]/g, to: 'bg-bg-app' },
  { from: /bg-\[\#111\]/g, to: 'bg-bg-card' },
  { from: /bg-\[\#151515\]/g, to: 'bg-bg-card-hover' },
  { from: /border-white\/5/g, to: 'border-border-app' },
  { from: /border-white\/10/g, to: 'border-border-hover' },
  { from: /bg-\[\#050505\]/g, to: 'bg-bg-main' },
  { from: /text-slate-100/g, to: 'text-text-main' },
  { from: /text-white/g, to: 'text-text-strong' },
  { from: /text-slate-400/g, to: 'text-text-muted' },
  { from: /text-slate-300/g, to: 'text-text-secondary' },
];

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let changed = false;
    replacements.forEach(r => {
        if (content.match(r.from)) {
            content = content.replace(r.from, r.to);
            changed = true;
        }
    });
    if (changed) {
        fs.writeFileSync(file, content);
        console.log('Updated ' + file);
    }
});
