/* JavaScript */
window.addEventListener('DOMContentLoaded', function() {
  console.log('Enterprise Application Loaded.');

  // Error handling and logging
  window.addEventListener('error', function(event) {
    console.error('Error occurred:', event.message);
    // Send error details to central logging server
  });

  // Example function to fetch data
  async function fetchData(endpoint) {
    try {
      const response = await fetch(endpoint);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      console.log('Data retrieved:', data);
    } catch (error) {
      console.error('Fetch error:', error);
    }
  }

  // Fetch users as example
  fetchData('/api/users');
});