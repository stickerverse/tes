// Fabric.js-based canvas editor for sticker customization
let canvas;
let layerCount = 0;
let selectedShape = 'contour-cut';
let selectedMaterial = 'vinyl';

// Make these globally accessible
window.canvas = canvas;
window.selectedShape = selectedShape;
window.selectedMaterial = selectedMaterial;

// Initialize the canvas when the page loads
document.addEventListener('DOMContentLoaded', function() {
  // Check if we're in embedded mode - if so, let the embedded script handle initialization
  if (window.stickerConfiguratorEmbedded) {
    console.log('In embedded mode, deferring canvas initialization to parent page');
    return;
  }
  
  // Initialize Fabric.js canvas for standalone mode
  canvas = new fabric.Canvas('imageCanvas', {
    preserveObjectStacking: true,
    selection: true,
    controlsAboveOverlay: true
  });
  
  // Make canvas globally accessible
  window.canvas = canvas;
  
  // Set the canvas dimensions
  canvas.setWidth(500);
  canvas.setHeight(500);
  
  // Set up initial canvas state
  canvas.backgroundColor = 'white';
  
  // Setup event listeners for buttons
  setupEventListeners();
  
  // Display welcome message
  showStatus('Ready! Upload an image or add text to begin designing your sticker.', 'info');
  
  // Set up canvas events
  setupCanvasEvents();
  
  // Initialize the shape mask with default shape
  updateShapeMask();
});

// Set up all event listeners for the canvas editor
function setupEventListeners() {
  // Upload image button - use the correct ID from configurator
  const uploadBtn = document.getElementById('uploadImageBtn') || document.getElementById('upload-button');
  const imageUpload = document.getElementById('imageUpload') || document.getElementById('fileUpload');
  
  if (uploadBtn && imageUpload) {
    uploadBtn.addEventListener('click', function() {
      imageUpload.click();
    });
    
    // Image upload input change
    imageUpload.addEventListener('change', handleImageUpload);
  }
  
  // Add text button - optional, only if elements exist
  const addTextBtn = document.getElementById('addTextBtn') || document.getElementById('text-button');
  if (addTextBtn) {
    addTextBtn.addEventListener('click', toggleTextControls);
  }
  
  // Add text to canvas button - optional
  const addTextToCanvasBtn = document.getElementById('addTextToCanvasBtn');
  if (addTextToCanvasBtn) {
    addTextToCanvasBtn.addEventListener('click', addTextToCanvas);
  }
  
  // Delete selected object button - optional
  const deleteBtn = document.getElementById('deleteBtn');
  if (deleteBtn) {
    deleteBtn.addEventListener('click', deleteSelectedObject);
  }
  
  // Clear all button - optional
  const clearBtn = document.getElementById('clearBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', clearCanvas);
  }
  
  // Text formatting buttons - optional
  const boldBtn = document.getElementById('boldBtn');
  if (boldBtn) {
    boldBtn.addEventListener('click', toggleBold);
  }
  
  const italicBtn = document.getElementById('italicBtn');
  if (italicBtn) {
    italicBtn.addEventListener('click', toggleItalic);
  }
  
  const alignLeftBtn = document.getElementById('alignLeftBtn');
  if (alignLeftBtn) {
    alignLeftBtn.addEventListener('click', () => setTextAlign('left'));
  }
  
  const alignCenterBtn = document.getElementById('alignCenterBtn');
  if (alignCenterBtn) {
    alignCenterBtn.addEventListener('click', () => setTextAlign('center'));
  }
  
  const alignRightBtn = document.getElementById('alignRightBtn');
  if (alignRightBtn) {
    alignRightBtn.addEventListener('click', () => setTextAlign('right'));
  }
  
  // Text input for real-time updates - optional
  const textInput = document.getElementById('textInput');
  if (textInput) {
    textInput.addEventListener('input', updateSelectedText);
  }
  
  const fontFamily = document.getElementById('fontFamily');
  if (fontFamily) {
    fontFamily.addEventListener('change', updateSelectedTextStyle);
  }
  
  const fontSize = document.getElementById('fontSize');
  if (fontSize) {
    fontSize.addEventListener('change', updateSelectedTextStyle);
  }
  
  const textColor = document.getElementById('textColor');
  if (textColor) {
    textColor.addEventListener('input', updateSelectedTextStyle);
  }
  
  // Shape selection for the mask
  const shapeOptions = document.querySelectorAll('.shape-option');
  shapeOptions.forEach(option => {
    option.addEventListener('click', function() {
      selectedShape = this.querySelector('input[type="radio"]').value;
      window.selectedShape = selectedShape;
      updateShapeMask();
    });
  });
  
  // Material selection
  const materialOptions = document.querySelectorAll('.material-option');
  materialOptions.forEach(option => {
    option.addEventListener('click', function() {
      selectedMaterial = this.dataset.material;
      window.selectedMaterial = selectedMaterial;
      updateMaterialPreview();
    });
  });
}

