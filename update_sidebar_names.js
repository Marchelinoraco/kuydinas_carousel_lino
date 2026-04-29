const fs = require('fs');
const path = require('path');

const rootDir = '/Users/marchelinoraco/Documents/2026/kuydinas_carousel';
const docsDir = path.join(rootDir, 'docs');
const indexFile = path.join(rootDir, 'index.html');

const doc1 = fs.readFileSync(path.join(docsDir, 'kuydinas_30_hari_konten_carousel.md'), 'utf8');
const doc2 = fs.readFileSync(path.join(docsDir, 'kuydinas_30_topik_tambahan.md'), 'utf8');

const allDocs = doc1 + '\n' + doc2;
const regex = /## Topik (\d+):\s*(.*)/g;

let topics = {};
let match;
while ((match = regex.exec(allDocs)) !== null) {
    topics[match[1]] = match[2].trim();
}

let content = fs.readFileSync(indexFile, 'utf8');

content = content.replace(/<button onclick="loadBuilder\('builder\/builder(\d+)\.html', this\)"[^>]*>([\s\S]*?)<\/button>/g, (match, p1, p2) => {
    let topicName = topics[p1] || `Template ${p1}`;
    
    // In index.html, the span might be <span class="truncate"> or <span class="truncate text-xs">
    let newInner = p2.replace(/<span class="truncate[^>]*>.*?<\/span>/, `<span class="truncate text-xs">Builder ${p1}: ${topicName}</span>`);
    
    // Remove old title attribute if it exists
    let newButton = match.replace(/ title="[^"]*"/, '');
    
    // Add new title attribute
    newButton = newButton.replace('<button ', `<button title="Builder ${p1}: ${topicName}" `);
    
    // Replace the inner HTML
    newButton = newButton.replace(p2, newInner);
    
    return newButton;
});

fs.writeFileSync(indexFile, content);
console.log('Sidebar names updated with topic titles successfully!');
