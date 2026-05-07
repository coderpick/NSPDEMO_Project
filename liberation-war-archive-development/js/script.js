/* ==================== DATA ==================== */
const documents = [
  { id:1, title:"Declaration of Independence", type:"Declaration", date:"March 26, 1971", source:"Government of Bangladesh", desc:"The proclamation of independence issued by Sheikh Mujibur Rahman, declaring East Pakistan as the independent nation of Bangladesh.", full:"The Declaration of Independence of Bangladesh was proclaimed on March 26, 1971, by Sheikh Mujibur Rahman. This historic declaration came after the Pakistani military launched Operation Searchlight on March 25, 1971, a planned military operation to curb the Bengali nationalist movement. The declaration called upon the people of Bangladesh to resist the occupation army and fight for independence. It was broadcast via radio from Chittagong and marked the formal beginning of the Liberation War. The declaration stated that Bangladesh was now a sovereign and independent country and urged all citizens to defend the honor and integrity of the new nation.", img:"images/doc-declaration.jpg" },
  { id:2, title:"Instrument of Surrender", type:"Treaty", date:"December 16, 1971", source:"Joint Command — India & Bangladesh", desc:"The formal document signed by the Pakistani military surrendering to the joint forces of India and Bangladesh, ending the war.", full:"The Instrument of Surrender was signed on December 16, 1971, at the Ramna Race Course (now Suhrawardy Udyan) in Dhaka. Lieutenant General A.A.K. Niazi, the commander of Pakistani forces in East Pakistan, signed the document surrendering to Lieutenant General Jagjit Singh Aurora, the Joint Commander of Indian and Bangladeshi forces. The surrender involved approximately 93,000 Pakistani troops, making it one of the largest military surrenders since World War II. This event marked the end of the nine-month Liberation War and the birth of Bangladesh as an independent nation.", img:"images/doc-surrender.jpg" },
  { id:3, title:"The Six-Point Movement Document", type:"Political", date:"February 5, 1966", source:"Awami League", desc:"Sheikh Mujibur Rahman's six-point demand for autonomy that became the foundation for the independence movement.", full:"The Six-Point Movement was a landmark political movement in East Pakistan led by Sheikh Mujibur Rahman in 1966. The six points demanded: (1) Federal government with parliamentary system and universal adult franchise, (2) Federal government to handle only defense and foreign affairs, (3) Separate currencies or separate fiscal accounts for the two wings, (4) Taxation power with the federating units, (5) Separate foreign exchange accounts, and (6) A militia or paramilitary force for East Pakistan. This document effectively laid out the economic and political grievances of East Pakistan and became the basis for the Bengali nationalist movement that eventually led to the Liberation War of 1971.", img:"images/doc-declaration.jpg" },
  { id:4, title:"The Proclamation Order of Independence", type:"Official", date:"April 10, 1971", source:"Mujibnagar Government", desc:"The formal proclamation issued by the provisional government of Bangladesh established at Mujibnagar.", full:"The Proclamation of Independence Order was issued on April 10, 1971, by the members of the Constituent Assembly of Pakistan from East Pakistan who constituted themselves as the government of Bangladesh. The Mujibnagar Government, also known as the Provisional Government of Bangladesh, was formed with Tajuddin Ahmad as Prime Minister and Syed Nazrul Islam as Acting President. This proclamation provided the legal framework for the war of liberation and established the legitimacy of the new state in the eyes of the international community.", img:"images/doc-surrender.jpg" },
  { id:5, title:"UN Resolution on Bangladesh Crisis", type:"International", date:"December 7, 1971", source:"United Nations General Assembly", desc:"United Nations General Assembly resolution calling for an immediate ceasefire during the Bangladesh Liberation War.", full:"The United Nations General Assembly passed Resolution 2793 on December 7, 1971, calling for an immediate ceasefire and withdrawal of armed forces during the Indo-Pakistani War of 1971. The resolution was passed with 104 votes in favor, 11 against, and 10 abstentions. However, the Soviet Union vetoed similar resolutions in the Security Council, which prevented binding action. The geopolitics surrounding this resolution reflected the Cold War dynamics, with the US and China supporting Pakistan, while the Soviet Union backed India and Bangladesh.", img:"images/doc-declaration.jpg" },
  { id:6, title:"7th March Speech Transcript", type:"Speech", date:"March 7, 1971", source:"Sheikh Mujibur Rahman", desc:"The historic speech by Sheikh Mujibur Rahman at the Race Course Maidan that galvanized the Bengali independence movement.", full:'The 7th March Speech is considered one of the most important political speeches in the history of Bangladesh. Delivered by Sheikh Mujibur Rahman at a massive public rally at the Race Course Maidan (now Suhrawardy Udyan) in Dhaka, the speech effectively called for independence. The famous line "Ebarer Sangram Amader Muktir Sangram, Ebarer Sangram Swadhinatar Sangram" (The struggle this time is for our emancipation, the struggle this time is for our independence) became the rallying cry of the liberation movement. In 2017, UNESCO included this speech in the Memory of the World Register. Over a million people attended this rally, and the speech was broadcast live on radio.', img:"images/doc-surrender.jpg" },
];