// Handle image upload
function handleImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  // Check if file is an image
  if (!file.type.match('image.*')) {
    showStatus('Please select an image file.', 'error');
    return;
  }
  
  // Show loading message
  showStatus('Loading image...', 'info');
  
  const reader = new FileReader();
  
  reader.onload = function(e) {
    const imgObj = new Image();
    imgObj.src = e.target.result;
    
    imgObj.onload = function() {
      // Create a fabric image
      fabric.Image.fromURL(imgObj.src, function(img) {
        // Scale the image to fit the canvas while maintaining aspect ratio
        const maxDim = 450; // Max dimension to keep some padding
        
        if (img.width > img.height) {
          if (img.width > maxDim) {
            img.scaleToWidth(maxDim);
          }
        } else {
          if (img.height > maxDim) {
            img.scaleToHeight(maxDim);
          }
        }
        
        // Center the image
        img.set({
          left: canvas.width / 2,
          top: canvas.height / 2,
          originX: 'center',
          originY: 'center',
          name: `Image ${++layerCount}`
        });
        
        // Add the image to the canvas
        canvas.add(img);
        canvas.setActiveObject(img);
        canvas.renderAll();
        
        // Update the layer list
        updateLayerList();
        
        // Show success message
        showStatus('Image uploaded successfully!', 'success');
      });
    };
  };
  
  reader.readAsDataURL(file);
}

// Toggle text controls visibility
function toggleTextControls() {
  const textControls = document.getElementById('textControls');
  if (textControls) {
    textControls.style.display = textControls.style.display === 'none' ? 'block' : 'none';
    
    if (textControls.style.display === 'block') {
      const textInput = document.getElementById('textInput');
      if (textInput) {
        textInput.focus();
      }
    }
  } else {
    // If no text controls panel exists, just add default text
    const defaultText = prompt("Enter text to add to canvas:");
    if (defaultText) {
      addDefaultText(defaultText);
    }
  }
}

// Add default text when no text controls exist
function addDefaultText(textContent) {
  if (canvas && fabric) {
    const text = new fabric.Textbox(textContent, {
      left: canvas.width / 2,
      top: canvas.height / 2,
      fontFamily: 'Arial',
      fontSize: 24,
      fill: '#000000',
      originX: 'center',
      originY: 'center',
      width: 200,
      textAlign: 'center',
      name: `Text ${++layerCount}`
    });
    
    canvas.add(text);
    canvas.setActiveObject(text);
    canvas.renderAll();
    
    // Update the layer list if function exists
    if (typeof updateLayerList === 'function') {
      updateLayerList();
    }
    
    // Show success message
    showStatus('Text added successfully!', 'success');
  }
}

// Add text to canvas
function addTextToCanvas() {
  const textInput = document.getElementById('textInput');
  const fontFamily = document.getElementById('fontFamily').value;
  const fontSize = parseInt(document.getElementById('fontSize').value);
  const textColor = document.getElementById('textColor').value;
  
  if (!textInput.value.trim()) {
    showStatus('Please enter some text.', 'error');
    return;
  }
  
  const text = new fabric.Textbox(textInput.value, {
    left: canvas.width / 2,
    top: canvas.height / 2,
    fontFamily: fontFamily,
    fontSize: fontSize,
    fill: textColor,
    originX: 'center',
    originY: 'center',
    width: 300,
    textAlign: 'center',
    name: `Text ${++layerCount}`
  });
  
  canvas.add(text);
  canvas.setActiveObject(text);
  canvas.renderAll();
  
  // Update the layer list
  updateLayerList();
  
  // Show success message
  showStatus('Text added successfully!', 'success');
  
  // Keep text controls open for additional text
}

