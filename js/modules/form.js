function getMessage(field) {
  const value = field.value.trim();

  if (!value) {
    return `Please enter your ${field.name}.`;
  }

  if (field.name === "email") {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(value)) {
      return "Please enter a valid email address.";
    }
  }

  if (field.name === "message" && value.length < 20) {
    return "Please enter at least 20 characters so I have enough context.";
  }

  return "";
}

function setFieldState(field, message) {
  const errorTarget = document.querySelector(`[data-error-for="${field.name}"]`);
  const isInvalid = Boolean(message);

  field.setAttribute("aria-invalid", String(isInvalid));

  if (errorTarget) {
    errorTarget.textContent = message;
  }
}

function clearFormState(form) {
  form.querySelectorAll("input, textarea").forEach((field) => {
    field.removeAttribute("aria-invalid");
    setFieldState(field, "");
  });
}

export function initContactForm(contactData) {
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status") || document.querySelector(".form-status");

  if (!form || !status) {
    console.error('Form or status element not found');
    return;
  }

  const fields = [...form.querySelectorAll("input, textarea")];

  const validateField = (field) => {
    const message = getMessage(field);
    setFieldState(field, message);
    return !message;
  };

  fields.forEach((field) => {
    field.addEventListener("blur", () => {
      validateField(field);
    });

    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const allValid = fields.every((field) => validateField(field));

    status.className = "form-status";

    if (!allValid) {
      status.classList.add("is-error");
      status.textContent = "Please review the highlighted fields and try again.";
      return;
    }

    // Show loading state
    status.classList.add("is-success");
    status.textContent = "Sending your message...";

    try {
      // Create URL-encoded form data
      const formData = new URLSearchParams();
      formData.append('name', form.querySelector('#name').value.trim());
      formData.append('email', form.querySelector('#email').value.trim());
      formData.append('message', form.querySelector('#message').value.trim());

      const response = await fetch(form.action, {
        method: 'POST', // Explicitly set POST method
        body: formData,
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Accept': 'application/json'
        }
      });

      let responseData;
      const contentType = response.headers.get('content-type');

      if (contentType && contentType.includes('application/json')) {
        responseData = await response.json();
      } else {
        const textResponse = await response.text();
        // Try to parse as JSON anyway
        try {
          responseData = JSON.parse(textResponse);
        } catch {
          responseData = { error: 'Invalid response format' };
        }
      }

      // Formspree returns 200 OK for both success and some errors
      // Check for success indicators or handle redirects
      if (response.ok) {
        // Check if it's a redirect (Formspree sometimes redirects to success page)
        if (response.redirected || response.url.includes('formspree.io') && !response.url.includes('/f/')) {
          status.textContent = "Thank you! Your message has been sent successfully.";
          form.reset();
          clearFormState(form);
        } else if (contentType && contentType.includes('application/json')) {
          // JSON response
          if (responseData.ok === true || responseData.success === true || (!responseData.error && !responseData.message)) {
            status.textContent = "Thank you! Your message has been sent successfully.";
            form.reset();
            clearFormState(form);
          } else {
            // JSON error response
            const errorMsg = responseData.error || responseData.message || 'Unknown error';
            throw new Error(errorMsg);
          }
        } else {
          // Non-JSON response (likely HTML success page)
          status.textContent = "Thank you! Your message has been sent successfully.";
          form.reset();
          clearFormState(form);
        }
      } else {
        // HTTP error status
        const errorMsg = responseData.error || responseData.message || `HTTP ${response.status} error`;
        throw new Error(errorMsg);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      status.className = "form-status is-error";

      // Provide more specific error messages
      let errorMessage = "Sorry, there was an error sending your message.";
      if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        errorMessage += " Please check your internet connection.";
      } else if (error.message.includes('CORS')) {
        errorMessage += " The form service may not be configured for this domain.";
      } else if (error.message) {
        errorMessage += ` ${error.message}`;
      }

      errorMessage += " Please try again or contact me directly.";

      status.textContent = errorMessage;

      // Optional: Add a fallback mailto link
      if (error.message.includes('CORS') || error.message.includes('Invalid response')) {
        setTimeout(() => {
          status.innerHTML += ' <a href="#" id="mailto-fallback" style="color: var(--color-primary);">Send via email client instead</a>';

          document.getElementById('mailto-fallback')?.addEventListener('click', (e) => {
            e.preventDefault();
            const destinationEmail = contactData?.email || "dalzomung.mung@gmail.com";
            const values = {
              name: form.querySelector('#name').value.trim(),
              email: form.querySelector('#email').value.trim(),
              message: form.querySelector('#message').value.trim()
            };

            const subject = `Portfolio inquiry from ${values.name}`;
            const body = `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`;
            window.location.href = `mailto:${destinationEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
          });
        }, 2000);
      }
    }
  });
}
