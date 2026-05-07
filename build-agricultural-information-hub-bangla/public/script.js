// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== নির্দেশিকা ফিল্টারিং =====
    const filterCategory = document.getElementById('filterCategory');
    const filterSeason = document.getElementById('filterSeason');
    const filterMethod = document.getElementById('filterMethod');
    const guidesContainer = document.getElementById('guidesContainer');
    const noGuidesMessage = document.getElementById('noGuidesMessage');
    const guideCards = document.querySelectorAll('.guide-card');

    function filterGuides() {
        const category = filterCategory.value;
        const season = filterSeason.value;
        const method = filterMethod.value;
        let visibleCount = 0;

        guideCards.forEach(function(card) {
            const cardCategory = card.getAttribute('data-category');
            const cardSeason = card.getAttribute('data-season');
            const cardMethod = card.getAttribute('data-method');

            const matchCategory = category === 'All' || cardCategory === category;
            const matchSeason = season === 'All' || cardSeason === season;
            const matchMethod = method === 'All' || cardMethod === method;

            if (matchCategory && matchSeason && matchMethod) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        // ফলাফল না পেলে বার্তা দেখান/লুকান
        if (visibleCount === 0) {
            noGuidesMessage.classList.remove('d-none');
        } else {
            noGuidesMessage.classList.add('d-none');
        }
    }

    // ফিল্টারে ইভেন্ট লিসেনার যোগ করুন
    filterCategory.addEventListener('change', filterGuides);
    filterSeason.addEventListener('change', filterGuides);
    filterMethod.addEventListener('change', filterGuides);

    // ===== ফসল বিভাগ ফিল্টারিং =====
    const cropFilters = document.querySelectorAll('.crop-filter');
    const cropCards = document.querySelectorAll('.crop-card');

    cropFilters.forEach(function(button) {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');

            // সক্রিয় বোতাম আপডেট করুন
            cropFilters.forEach(function(btn) {
                btn.classList.remove('btn-success', 'active');
                btn.classList.add('btn-outline-secondary');
            });
            this.classList.remove('btn-outline-secondary');
            this.classList.add('btn-success', 'active');

            // কার্ড ফিল্টার করুন
            cropCards.forEach(function(card) {
                const cardCategory = card.getAttribute('data-category');
                
                if (category === 'All' || cardCategory === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // ===== যোগাযোগ ফর্ম হ্যান্ডলিং =====
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // সফলতার বার্তা দেখান
        successMessage.classList.remove('d-none');

        // ফর্ম রিসেট করুন
        contactForm.reset();
        document.getElementById('fileLabel').innerHTML = '<span class="text-success fw-medium">আপলোড করতে ক্লিক করুন</span> ছবি বা ডকুমেন্ট';

        // ৫ সেকেন্ড পর বার্তা লুকান
        setTimeout(function() {
            successMessage.classList.add('d-none');
        }, 5000);

        // সফলতার বার্তায় স্ক্রল করুন
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    // ===== ফাইল আপলোড লেবেল আপডেট =====
    const attachment = document.getElementById('attachment');
    const fileLabel = document.getElementById('fileLabel');

    attachment.addEventListener('change', function() {
        if (this.files && this.files.length > 0) {
            fileLabel.innerHTML = '<span class="text-success fw-medium">' + this.files[0].name + '</span>';
        } else {
            fileLabel.innerHTML = '<span class="text-success fw-medium">আপলোড করতে ক্লিক করুন</span> ছবি বা ডকুমেন্ট';
        }
    });

    // ===== উপরে যান বোতাম =====
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTop.classList.remove('d-none');
        } else {
            backToTop.classList.add('d-none');
        }
    });

    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ===== স্ক্রলে নেভবার সক্রিয় অবস্থা =====
    const sections = document.querySelectorAll('section[id], header[id]');
    const navLinks = document.querySelectorAll('.navbar .nav-link');

    window.addEventListener('scroll', function() {
        let current = '';
        const scrollPosition = window.scrollY + 100;

        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // ===== নেভবার লিংকে মসৃণ স্ক্রল =====
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // মোবাইল মেনু খোলা থাকলে বন্ধ করুন
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    if (bsCollapse) {
                        bsCollapse.hide();
                    }
                }
            }
        });
    });

});
