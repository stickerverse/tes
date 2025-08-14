// Sticker Configurator JavaScript (Canvas Integrated)

// Global variables
let selectedMaterial = "vinyl";
let currentWidth = 1.7;
let currentHeight = 2;
let currentQuantity = 66;
let canvasInitialized = false;

// Initialize when the page loads
document.addEventListener("DOMContentLoaded", function () {
  // Setup event listeners
  setupEventListeners();

  // Apply material preview
  updateMaterialPreview();

  // Update pricing
  updatePricing();

  // Check for previously uploaded image
  restorePreviousUpload();

  // Initialize canvas integration
  initializeCanvasIntegration();
});

// Restore previously uploaded image if it exists
function restorePreviousUpload() {
  const savedImageData = sessionStorage.getItem("uploadedStickerImage");
  if (savedImageData) {
    const previewContainer = document.querySelector(".sticker-preview");
    const placeholder = document.querySelector(".preview-placeholder");

    if (previewContainer && placeholder) {
      // Hide the placeholder
      placeholder.style.display = "none";

      // Create or update the preview image
      let previewImg = previewContainer.querySelector(".uploaded-preview");
      if (!previewImg) {
        previewImg = document.createElement("img");
        previewImg.className = "uploaded-preview";
        previewContainer.appendChild(previewImg);
      }

      // Set the image source
      previewImg.src = savedImageData;
    }
  }
}

