// ========================================
// GLOBAL UTILITY FUNCTIONS
// ========================================

// Toggle Sidebar
function toggleSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  const body = document.body;
  if (sidebar) sidebar.classList.toggle('active');
  if (overlay) overlay.classList.toggle('active');
  if (body) body.classList.toggle('sidebar-open');
}

// Custom dropdown functions
function toggleDropdown(dropdownId) {
    const dropdown = document.getElementById(dropdownId);
    const selected = dropdown.previousElementSibling;
    
    // Close all other dropdowns
    document.querySelectorAll('.dropdown-options').forEach(d => {
        if (d.id !== dropdownId) {
            d.classList.remove('active');
            d.previousElementSibling.classList.remove('active');
        }
    });
    
    dropdown.classList.toggle('active');
    selected.classList.toggle('active');
}

// ========================================
// PROFILE FUNCTIONS
// ========================================

function toggleProfileDropdown(event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    
    const container = document.getElementById('profileContainer');
    const dropdown = document.getElementById('profileDropdown');
    if (!container || !dropdown) return;
    
    const isActive = container.classList.contains('active');
    
    // Close all other dropdowns first
    document.querySelectorAll('.dropdown-options').forEach(d => {
        d.classList.remove('active');
        const selected = d.previousElementSibling;
        if (selected) selected.classList.remove('active');
    });
    
    // Toggle current dropdown
    if (isActive) {
        container.classList.remove('active');
        dropdown.classList.remove('active');
    } else {
        container.classList.add('active');
        dropdown.classList.add('active');
    }
}

function logout(event) {
    event.preventDefault();
    event.stopPropagation();
    const profile = document.getElementById('profileContainer');
    const loginBtn = document.getElementById('loginBtn');
    if (profile) profile.style.display = 'none';
    if (loginBtn) loginBtn.style.display = 'flex';
    alert('Logged out successfully!');
}

function login() {
    const profile = document.getElementById('profileContainer');
    const loginBtn = document.getElementById('loginBtn');
    if (profile) profile.style.display = 'flex';
    if (loginBtn) loginBtn.style.display = 'none';
    alert('Logged in successfully!');
}

// Initialize custom selects for settings page
const initSettingsSelects = () => {
  // Theme select
  const themeSelect = document.getElementById('themeSelect');
  if (themeSelect) {
    const select = themeSelect.querySelector('select');
    if (select) {
      // Create trigger button
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'custom-select-trigger';
      trigger.textContent = select.options[select.selectedIndex].text;
      
      // Create dropdown
      const dropdown = document.createElement('div');
      dropdown.className = 'custom-select-dropdown';
      
      // Add options
      Array.from(select.options).forEach(option => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'custom-select-option';
        optionDiv.textContent = option.text;
        optionDiv.dataset.value = option.value;
        if (option.selected) optionDiv.classList.add('selected');
        
        optionDiv.addEventListener('click', () => {
          select.value = option.value;
          trigger.textContent = option.text;
          dropdown.querySelectorAll('.custom-select-option').forEach(o => o.classList.remove('selected'));
          optionDiv.classList.add('selected');
          themeSelect.classList.remove('active');
          select.dispatchEvent(new Event('change'));
        });
        
        dropdown.appendChild(optionDiv);
      });
      
      themeSelect.appendChild(trigger);
      themeSelect.appendChild(dropdown);
      
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        themeSelect.classList.toggle('active');
      });
    }
  }
  
  // Text size select
  const textSizeSelect = document.getElementById('textSizeSelect');
  if (textSizeSelect) {
    const select = textSizeSelect.querySelector('select');
    if (select) {
      // Create trigger button
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'custom-select-trigger';
      trigger.textContent = select.options[select.selectedIndex].text;
      
      // Create dropdown
      const dropdown = document.createElement('div');
      dropdown.className = 'custom-select-dropdown';
      
      // Add options
      Array.from(select.options).forEach(option => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'custom-select-option';
        optionDiv.textContent = option.text;
        optionDiv.dataset.value = option.value;
        if (option.selected) optionDiv.classList.add('selected');
        
        optionDiv.addEventListener('click', () => {
          select.value = option.value;
          trigger.textContent = option.text;
          dropdown.querySelectorAll('.custom-select-option').forEach(o => o.classList.remove('selected'));
          optionDiv.classList.add('selected');
          textSizeSelect.classList.remove('active');
          select.dispatchEvent(new Event('change'));
        });
        
        dropdown.appendChild(optionDiv);
      });
      
      textSizeSelect.appendChild(trigger);
      textSizeSelect.appendChild(dropdown);
      
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        textSizeSelect.classList.toggle('active');
      });
    }
  }
};

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', initSettingsSelects);

