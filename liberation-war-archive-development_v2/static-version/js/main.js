// Data is available globally from data.js

document.addEventListener('DOMContentLoaded', () => {
    // Determine which page we are on
    const path = window.location.pathname;
    const page = path.split("/").pop();

    if (page === 'documents.html' || page === 'documents') {
        initDocumentsPage();
    } else if (page === 'interviews.html' || page === 'interviews') {
        initInterviewsPage();
    } else if (page === 'gallery.html' || page === 'gallery') {
        initGalleryPage();
    }
});

// --- DOCUMENTS PAGE ---
function initDocumentsPage() {
    const docContainer = document.getElementById('documents-container');
    const searchInput = document.getElementById('search-docs');
    const typeFilters = document.querySelectorAll('.type-filter');
    const docCount = document.getElementById('doc-count');

    let currentType = 'all';
    let searchQuery = '';

    const typeIcons = {
        declaration: "📜",
        treaty: "🤝",
        correspondence: "✉️",
        report: "📋",
        speech: "🎤",
    };

    function renderDocuments() {
        const filtered = documents.filter(doc => {
            const matchesType = currentType === 'all' || doc.type === currentType;
            const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                doc.description.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesType && matchesSearch;
        });

        docCount.textContent = `Showing ${filtered.length} of ${documents.length} documents`;

        if (filtered.length === 0) {
            docContainer.innerHTML = `
                <div class="col-12 text-center py-5">
                    <p class="text-muted fs-4">No documents found matching your criteria.</p>
                </div>
            `;
            return;
        }

        docContainer.innerHTML = filtered.map(doc => `
            <div class="col-md-6">
                <article class="card h-100 border-0 shadow-sm rounded-4 p-4 hover-shadow transition-all" 
                         style="cursor: pointer;" onclick="showDocumentModal(${doc.id})">
                    <div class="d-flex gap-4">
                        <div class="bg-success bg-opacity-10 rounded-3 d-flex align-items-center justify-center fs-2 shrink-0" 
                             style="width: 60px; height: 60px; display: flex; justify-content: center;">
                            ${typeIcons[doc.type] || "📄"}
                        </div>
                        <div class="flex-grow-1">
                            <div class="d-flex align-items-center gap-2 mb-2">
                                <span class="badge bg-success bg-opacity-10 text-success text-capitalize">${doc.type}</span>
                                <span class="small text-muted">${doc.date}</span>
                            </div>
                            <h3 class="h5 fw-bold mb-2 text-dark">${doc.title}</h3>
                            <p class="small text-muted line-clamp-2 mb-3">${doc.description}</p>
                            <div class="d-flex align-items-center gap-1 small text-muted">
                                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                                ${doc.source}
                            </div>
                        </div>
                    </div>
                </article>
            </div>
        `).join('');
    }

    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderDocuments();
    });

    typeFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            typeFilters.forEach(b => b.classList.remove('btn-bd-green', 'text-white'));
            typeFilters.forEach(b => b.classList.add('btn-light', 'text-muted'));
            
            btn.classList.remove('btn-light', 'text-muted');
            btn.classList.add('btn-bd-green', 'text-white');
            
            currentType = btn.dataset.type;
            renderDocuments();
        });
    });

    renderDocuments();
}

window.showDocumentModal = function(id) {
    const doc = documents.find(d => d.id === id);
    if (!doc) return;

    const modalTitle = document.getElementById('docModalLabel');
    const modalBody = document.getElementById('docModalBody');
    const modalHeader = document.querySelector('.modal-header');

    modalTitle.textContent = doc.title;
    modalBody.innerHTML = `
        <div class="p-2">
            <span class="badge bg-white bg-opacity-20 text-white mb-3 text-capitalize px-3 py-2">${doc.type}</span>
            <p class="small text-white opacity-75 mb-0">${doc.date}</p>
        </div>
        <hr class="text-white opacity-25">
        <div class="text-dark p-2">
            <div class="mb-4">
                <h6 class="text-uppercase fw-bold text-muted small mb-2">Description</h6>
                <p>${doc.description}</p>
            </div>
            <div class="document-excerpt mb-4">
                <h6 class="text-uppercase fw-bold text-warning small mb-2">Document Excerpt</h6>
                <p class="mb-0">"${doc.content}"</p>
            </div>
            <div class="mb-4">
                <h6 class="text-uppercase fw-bold text-muted small mb-2">Historical Significance</h6>
                <p>${doc.significance}</p>
            </div>
            <div class="pt-3 border-top small text-muted">
                Source: ${doc.source}
            </div>
        </div>
    `;

    const modal = new bootstrap.Modal(document.getElementById('docModal'));
    modal.show();
}

// --- INTERVIEWS PAGE ---
function initInterviewsPage() {
    const interviewContainer = document.getElementById('interviews-container');
    
    interviewContainer.innerHTML = interviews.map(interview => `
        <div class="col-md-6 col-lg-4">
            <article class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden hover-shadow transition-all">
                <div class="p-4 bg-success bg-opacity-10">
                    <div class="d-flex align-items-center gap-3 mb-3">
                        <div class="bg-success text-white rounded-circle d-flex align-items-center justify-content-center fw-bold" 
                             style="width: 50px; height: 50px; font-size: 1.2rem;">
                            ${interview.name.charAt(0)}
                        </div>
                        <div>
                            <h3 class="h6 fw-bold mb-0 text-dark">${interview.name}</h3>
                            <p class="small text-muted mb-0">${interview.role}</p>
                        </div>
                    </div>
                    <span class="badge bg-success bg-opacity-20 text-success">${interview.duration}</span>
                </div>
                <div class="p-4">
                    <h4 class="h6 fw-bold text-dark mb-2">${interview.title}</h4>
                    <p class="small text-muted line-clamp-3 mb-4">${interview.summary}</p>
                    
                    <div class="d-flex flex-wrap gap-1 mb-4">
                        ${interview.topics.map(topic => `<span class="badge bg-light text-muted fw-normal">${topic}</span>`).join('')}
                    </div>
                    
                    <button class="btn btn-outline-success btn-sm w-100 rounded-3" onclick="showInterviewModal(${interview.id})">
                        View Details
                    </button>
                </div>
            </article>
        </div>
    `).join('');
}

