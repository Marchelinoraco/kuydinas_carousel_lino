const fs = require('fs');

const indexFile = '/Users/marchelinoraco/Documents/2026/kuydinas_carousel/index.html';
let content = fs.readFileSync(indexFile, 'utf8');

// We want to replace the span contents inside the buttons with "Builder X"
// The buttons have onclick="loadBuilder('builder/builderX.html', this)"
// Let's use a regex with a replacement function

content = content.replace(/<button onclick="loadBuilder\('builder\/builder(\d+)\.html', this\)"[^>]*>([\s\S]*?)<\/button>/g, (match, p1, p2) => {
    // inside p2, there's a <span ...>...</span> that contains the text
    let newInner = p2.replace(/<span class="truncate[^>]*>.*?<\/span>/, `<span class="truncate">Builder ${p1}</span>`);
    // Also remove title="..." from the button tag to be clean
    let newButton = match.replace(/ title="[^"]*"/, '');
    newButton = newButton.replace(p2, newInner);
    return newButton;
});

fs.writeFileSync(indexFile, content);
console.log('Sidebar updated');