// ========================================
// NAVIGATION & SIDEBAR
// ========================================

// Highlight current sidebar link based on URL
document.addEventListener('DOMContentLoaded', function () {
  const links = document.querySelectorAll('.sidebar-menu a');
  if (!links.length) return;
  const originalActive = document.querySelector('.sidebar-menu a.active');

  // Normalize current path
  let currentPath = decodeURIComponent(window.location.pathname || '/');
  // Treat directories as index.html or main.html
  if (currentPath.endsWith('/')) {
    currentPath += 'main.html'; // Default to main.html
  }
  
  // Handle root path
  if (currentPath === '/' || currentPath === '/main.html' || currentPath === '/index.html') {
    currentPath = '/main.html';
  }

  // Helper to normalize link path
  const normalize = (href) => {
    try {
      const url = new URL(href, window.location.origin);
      let p = decodeURIComponent(url.pathname);
      if (p.endsWith('/')) p += 'main.html';
      // Handle index.html references
      if (p.includes('/index.html')) {
        p = p.replace('/index.html', '/main.html');
      }
      return p;
    } catch (e) {
      return href;
    }
  };

  let matched = false;

  // First pass: exact match
  links.forEach((a) => {
    const href = a.getAttribute('href') || '';
    if (!href || href.startsWith('#')) return;
    const linkPath = normalize(href);
    if (linkPath === currentPath) {
      links.forEach((n) => n.classList.remove('active'));
      a.classList.add('active');
      matched = true;
    }
  });

  // Fallback: partial match by filename if no exact match
  if (!matched) {
    const curFile = currentPath.split('/').pop();
    links.forEach((a) => {
      const href = a.getAttribute('href') || '';
      if (!href || href.startsWith('#')) return;
      const linkFile = normalize(href).split('/').pop();
      // Handle main.html vs index.html
      if ((linkFile === curFile) || 
          (linkFile === 'main.html' && curFile === 'index.html') ||
          (linkFile === 'index.html' && curFile === 'main.html')) {
        links.forEach((n) => n.classList.remove('active'));
        a.classList.add('active');
        matched = true;
      }
    });
  }

  // If still no match, restore the original active (do not clear it)
  if (!matched && originalActive) {
    originalActive.classList.add('active');
  }
});

// ========================================
// ANNOUNCEMENT CREATION
// ========================================

// Close Modal
const closeIcon = document.querySelector('.modal-header .ri-close-line');
if (closeIcon) {
  closeIcon.addEventListener('click', function () {
    if (confirm('Are you sure you want to close this form?')) {
      window.location.href = '/PORTAL/html/announcement.html';
    }
  });
}

// Custom Select (guarded)
const selectSelected = document.querySelector('.select-selected');
const selectOptions = document.querySelector('.select-options');
const options = document.querySelectorAll('.option');

if (selectSelected && selectOptions) {
  selectSelected.addEventListener('click', function () {
    const willOpen = !selectOptions.classList.contains('active');
    this.classList.toggle('active');
    selectOptions.classList.toggle('active');

    if (willOpen) {
      selectOptions.classList.remove('open-up');
      const rect = this.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const estimatedHeight = Math.min(240, selectOptions.scrollHeight || 240);
      if (spaceBelow < estimatedHeight + 12) {
        selectOptions.classList.add('open-up');
      }
    } else {
      selectOptions.classList.remove('open-up');
    }
  });

  options.forEach(option => {
    option.addEventListener('click', function () {
      selectSelected.textContent = this.textContent;
      selectSelected.classList.remove('active');
      selectOptions.classList.remove('active');
    });
  });
}

// Publish Toggle (guarded)
const publishToggle = document.getElementById('publish-toggle');
const publishLabel = document.getElementById('publish-label');
if (publishToggle && publishLabel) {
  publishToggle.addEventListener('change', function () {
    publishLabel.textContent = this.checked ? 'Published' : 'Draft Mode';
  });
}

// Initialize Flatpickr (only if field exists)
if (typeof flatpickr === 'function' && document.querySelector('#postedDate')) {
  flatpickr('#postedDate', {
    dateFormat: 'F j, Y',
    altInput: false,
    allowInput: false,
    clickOpens: true,
    defaultDate: 'today',
    disableMobile: true,
    appendTo: document.body
  });
}

