// Initialize animations on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe elements with animation
document.addEventListener('DOMContentLoaded', () => {
  // Animate cards
  document.querySelectorAll('.card, .skill-card, .project-card, .timeline-item').forEach(el => {
    el.style.opacity = "0";
    observer.observe(el);
  });

  // Initialize contact form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', handleSubmit);
  }
});

// Initialize animations
document.addEventListener('DOMContentLoaded', () => {
  // Animation observer
  const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        if (entry.target.classList.contains('skill-card')) {
          entry.target.style.opacity = 1;
          entry.target.style.transform = 'translateY(0)';
        }
      }
    });
  }, { 
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  });

  // Observe elements for animation
  document.querySelectorAll('.card, .skill-card, .project-card, .timeline-item').forEach(el => {
    if (el.classList.contains('skill-card')) {
      el.style.opacity = 0;
      el.style.transform = 'translateY(20px)';
    }
    animationObserver.observe(el);
  });

  // Handle contact form validation and submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const inputs = contactForm.querySelectorAll('input, textarea');
    
    // Add validation on input
    inputs.forEach(input => {
      input.addEventListener('input', function() {
        validateInput(this);
      });

      input.addEventListener('blur', function() {
        validateInput(this);
      });
    });

    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      let isValid = true;

      // Validate all inputs
      inputs.forEach(input => {
        if (!validateInput(input)) {
          isValid = false;
        }
      });

      if (isValid) {
        const submitBtn = this.querySelector('.submit-btn');
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        // Prepare the template parameters
        const templateParams = {
          user_name: this.querySelector('#user_name').value,
          user_email: this.querySelector('#user_email').value,
          user_subject: this.querySelector('#user_subject').value,
          message: this.querySelector('#message').value
        };

        // Send the email using EmailJS
        emailjs.send(
          'service_7crqv9m', // EmailJS service ID
          'template_r13ymcl', // EmailJS template ID
          templateParams
        )
        .then(() => {
          submitBtn.innerHTML = '<i class="fas fa-check"></i> Sent!';
          submitBtn.style.background = 'var(--success-color)';
          
          // Show success message
          const successMessage = document.createElement('div');
          successMessage.className = 'success-message';
          successMessage.innerHTML = '<i class="fas fa-check-circle"></i> Thank you! Your message has been sent successfully.';
          contactForm.appendChild(successMessage);

          setTimeout(() => {
            this.reset();
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            submitBtn.style.background = '';
            submitBtn.disabled = false;
            successMessage.remove();
          }, 3000);
        })
        .catch(error => {
          submitBtn.innerHTML = '<i class="fas fa-exclamation-circle"></i> Failed to send';
          submitBtn.style.background = 'var(--error-color)';
          
          // Show error message
          const errorMessage = document.createElement('div');
          errorMessage.className = 'error-message';
          errorMessage.innerHTML = '<i class="fas fa-exclamation-circle"></i> Sorry, there was an error sending your message. Please try again.';
          contactForm.appendChild(errorMessage);

          setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            submitBtn.style.background = '';
            submitBtn.disabled = false;
            errorMessage.remove();
          }, 3000);
        });
      }
    });
  }

  // Input validation function
  function validateInput(input) {
    const formGroup = input.closest('.form-group');
    const errorMessage = formGroup.querySelector('.error-message');
    let isValid = true;

    formGroup.classList.remove('error', 'success');

    if (input.value.trim() === '') {
      formGroup.classList.add('error');
      errorMessage.style.display = 'block';
      isValid = false;
    } else if (input.type === 'email' && !isValidEmail(input.value)) {
      formGroup.classList.add('error');
      errorMessage.style.display = 'block';
      isValid = false;
    } else {
      formGroup.classList.add('success');
      errorMessage.style.display = 'none';
    }

    return isValid;
  }

  // Email validation helper
  function isValidEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }

  // Add hover effect to project cards
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
});

// Handle resume download with tracking
function handleResumeDownload() {
  // Send download event to EmailJS
  emailjs.send(
    'service_7crqv9m',
    'template_r13ymcl',
    {
      user_name: 'Resume Download',
      user_email: 'system@notification',
      user_subject: 'Resume Download Alert',
      message: `Someone downloaded your resume on ${new Date().toLocaleString()}`
    }
  ).then(() => {
    console.log('Download tracked successfully');
  }).catch(console.error);

  // Trigger the download
  const link = document.createElement('a');
  link.href = 'docs/Tushar_Goyal_Resume.pdf';
  link.download = 'Tushar_Goyal_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function toggleTheme() {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  
  // Update CSS variables for theme colors
  document.documentElement.style.setProperty('--background-dark', isLight ? '#f0f2f5' : '#121212');
  document.documentElement.style.setProperty('--background-light', isLight ? '#ffffff' : '#1e1e24');
  document.documentElement.style.setProperty('--text-color', isLight ? '#333333' : '#e0e0e0');
  document.documentElement.style.setProperty('--card-background', isLight ? 'rgba(255, 255, 255, 0.9)' : 'rgba(26, 26, 26, 0.8)');
  document.documentElement.style.setProperty('--secondary-text', isLight ? '#666666' : '#b0b0b0');
  
  // Update body background
  document.body.style.background = `linear-gradient(to bottom right, var(--background-dark), var(--background-light))`;
  document.body.style.color = `var(--text-color)`;
}
