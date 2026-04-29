/* ============================================
   KUY DINAS CAROUSEL EDITOR — Core Logic
   ============================================ */

const EditorApp = {
    slides: [],
    currentIndex: 0,
    exportSelection: [],

    // Template HTML untuk render preview (base Instagram Post Frame)
    renderSlideHTML(contentHtml) {
        return `
        <div class="slide-canvas flex items-center justify-center h-full w-full bg-gray-100 p-0" style="aspect-ratio: 1/1;">
            <div class="bg-white border border-gray-200 shadow-sm w-full h-full max-w-[400px] overflow-hidden flex flex-col relative" style="transform-origin: top left; max-height: 100%;">
                <!-- Post Header -->
                <div class="flex items-center justify-between p-3 border-b border-gray-100 shrink-0 bg-white z-10">
                    <div class="flex items-center space-x-3">
                        <div class="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs">
                            CPNS
                        </div>
                        <div>
                            <p class="text-sm font-semibold text-gray-900 leading-none">info.cpns_id</p>
                            <p class="text-[10px] text-gray-500 mt-0.5">Badan Kepegawaian Negara</p>
                        </div>
                    </div>
                    <i class="fa-solid fa-ellipsis text-gray-600"></i>
                </div>

                <!-- Slide Content -->
                <div class="relative overflow-hidden flex-1 bg-gray-100">
                    ${contentHtml}
                </div>

                <!-- Engagement Bar -->
                <div class="p-3 bg-white shrink-0 z-10">
                    <div class="flex items-center justify-between text-xl text-gray-800">
                        <div class="flex space-x-4">
                            <i class="fa-regular fa-heart"></i>
                            <i class="fa-regular fa-comment"></i>
                            <i class="fa-regular fa-paper-plane"></i>
                        </div>
                        <div><i class="fa-regular fa-bookmark"></i></div>
                    </div>
                </div>
            </div>
        </div>`;
    },

    // Initial default slides based on carouselcontoh.html
    init() {
        this.loadDefaultSlides();
        this.bindEvents();
        this.renderAll();
    },

    loadDefaultSlides() {
        // Parse the initial structure from carouselcontoh.html equivalents
        this.slides = [
            {
                id: 'slide_' + Date.now() + 1,
                type: 'cover',
                badge: '#PejuangNIP',
                icon: 'fa-book-open',
                title: 'Membongkar Rahasia<br><span class="text-yellow-300">SKD CPNS!</span>',
                subtitle: 'Apa aja sih yang diuji? Gimana biar lolos? Geser buat cari tahu! 👉',
                bgClass: 'bg-gradient-to-br from-blue-600 to-indigo-900',
                textColor: 'text-white'
            },
            {
                id: 'slide_' + Date.now() + 2,
                type: 'info',
                badge: '2/8',
                icon: 'fa-laptop-code',
                title: 'Apa itu SKD?',
                desc: '<b>Seleksi Kompetensi Dasar (SKD)</b> adalah ujian tahap pertama buat kamu yang udah lolos seleksi administrasi.',
                boxHtml: `<div class="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <p class="text-sm text-blue-800">
                        <i class="fa-solid fa-bolt mr-2"></i>SKD menggunakan sistem <b>CAT (Computer Assisted Test)</b>. Artinya, kamu ujian di komputer dan nilaimu langsung keluar secara <i>real-time</i> selesai ujian!
                    </p>
                </div>`,
                bgClass: 'bg-white',
                textColor: 'text-gray-800'
            },
            {
                id: 'slide_' + Date.now() + 3,
                type: 'cta',
                badge: '8/8',
                icon: 'fa-rocket',
                title: 'Siap Jadi ASN Tahun Ini?',
                subtitle: 'Mulai cicil belajar dari sekarang. Perbanyak tryout biar terbiasa dengan manajemen waktu!',
                bgClass: 'bg-gradient-to-br from-indigo-900 to-blue-800',
                textColor: 'text-white'
            }
        ];
    },

    // Generate HTML string for specific slide content (inside the instagram frame)
    generateSlideContentHtml(slide, index, total) {
        if (slide.type === 'cover') {
            return `
            <div class="h-full w-full ${slide.bgClass} flex flex-col items-center justify-center text-center p-6 ${slide.textColor} absolute inset-0">
                <span class="absolute top-4 left-4 bg-white/20 text-xs px-2 py-1 rounded-full backdrop-blur-sm">${slide.badge}</span>
                <i class="fa-solid ${slide.icon} text-5xl mb-6 text-yellow-300 drop-shadow-md"></i>
                <h1 class="text-3xl font-bold leading-tight mb-4">${slide.title}</h1>
                <p class="text-sm text-blue-100 font-light">${slide.subtitle}</p>
            </div>`;
        }
        else if (slide.type === 'info') {
            return `
            <div class="h-full w-full ${slide.bgClass} flex flex-col justify-center p-8 border-r border-gray-100 absolute inset-0">
                <div class="absolute top-0 right-0 bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-bl-lg">${index + 1}/${total}</div>
                <i class="fa-solid ${slide.icon} text-4xl text-blue-600 mb-4"></i>
                <h2 class="text-2xl font-bold ${slide.textColor} mb-4">${slide.title}</h2>
                <p class="text-gray-600 text-sm leading-relaxed mb-4">${slide.desc}</p>
                ${slide.boxHtml || ''}
            </div>`;
        }
        else if (slide.type === 'cta') {
            return `
            <div class="h-full w-full ${slide.bgClass} flex flex-col items-center justify-center text-center p-8 ${slide.textColor} absolute inset-0">
                <div class="absolute top-0 right-0 bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-bl-lg backdrop-blur-md">${index + 1}/${total}</div>
                <i class="fa-solid ${slide.icon} text-5xl mb-6 text-yellow-400 animate-bounce"></i>
                <h2 class="text-2xl font-bold mb-4">${slide.title}</h2>
                <p class="text-blue-100 text-sm mb-8 font-light">${slide.subtitle}</p>
                <div class="bg-white/10 w-full p-4 rounded-xl border border-white/20 backdrop-blur-sm">
                    <p class="text-sm font-semibold mb-3">Save post ini biar nggak lupa! 👇</p>
                    <div class="flex justify-center space-x-6 text-2xl text-white">
                        <i class="fa-regular fa-heart"></i>
                        <i class="fa-regular fa-comment"></i>
                        <i class="fa-regular fa-paper-plane"></i>
                        <i class="fa-regular fa-bookmark text-yellow-400 ml-4"></i>
                    </div>
                </div>
            </div>`;
        }
        return `<div>Empty Slide</div>`;
    },

    // Rendering methods
    renderAll() {
        this.renderCanvas();
        this.renderSlideList();
        this.renderEditorForm();
        this.updateNavButtons();
    },

    renderCanvas() {
        const track = document.getElementById('slidesTrack');
        const dots = document.getElementById('canvasDots');
        const counter = document.getElementById('canvasCounter');
        
        if (!track || !dots || !counter) return;

        track.style.width = `${this.slides.length * 100}%`;
        track.style.transform = `translateX(-${(this.currentIndex / this.slides.length) * 100}%)`;

        track.innerHTML = this.slides.map((slide, i) => {
            const content = this.generateSlideContentHtml(slide, i, this.slides.length);
            return `<div class="slide-item" style="width: ${100 / this.slides.length}%">${this.renderSlideHTML(content)}</div>`;
        }).join('');

        dots.innerHTML = this.slides.map((_, i) => 
            `<button class="canvas-dot ${i === this.currentIndex ? 'active' : ''}" data-idx="${i}"></button>`
        ).join('');

        dots.querySelectorAll('.canvas-dot').forEach(dot => {
            dot.addEventListener('click', (e) => this.goToSlide(parseInt(e.target.dataset.idx)));
        });

        counter.textContent = `${this.currentIndex + 1} / ${this.slides.length}`;
    },

    renderSlideList() {
        const list = document.getElementById('slideList');
        if (!list) return;

        list.innerHTML = this.slides.map((slide, i) => `
            <div class="slide-thumb ${i === this.currentIndex ? 'active' : ''}" data-idx="${i}">
                <div class="slide-thumb-num">${i + 1}</div>
                <div class="slide-thumb-label">${slide.type.toUpperCase()}</div>
                ${this.slides.length > 1 ? `<div class="delete-badge" data-del="${i}"><i class="fa-solid fa-times"></i></div>` : ''}
            </div>
        `).join('');

        list.querySelectorAll('.slide-thumb').forEach(el => {
            el.addEventListener('click', (e) => {
                // Ignore if clicked on delete badge
                if (e.target.closest('.delete-badge')) return;
                this.goToSlide(parseInt(el.dataset.idx));
            });
        });

        list.querySelectorAll('.delete-badge').forEach(el => {
            el.addEventListener('click', (e) => {
                e.stopPropagation();
                this.deleteSlide(parseInt(el.dataset.del));
            });
        });
    },

    renderEditorForm() {
        const section = document.getElementById('editorFormSection');
        if (!section) return;

        const slide = this.slides[this.currentIndex];
        if (!slide) {
            section.innerHTML = '<div style="color:var(--text-muted);text-align:center;padding:40px;">Pilih slide untuk edit</div>';
            return;
        }

        let html = `<div class="editor-card">
            <div class="editor-card-title"><i class="fa-solid fa-pen-to-square"></i> Edit Slide ${this.currentIndex + 1} (${slide.type.toUpperCase()})</div>`;

        if (slide.type === 'cover') {
            html += `
                <div class="form-group"><label class="form-label">Badge</label><input class="form-input" id="editBadge" value="${this.esc(slide.badge)}"></div>
                <div class="form-group"><label class="form-label">Ikon (FontAwesome)</label><input class="form-input" id="editIcon" value="${this.esc(slide.icon)}"></div>
                <div class="form-group"><label class="form-label">Judul Utama (Boleh pakai HTML)</label><textarea class="form-textarea" id="editTitle">${this.esc(slide.title)}</textarea></div>
                <div class="form-group"><label class="form-label">Subtitle</label><textarea class="form-textarea" id="editSubtitle">${this.esc(slide.subtitle)}</textarea></div>
            `;
        } else if (slide.type === 'info') {
            html += `
                <div class="form-group"><label class="form-label">Ikon (FontAwesome)</label><input class="form-input" id="editIcon" value="${this.esc(slide.icon)}"></div>
                <div class="form-group"><label class="form-label">Judul</label><input class="form-input" id="editTitle" value="${this.esc(slide.title)}"></div>
                <div class="form-group"><label class="form-label">Deskripsi</label><textarea class="form-textarea" id="editDesc">${this.esc(slide.desc)}</textarea></div>
                <div class="form-group"><label class="form-label">Box HTML (Opsional)</label><textarea class="form-textarea" id="editBox">${this.esc(slide.boxHtml || '')}</textarea></div>
            `;
        } else if (slide.type === 'cta') {
            html += `
                <div class="form-group"><label class="form-label">Ikon (FontAwesome)</label><input class="form-input" id="editIcon" value="${this.esc(slide.icon)}"></div>
                <div class="form-group"><label class="form-label">Judul CTA</label><input class="form-input" id="editTitle" value="${this.esc(slide.title)}"></div>
                <div class="form-group"><label class="form-label">Subtitle</label><textarea class="form-textarea" id="editSubtitle">${this.esc(slide.subtitle)}</textarea></div>
            `;
        }

        // Common Fields (Background/Color)
        html += `
            <div class="form-group" style="margin-top:20px;border-top:1px solid var(--border-color);padding-top:16px;">
                <label class="form-label">Background Class (Tailwind)</label>
                <input class="form-input" id="editBgClass" value="${this.esc(slide.bgClass)}">
            </div>
            <div class="form-group">
                <label class="form-label">Text Color Class (Tailwind)</label>
                <input class="form-input" id="editTextColor" value="${this.esc(slide.textColor)}">
            </div>
        </div>`;

        section.innerHTML = html;
        this.bindEditorEvents(slide);
    },

    bindEditorEvents(slide) {
        const bind = (id, key) => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('input', () => {
                    slide[key] = el.value;
                    this.renderCanvas(); // Live update only canvas
                });
            }
        };

        bind('editBadge', 'badge');
        bind('editIcon', 'icon');
        bind('editTitle', 'title');
        bind('editSubtitle', 'subtitle');
        bind('editDesc', 'desc');
        bind('editBox', 'boxHtml');
        bind('editBgClass', 'bgClass');
        bind('editTextColor', 'textColor');
    },

    // Navigation logic
    goToSlide(index) {
        if (index < 0 || index >= this.slides.length) return;
        this.currentIndex = index;
        this.renderAll();
    },
    
    updateNavButtons() {
        const prev = document.getElementById('prevBtn');
        const next = document.getElementById('nextBtn');
        if (prev) prev.disabled = this.currentIndex === 0;
        if (next) next.disabled = this.currentIndex === this.slides.length - 1;
    },

    // Slide management
    addSlide(type) {
        let newSlide = { id: 'slide_' + Date.now(), type };
        
        if (type === 'cover') {
            newSlide = { ...newSlide, badge: '#Baru', icon: 'fa-star', title: 'Judul Baru', subtitle: 'Subtitle cover baru', bgClass: 'bg-gradient-to-br from-blue-600 to-indigo-900', textColor: 'text-white' };
        } else if (type === 'info') {
            newSlide = { ...newSlide, icon: 'fa-info-circle', title: 'Info Baru', desc: 'Isi deskripsi info disini.', bgClass: 'bg-white', textColor: 'text-gray-800' };
        } else if (type === 'cta') {
            newSlide = { ...newSlide, icon: 'fa-rocket', title: 'Siap Lulus?', subtitle: 'Jangan lupa follow dan save post ini ya!', bgClass: 'bg-gradient-to-br from-indigo-900 to-blue-800', textColor: 'text-white' };
        }

        // Insert after current
        this.slides.splice(this.currentIndex + 1, 0, newSlide);
        this.currentIndex++;
        this.renderAll();
        this.showToast(`Slide ${type} berhasil ditambahkan`);
    },

    deleteSlide(index) {
        if (this.slides.length <= 1) {
            this.showToast('Minimal harus ada 1 slide', 'error');
            return;
        }
        if (confirm(`Yakin ingin menghapus slide ${index + 1}?`)) {
            this.slides.splice(index, 1);
            if (this.currentIndex >= this.slides.length) {
                this.currentIndex = this.slides.length - 1;
            }
            this.renderAll();
            this.showToast('Slide berhasil dihapus');
        }
    },

    // Events binding
    bindEvents() {
        document.getElementById('prevBtn')?.addEventListener('click', () => this.goToSlide(this.currentIndex - 1));
        document.getElementById('nextBtn')?.addEventListener('click', () => this.goToSlide(this.currentIndex + 1));
        document.getElementById('deleteSlideBtn')?.addEventListener('click', () => this.deleteSlide(this.currentIndex));
        
        // Add Slide Dropdown
        const addBtn = document.getElementById('addSlideBtn');
        const dropdown = document.getElementById('addSlideDropdown');
        if (addBtn && dropdown) {
            addBtn.addEventListener('click', (e) => {
                dropdown.classList.toggle('show');
            });
            document.addEventListener('click', (e) => {
                if (!addBtn.contains(e.target)) dropdown.classList.remove('show');
            });
            dropdown.querySelectorAll('.dropdown-item').forEach(item => {
                item.addEventListener('click', () => {
                    this.addSlide(item.dataset.type);
                    dropdown.classList.remove('show');
                });
            });
        }

        document.getElementById('resetBtn')?.addEventListener('click', () => {
            if (confirm('Kembalikan ke slide default? Semua perubahan akan hilang.')) {
                this.currentIndex = 0;
                this.loadDefaultSlides();
                this.renderAll();
                this.showToast('Reset berhasil');
            }
        });

        // Export/Download Events
        document.getElementById('downloadBtn')?.addEventListener('click', () => this.openDownloadModal());
        document.getElementById('modalCancel')?.addEventListener('click', () => this.closeDownloadModal());
        document.getElementById('modalSelectAll')?.addEventListener('click', () => {
            document.querySelectorAll('.modal-slide-item').forEach(el => el.classList.add('selected'));
            this.updateExportSelection();
        });
        document.getElementById('modalExport')?.addEventListener('click', () => this.processDownload());
    },

    // Download / Export Logic using html2canvas
    openDownloadModal() {
        const modal = document.getElementById('downloadModal');
        const grid = document.getElementById('modalSlideGrid');
        if (!modal || !grid) return;

        grid.innerHTML = this.slides.map((s, i) => `
            <div class="modal-slide-item selected" data-idx="${i}">
                ${i + 1}
            </div>
        `).join('');

        grid.querySelectorAll('.modal-slide-item').forEach(el => {
            el.addEventListener('click', () => {
                el.classList.toggle('selected');
                this.updateExportSelection();
            });
        });

        this.updateExportSelection();
        modal.classList.add('active');
        
        // Reset progress UI
        document.getElementById('modalProgress').classList.remove('show');
        document.getElementById('modalStatus').classList.remove('show');
        document.getElementById('modalProgressBar').style.width = '0%';
    },

    closeDownloadModal() {
        document.getElementById('downloadModal')?.classList.remove('active');
    },

    updateExportSelection() {
        this.exportSelection = Array.from(document.querySelectorAll('.modal-slide-item.selected'))
            .map(el => parseInt(el.dataset.idx));
        
        const btn = document.getElementById('modalExport');
        if (btn) btn.disabled = this.exportSelection.length === 0;
    },

    async processDownload() {
        if (this.exportSelection.length === 0) return;

        const container = document.getElementById('exportContainer');
        const progressContainer = document.getElementById('modalProgress');
        const progressBar = document.getElementById('modalProgressBar');
        const status = document.getElementById('modalStatus');
        
        if (!container || !progressContainer || !status) return;

        progressContainer.classList.add('show');
        status.classList.add('show');
        
        // Disable buttons
        document.getElementById('modalExport').disabled = true;
        document.getElementById('modalCancel').disabled = true;
        document.getElementById('modalSelectAll').disabled = true;

        try {
            for (let i = 0; i < this.exportSelection.length; i++) {
                const slideIdx = this.exportSelection[i];
                const slide = this.slides[slideIdx];
                
                status.textContent = `Merender slide ${slideIdx + 1} dari ${this.slides.length}...`;
                progressBar.style.width = `${((i) / this.exportSelection.length) * 100}%`;

                // Build HTML exactly like instagram post frame but fixed 1080x1080 size
                const contentHtml = this.generateSlideContentHtml(slide, slideIdx, this.slides.length);
                const frameHtml = this.renderSlideHTML(contentHtml);
                
                container.innerHTML = `
                    <div id="captureTarget" style="width: 1080px; height: 1080px; background: white; transform: none !important;">
                        ${frameHtml}
                    </div>
                `;

                // Fix tailwind classes and ensure correct sizing for capture target
                const target = container.querySelector('#captureTarget > div > div');
                if(target) {
                    target.style.maxWidth = '100%';
                    target.style.height = '100%';
                }

                // Wait a moment for DOM to paint
                await new Promise(r => setTimeout(r, 100));

                const canvas = await html2canvas(document.getElementById('captureTarget'), {
                    width: 1080,
                    height: 1080,
                    scale: 1,
                    useCORS: true,
                    allowTaint: true,
                    backgroundColor: '#ffffff'
                });

                // Trigger download
                const link = document.createElement('a');
                link.download = `kuy-dinas-carousel-${String(slideIdx + 1).padStart(2, '0')}.png`;
                link.href = canvas.toDataURL('image/png');
                link.click();

                // Wait a bit between downloads to not overwhelm browser
                await new Promise(r => setTimeout(r, 500));
            }

            progressBar.style.width = '100%';
            status.textContent = 'Semua slide berhasil didownload! ✅';
            this.showToast('Download berhasil');

        } catch (error) {
            console.error('Export Error:', error);
            status.textContent = 'Terjadi kesalahan saat render. ❌';
            this.showToast('Gagal download', 'error');
        }

        setTimeout(() => {
            this.closeDownloadModal();
            // Re-enable buttons
            document.getElementById('modalExport').disabled = false;
            document.getElementById('modalCancel').disabled = false;
            document.getElementById('modalSelectAll').disabled = false;
        }, 2000);
    },

    // Utilities
    esc(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    },

    showToast(msg, type = 'success') {
        const c = document.getElementById('toastContainer');
        if (!c) return;
        const t = document.createElement('div');
        t.className = `toast ${type}`;
        t.innerHTML = type === 'success' ? `<i class="fa-solid fa-check-circle mr-2"></i> ${msg}` : `<i class="fa-solid fa-triangle-exclamation mr-2"></i> ${msg}`;
        c.appendChild(t);
        setTimeout(() => {
            if(t.parentNode) t.parentNode.removeChild(t);
        }, 3000);
    }
};

document.addEventListener('DOMContentLoaded', () => EditorApp.init());