// Create Announcement
const createBtn = document.querySelector('.btn-create');
if (createBtn) {
  createBtn.addEventListener('click', function () {
    const titleEl = document.getElementById('title');
    const descEl = document.getElementById('description');
    const dateEl = document.getElementById('postedDate');
    const statusText = selectSelected ? selectSelected.textContent : '';
    const published = !!(publishToggle && publishToggle.checked);

    const title = titleEl ? titleEl.value.trim() : '';
    const description = descEl ? descEl.value.trim() : '';
    const date = dateEl ? dateEl.value.trim() : '';

    if (!title || !description || !date) {
      alert('Please fill in all required fields!');
      return;
    }

    console.log({ title, description, date, status: statusText, published });
    alert('Announcement created successfully!');
  });
}

// Cancel Button
const cancelBtn = document.querySelector('.btn-cancel');
if (cancelBtn) {
  cancelBtn.addEventListener('click', function () {
    if (confirm('Are you sure you want to cancel? All changes will be lost.')) {
      window.location.href = '/PORTAL/html/announcement.html';
    }
  });
}

// ========================================
// LOGIN & SIGNUP FUNCTIONS
// ========================================

// Login functions
function selectSchool(element, value, text) {
    const selected = document.getElementById('school-selected');
    const hiddenInput = document.getElementById('signup-school');
    const dropdown = document.getElementById('school-dropdown');
    
    // Remove selected class from all options
    dropdown.querySelectorAll('.dropdown-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Add selected class to clicked option
    element.classList.add('selected');
    
    // Update selected text and value
    selected.textContent = text;
    selected.classList.add('has-value');
    hiddenInput.value = value;
    
    // Close dropdown
    dropdown.classList.remove('active');
    selected.classList.remove('active');
}

// Switch between login and signup tabs
function switchTab(tab) {
  const loginSection = document.getElementById('login-section');
  const signupSection = document.getElementById('signup-section');
  const tabButtons = document.querySelectorAll('.tab-btn');

  tabButtons.forEach(btn => btn.classList.remove('active'));

  if (tab === 'login') {
    loginSection.classList.add('active');
    signupSection.classList.remove('active');
    tabButtons[0].classList.add('active');
  } else {
    signupSection.classList.add('active');
    loginSection.classList.remove('active');
    tabButtons[1].classList.add('active');
  }
}

// Select user type
function selectUserType(type, section) {
  const cards = document.querySelectorAll(`#${section}-section .user-type-card`);
  cards.forEach(card => card.classList.remove('selected'));
  
  if (type === 'student') {
    cards[0].classList.add('selected');
  } else {
    cards[1].classList.add('selected');
  }

  document.getElementById(`${section}-user-type`).value = type;

  if (section === 'signup') {
    const studentFields = document.getElementById('student-fields');
    const adminFields = document.getElementById('admin-fields');
    const signupBtnText = document.getElementById('signup-btn-text');

    if (type === 'student') {
      studentFields.style.display = 'block';
      adminFields.style.display = 'none';
      signupBtnText.textContent = 'Create Account';
      document.getElementById('signup-student-id').required = true;
      document.getElementById('signup-school').required = true;
      document.getElementById('signup-employee-id').required = false;
    } else {
      studentFields.style.display = 'none';
      adminFields.style.display = 'block';
      signupBtnText.textContent = 'Request Admin Access';
      document.getElementById('signup-student-id').required = false;
      document.getElementById('signup-school').required = false;
      document.getElementById('signup-employee-id').required = true;
    }
  }
}

// Toggle password visibility
function togglePassword(inputId, icon) {
  const input = document.getElementById(inputId);
  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.remove('ri-eye-line');
    icon.classList.add('ri-eye-off-line');
  } else {
    input.type = 'password';
    icon.classList.remove('ri-eye-off-line');
    icon.classList.add('ri-eye-line');
  }
}

// Handle login
function handleLogin(event) {
  event.preventDefault();
  
  const userType = document.getElementById('login-user-type').value;
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;

  if (!email || !password) {
    showError('login-error', 'Please fill in all fields');
    return;
  }

  console.log('Login attempt:', { userType, email });

  alert(`Login successful as ${userType}!\n\nRedirecting to dashboard...`);

  if (userType === 'admin') {
    window.location.href = '/PORTAL/html/admin.html';
  } else {
    window.location.href = '../index.html';
  }
}