const interviews = [
  { id:1, name:"Abdul Karim Khandker", role:"Freedom Fighter & Air Vice Marshal", summary:"Recounts the strategic planning and aerial operations during the Liberation War, including coordination with Indian forces.", bio:"Air Vice Marshal (Retd) A.K. Khandker served as the Deputy Chief of Staff of the Bangladesh Forces during the Liberation War. He played a crucial role in organizing the military operations and coordinating with allied forces.", duration:"45 min", testimony:"In this extensive interview, Air Vice Marshal Khandker describes the formation of the Bangladesh Armed Forces, the challenges of organizing a guerrilla army from scratch, and the critical decisions that shaped the war's outcome. He recounts the establishment of sector commands, training of Mukti Bahini fighters, and the pivotal role of aerial support in the final stages of the war.", img: "images/interview-bg.jpg" },
  { id:2, name:"Dr. Nilima Ibrahim", role:"Educator & Women's Rights Activist", summary:"Shares powerful testimonies of women survivors and their resilience during the conflict, documenting untold stories of courage.", bio:"Dr. Nilima Ibrahim was a prominent Bangladeshi educator, writer, and activist who documented the experiences of women affected by the 1971 war. Her work 'Ami Birangana Bolchi' gave voice to the Birangonas (war heroines).", duration:"38 min", testimony:"Dr. Ibrahim's testimony focuses on the experiences of women during the Liberation War, particularly those who were victims of systematic violence. She describes her efforts to document their stories and the social challenges these women faced after the war. Her narrative highlights the courage and resilience of Bengali women who played crucial but often overlooked roles in the independence movement.", img: "images/interview-bg.jpg" },
  { id:3, name:"Major Rafiqul Islam", role:"Sector Commander, Sector 1", summary:"Details the guerrilla warfare tactics used in the Chittagong sector and the bravery of young freedom fighters.", bio:"Major Rafiqul Islam (Bir Uttam) commanded Sector 1 of the Bangladesh Forces, covering the Chittagong and Chittagong Hill Tracts region during the Liberation War.", duration:"52 min", testimony:"Major Islam provides a detailed account of guerrilla operations in the center. He describes how young students and farmers were transformed into effective guerrilla fighters, the challenges of procuring weapons and supplies, and the significant battles fought in the southeastern region.", img: "images/interview-bg.jpg" },
  { id:4, name:"Jahanara Imam", role:"Writer & Mother of a Martyr", summary:"A mother's perspective on the war, documenting the sacrifice of her son Shafi Imam Rumi who fought as a guerrilla fighter.", bio:"Jahanara Imam was a Bangladeshi writer and political activist, best known for her diary 'Ekattorer Dinguli' (Those Days of '71), which documented the war through a mother's eyes.", duration:"41 min", testimony:"In this deeply personal interview, Jahanara Imam shares her experiences during the nine months of war. She describes the anguish of watching her eldest son Shafi Imam Rumi join the guerrilla forces, the constant fear and uncertainty, and the ultimate sacrifice of her son who never returned.", img: "images/interview-bg.jpg" },
  { id:5, name:"Captain Sitara Begum", role:"Medical Officer & Freedom Fighter", summary:"Describes organizing field hospitals and providing medical aid to wounded fighters under extremely dangerous conditions.", bio:"Captain Sitara Begum was one of the women who served as a medical officer during the Liberation War, setting up field hospitals near the front lines to treat wounded freedom fighters.", duration:"35 min", testimony:"Captain Begum recounts the harrowing experience of providing medical care during the war. She describes setting up makeshift hospitals in villages, treating severe wounds with limited supplies, and the constant threat of discovery by Pakistani forces.", img: "images/interview-bg.jpg" },
  { id:6, name:"Professor Anisuzzaman", role:"Intellectual & Cultural Activist", summary:"Discusses the role of intellectuals in the independence movement and the devastating intellectual genocide of 1971.", bio:"Professor Anisuzzaman was a National Professor of Bangladesh who contributed to the drafting of the Constitution and played an important role in the cultural movement that preceded independence.", duration:"48 min", testimony:"Professor Anisuzzaman provides scholarly context to the Liberation War, discussing the cultural and linguistic roots of the Bengali nationalist movement. He describes the systematic targeting of intellectuals by the Pakistani army and their collaborators, particularly in the final days of the war.", img: "images/interview-bg.jpg" },
];

