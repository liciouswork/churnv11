// Handle Signup Form Submission
document.getElementById('signupForm').addEventListener('Submit', async function(event) {
    event.preventDefault();
  
    const securityId = document.getElementById('securityId').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
  
    try {
      
      const response = await fetch('/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ securityId, email, password }),
      });
  
      const result = await response.json();
  
      if (result.status === 'success') {
        alert('Signup successful!');
        redirectToHome(); // Redirect to home page
      } else {
        alert(result.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong. Please try again.');
    }
  });
  function redirectToHome() {
    window.location.href = "project.html"; // Ensure this matches your homepage filename
  };