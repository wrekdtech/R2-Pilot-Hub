// R2 Ready Alpha Recruitment Hub - Shared JavaScript
// Prototype v1.0 - Design Validation Artifact

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  // Add fade-in animations to cards
  const cards = document.querySelectorAll('.card');
  cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 100}ms`;
    card.classList.add('fade-in');
  });

  // Initialize tooltips and popovers (if needed)
  initializeTooltips();
  
  // Log prototype status
  console.log('%c R2 Ready Alpha Hub - Prototype Mode ', 'background: #2563eb; color: white; font-weight: bold; padding: 8px;');
  console.log('Status: Design Validation Artifact');
  console.log('Date: May 25, 2026');
  console.log('Note: This is a non-functional prototype. All data is simulated.');
});

// Tooltip initialization (placeholder)
function initializeTooltips() {
  // In production, this would initialize tooltip libraries
  // For prototype, tooltips are handled via native HTML title attributes
}

// Utility: Format date strings
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
}

// Utility: Format date with time
function formatDateTime(dateString) {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    timeZoneName: 'short'
  });
}

// Utility: Generate mock IDs
function generateMockId(prefix) {
  const timestamp = new Date().getTime();
  return `${prefix}-${String(timestamp).slice(-6)}`;
}

// Utility: Smooth scroll to element
function scrollToElement(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Form validation helper
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Show notification (simulated)
function showNotification(message, type = 'info') {
  // In production, this would show a toast notification
  // For prototype, we'll use browser alerts
  const icons = {
    success: '✓',
    error: '✗',
    warning: '⚠',
    info: 'ℹ'
  };
  
  console.log(`${icons[type]} ${message}`);
}

// Confirmation dialog helper
function confirmAction(message) {
  return confirm(message);
}

// Export functionality (simulated)
function exportToCSV(data, filename) {
  console.log(`Exporting data to ${filename}.csv`);
  alert(`In production, this would download a CSV file named "${filename}.csv"\n\nData preview:\n${JSON.stringify(data, null, 2)}`);
}

// Print functionality
function printPage() {
  window.print();
}

// Modal helpers
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'flex';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'none';
  }
}

// Progress indicator
function updateProgress(current, total) {
  const percentage = (current / total) * 100;
  console.log(`Progress: ${current}/${total} (${percentage.toFixed(1)}%)`);
}

// Local storage helpers (for prototype state persistence)
function saveToLocalStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.error('LocalStorage save failed:', e);
    return false;
  }
}

function getFromLocalStorage(key) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (e) {
    console.error('LocalStorage retrieve failed:', e);
    return null;
  }
}

function clearLocalStorage(key) {
  try {
    if (key) {
      localStorage.removeItem(key);
    } else {
      localStorage.clear();
    }
    return true;
  } catch (e) {
    console.error('LocalStorage clear failed:', e);
    return false;
  }
}

// Keyboard shortcuts (optional enhancement)
document.addEventListener('keydown', function(e) {
  // Ctrl/Cmd + K: Focus search (if search exists)
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    const searchInput = document.querySelector('input[type="search"]');
    if (searchInput) {
      searchInput.focus();
    }
  }
  
  // Escape: Close modals
  if (e.key === 'Escape') {
    const modals = document.querySelectorAll('[id$="Modal"]');
    modals.forEach(modal => {
      if (modal.style.display === 'flex') {
        modal.style.display = 'none';
      }
    });
  }
});

// Prevent accidental form submission on Enter in text inputs
document.addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'submit') {
    // Allow Enter in textareas and specific input types
    if (e.target.type !== 'textarea') {
      e.preventDefault();
    }
  }
});

// Log any console errors (useful for debugging prototype)
window.addEventListener('error', function(e) {
  console.error('Runtime error:', e.error);
});

// Prototype-specific: Log page navigation
window.addEventListener('beforeunload', function() {
  console.log('Navigating away from:', window.location.pathname);
});

// Mark external links (if any)
document.addEventListener('DOMContentLoaded', function() {
  const links = document.querySelectorAll('a[href^="http"]');
  links.forEach(link => {
    if (!link.href.includes(window.location.hostname)) {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    }
  });
});

// Console greeting for developers
console.log('%c Design Note ', 'background: #059669; color: white; font-weight: bold; padding: 4px 8px; border-radius: 4px;');
console.log('This prototype demonstrates the R2 Ready Alpha Recruitment Hub structure.');
console.log('Key features: 3-phase intake, pipeline screening, structured feedback, admin reporting.');
console.log('All data is simulated. No backend integration.');
console.log('For questions, contact: alpha@wrekdtech.example');
