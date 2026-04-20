window.addEventListener("load", function(){
    // Pre-fill email from localStorage if user is logged in
    let email = localStorage.getItem('email');
    if (email) {
        document.getElementById('email').value = email;
    }
    
    // Check if address already submitted, if so show confirmation
    let savedAddress = localStorage.getItem('address');
    if (savedAddress) {
        // If form was already completed, show confirmation
        let addressForm = document.getElementById('address-form-section');
        let confirmationSection = document.getElementById('checkout-overlay');
        addressForm.style.display = 'none';
        confirmationSection.style.display = 'block';
        
        clearCart();
        showCheckAnimation();
        addDate();
        displayOrderConfirmation();
        
        let totalPrice = document.getElementById("total_price");
        let total = localStorage.getItem('total price');
        if (total) {
            total = parseFloat(total);
            totalPrice.innerHTML = `₹${Math.round(total)}`;
        } else {
            totalPrice.innerHTML = `₹0`;
        }
    }
})

function submitAddressForm(event) {
    event.preventDefault();
    
    // Clear previous error messages
    let errorPreview = document.getElementById('errorMessages');
    errorPreview.innerHTML = '';
    
    // Get form values
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const streetAddress = document.getElementById('streetAddress').value.trim();
    const apartment = document.getElementById('apartment').value.trim();
    const city = document.getElementById('city').value.trim();
    const state = document.getElementById('state').value.trim();
    const postalCode = document.getElementById('postalCode').value.trim();
    const country = document.getElementById('country').value;
    
    // Validation
    let errors = [];
    
    if (!firstName) {
        errors.push("First name is required");
    }
    if (!lastName) {
        errors.push("Last name is required");
    }
    if (!email || !isValidEmail(email)) {
        errors.push("Valid email is required");
    }
    if (!phone || !isValidPhone(phone)) {
        errors.push("Valid phone number is required");
    }
    if (!streetAddress) {
        errors.push("Street address is required");
    }
    if (!city) {
        errors.push("City is required");
    }
    if (!state) {
        errors.push("State/Province is required");
    }
    if (!postalCode) {
        errors.push("Postal code is required");
    }
    if (!country) {
        errors.push("Country is required");
    }
    
    if (errors.length > 0) {
        errors.forEach(error => {
            let errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.textContent = '✗ ' + error;
            errorPreview.appendChild(errorDiv);
        });
        return;
    }
    
    // Create address object
    const address = {
        firstName,
        lastName,
        email,
        phone,
        streetAddress,
        apartment,
        city,
        state,
        postalCode,
        country,
        timestamp: new Date().toLocaleString()
    };
    
    // Save address to localStorage
    localStorage.setItem('address', JSON.stringify(address));
    
    // Hide form section and show confirmation
    const addressFormSection = document.getElementById('address-form-section');
    const checkoutOverlay = document.getElementById('checkout-overlay');
    
    addressFormSection.style.display = 'none';
    checkoutOverlay.style.display = 'block';
    
    clearCart();
    showCheckAnimation();
    addDate();
    displayOrderConfirmation();
    
    let totalPrice = document.getElementById("total_price");
    let total = localStorage.getItem('total price');
    if (total) {
        total = parseFloat(total);
        totalPrice.innerHTML = `₹${Math.round(total)}`;
    } else {
        totalPrice.innerHTML = `₹0`;
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    // Basic phone validation - allow formats with numbers, spaces, dashes, +, ()
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

function displayOrderConfirmation() {
    const savedAddress = localStorage.getItem('address');
    if (savedAddress) {
        const address = JSON.parse(savedAddress);
        const addressDisplay = document.getElementById('displayAddress');
        
        let fullAddress = `${address.firstName} ${address.lastName}<br>`;
        fullAddress += `${address.streetAddress}`;
        if (address.apartment) {
            fullAddress += `, ${address.apartment}`;
        }
        fullAddress += `<br>${address.city}, ${address.state} ${address.postalCode}<br>${address.country}`;
        
        addressDisplay.innerHTML = fullAddress;
    }
}

function showCheckAnimation(){
    const checkIconContainer = document.getElementById('checkoutIcon');
     checkIconContainer.innerHTML = '';
     const newCheckIcon = document.createElement('div');
     newCheckIcon.style.width = '200px';
     newCheckIcon.style.height = '200px';
     checkIconContainer.appendChild(newCheckIcon);
 
     lottie.loadAnimation({
         container: newCheckIcon,
         renderer: 'svg',
         loop: false,
         autoplay: true,
         path: 'json/AnimationCheckoutPage.json' 
     });
}

function addDate(){
    let date = document.getElementById("order_date");
    const now = new Date();
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    const day = now.getDate(); 
    const month = months[now.getMonth()]; 
    const year = now.getFullYear();
    date.innerHTML  = ` ${month} ${day},  ${year}`;
}
function clearCart() {
    localStorage.removeItem('cart');
}
function backHome() {
    // Clear address when user goes back to home
    localStorage.removeItem('address');
    window.location.href = "index.html"; 
}