// Setup event listeners
function setupEventListeners() {
  // Material selection
  const materialOptions = document.querySelectorAll(".material-option");
  materialOptions.forEach((option) => {
    option.addEventListener("click", function () {
      // Remove selected class from all options
      materialOptions.forEach((opt) => opt.classList.remove("selected"));

      // Add selected class to clicked option
      this.classList.add("selected");

      // Update selected material
      selectedMaterial = this.dataset.material;

      // Update material preview and pricing
      updateMaterialPreview();
      updatePricing();
    });
  });

  // Dimension inputs
  const widthInput = document.getElementById("width");
  const heightInput = document.getElementById("height");
  const quantityInput = document.getElementById("quantity");

  if (widthInput) {
    widthInput.addEventListener("input", function () {
      currentWidth = parseFloat(this.value) || 1.7;
      updatePricing();
    });
  }

  if (heightInput) {
    heightInput.addEventListener("input", function () {
      currentHeight = parseFloat(this.value) || 2;
      updatePricing();
    });
  }

  if (quantityInput) {
    quantityInput.addEventListener("input", function () {
      currentQuantity = parseInt(this.value) || 1;
      updatePricing();
    });
  }

  // Add to cart button
  const addToCartButton = document.querySelector(".add-to-cart-button");
  if (addToCartButton) {
    addToCartButton.addEventListener("click", function () {
      addToCart();
    });
  }

  // Toolbar buttons (integrated with canvas functionality)
  const uploadButton = document.getElementById("upload-button");
  const fileUpload = document.getElementById("fileUpload");

  if (uploadButton) {
    uploadButton.addEventListener("click", function () {
      // Show canvas if not already visible
      showCanvas();
      // Trigger the hidden file input element
      if (fileUpload) {
        fileUpload.click();
      }
    });
  }

  if (fileUpload) {
    fileUpload.addEventListener("change", function (e) {
      if (this.files && this.files[0]) {
        const file = this.files[0];
        handleUploadedFileToCanvas(file);
      }
    });
  }

  const textButton = document.getElementById("text-button");
  if (textButton) {
    textButton.addEventListener("click", function () {
      // Show canvas and add text functionality
      showCanvas();
      if (window.canvas && typeof addTextToCanvas === 'function') {
        // Simulate text input for demonstration
        const textInput = prompt("Enter text to add:");
        if (textInput) {
          addTextToCanvasDirectly(textInput);
        }
      }
    });
  }

  const clipartButton = document.getElementById("clipart-button");
  if (clipartButton) {
    clipartButton.addEventListener("click", function () {
      // Show clipart panel
      const clipartPanel = document.getElementById("clipartLibraryPanel");
      if (clipartPanel) {
        clipartPanel.style.display = "block";
        showCanvas();
      }
    });
  }

  const cutlineButton = document.getElementById("cutline-button");
  if (cutlineButton) {
    cutlineButton.addEventListener("click", function () {
      // Show canvas and toggle cutline
      showCanvas();
      if (window.canvas && typeof updateShapeMask === 'function') {
        // Cycle through shape options
        cycleShapeOptions();
      }
    });
  }

  const materialButton = document.getElementById("material-button");
  if (materialButton) {
    materialButton.addEventListener("click", function () {
      // Scroll to material section
      const materialSection = document.querySelector(".material-section");
      if (materialSection) {
        materialSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
}

// Update material preview
function updateMaterialPreview() {
  const priceLabel = document.querySelector(".price-label");
  if (priceLabel) {
    // Capitalize first letter and handle special cases
    let displayName = selectedMaterial
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    priceLabel.textContent = displayName;
  }
}

// Update pricing based on current selections
function updatePricing() {
  const area = currentWidth * currentHeight;
  let basePrice = 0.5; // Base price per square inch

  // Material multipliers
  const materialMultipliers = {
    vinyl: 1.0,
    holographic: 1.5,
    transparent: 1.2,
    glitter: 1.8,
    mirror: 2.0,
    "pixie-dust": 2.2,
    prismatic: 1.7,
    "brushed-aluminum": 2.5,
  };

  const multiplier = materialMultipliers[selectedMaterial] || 1.0;
  const unitPrice = area * basePrice * multiplier;

  // Quantity discounts
  let quantityMultiplier = 1.0;
  if (currentQuantity >= 100) {
    quantityMultiplier = 0.8;
  } else if (currentQuantity >= 50) {
    quantityMultiplier = 0.9;
  }

  const totalPrice = unitPrice * currentQuantity * quantityMultiplier;

  // Update price display
  const priceValue = document.querySelector(".price-value");
  const totalValue = document.querySelector(".total-value");

  if (priceValue) {
    priceValue.textContent = `$${unitPrice.toFixed(2)}`;
  }

  if (totalValue) {
    totalValue.textContent = `$${totalPrice.toFixed(2)}`;
  }
}

// Add to cart functionality
function addToCart() {
  const cartItem = {
    type: "die-cut-sticker",
    material: selectedMaterial,
    width: currentWidth,
    height: currentHeight,
    quantity: currentQuantity,
    unitPrice: parseFloat(
      document.querySelector(".price-value")?.textContent.replace("$", "") ||
        "0"
    ),
    totalPrice: parseFloat(
      document.querySelector(".total-value")?.textContent.replace("$", "") ||
        "0"
    ),
    comment: document.getElementById("comment")?.value || "",
    imageData: sessionStorage.getItem("uploadedStickerImage") || "",
  };

  // Store in localStorage (simple cart implementation)
  let cart = JSON.parse(localStorage.getItem("stickerCart") || "[]");
  cart.push(cartItem);
  localStorage.setItem("stickerCart", JSON.stringify(cart));

  // Show confirmation
  alert(`Added ${currentQuantity} ${selectedMaterial} stickers to cart!`);

  // Optional: redirect to cart or show cart modal
  console.log("Cart item added:", cartItem);
}

// Utility functions
function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

function getMaterialDisplayName(material) {
  return material
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// Handle uploaded artwork files
function handleUploadedFile(file) {
  // Check if file is an image
  if (!file.type.match("image.*")) {
    alert("Please select an image file (JPEG, PNG, etc.)");
    return;
  }

  // Check file size (limit to 10MB)
  if (file.size > 10 * 1024 * 1024) {
    alert("File is too large. Please select a file smaller than 10MB.");
    return;
  }

  // Create a preview of the uploaded image
  const reader = new FileReader();
  reader.onload = function (e) {
    // Get the preview container and placeholder
    const previewContainer = document.querySelector(".sticker-preview");
    const placeholder = document.querySelector(".preview-placeholder");

    if (previewContainer) {
      // Hide the placeholder
      if (placeholder) {
        placeholder.style.display = "none";
      }

      // Create or update the preview image
      let previewImg = previewContainer.querySelector(".uploaded-preview");
      if (!previewImg) {
        previewImg = document.createElement("img");
        previewImg.className = "uploaded-preview";
        previewContainer.appendChild(previewImg);
      }

      // Set the image source
      previewImg.src = e.target.result;

      // Store the image data for later use
      sessionStorage.setItem("uploadedStickerImage", e.target.result);

      // Update the cartItem data to include image reference
      document.dispatchEvent(
        new CustomEvent("artwork-uploaded", {
          detail: { imageData: e.target.result },
        })
      );

      // Show success message
      alert("Artwork uploaded successfully!");
    }
  };

  // Read the file as a data URL
  reader.readAsDataURL(file);
}

// Canvas Integration Functions

// Initialize canvas integration
function initializeCanvasIntegration() {
  // Wait for canvas to be initialized by sticker-editor.js
  setTimeout(() => {
    if (window.canvas) {
      canvasInitialized = true;
      // Sync material selection with canvas
      updateCanvasMaterial();
    }
  }, 100);
}

// Show canvas and hide placeholder
function showCanvas() {
  const canvas = document.getElementById("imageCanvas");
  const placeholder = document.querySelector(".preview-placeholder");
  
  if (canvas && placeholder) {
    canvas.style.display = "block";
    placeholder.style.display = "none";
    
    // Ensure canvas is properly sized
    resizeCanvasToFit();
  }
}

// Hide canvas and show placeholder
function hideCanvas() {
  const canvas = document.getElementById("imageCanvas");
  const placeholder = document.querySelector(".preview-placeholder");
  
  if (canvas && placeholder) {
    canvas.style.display = "none";
    placeholder.style.display = "flex";
  }
}

// Resize canvas to fit preview area
function resizeCanvasToFit() {
  const previewArea = document.querySelector(".sticker-preview");
  const canvas = document.getElementById("imageCanvas");
  
  if (previewArea && canvas && window.canvas) {
    const rect = previewArea.getBoundingClientRect();
    const maxWidth = Math.min(rect.width - 40, 500);
    const maxHeight = Math.min(rect.height - 40, 500);
    const size = Math.min(maxWidth, maxHeight);
    
    window.canvas.setWidth(size);
    window.canvas.setHeight(size);
    window.canvas.renderAll();
  }
}

// Handle file upload for canvas
function handleUploadedFileToCanvas(file) {
  // Check if file is an image
  if (!file.type.match("image.*")) {
    alert("Please select an image file (JPEG, PNG, etc.)");
    return;
  }

  // Check file size (limit to 10MB)
  if (file.size > 10 * 1024 * 1024) {
    alert("File is too large. Please select a file smaller than 10MB.");
    return;
  }

  // Use the existing canvas upload functionality
  if (window.canvas && typeof handleImageUpload === 'function') {
    // Create a synthetic event object for the handleImageUpload function
    const syntheticEvent = {
      target: {
        files: [file]
      }
    };
    
    handleImageUpload(syntheticEvent);
    showCanvas();
  } else {
    // Fallback to original method
    handleUploadedFile(file);
  }
}

// Add text directly to canvas
function addTextToCanvasDirectly(textContent) {
  if (window.canvas && window.fabric) {
    const text = new fabric.Textbox(textContent, {
      left: window.canvas.width / 2,
      top: window.canvas.height / 2,
      fontFamily: 'Arial',
      fontSize: 24,
      fill: '#000000',
      originX: 'center',
      originY: 'center',
      width: 200,
      textAlign: 'center'
    });
    
    window.canvas.add(text);
    window.canvas.setActiveObject(text);
    window.canvas.renderAll();
  }
}

// Cycle through shape options
function cycleShapeOptions() {
  if (typeof window.selectedShape !== 'undefined' && typeof updateShapeMask === 'function') {
    const shapes = ['contour-cut', 'circle', 'square', 'rounded-corners'];
    const currentIndex = shapes.indexOf(window.selectedShape);
    const nextIndex = (currentIndex + 1) % shapes.length;
    
    window.selectedShape = shapes[nextIndex];
    
    // Update the global variable in sticker-editor.js if it exists
    if (typeof selectedShape !== 'undefined') {
      selectedShape = window.selectedShape;
    }
    
    updateShapeMask();
    
    // Show status message
    if (typeof showStatus === 'function') {
      showStatus(`Shape changed to: ${window.selectedShape.replace('-', ' ')}`, 'info');
    }
  }
}

// Update canvas material when configurator material changes
function updateCanvasMaterial() {
  if (window.canvas && typeof window.selectedMaterial !== 'undefined' && typeof updateMaterialPreview === 'function') {
    window.selectedMaterial = selectedMaterial;
    updateMaterialPreview();
  }
}

// Override material selection to sync with canvas
const originalUpdateMaterialPreview = updateMaterialPreview;
updateMaterialPreview = function() {
  originalUpdateMaterialPreview();
  updateCanvasMaterial();
};

// Resize canvas when window resizes
window.addEventListener('resize', () => {
  if (canvasInitialized) {
    resizeCanvasToFit();
  }
});