// Handle signup
function handleSignup(event) {
  event.preventDefault();

  const userType = document.getElementById('signup-user-type').value;
  const firstname = document.getElementById('signup-firstname').value;
  const lastname = document.getElementById('signup-lastname').value;
  const email = document.getElementById('signup-email').value;
  const password = document.getElementById('signup-password').value;
  const confirmPassword = document.getElementById('signup-confirm-password').value;

  if (password !== confirmPassword) {
    showError('signup-error', 'Passwords do not match');
    return;
  }

  if (password.length < 8) {
    showError('signup-error', 'Password must be at least 8 characters');
    return;
  }

  let userData = { userType, firstname, lastname, email, password };

  if (userType === 'student') {
    userData.studentId = document.getElementById('signup-student-id').value;
    userData.school = document.getElementById('signup-school').value;
  } else {
    userData.employeeId = document.getElementById('signup-employee-id').value;
    userData.position = document.getElementById('signup-position').value;
    userData.department = document.getElementById('signup-department').value;
  }

  console.log('Signup attempt:', userData);

  if (userType === 'admin') {
    alert('Admin access request submitted!\n\nYour request has been sent to the administrators for approval. You will receive an email once your account is activated.');
  } else {
    alert('Account created successfully!\n\nYou can now login with your credentials.');
  }

  switchTab('login');
  document.getElementById('signup-form').reset();
}

// Show error message
function showError(elementId, message) {
  const errorElement = document.getElementById(elementId);
  errorElement.textContent = message;
  errorElement.classList.add('show');

  setTimeout(() => {
    errorElement.classList.remove('show');
  }, 5000);
}

// Department dropdown behavior
function selectDepartment(element, value, text) {
  document.getElementById("department-selected").innerHTML = element.innerHTML;
  document.getElementById("signup-department").value = value;
  document.getElementById("department-dropdown").classList.remove("active");
}

// ========================================
// ADVANCED ANNOUNCEMENT CREATION
// ========================================

// Create New Announcement page logic (guarded)
document.addEventListener('DOMContentLoaded', function () {
  const announcementForm = document.getElementById('announcementForm');
  if (!announcementForm) return;

  // Date picker
  if (typeof flatpickr === 'function' && document.querySelector('#publishDate')) {
    flatpickr('#publishDate', {
      dateFormat: 'F j, Y',
      defaultDate: 'today',
      disableMobile: true
    });
  }

  // Custom select helper
  const initCustomSelect = (wrapperId, hiddenInputId) => {
    const wrapper = document.getElementById(wrapperId);
    const hidden = document.getElementById(hiddenInputId);
    if (!wrapper || !hidden) return;

    const trigger = wrapper.querySelector('.custom-select-trigger');
    const dropdown = wrapper.querySelector('.custom-select-dropdown');
    const options = wrapper.querySelectorAll('.custom-select-option');

    if (trigger) {
      trigger.addEventListener('click', () => {
        wrapper.classList.toggle('active');
      });
    }

    options.forEach(opt => {
      opt.addEventListener('click', () => {
        options.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        const label = opt.querySelector('span') ? opt.querySelector('span').textContent : opt.textContent;
        const span = trigger.querySelector('span');
        if (span) span.textContent = label;
        hidden.value = opt.getAttribute('data-value') || label;
        wrapper.classList.remove('active');
      });
    });

    document.addEventListener('click', (e) => {
      if (!wrapper.contains(e.target)) {
        wrapper.classList.remove('active');
      }
    });
  };

  initCustomSelect('categorySelect', 'category');
  initCustomSelect('statusSelect', 'status');
  initCustomSelect('prioritySelect', 'priority');

  // Tags
  const tagContainer = document.getElementById('tagContainer');
  const tagInput = document.getElementById('tagInput');
  if (tagContainer && tagInput) {
    const makeTag = (text) => {
      const t = document.createElement('span');
      t.className = 'tag';
      t.innerHTML = `${text}<button type="button" class="tag-remove" aria-label="Remove">&times;</button>`;
      t.querySelector('.tag-remove').addEventListener('click', () => t.remove());
      return t;
    };

    tagInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const v = tagInput.value.trim();
        if (v) {
          tagContainer.insertBefore(makeTag(v), tagInput);
          tagInput.value = '';
        }
      }
    });
  }

  // File uploads
  const fileInput = document.getElementById('fileInput');
  const fileList = document.getElementById('fileList');
  if (fileInput && fileList) {
    const renderFiles = (files) => {
      fileList.innerHTML = '';
      Array.from(files).forEach((f, idx) => {
        const item = document.createElement('div');
        item.className = 'file-item';
        item.innerHTML = `
          <div class="file-item-info">
            <i class="ri-file-list-2-line file-item-icon"></i>
            <span class="file-item-name">${f.name} (${Math.ceil(f.size/1024)} KB)</span>
          </div>
          <button type="button" class="file-item-remove" aria-label="Remove">&times;</button>
        `;
        item.querySelector('.file-item-remove').addEventListener('click', () => {
          const dt = new DataTransfer();
          Array.from(fileInput.files).forEach((file, i) => { if (i !== idx) dt.items.add(file); });
          fileInput.files = dt.files;
          renderFiles(fileInput.files);
        });
        fileList.appendChild(item);
      });
    };

    fileInput.addEventListener('change', () => renderFiles(fileInput.files));
  }

  // Save draft
  window.saveDraft = function () {
    alert('Draft saved locally. (No backend configured)');
  };

  // Submit
  announcementForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const data = {
      title: (document.getElementById('title')?.value || '').trim(),
      category: document.getElementById('category')?.value || '',
      status: document.getElementById('status')?.value || 'draft',
      priority: document.getElementById('priority')?.value || 'normal',
      publishDate: document.getElementById('publishDate')?.value || '',
      shortDescription: (document.getElementById('shortDescription')?.value || '').trim(),
      fullContent: (document.getElementById('fullContent')?.value || '').trim()
    };

    if (!data.title || !data.category || !data.publishDate || !data.shortDescription || !data.fullContent) {
      alert('Please fill in all required fields.');
      return;
    }

    console.log('Announcement created:', data);
    alert('Announcement created successfully!');
    window.location.href = '/PORTAL/html/admin.html';
  });
});