// Delete selected object
function deleteSelectedObject() {
  const activeObject = canvas.getActiveObject();
  
  if (activeObject) {
    canvas.remove(activeObject);
    canvas.renderAll();
    
    // Update the layer list
    updateLayerList();
    
    // Show success message
    showStatus('Object deleted successfully!', 'success');
  } else {
    showStatus('Please select an object to delete.', 'error');
  }
}

// Clear the canvas
function clearCanvas() {
  if (confirm('Are you sure you want to clear the canvas? This will remove all objects.')) {
    canvas.clear();
    canvas.backgroundColor = 'white';
    layerCount = 0;
    canvas.renderAll();
    
    // Update the layer list
    updateLayerList();
    
    // Show success message
    showStatus('Canvas cleared successfully!', 'success');
    
    // Re-apply material preview
    updateMaterialPreview();
    
    // Re-apply shape mask
    updateShapeMask();
  }
}

// Toggle bold for selected text
function toggleBold() {
  const activeObject = canvas.getActiveObject();
  
  if (activeObject && activeObject.type === 'textbox') {
    activeObject.set('fontWeight', activeObject.fontWeight === 'bold' ? 'normal' : 'bold');
    canvas.renderAll();
  } else {
    showStatus('Please select a text object.', 'error');
  }
}

// Toggle italic for selected text
function toggleItalic() {
  const activeObject = canvas.getActiveObject();
  
  if (activeObject && activeObject.type === 'textbox') {
    activeObject.set('fontStyle', activeObject.fontStyle === 'italic' ? 'normal' : 'italic');
    canvas.renderAll();
  } else {
    showStatus('Please select a text object.', 'error');
  }
}

// Set text alignment
function setTextAlign(align) {
  const activeObject = canvas.getActiveObject();
  
  if (activeObject && activeObject.type === 'textbox') {
    activeObject.set('textAlign', align);
    canvas.renderAll();
  } else {
    showStatus('Please select a text object.', 'error');
  }
}

// Update selected text content in real-time
function updateSelectedText() {
  const activeObject = canvas.getActiveObject();
  const textInput = document.getElementById('textInput');
  
  if (activeObject && activeObject.type === 'textbox') {
    activeObject.set('text', textInput.value);
    canvas.renderAll();
  }
}

// Update selected text styling
function updateSelectedTextStyle() {
  const activeObject = canvas.getActiveObject();
  
  if (activeObject && activeObject.type === 'textbox') {
    const fontFamily = document.getElementById('fontFamily').value;
    const fontSize = parseInt(document.getElementById('fontSize').value);
    const textColor = document.getElementById('textColor').value;
    
    activeObject.set({
      fontFamily: fontFamily,
      fontSize: fontSize,
      fill: textColor
    });
    
    canvas.renderAll();
  }
}

// Show status message
function showStatus(message, type = 'info') {
  // Try to find the upload status element or create a temporary status display
  let uploadStatus = document.getElementById('uploadStatus');
  
  if (!uploadStatus) {
    // Create a temporary status message in the preview area
    const previewArea = document.querySelector('.sticker-preview');
    if (previewArea) {
      uploadStatus = document.createElement('div');
      uploadStatus.className = 'canvas-status';
      uploadStatus.style.position = 'absolute';
      uploadStatus.style.bottom = '10px';
      uploadStatus.style.left = '50%';
      uploadStatus.style.transform = 'translateX(-50%)';
      uploadStatus.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
      uploadStatus.style.color = 'white';
      uploadStatus.style.padding = '8px 16px';
      uploadStatus.style.borderRadius = '20px';
      uploadStatus.style.fontSize = '0.8rem';
      uploadStatus.style.zIndex = '10';
      previewArea.appendChild(uploadStatus);
      
      // Auto-remove after 3 seconds
      setTimeout(() => {
        if (uploadStatus.parentNode) {
          uploadStatus.parentNode.removeChild(uploadStatus);
        }
      }, 3000);
    } else {
      // Fallback to console
      console.log(`${type.toUpperCase()}: ${message}`);
      return;
    }
  }
  
  uploadStatus.textContent = message;
  
  // Set color based on message type
  if (type === 'error') {
    uploadStatus.style.color = '#e74c3c';
  } else if (type === 'success') {
    uploadStatus.style.color = '#27ae60';
  } else {
    uploadStatus.style.color = '#666';
  }
}

