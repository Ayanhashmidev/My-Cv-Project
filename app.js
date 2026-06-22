
   document.getElementById('photoInput').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(ev) {
        const img = document.getElementById('profilePic');
        const placeholder = document.getElementById('placeholderIcon');
        img.src = ev.target.result;
        img.style.display = 'block';
        placeholder.style.display = 'none';
      }
      reader.readAsDataURL(file);
    }
  });
