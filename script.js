
/* JavaScript file that adds interactive functionality to the website */

// Wait for the entire HTML document to load before running JavaScript
document.addEventListener('DOMContentLoaded', function() {
  
  // Wrap all functionality in try-catch to handle errors gracefully
  try {
    
    /* PERSONALIZATION FEATURE */
    // Get references to DOM elements for the personalization section
    const personalizeBtn = document.getElementById("personalizeBtn");
    const visitorNameInput = document.getElementById("visitorName");
    const messageArea = document.getElementById("personalMessage");
    
    // Check if all personalization elements exist on the current page
    if (personalizeBtn && visitorNameInput && messageArea) {
      // Add click event listener to the personalize button
      personalizeBtn.addEventListener("click", function(){
        // Get the name entered by the user
        const name = visitorNameInput.value;
        // Display personalized message (uses "friend" if no name entered)
        messageArea.textContent = `Thank you, ${name || "friend"}, for supporting our cause!`;
      });
    }

    /* FACT GENERATOR FEATURE */
    // Array containing educational facts about current political issues
    const facts = [
      "Donald Trump banned the U.S. military from recruiting transgender individuals.",
      "Donald Trump withdrew The United States from the Paris Climate Agreement.",
      "Donald Trump withdrew The United States from the World Health Organization.",
      "Right now, over 10,000 unaccompanied children are in the U.S. immigration custody.",
      "Within the first six months of Trump's presidency, at least 12 people have died, and over 140,000 individuals have been detected and deported due to Trump's Mass Deportation ICE Raids.",
      "The Big Beautiful Bill gives billionaires tax cuts while cutting SNAP food assistance by $290 billion, $350 billion from higher education, and Medicaid by $300 billion.",
      "Donald Trump announced the largest migrant deportation operation in American History.",
      "Donald Trump renamed the Gulf of Mexico to the Gulf of America."
    ];

    // Keep track of which fact to show next (starts at 0)
    let factIndex = 0;
    
    // Get references to fact generator elements
    const factBtn = document.getElementById("factBtn");
    const factDisplay = document.getElementById("factDisplay");
    
    // Check if fact generator elements exist on the current page
    if (factBtn && factDisplay) {
      // Add click event listener to the fact button
      factBtn.addEventListener("click", function() {
        // Display the current fact
        factDisplay.textContent = facts[factIndex];
        // Move to next fact, loop back to beginning when we reach the end
        factIndex = (factIndex + 1) % facts.length; 
      });
    }

  } catch (error) {
    // Log a message if there are any errors (non-critical)
    console.log("JavaScript initialization complete - some interactive elements may not be available on this page.");
  }

});
