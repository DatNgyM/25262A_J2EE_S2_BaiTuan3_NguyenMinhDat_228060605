// Book Management System - Custom JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // Auto-hide alerts after 5 seconds
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
        setTimeout(() => {
            if (alert) {
                const bsAlert = new bootstrap.Alert(alert);
                bsAlert.close();
            }
        }, 5000);
    });

    // Confirm delete action
    const deleteButtons = document.querySelectorAll('a[href*="/delete/"]');
    deleteButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (!confirm('Bạn có chắc chắn muốn xóa sách này?')) {
                e.preventDefault();
            }
        });
    });

    // Form validation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        });
    });

    // Search input focus
    const searchInput = document.querySelector('input[name="keyword"]');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                this.form.submit();
            }
        });
    }

    // Number input validation
    const numberInputs = document.querySelectorAll('input[type="number"]');
    numberInputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.value < 0) {
                this.value = 0;
            }
        });
    });

    // Price formatting on blur
    const priceInput = document.querySelector('#price');
    if (priceInput) {
        priceInput.addEventListener('blur', function() {
            if (this.value) {
                const value = parseFloat(this.value);
                if (!isNaN(value)) {
                    this.value = value.toFixed(2);
                }
            }
        });
    }

    // ISBN input formatting
    const isbnInput = document.querySelector('#isbn');
    if (isbnInput) {
        isbnInput.addEventListener('input', function() {
            // Remove any non-digit and non-hyphen characters
            this.value = this.value.replace(/[^\d\-]/g, '');
        });
    }

    // Add smooth scrolling to all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Table row click to view details (optional)
    const tableRows = document.querySelectorAll('.table tbody tr');
    tableRows.forEach(row => {
        row.style.cursor = 'pointer';
        row.addEventListener('click', function(e) {
            // Don't trigger if clicking on buttons
            if (!e.target.closest('.btn') && !e.target.closest('a')) {
                const detailLink = this.querySelector('a[href*="/detail/"]');
                if (detailLink) {
                    window.location.href = detailLink.href;
                }
            }
        });
    });

    // Character counter for description textarea
    const descriptionTextarea = document.querySelector('#description');
    if (descriptionTextarea) {
        const maxLength = 1000;
        const counter = document.createElement('small');
        counter.className = 'text-muted float-end';
        descriptionTextarea.parentElement.appendChild(counter);

        const updateCounter = () => {
            const remaining = maxLength - descriptionTextarea.value.length;
            counter.textContent = `${remaining} ký tự còn lại`;
            if (remaining < 100) {
                counter.classList.add('text-warning');
            } else {
                counter.classList.remove('text-warning');
            }
        };

        descriptionTextarea.addEventListener('input', updateCounter);
        updateCounter();
    }

    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Print page functionality
    window.printPage = function() {
        window.print();
    };

    // Export to CSV functionality (basic)
    window.exportToCSV = function() {
        const table = document.querySelector('.table');
        if (!table) return;

        let csv = [];
        const rows = table.querySelectorAll('tr');

        rows.forEach(row => {
            const cols = row.querySelectorAll('td, th');
            const csvRow = [];
            cols.forEach(col => {
                csvRow.push('"' + col.innerText.replace(/"/g, '""') + '"');
            });
            csv.push(csvRow.join(','));
        });

        const csvFile = new Blob([csv.join('\n')], { type: 'text/csv' });
        const downloadLink = document.createElement('a');
        downloadLink.download = 'books_export.csv';
        downloadLink.href = window.URL.createObjectURL(csvFile);
        downloadLink.style.display = 'none';
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    };

    console.log('Book Management System initialized successfully!');
});