window.showInterviewModal = function(id) {
    const interview = interviews.find(i => i.id === id);
    if (!interview) return;

    const modalTitle = document.getElementById('interviewModalLabel');
    const modalBody = document.getElementById('interviewModalBody');

    modalTitle.textContent = interview.name;
    modalBody.innerHTML = `
        <div class="p-1">
            <h5 class="fw-bold text-dark mb-1">${interview.title}</h5>
            <p class="text-success small fw-medium mb-3">${interview.role}</p>
            
            <div class="row g-3 mb-4 text-center">
                <div class="col-4">
                    <div class="bg-light p-2 rounded-3 small">
                        <div class="text-muted mb-1">Date</div>
                        <div class="fw-bold text-dark" style="font-size: 10px;">${interview.date.replace('Recorded: ', '')}</div>
                    </div>
                </div>
                <div class="col-4">
                    <div class="bg-light p-2 rounded-3 small">
                        <div class="text-muted mb-1">Duration</div>
                        <div class="fw-bold text-dark">${interview.duration}</div>
                    </div>
                </div>
                <div class="col-4">
                    <div class="bg-light p-2 rounded-3 small">
                        <div class="text-muted mb-1">Location</div>
                        <div class="fw-bold text-dark">${interview.location}</div>
                    </div>
                </div>
            </div>

            <div class="mb-4">
                <h6 class="text-uppercase fw-bold text-muted small mb-2">Biography</h6>
                <p class="small mb-0">${interview.bio}</p>
            </div>

            <div class="mb-4">
                <h6 class="text-uppercase fw-bold text-muted small mb-2">Interview Summary</h6>
                <p class="small mb-0">${interview.summary}</p>
            </div>

            <div class="mb-4">
                <h6 class="text-uppercase fw-bold text-muted small mb-2">Key Quotes</h6>
                <div class="vstack gap-2">
                    ${interview.quotes.map(quote => `
                        <div class="p-3 bg-light rounded-3 border-start border-4 border-success fst-italic small">
                            "${quote}"
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div>
                <h6 class="text-uppercase fw-bold text-muted small mb-2">Topics Discussed</h6>
                <div class="d-flex flex-wrap gap-1">
                    ${interview.topics.map(topic => `<span class="badge bg-success bg-opacity-10 text-success">${topic}</span>`).join('')}
                </div>
            </div>
        </div>
    `;

    const modal = new bootstrap.Modal(document.getElementById('interviewModal'));
    modal.show();
}

// --- GALLERY PAGE ---
function initGalleryPage() {
    const galleryContainer = document.getElementById('gallery-container');
    const categoryFilters = document.querySelectorAll('.category-filter');

    let currentCategory = 'all';

    function renderGallery() {
        const filtered = photographs.filter(photo => {
            return currentCategory === 'all' || photo.category === currentCategory;
        });

        galleryContainer.innerHTML = filtered.map(photo => `
            <div class="col-sm-6 col-lg-4 col-xl-3">
                <div class="gallery-item" onclick="showGalleryModal(${photo.id})">
                    <img src="${photo.src}" alt="${photo.title}">
                    <div class="gallery-overlay">
                        <span class="badge bg-danger mb-2 w-fit-content" style="width: fit-content; font-size: 10px;">${photo.category}</span>
                        <h4 class="h6 fw-bold mb-1">${photo.title}</h4>
                        <p class="small opacity-75 mb-0">${photo.date}</p>
                    </div>
                </div>
            </div>
        `).join('');
    }

    categoryFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryFilters.forEach(b => b.classList.remove('btn-bd-green', 'text-white'));
            categoryFilters.forEach(b => b.classList.add('btn-light', 'text-muted'));
            
            btn.classList.remove('btn-light', 'text-muted');
            btn.classList.add('btn-bd-green', 'text-white');
            
            currentCategory = btn.dataset.category;
            renderGallery();
        });
    });

    renderGallery();
}

window.showGalleryModal = function(id) {
    const photo = photographs.find(p => p.id === id);
    if (!photo) return;

    const modalTitle = document.getElementById('galleryModalLabel');
    const modalBody = document.getElementById('galleryModalBody');

    modalTitle.textContent = photo.title;
    modalBody.innerHTML = `
        <div class="p-1">
            <img src="${photo.src}" class="img-fluid rounded-4 mb-4 shadow-sm" alt="${photo.title}">
            
            <div class="d-flex justify-content-between align-items-center mb-3">
                <span class="badge bg-danger text-capitalize">${photo.category}</span>
                <span class="text-muted small">${photo.date}</span>
            </div>
            
            <p class="mb-4">${photo.description}</p>
            
            <div class="row g-3 border-top pt-3">
                <div class="col-6">
                    <div class="small text-muted mb-1">Photographer</div>
                    <div class="fw-bold text-dark">${photo.photographer}</div>
                </div>
                <div class="col-6">
                    <div class="small text-muted mb-1">Location</div>
                    <div class="fw-bold text-dark">${photo.location}</div>
                </div>
            </div>
        </div>
    `;

    const modal = new bootstrap.Modal(document.getElementById('galleryModal'));
    modal.show();
}