const photos = [
  { id:1, title:"Freedom Fighters Crossing River", category:"Events", date:"1971", desc:"Mukti Bahini fighters crossing a river during operations in the countryside, demonstrating their resilience and determination.", img:"images/gallery-1.jpg" },
  { id:2, title:"Victory Celebrations in Dhaka", category:"Events", date:"December 16, 1971", desc:"Jubilant crowds celebrating the victory and liberation of Bangladesh in the streets of Dhaka.", img:"images/gallery-2.jpg" },
  { id:3, title:"Refugees During the War", category:"People", date:"1971", desc:"Women and children displaced by the war, carrying their belongings to seek refuge across the border.", img:"images/gallery-3.jpg" },
  { id:4, title:"Shaheed Minar Memorial", category:"Locations", date:"1971", desc:"The Shaheed Minar, a national monument commemorating the Language Movement martyrs, became a symbol of Bengali identity.", img:"images/gallery-4.jpg" },
  { id:5, title:"Mukti Bahini Training Camp", category:"Events", date:"1971", desc:"Young freedom fighters undergoing military training at a Mukti Bahini camp, preparing for the guerrilla war.", img:"images/gallery-5.jpg" },
  { id:6, title:"Raising the Bangladesh Flag", category:"Events", date:"1971", desc:"The historic moment of the Bangladesh national flag being raised, symbolizing the birth of a new nation.", img:"images/gallery-6.jpg" },
];

const timeline = [
  { date:"February 1966", title:"Six-Point Movement", text:"Sheikh Mujibur Rahman announces the six-point demand for autonomy of East Pakistan." },
  { date:"March 7, 1971", title:"Historic Speech", text:"Sheikh Mujib delivers his iconic speech calling for independence at Race Course Maidan." },
  { date:"March 25, 1971", title:"Operation Searchlight", text:"Pakistani military launches brutal crackdown on Bengali civilians in Dhaka." },
  { date:"March 26, 1971", title:"Declaration of Independence", text:"Sheikh Mujibur Rahman declares the independence of Bangladesh." },
  { date:"April 10, 1971", title:"Mujibnagar Government", text:"The provisional government of Bangladesh is formed at Mujibnagar." },
  { date:"December 3, 1971", title:"India Enters the War", text:"India officially enters the war in support of Bangladesh liberation forces." },
  { date:"December 14, 1971", title:"Intellectual Genocide", text:"Targeted killing of Bengali intellectuals by Pakistani army and collaborators." },
  { date:"December 16, 1971", title:"Victory Day", text:"Pakistan surrenders. Bangladesh is liberated after nine months of war." },
];

/* ==================== APP LOGIC ==================== */
document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function initApp() {
    // Navigation
    const navLinks = document.querySelectorAll(".nav-link-item");
    const sections = document.querySelectorAll(".page-section");
    const navbarCollapse = document.getElementById("navbarNav");

    function navigate(pageId) {
        sections.forEach(s => s.classList.add("d-none"));
        const target = document.getElementById(pageId);
        if (target) target.classList.remove("d-none");

        navLinks.forEach(l => {
            if (l.dataset.page === pageId) l.classList.add("active");
            else l.classList.remove("active");
        });

        // Close mobile menu
        if (navbarCollapse.classList.contains("show")) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse);
            bsCollapse.hide();
        }

        window.scrollTo({top: 0, behavior: "smooth"});
    }

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            navigate(link.dataset.page);
        });
    });

    // Logo navigation
    document.querySelector(".navbar-brand").addEventListener("click", (e) => {
        e.preventDefault();
        navigate("home");
    });

    // Home buttons
    document.getElementById("btn-explore-archive")?.addEventListener("click", () => navigate("documents"));
    document.getElementById("btn-contribute-hero")?.addEventListener("click", () => navigate("contact"));

    // Render Components
    renderTimeline();
    renderDocuments("All");
    renderInterviews();
    renderGallery("All");
    setupFilters();
    setupContactForm();
}

