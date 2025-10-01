function formValidation() {

    const username = document.getElementById('username').value.trim(); // แก้ไข id ที่ผิด
    const password = document.getElementById('pass').value.trim();
    const firstName = document.getElementById('fname').value.trim();
    const lastName = document.getElementById('lname').value.trim();
    const email = document.getElementById('email').value.trim();
    const address = document.getElementById('address').value.trim();
    const country = document.getElementById('country').value;
    const zip = document.getElementById('zip').value.trim();
    const job = document.getElementById('job').value.trim();
    const note = document.getElementById('subject').value.trim();

    const languageChecked = document.querySelectorAll('input[name="language"]:checked');
    
    const genderChecked = document.querySelector('input[name="gender"]:checked');

    clearErrorMessages();

    let isValid = true;
    let errorMessages = [];

    if (!username) {
        showError('username', 'Please enter a Username');
        errorMessages.push('Username cannot be empty');
        isValid = false;
    } else if (username.length < 5) {
        showError('username', 'Username must be at least 5 characters long');
        errorMessages.push('Username must be at least 5 characters long');
        isValid = false;
    } else if (username.length > 12) {
        showError('username', 'Username must not exceed 12 characters');
        errorMessages.push('Username must not exceed 12 characters');
        isValid = false;
    }

    if (!password) {
        showError('pass', 'Please enter a Password');
        errorMessages.push('Password cannot be empty');
        isValid = false;
    } else if (password.length < 6) {
        showError('pass', 'Password must be at least 6 characters long');
        errorMessages.push('Password must be at least 6 characters long');
        isValid = false;
    } else if (password.length > 16) {
        showError('pass', 'Password must not exceed 16 characters');
        errorMessages.push('Password must not exceed 16 characters');
        isValid = false;
    }

    if (!firstName) {
        showError('fname', 'Please enter your First Name');
        errorMessages.push('First Name cannot be empty');
        isValid = false;
    } else if (!isValidName(firstName)) {
        showError('fname', 'First Name must contain only letters');
        errorMessages.push('First Name cannot contain numbers');
        isValid = false;
    }

    if (!lastName) {
        showError('lname', 'Please enter your Last Name');
        errorMessages.push('Last Name cannot be empty');
        isValid = false;
    } else if (!isValidName(lastName)) {
        showError('lname', 'Last Name must contain only letters');
        errorMessages.push('Last Name cannot contain numbers');
        isValid = false;
    }

    if (!email) {
        showError('email', 'Please enter your Email');
        errorMessages.push('Email cannot be empty');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('email', 'Invalid email format (example: user@gmail.com)');
        errorMessages.push('Invalid email format');
        isValid = false;
    }

    if (!address) {
        showError('address', 'Please enter your Address');
        errorMessages.push('Address cannot be empty');
        isValid = false;
    }

    if (!country) {
        showError('country', 'Please select a Country');
        errorMessages.push('Country must be selected');
        isValid = false;
    }

    if (!zip) {
        showError('zip', 'Please enter your ZIP Code');
        errorMessages.push('ZIP Code cannot be empty');
        isValid = false;
    } else if (!isValidZipCode(zip)) {
        showError('zip', 'ZIP Code must be a 5-digit number');
        errorMessages.push('Invalid ZIP Code');
        isValid = false;
    }

    if (!job) {
        showError('job', 'Please select a Job Position');
        errorMessages.push('Job Position must be selected');
        isValid = false;
    }

    if (languageChecked.length === 0) {
        showLanguageError('Please select at least one Language');
        errorMessages.push('At least one Language must be selected');
        isValid = false;
    }

    if (!genderChecked) {
        showGenderError('Please select your Gender');
        errorMessages.push('Gender must be selected');
        isValid = false;
    }

    if (isValid) {
        showSuccessMessage('✅ All data is valid! Submitting form...');
        console.log('Form data:', {
            username, password, firstName, lastName, 
            email, address, country, zip, note,
            languages: Array.from(languageChecked).map(cb => cb.value),
            gender: genderChecked.value
        });
        return true;
    } else {
        showErrorSummary(errorMessages);
        return false;
    }
}

function isValidName(name) {
    const nameRegex = /^[a-zA-Zก-๙\s]+$/;
    return nameRegex.test(name);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidZipCode(zip) {
    const zipRegex = /^\d{5}$/;
    return zipRegex.test(zip);
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (!field) return;
    
    field.style.borderColor = '#dc2626';
    field.style.boxShadow = '0 0 0 3px rgba(220, 38, 38, 0.1)';
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #dc2626;
        font-size: 0.875rem;
        margin-top: 4px;
        font-weight: 500;
        display: block;
    `;
    
    field.parentNode.insertBefore(errorDiv, field.nextSibling);
}

function showLanguageError(message) {
    const languageContainer = document.querySelector('input[name="language"]').closest('div');

    // ลบ error เดิมออกก่อน กันข้อความซ้อน
    const oldError = languageContainer.parentNode.querySelector('.language-error');
    if (oldError) oldError.remove();

    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message language-error w-full'; // ✅ บังคับให้เต็มบรรทัด
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #dc2626;
        font-size: 0.875rem;
        margin-top: 4px;
        font-weight: 500;
        display: block;
    `;

    // ✅ แทรก error ใต้ languageContainer
    languageContainer.insertAdjacentElement('afterend', errorDiv);
}



function showGenderError(message) {
    const genderContainer = document.querySelector('input[name="gender"]').closest('div');

    // ลบ error เดิมออกก่อน (กันซ้อน)
    const oldError = genderContainer.querySelector('.gender-error');
    if (oldError) oldError.remove();

    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message gender-error w-full'; // ✅ ให้กินเต็มแถว
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #dc2626;
        font-size: 0.875rem;
        margin-top: 4px;
        font-weight: 500;
        display: block;
    `;

    // ✅ แทรกหลัง genderContainer ทั้ง block
    genderContainer.insertAdjacentElement('afterend', errorDiv);
}

function clearErrorMessages() {

    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(msg => msg.remove());

    const successMessages = document.querySelectorAll('.success-message');
    successMessages.forEach(msg => msg.remove());

    const errorSummaries = document.querySelectorAll('.error-summary');
    errorSummaries.forEach(summary => summary.remove());

    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.style.borderColor = '';
        input.style.boxShadow = '';
    });
}

function showSuccessMessage(message) {
    const form = document.querySelector('form');
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = message;
    successDiv.style.cssText = `
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        padding: 16px;
        border-radius: 8px;
        margin-bottom: 20px;
        text-align: center;
        font-weight: 600;
        animation: slideDown 0.5s ease-out;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    `;
    
    form.insertBefore(successDiv, form.firstChild);

    setTimeout(() => {
        if (successDiv.parentNode) {
            successDiv.remove();
        }
    }, 4000);
}


function clearFormHard(form) {

    form.querySelectorAll('input[type="text"], input[type="password"], input[type="email"], input[type="number"], input[type="tel"], input[type="url"], input[type="search"], input[type="date"], textarea')
        .forEach(el => el.value = '');

    form.querySelectorAll('input[type="checkbox"], input[type="radio"]').forEach(el => el.checked = false);

    form.querySelectorAll('select').forEach(sel => sel.selectedIndex = 0);
  }
  
  document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('form[name="registration"]');
    if (!form) return;
  
    form.setAttribute('novalidate', '');
  
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (formValidation()) {
        alert('🎉 submitted successfully!!');
        clearFormHard(form);
      }
    });
  });
  


  