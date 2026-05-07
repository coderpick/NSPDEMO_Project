/* ========================================
   Green Valley School - Main JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Update Date and Time
    const dateTimeDisplay = document.querySelector('.datetime-display');
    if (dateTimeDisplay) {
        function updateDateTime() {
            const now = new Date();
            const options = {
                weekday: 'short',
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            };
            dateTimeDisplay.innerHTML = `<i class="bi bi-clock me-1"></i> ${now.toLocaleDateString('en-US', options)}`;
        }
        setInterval(updateDateTime, 1000);
        updateDateTime(); // Initial call
    }

    // 2. Login Form Submission & Popup
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Create Popup Overlay
            const overlay = document.createElement('div');
            overlay.className = 'popup-overlay';
            overlay.innerHTML = `
                <div class="popup-box">
                    <div class="check-icon"><i class="bi bi-check-circle-fill"></i></div>
                    <h4>Login Successful!</h4>
                    <p>Welcome back to Green Valley School portal.</p>
                    <button class="btn-primary-custom" onclick="this.parentElement.parentElement.remove()">Close</button>
                </div>
            `;
            document.body.appendChild(overlay);
        });
    }

    // 3. Image Zoom Effect (Product Detail / Home History)
    const zoomContainers = document.querySelectorAll('.zoom-container');
    zoomContainers.forEach(container => {
        const img = container.querySelector('img');
        container.addEventListener('mousemove', function(e) {
            const x = e.clientX - e.target.offsetLeft;
            const y = e.clientY - e.target.offsetTop;
            
            img.style.transformOrigin = `${x}px ${y}px`;
            img.style.transform = "scale(2)";
        });
        
        container.addEventListener('mouseleave', function() {
            img.style.transformOrigin = "center";
            img.style.transform = "scale(1)";
        });
    });

    // 4. Result Search Logic (Simple Filter)
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const dept = document.getElementById('deptSelect').value;
            const studentId = document.getElementById('studentId').value;
            
            if (!dept || !studentId) {
                alert("Please select department and enter Student ID");
                return;
            }
            
            alert(`Searching results for ID: ${studentId} in ${dept} department...`);
            // In a real app, this would fetch data. Here we just show the table.
            const resultTable = document.getElementById('resultTable');
            if (resultTable) resultTable.classList.remove('d-none');
        });
    }
});