function renderTimeline() {
    const container = document.getElementById("timeline-container");
    if (!container) return;
    
    container.innerHTML = timeline.map((e, i) => `
        <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <p class="timeline-date text-uppercase fw-bold small text-accent">${e.date}</p>
                <h3 class="h5 fw-bold mb-2">${e.title}</h3>
                <p class="text-muted small mb-0">${e.text}</p>
            </div>
        </div>
    `).join("");
}

function renderDocuments(filter) {
    const container = document.getElementById("documents-grid");
    if (!container) return;

    const filtered = filter === "All" ? documents : documents.filter(d => d.type === filter);
    
    container.innerHTML = filtered.map(d => `
        <div class="col-lg-6 mb-4">
            <article class="document-card h-100 d-flex flex-column flex-md-row border rounded overflow-hidden shadow-sm bg-white">
                <div class="document-card-img-wrapper">
                    <img src="${d.img}" alt="${d.title}" class="document-card-img">
                </div>
                <div class="document-card-body p-3 flex-grow-1">
                    <span class="card-tag mb-2 d-inline-block">${d.type}</span>
                    <h3 class="h6 fw-bold mb-2">${d.title}</h3>
                    <div class="document-meta d-flex gap-3 mb-2 small text-muted">
                        <span>📅 ${d.date}</span>
                        <span>📄 ${d.source}</span>
                    </div>
                    <p class="small text-muted mb-3">${d.desc}</p>
                    <button class="btn btn-primary btn-sm rounded-1" onclick="showDocModal(${d.id})">View Details</button>
                </div>
            </article>
        </div>
    `).join("");
}

function renderInterviews() {
    const container = document.getElementById("interviews-grid");
    if (!container) return;

    container.innerHTML = interviews.map(iv => `
        <div class="col-md-6 col-lg-4 mb-4">
            <article class="interview-card h-100 border rounded overflow-hidden shadow-sm bg-white">
                <div class="interview-card-header position-relative">
                    <img src="${iv.img}" alt="${iv.name}" class="w-100" style="height: 200px; object-fit: cover;">
                    <div class="play-btn-overlay position-absolute top-50 start-50 translate-middle" onclick="showInterviewModal(${iv.id})">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="white"><polygon points="5,3 19,12 5,21"/></svg>
                    </div>
                </div>
                <div class="p-3">
                    <h3 class="h6 fw-bold mb-1">${iv.name}</h3>
                    <p class="text-primary small fw-bold text-uppercase mb-2" style="letter-spacing: 0.5px; font-size: 0.7rem;">${iv.role}</p>
                    <p class="small text-muted mb-3">${iv.summary}</p>
                    <p class="small text-muted mb-0"><i class="bi bi-clock"></i> ⏱ Duration: ${iv.duration}</p>
                </div>
            </article>
        </div>
    `).join("");
}

function renderGallery(filter) {
    const container = document.getElementById("gallery-grid");
    if (!container) return;

    const filtered = filter === "All" ? photos : photos.filter(p => p.category === filter);

    container.innerHTML = filtered.map((p, i) => `
        <div class="col-md-6 col-lg-4 mb-4">
            <figure class="gallery-item position-relative overflow-hidden rounded shadow-sm" onclick="showLightbox(${p.id})">
                <img src="${p.img}" alt="${p.title}" class="w-100 h-100" style="object-fit: cover; aspect-ratio: 4/3;">
                <figcaption class="gallery-item-overlay position-absolute bottom-0 start-0 end-0 p-3 text-white">
                    <h4 class="h6 mb-1">${p.title}</h4>
                    <p class="small mb-0 opacity-75">${p.date} · ${p.category}</p>
                </figcaption>
            </figure>
        </div>
    `).join("");
}

function setupFilters() {
    // Document Filters
    const docFilterContainer = document.getElementById("doc-filters");
    if (docFilterContainer) {
        const types = ["All", ...new Set(documents.map(d => d.type))];
        docFilterContainer.innerHTML = types.map(t => `
            <button class="filter-btn btn btn-outline-secondary rounded-pill px-4 btn-sm ${t === 'All' ? 'active' : ''}" data-type="${t}">${t}</button>
        `).join("");

        docFilterContainer.querySelectorAll(".filter-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                docFilterContainer.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                renderDocuments(btn.dataset.type);
            });
        });
    }

    // Gallery Filters
    const galFilterContainer = document.getElementById("gal-filters");
    if (galFilterContainer) {
        const cats = ["All", ...new Set(photos.map(p => p.category))];
        galFilterContainer.innerHTML = cats.map(c => `
            <button class="filter-btn btn btn-outline-secondary rounded-pill px-4 btn-sm ${c === 'All' ? 'active' : ''}" data-cat="${c}">${c}</button>
        `).join("");

        galFilterContainer.querySelectorAll(".filter-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                galFilterContainer.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                renderGallery(btn.dataset.cat);
            });
        });
    }
}

