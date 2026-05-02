
  const button = document.querySelector('.feedback-submit');     
  const textarea = document.querySelector('.feedback-textarea'); 
  const hint = document.getElementById('hint');               

  
  button.addEventListener('click', function() {
    
    // Check if empty
    if (textarea.value.trim() === "") {
      alert("Please type a message first!");
      return;
    }

    
    button.disabled = true;           
    button.textContent = "Sending...";
    button.style.opacity = "0.7";     

   
    setTimeout(() => {
        
      button.textContent = "Sent!";
      button.style.backgroundColor = "#28a745"; 
      button.style.opacity = "1";
     
     
      textarea.value = "";
      hint.style.display = "inline"; 

      
      setTimeout(() => {
        button.disabled = false;
        button.textContent = "Send us a message";
        button.style.backgroundColor = "crimson"; 
      }, 2000);

    }, 1500); 

  });
