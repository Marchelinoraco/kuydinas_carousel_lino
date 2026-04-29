const fs = require('fs');
const path = require('path');

const rootDir = '/Users/marchelinoraco/Documents/2026/kuydinas_carousel';
const docsDir = path.join(rootDir, 'docs');
const builderDir = path.join(rootDir, 'builder');
const indexFile = path.join(rootDir, 'index.html');

const doc1 = fs.readFileSync(path.join(docsDir, 'kuydinas_30_hari_konten_carousel.md'), 'utf8');
const doc2 = fs.readFileSync(path.join(docsDir, 'kuydinas_30_topik_tambahan.md'), 'utf8');

const allDocs = doc1 + '\n' + doc2;
const regex = /## Topik (\d+):\s*(.*)/g;

let topics = [];
let match;
while ((match = regex.exec(allDocs)) !== null) {
    topics.push({
        id: parseInt(match[1]),
        title: match[2].trim()
    });
}

// We need topics 6 to 60. Topic 1-5 might be skipped because builder1-5 already exist.
// Let's create builders for id 6 to 60.
for (let id = 6; id <= 60; id++) {
    const topic = topics.find(t => t.id === id);
    let title = topic ? topic.title : `Topik ${id}`;

    let templateName = 'builder2.html'; // Default TWK
    let icon = 'fa-flag';
    if (title.includes('TIU')) {
        templateName = 'builder3.html';
        icon = 'fa-calculator';
    } else if (title.includes('TKP')) {
        templateName = 'builder4.html';
        icon = 'fa-users-viewfinder';
    } else if (title.includes('Dokumen') || title.includes('Jadwal')) {
        templateName = 'builder5.html';
        icon = 'fa-file-signature';
    }

    const templatePath = path.join(builderDir, templateName);
    if (!fs.existsSync(templatePath)) continue;

    let content = fs.readFileSync(templatePath, 'utf8');

    // Replace Title
    content = content.replace(/<title>.*?<\/title>/, `<title>Kuy Dinas Carousel Builder - ${title}</title>`);
    
    // Replace the main header text (best effort)
    // In builder2 it's <h2 class="text-huge text-slate-900 mb-8" contenteditable="false">TWK BUKAN TENTANG HAFALAN! 🇮🇩</h2>
    // Let's use regex to replace it
    content = content.replace(/(<h2[^>]*class="text-huge[^>]*>)(.*?)(<\/h2>)/g, `$1${title}$3`);

    // Replace the small subtitle if exists: "Kuy Dinas x TWK"
    let sub = "TWK";
    if (title.includes('TIU')) sub = "TIU";
    if (title.includes('TKP')) sub = "TKP";
    content = content.replace(/(Kuy Dinas x )[A-Z]+/g, `$1${sub}`);

    fs.writeFileSync(path.join(builderDir, `builder${id}.html`), content);
}

// Now update index.html
let indexContent = fs.readFileSync(indexFile, 'utf8');

// The sidebar list starts after <!-- Sidebar --> and ends before <!-- Main Content -->
// Let's reconstruct the buttons part.
let buttonsHtml = `
            <div class="text-xs font-bold text-slate-400 mb-4 mt-2 px-2 tracking-widest uppercase">Pilih Template</div>
            
            <button onclick="loadBuilder('builder/builder1.html', this)" class="sidebar-item w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-left text-sm font-semibold text-slate-600 group">
                <div class="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-white group-[.active]:bg-white/20 flex items-center justify-center shrink-0 transition">
                    <i class="fa-solid fa-pen-nib text-center text-sm"></i>
                </div>
                <span class="truncate">Main Editor</span>
            </button>

            <button onclick="loadBuilder('builder/builder2.html', this)" class="sidebar-item active w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-left text-sm font-semibold text-slate-600 group">
                <div class="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-white group-[.active]:bg-white/20 flex items-center justify-center shrink-0 transition">
                    <i class="fa-solid fa-flag text-center text-sm"></i>
                </div>
                <span class="truncate">TWK Edition</span>
            </button>

            <button onclick="loadBuilder('builder/builder3.html', this)" class="sidebar-item w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-left text-sm font-semibold text-slate-600 group">
                <div class="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-white group-[.active]:bg-white/20 flex items-center justify-center shrink-0 transition">
                    <i class="fa-solid fa-calculator text-center text-sm"></i>
                </div>
                <span class="truncate">TIU Edition</span>
            </button>

            <button onclick="loadBuilder('builder/builder4.html', this)" class="sidebar-item w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-left text-sm font-semibold text-slate-600 group">
                <div class="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-white group-[.active]:bg-white/20 flex items-center justify-center shrink-0 transition">
                    <i class="fa-solid fa-users-viewfinder text-center text-sm"></i>
                </div>
                <span class="truncate">TKP Edition</span>
            </button>

            <button onclick="loadBuilder('builder/builder5.html', this)" class="sidebar-item w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-left text-sm font-semibold text-slate-600 group">
                <div class="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-white group-[.active]:bg-white/20 flex items-center justify-center shrink-0 transition">
                    <i class="fa-solid fa-file-signature text-center text-sm"></i>
                </div>
                <span class="truncate">Syarat Dokumen</span>
            </button>
`;

for (let id = 6; id <= 60; id++) {
    const topic = topics.find(t => t.id === id);
    let title = topic ? topic.title : `Topik ${id}`;
    let icon = 'fa-file-lines';
    if (title.includes('TIU')) icon = 'fa-calculator';
    else if (title.includes('TKP')) icon = 'fa-users-viewfinder';
    else if (title.includes('TWK')) icon = 'fa-flag';

    buttonsHtml += `
            <button onclick="loadBuilder('builder/builder${id}.html', this)" class="sidebar-item w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-left text-sm font-semibold text-slate-600 group" title="${title}">
                <div class="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-white group-[.active]:bg-white/20 flex items-center justify-center shrink-0 transition">
                    <i class="fa-solid ${icon} text-center text-sm"></i>
                </div>
                <span class="truncate text-xs">${title}</span>
            </button>
    `;
}

// Replace the inner part of <div class="flex-1 overflow-y-auto p-4 space-y-2">
const startMarker = '<div class="flex-1 overflow-y-auto p-4 space-y-2">';
const endMarker = '<div class="p-4 border-t border-gray-100">';

const startIndex = indexContent.indexOf(startMarker) + startMarker.length;
const endIndex = indexContent.indexOf(endMarker);

if (startIndex > startMarker.length - 1 && endIndex !== -1) {
    indexContent = indexContent.slice(0, startIndex) + buttonsHtml + indexContent.slice(endIndex);
}

// Also update the initial iframe src to builder/builder2.html
indexContent = indexContent.replace(/src="builder2\.html"/, 'src="builder/builder2.html"');

fs.writeFileSync(indexFile, indexContent);
console.log('Successfully generated 60 builders and updated index.html');