// Update the layer list
function updateLayerList() {
  const layerList = document.getElementById('layerList');
  
  // If no layer list element exists, skip this functionality
  if (!layerList) {
    return;
  }
  
  layerList.innerHTML = '';
  
  if (canvas.getObjects().length === 0) {
    layerList.innerHTML = '<div class="layer-item">No layers yet</div>';
    return;
  }
  
  // Get all objects in reverse order (top first)
  const objects = canvas.getObjects().slice().reverse();
  
  objects.forEach((obj, index) => {
    const layerItem = document.createElement('div');
    layerItem.className = 'layer-item';
    layerItem.dataset.index = objects.length - 1 - index; // Convert to actual canvas index
    
    if (obj === canvas.getActiveObject()) {
      layerItem.classList.add('active');
    }
    
    // Layer name and type
    const layerName = obj.name || `Layer ${objects.length - index}`;
    const layerType = obj.type === 'textbox' ? 'Text' : 'Image';
    
    layerItem.innerHTML = `
      <span>${layerName} (${layerType})</span>
      <div class="layer-item-controls">
        <button class="layer-btn layer-up" title="Move Up"><i class="fa fa-arrow-up"></i></button>
        <button class="layer-btn layer-down" title="Move Down"><i class="fa fa-arrow-down"></i></button>
        <button class="layer-btn layer-delete" title="Delete"><i class="fa fa-trash"></i></button>
      </div>
    `;
    
    // Add click event to select the layer
    layerItem.addEventListener('click', function(e) {
      if (!e.target.closest('.layer-item-controls')) {
        const index = parseInt(this.dataset.index);
        canvas.setActiveObject(canvas.item(index));
        canvas.renderAll();
        updateLayerList();
      }
    });
    
    // Add event listeners for layer controls
    const upBtn = layerItem.querySelector('.layer-up');
    const downBtn = layerItem.querySelector('.layer-down');
    const deleteBtn = layerItem.querySelector('.layer-delete');
    
    upBtn.addEventListener('click', function() {
      const index = parseInt(layerItem.dataset.index);
      moveLayerUp(index);
    });
    
    downBtn.addEventListener('click', function() {
      const index = parseInt(layerItem.dataset.index);
      moveLayerDown(index);
    });
    
    deleteBtn.addEventListener('click', function() {
      const index = parseInt(layerItem.dataset.index);
      deleteLayer(index);
    });
    
    layerList.appendChild(layerItem);
  });
}

// Move layer up
function moveLayerUp(index) {
  if (index >= canvas.getObjects().length - 1) return;
  
  canvas.bringForward(canvas.item(index));
  canvas.renderAll();
  updateLayerList();
}

// Move layer down
function moveLayerDown(index) {
  if (index <= 0) return;
  
  canvas.sendBackwards(canvas.item(index));
  canvas.renderAll();
  updateLayerList();
}

// Delete layer by index
function deleteLayer(index) {
  canvas.remove(canvas.item(index));
  canvas.renderAll();
  updateLayerList();
}

