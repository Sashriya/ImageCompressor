 const fileInput = document.getElementById('file');
    const compressedImageEl = document.getElementById('CompressedImage');
    const download = document.getElementById('download');
    const qualityInput = document.getElementById('quality');
    const p = document.querySelector('p');
    document.getElementById('compress').addEventListener('click', () => {
      const file = fileInput.files[0];
      if (!file) {
        alert("Please select an image first!");
        return;
      }
      const reader = new FileReader();
      reader.onload = function () {
        const img = new Image();
        img.src = reader.result;
        img.onload = function () {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          const maxDimension = 1000;
          let width = img.naturalWidth;
          let height = img.naturalHeight;
          if (width > height && width > maxDimension) {
            height *= maxDimension / width;
            width = maxDimension;
          } else if (height > maxDimension) {
            width *= maxDimension / height;
            height = maxDimension;
          }
          canvas.width = width;
          canvas.height = height;
          ctx.drawImage(img, 0, 0, width, height);
          let quality = parseFloat(qualityInput.value);
          if (isNaN(quality) || quality <= 0 || quality > 1) {
            quality = 0.5;
            alert("Invalid quality value! Using default 0.5");
            qualityInput.value.toFixed(1);
          }
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          compressedImageEl.src = dataUrl;
          compressedImageEl.style.display = 'block';
          download.href = dataUrl;
          download.download = 'compressed-image.jpg';
          download.style.display = 'block';
          p.style.display = 'block';
        };
      };
      reader.readAsDataURL(file);
    });