// ========================================
// SETTINGS FUNCTIONS
// ========================================

function toggleSetting(checkbox, settingName) {
    const status = checkbox.checked ? 'enabled' : 'disabled';
    console.log(`${settingName} has been ${status}`);
}

function saveSettings() {
    alert('All settings have been saved successfully!');
}

function toggleCustomDropdown(name) {
    const options = document.getElementById(`${name}-options`);
    const selected = document.getElementById(`${name}-selected`);
    const willOpen = !options.classList.contains('active');

     // Close other dropdowns
    document.querySelectorAll('.dropdown-options').forEach(d => {
        if (d.id !== `${name}-options`) d.classList.remove('active');
    });
    document.querySelectorAll('.setting-selected').forEach(s => {
        if (s.id !== `${name}-selected`) s.classList.remove('active');
    });

     options.classList.toggle('active');
    selected.classList.toggle('active');

     // Flip open direction if not enough space below
    if (willOpen) {
        options.classList.remove('open-up');
        const rect = selected.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        const est = Math.min(240, options.scrollHeight || 240);
        if (spaceBelow < est + 12) options.classList.add('open-up');
    } else {
        options.classList.remove('open-up');
    }
}

function selectCustomOption(name, el) {
    const selected = document.getElementById(`${name}-selected`);
    const valueInput = document.getElementById(`${name}-value`);
    const options = document.getElementById(`${name}-options`);

     options.querySelectorAll('.dropdown-option').forEach(opt => opt.classList.remove('selected'));
    el.classList.add('selected');

     selected.textContent = el.textContent;
    valueInput.value = el.getAttribute('data-value');

     selected.classList.remove('active');
    options.classList.remove('active');
    options.classList.remove('open-up');
}

// Close settings dropdowns when clicking outside
document.addEventListener('click', function(e) {
    // Close custom dropdowns
    if (!e.target.closest('.custom-dropdown')) {
        document.querySelectorAll('.dropdown-options').forEach(d => d.classList.remove('active'));
        document.querySelectorAll('.setting-selected').forEach(s => s.classList.remove('active'));
    }
    
    // Close custom selects
    if (!e.target.closest('.custom-select')) {
        document.querySelectorAll('.custom-select').forEach(select => {
            select.classList.remove('active');
        });
    }
    
    // Close profile dropdown only if clicking outside the sidebar-profile container
    const profileContainer = document.querySelector('.sidebar-profile');
    const profileDropdown = document.getElementById('profileDropdown');
    const profileContainerElement = document.getElementById('profileContainer');
    
    if (profileContainer && profileDropdown && profileContainerElement && !profileContainer.contains(e.target)) {
        profileDropdown.classList.remove('active');
        profileContainerElement.classList.remove('active');
    }
});