// Set up canvas events
function setupCanvasEvents() {
  // Update layer list when selection changes
  canvas.on('selection:created', updateLayerList);
  canvas.on('selection:updated', updateLayerList);
  canvas.on('selection:cleared', updateLayerList);
  
  // Update text controls when a text object is selected
  canvas.on('selection:created', updateTextControlsFromObject);
  canvas.on('selection:updated', updateTextControlsFromObject);
  
  // Update when object is modified
  canvas.on('object:modified', function() {
    // Keep objects within canvas bounds
    const obj = canvas.getActiveObject();
    if (obj) {
      limitObjectBounds(obj);
    }
  });
}

// Update text controls based on selected text object
function updateTextControlsFromObject(e) {
  const textControls = document.getElementById('textControls');
  const selected = e.selected[0];
  
  if (selected && selected.type === 'textbox' && textControls) {
    // Show text controls
    textControls.style.display = 'block';
    
    // Update controls to match the selected text object
    const textInput = document.getElementById('textInput');
    const fontFamily = document.getElementById('fontFamily');
    const fontSize = document.getElementById('fontSize');
    const textColor = document.getElementById('textColor');
    
    if (textInput) textInput.value = selected.text;
    if (fontFamily) fontFamily.value = selected.fontFamily;
    if (fontSize) fontSize.value = selected.fontSize;
    if (textColor) textColor.value = selected.fill;
  }
}

// Limit objects to stay within canvas bounds
function limitObjectBounds(obj) {
  // Get object bounds
  const objBounds = obj.getBoundingRect();
  const canvasWidth = canvas.getWidth();
  const canvasHeight = canvas.getHeight();
  
  // Calculate adjustment needed
  let adjustX = 0;
  let adjustY = 0;
  
  if (objBounds.left < 0) {
    adjustX = -objBounds.left;
  } else if (objBounds.left + objBounds.width > canvasWidth) {
    adjustX = canvasWidth - (objBounds.left + objBounds.width);
  }
  
  if (objBounds.top < 0) {
    adjustY = -objBounds.top;
  } else if (objBounds.top + objBounds.height > canvasHeight) {
    adjustY = canvasHeight - (objBounds.top + objBounds.height);
  }
  
  // Apply adjustment if needed
  if (adjustX !== 0 || adjustY !== 0) {
    obj.set({
      left: obj.left + adjustX,
      top: obj.top + adjustY
    });
    
    canvas.renderAll();
  }
}