function setupContactForm() {
    const form = document.getElementById("contact-form");
    const successMsg = document.getElementById("form-success");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        successMsg.classList.remove("d-none");
        form.reset();
        setTimeout(() => {
            successMsg.classList.add("d-none");
        }, 5000);
    });
}

/* ==================== MODALS & LIGHTBOX ==================== */
window.showDocModal = (id) => {
    const doc = documents.find(d => d.id === id);
    if (!doc) return;

    const modalTitle = document.getElementById("docModalLabel");
    const modalBody = document.getElementById("docModalBody");
    
    modalTitle.innerText = doc.title;
    modalBody.innerHTML = `
        <img src="${doc.img}" alt="${doc.title}" class="w-100 rounded mb-3" style="max-height: 300px; object-fit: cover;">
        <span class="card-tag mb-2 d-inline-block">${doc.type}</span>
        <div class="document-meta d-flex gap-3 mb-3 small text-muted">
            <span>📅 ${doc.date}</span>
            <span>📄 ${doc.source}</span>
        </div>
        <p class="fw-bold mb-2">Full Description:</p>
        <p class="text-muted small">${doc.full}</p>
    `;

    const modal = new bootstrap.Modal(document.getElementById('docModal'));
    modal.show();
};

window.showInterviewModal = (id) => {
    const iv = interviews.find(i => i.id === id);
    if (!iv) return;

    const modalTitle = document.getElementById("interviewModalLabel");
    const modalBody = document.getElementById("interviewModalBody");
    
    modalTitle.innerText = iv.name;
    modalBody.innerHTML = `
        <img src="${iv.img}" alt="${iv.name}" class="w-100 rounded mb-3" style="max-height: 300px; object-fit: cover;">
        <span class="card-tag mb-2 d-inline-block">${iv.role}</span>
        <div class="mb-3 small text-muted">⏱ Duration: ${iv.duration}</div>
        <h5 class="h6 fw-bold mb-2">Biography</h5>
        <p class="text-muted small mb-3">${iv.bio}</p>
        <div class="audio-player-container bg-light p-4 rounded text-center mb-3">
             <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#1a5632" stroke-width="1.5" class="mb-2"><circle cx="12" cy="12" r="10"/><polygon points="10,8 16,12 10,16" fill="#1a5632" stroke="none"/></svg>
             <p class="mb-1 small fw-bold">🎧 Audio interview recording — ${iv.duration}</p>
             <p class="text-muted x-small" style="font-size: 0.7rem;">(Audio playback is available in the full archive system)</p>
        </div>
        <h5 class="h6 fw-bold mb-2">Testimony Summary</h5>
        <p class="text-muted small">${iv.testimony}</p>
    `;

    const modal = new bootstrap.Modal(document.getElementById('interviewModal'));
    modal.show();
};

let currentLightboxId = null;
window.showLightbox = (id) => {
    currentLightboxId = id;
    const photo = photos.find(p => p.id === id);
    if (!photo) return;

    const img = document.getElementById("lightbox-img");
    const title = document.getElementById("lightbox-title");
    const desc = document.getElementById("lightbox-desc");
    const meta = document.getElementById("lightbox-meta");
    const download = document.getElementById("lightbox-download");

    img.src = photo.img;
    title.innerText = photo.title;
    desc.innerText = photo.desc;
    meta.innerText = `${photo.date} · ${photo.category}`;
    download.href = photo.img;

    const lightbox = document.getElementById("lightbox");
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
};

window.closeLightbox = () => {
    document.getElementById("lightbox").classList.remove("active");
    document.body.style.overflow = "";
};

window.changeLightbox = (dir) => {
    const currentIndex = photos.findIndex(p => p.id === currentLightboxId);
    let nextIndex = currentIndex + dir;
    if (nextIndex < 0) nextIndex = photos.length - 1;
    if (nextIndex >= photos.length) nextIndex = 0;
    
    showLightbox(photos[nextIndex].id);
};

// Global escape listener
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
    if (document.getElementById("lightbox").classList.contains("active")) {
        if (e.key === "ArrowLeft") changeLightbox(-1);
        if (e.key === "ArrowRight") changeLightbox(1);
    }
});
