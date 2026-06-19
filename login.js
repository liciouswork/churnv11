// Handle Login Form Submission
document.getElementById('loginForm').addEventListener('submit', async function(event) {
    event.preventDefault();
  
    const userId = document.getElementById('userId').value;
    const password = document.getElementById('password').value;
  
    try {
      const response = await fetch('/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId, password }),
      });
  
      const result = await response.json();
  
      if (result.status === 'success') {
        alert('Login successful!');
        window.location.href = 'project.html'; // Redirect to home page
      } else {
        alert(result.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong. Please try again.');
    }
  })
  
  function redirectToSignup() {
    window.location.href = 'signup.html'; // Redirect to your signup page
  };
  function redirectToHome() {
    window.location.href = "project.html"; // Ensure this matches your homepage filename
  };