// Update the canvas material preview
function updateMaterialPreview() {
  // Reset background
  canvas.backgroundImage = null;
  
  // Apply material class
  if (selectedMaterial === 'holographic') {
    canvas.backgroundColor = null;
    canvas.setBackgroundColor({
      source: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAIGNIUk0AAHolAACAgwAA+f8AAIDpAAB1MAAA6mAAADqYAAAXb5JfxUYAAAAkSURBVHjaYmRgYPj/n4GBgYmBArDogQEAAP//AwAJ0wHy1iqpHAAAAABJRU5ErkJggg==',
      repeat: 'repeat'
    }, function() {
      canvas.renderAll();
    });
    
    // Create rainbow gradient overlay
    const rainbowGradient = new fabric.Rect({
      left: 0,
      top: 0,
      width: canvas.width,
      height: canvas.height,
      fill: new fabric.Gradient({
        type: 'linear',
        coords: {
          x1: 0,
          y1: 0,
          x2: canvas.width,
          y2: canvas.height
        },
        colorStops: [
          { offset: 0, color: 'rgba(255,0,0,0.2)' },
          { offset: 0.17, color: 'rgba(255,165,0,0.2)' },
          { offset: 0.33, color: 'rgba(255,255,0,0.2)' },
          { offset: 0.5, color: 'rgba(0,128,0,0.2)' },
          { offset: 0.67, color: 'rgba(0,0,255,0.2)' },
          { offset: 0.83, color: 'rgba(75,0,130,0.2)' },
          { offset: 1, color: 'rgba(238,130,238,0.2)' }
        ]
      }),
      selectable: false,
      evented: false,
      hoverCursor: 'default'
    });
    
    // Add the gradient as a background overlay
    canvas.add(rainbowGradient);
    canvas.sendToBack(rainbowGradient);
  } else if (selectedMaterial === 'transparent') {
    canvas.backgroundColor = null;
    canvas.setBackgroundColor({
      source: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAIGNIUk0AAHolAACAgwAA+f8AAIDpAAB1MAAA6mAAADqYAAAXb5JfxUYAAAAkSURBVHjaYvz//z8DJYCJgUIw8AawjBowasCoAaMGDBwACDAAEdwB5TVdEQAAAABJRU5ErkJggg==',
      repeat: 'repeat'
    }, function() {
      canvas.renderAll();
    });
  } else if (selectedMaterial === 'glitter') {
    canvas.backgroundColor = 'white';
    
    // Create glitter effect with small dots
    for (let i = 0; i < 100; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const size = Math.random() * 3 + 1;
      
      const dot = new fabric.Circle({
        radius: size,
        left: x,
        top: y,
        fill: 'rgba(255, 255, 255, 0.8)',
        stroke: 'rgba(200, 200, 200, 0.5)',
        selectable: false,
        evented: false,
        hoverCursor: 'default'
      });
      
      canvas.add(dot);
      canvas.sendToBack(dot);
    }
  } else if (selectedMaterial === 'mirror') {
    canvas.backgroundColor = null;
    
    // Create metallic gradient
    const metallicGradient = new fabric.Rect({
      left: 0,
      top: 0,
      width: canvas.width,
      height: canvas.height,
      fill: new fabric.Gradient({
        type: 'linear',
        coords: {
          x1: 0,
          y1: 0,
          x2: canvas.width,
          y2: canvas.height
        },
        colorStops: [
          { offset: 0, color: '#c0c0c0' },
          { offset: 0.3, color: '#f0f0f0' },
          { offset: 0.5, color: '#ffffff' },
          { offset: 0.7, color: '#f0f0f0' },
          { offset: 1, color: '#c0c0c0' }
        ]
      }),
      selectable: false,
      evented: false,
      hoverCursor: 'default'
    });
    
    canvas.add(metallicGradient);
    canvas.sendToBack(metallicGradient);
  } else if (selectedMaterial === 'pixie') {
    canvas.backgroundColor = 'white';
    
    // Create pixie dust effect with small particles
    for (let i = 0; i < 150; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const size = Math.random() * 2 + 0.5;
      
      // Create a random pastel color
      const r = 200 + Math.floor(Math.random() * 55);
      const g = 200 + Math.floor(Math.random() * 55);
      const b = 200 + Math.floor(Math.random() * 55);
      const a = Math.random() * 0.4 + 0.1;
      
      const dot = new fabric.Circle({
        radius: size,
        left: x,
        top: y,
        fill: `rgba(${r}, ${g}, ${b}, ${a})`,
        selectable: false,
        evented: false,
        hoverCursor: 'default'
      });
      
      canvas.add(dot);
      canvas.sendToBack(dot);
    }
  } else {
    // Default vinyl
    canvas.backgroundColor = 'white';
  }
  
  canvas.renderAll();
  
  // Re-apply shape mask after changing material
  updateShapeMask();
}

