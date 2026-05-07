// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', function() {

    // ===== নির্দেশিকা ফিল্টারিং =====
    var filterCategory = document.getElementById('filterCategory');
    var filterSeason = document.getElementById('filterSeason');
    var filterMethod = document.getElementById('filterMethod');
    var noGuidesMessage = document.getElementById('noGuidesMessage');
    var guideCards = document.querySelectorAll('.guide-card');

    function filterGuides() {
        var category = filterCategory.value;
        var season = filterSeason.value;
        var method = filterMethod.value;
        var visibleCount = 0;

        guideCards.forEach(function(card) {
            var matchCategory = category === 'All' || card.getAttribute('data-category') === category;
            var matchSeason = season === 'All' || card.getAttribute('data-season') === season;
            var matchMethod = method === 'All' || card.getAttribute('data-method') === method;

            if (matchCategory && matchSeason && matchMethod) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        if (visibleCount === 0) {
            noGuidesMessage.classList.remove('d-none');
        } else {
            noGuidesMessage.classList.add('d-none');
        }
    }

    filterCategory.addEventListener('change', filterGuides);
    filterSeason.addEventListener('change', filterGuides);
    filterMethod.addEventListener('change', filterGuides);

    // ===== ফসল বিভাগ ফিল্টারিং =====
    var cropFilters = document.querySelectorAll('.crop-filter');
    var cropCards = document.querySelectorAll('.crop-card');

    cropFilters.forEach(function(button) {
        button.addEventListener('click', function() {
            var category = this.getAttribute('data-category');

            cropFilters.forEach(function(btn) {
                btn.classList.remove('btn-success', 'active');
                btn.classList.add('btn-outline-secondary');
            });
            this.classList.remove('btn-outline-secondary');
            this.classList.add('btn-success', 'active');

            cropCards.forEach(function(card) {
                if (category === 'All' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // ===== যোগাযোগ ফর্ম =====
    var contactForm = document.getElementById('contactForm');
    var successMessage = document.getElementById('successMessage');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        successMessage.classList.remove('d-none');
        contactForm.reset();
        document.getElementById('fileLabel').innerHTML = '<span class="text-success fw-medium">আপলোড করতে ক্লিক করুন</span> ছবি বা ডকুমেন্ট';
        setTimeout(function() { successMessage.classList.add('d-none'); }, 5000);
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    // ===== ফাইল আপলোড =====
    var attachment = document.getElementById('attachment');
    var fileLabel = document.getElementById('fileLabel');

    attachment.addEventListener('change', function() {
        if (this.files && this.files.length > 0) {
            fileLabel.innerHTML = '<span class="text-success fw-medium">' + this.files[0].name + '</span>';
        } else {
            fileLabel.innerHTML = '<span class="text-success fw-medium">আপলোড করতে ক্লিক করুন</span> ছবি বা ডকুমেন্ট';
        }
    });

    // ===== উপরে যান বোতাম =====
    var backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTop.classList.remove('d-none');
        } else {
            backToTop.classList.add('d-none');
        }
    });

    backToTop.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ===== স্ক্রলে নেভবার সক্রিয় অবস্থা =====
    var sections = document.querySelectorAll('section[id], header[id]');
    var navLinks = document.querySelectorAll('.navbar .nav-link');

    window.addEventListener('scroll', function() {
        var current = '';
        var scrollPosition = window.scrollY + 100;

        sections.forEach(function(section) {
            if (scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight) {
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

    // ===== মসৃণ স্ক্রল =====
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            var targetSection = document.querySelector(this.getAttribute('href'));
            if (targetSection) {
                var navbarHeight = document.querySelector('.navbar').offsetHeight;
                window.scrollTo({ top: targetSection.offsetTop - navbarHeight, behavior: 'smooth' });

                var navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    var bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    if (bsCollapse) bsCollapse.hide();
                }
            }
        });
    });

});