// Update the shape mask
function updateShapeMask() {
  // Remove any existing clipPath
  canvas.clipPath = null;
  
  const padding = 10;
  const width = canvas.width - (padding * 2);
  const height = canvas.height - (padding * 2);
  
  let clipPath;
  
  if (selectedShape === 'circle') {
    // Create circle clip path
    clipPath = new fabric.Circle({
      radius: Math.min(width, height) / 2,
      originX: 'center',
      originY: 'center',
      top: canvas.height / 2,
      left: canvas.width / 2
    });
  } else if (selectedShape === 'square') {
    // Create square clip path
    const size = Math.min(width, height);
    clipPath = new fabric.Rect({
      width: size,
      height: size,
      originX: 'center',
      originY: 'center',
      top: canvas.height / 2,
      left: canvas.width / 2
    });
  } else if (selectedShape === 'rounded-corners') {
    // Create rounded rectangle clip path
    const size = Math.min(width, height);
    clipPath = new fabric.Rect({
      width: size,
      height: size,
      rx: 20,
      ry: 20,
      originX: 'center',
      originY: 'center',
      top: canvas.height / 2,
      left: canvas.width / 2
    });
  } else {
    // Default contour-cut (no clip path, will be handled with border)
    canvas.clipPath = null;
    
    // Draw a border instead
    const border = new fabric.Rect({
      left: padding,
      top: padding,
      width: width,
      height: height,
      fill: 'transparent',
      stroke: '#4A90E2',
      strokeWidth: 2,
      selectable: false,
      evented: false,
      hoverCursor: 'default'
    });
    
    // Remove any existing border
    canvas.getObjects().forEach(obj => {
      if (obj.id === 'shape-border') {
        canvas.remove(obj);
      }
    });
    
    border.id = 'shape-border';
    canvas.add(border);
    canvas.sendToBack(border);
    
    canvas.renderAll();
    return;
  }
  
  // Apply the clip path
  canvas.clipPath = clipPath;
  
  // Draw a border matching the clip path
  let border;
  
  if (selectedShape === 'circle') {
    border = new fabric.Circle({
      radius: Math.min(width, height) / 2,
      originX: 'center',
      originY: 'center',
      top: canvas.height / 2,
      left: canvas.width / 2,
      fill: 'transparent',
      stroke: '#4A90E2',
      strokeWidth: 2,
      selectable: false,
      evented: false,
      hoverCursor: 'default'
    });
  } else if (selectedShape === 'square') {
    const size = Math.min(width, height);
    border = new fabric.Rect({
      width: size,
      height: size,
      originX: 'center',
      originY: 'center',
      top: canvas.height / 2,
      left: canvas.width / 2,
      fill: 'transparent',
      stroke: '#4A90E2',
      strokeWidth: 2,
      selectable: false,
      evented: false,
      hoverCursor: 'default'
    });
  } else if (selectedShape === 'rounded-corners') {
    const size = Math.min(width, height);
    border = new fabric.Rect({
      width: size,
      height: size,
      rx: 20,
      ry: 20,
      originX: 'center',
      originY: 'center',
      top: canvas.height / 2,
      left: canvas.width / 2,
      fill: 'transparent',
      stroke: '#4A90E2',
      strokeWidth: 2,
      selectable: false,
      evented: false,
      hoverCursor: 'default'
    });
  }
  
  // Remove any existing border
  canvas.getObjects().forEach(obj => {
    if (obj.id === 'shape-border') {
      canvas.remove(obj);
    }
  });
  
  border.id = 'shape-border';
  canvas.add(border);
  canvas.sendToBack(border);
  
  canvas.renderAll();
}

// Get design data for submission
function getDesignData() {
  return {
    canvasData: JSON.stringify(canvas.toJSON(['name'])),
    canvasImage: canvas.toDataURL({
      format: 'png',
      quality: 1
    }),
    material: selectedMaterial,
    shape: selectedShape
  };
}

// Update the upload button to pass the design data
document.addEventListener('DOMContentLoaded', function() {
  const uploadBtn = document.getElementById('upload-file-btn');
  if (uploadBtn) {
    uploadBtn.addEventListener('click', function() {
      // Get selected values from the form
      const product = document.getElementById('product-select').value;
      const shape = document.querySelector('input[name="shape"]:checked').value;
      const material = document.querySelector('.material-option.selected').dataset.material;
      const finish = document.getElementById('finish-select').value;
      const size = document.querySelector('.size-column .size-quantity-table tr.selected').dataset.size;
      const quantityRow = document.querySelector('.quantity-column .size-quantity-table tr.selected');
      const quantity = quantityRow.dataset.quantity;
      const price = quantityRow.dataset.price;
      
      // Get design data
      const designData = getDesignData();
      
      // Store the design data in localStorage
      localStorage.setItem('stickerDesignData', JSON.stringify(designData));
      
      // Create form data
      const params = new URLSearchParams({
        productid: product,
        productname: document.getElementById('product-select').selectedOptions[0].text,
        shape: shape,
        material: material,
        finish: finish,
        size: size,
        quantity: quantity,
        price: price,
        hasDesign: 'true'
      });
      
      // Redirect to customizer
      window.location.href = '/customizer.html?' + params.toString();
    });
  }
});