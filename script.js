document.addEventListener("DOMContentLoaded", function () {

  const sidebar = document.querySelector(".sidebar");
  const menuToggle = document.getElementById("menuToggle");

  // MOBILE SIDEBAR TOGGLE
  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", function () {
      sidebar.classList.toggle("open");

      menuToggle.setAttribute(
        "aria-expanded",
        sidebar.classList.contains("open")
      );
    });
  }

  // NAVIGATION FUNCTION
  function openTool(toolName) {

    const target = document.getElementById(toolName);

    if (!target || !target.classList.contains("tool-section")) {
      return;
    }

    // Hide all sections
    document.querySelectorAll(".tool-section").forEach(section => {
      section.classList.remove("active");
    });

    // Show selected section
    target.classList.add("active");

    // Update sidebar active button
    document.querySelectorAll(".nav-btn").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.tool === toolName
      );
    });

    // Close sidebar after selection on mobile
    if (sidebar) {
      sidebar.classList.remove("open");
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // MAKE SIDEBAR AND DASHBOARD CARDS CLICKABLE
  document.addEventListener("click", function (event) {

    const button = event.target.closest("[data-tool]");

    if (!button) return;

    event.preventDefault();

    openTool(button.dataset.tool);

  });


  // IMAGE PREVIEW
  function setupImagePreview(inputId, previewId) {

    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);

    if (!input || !preview) return;

    input.addEventListener("change", function () {

      const file = input.files[0];

      if (!file) return;

      if (!file.type.startsWith("image/")) {
        alert("Please upload an image.");
        input.value = "";
        return;
      }

      const reader = new FileReader();

      reader.onload = function (event) {
        preview.src = event.target.result;
        preview.style.display = "block";
      };

      reader.readAsDataURL(file);

    });
  }

  setupImagePreview("modelImage", "modelPreview");
  setupImagePreview("outfitImage", "outfitPreview");


  // FASHION PROMPT GENERATOR
  const fashionButton = document.getElementById("fashionGenerate");

  if (fashionButton) {

    fashionButton.addEventListener("click", function () {

      const model = document.getElementById("modelImage");
      const outfit = document.getElementById("outfitImage");
      const message = document.getElementById("fashionMessage");

      if (!model.files.length || !outfit.files.length) {
        message.textContent = "Please upload both reference images.";
        return;
      }

      const settings = document.querySelectorAll("#fashion .settings-grid select");

      const labels = [
        "Gender",
        "Face Mode",
        "Body Framing",
        "Pose",
        "Camera Angle",
        "Fashion Style",
        "Background",
        "Lighting",
        "Aspect Ratio",
        "Quality"
      ];

      let prompt = "Create a realistic fashion affiliate image.\n\n";

      prompt += "Use the uploaded model reference as the identity reference.\n";
      prompt += "Use the uploaded outfit reference and preserve its clothing details.\n\n";

      settings.forEach((select, index) => {
        prompt += labels[index] + ": " + select.value + "\n";
      });

      prompt += "\nMaintain realistic proportions, natural skin texture, accurate clothing details, and professional photography quality.";

      let output = document.getElementById("generatedPrompt");

      if (!output) {
        output = document.createElement("div");
        output.id = "generatedPrompt";
        output.className = "panel";
        fashionButton.parentNode.appendChild(output);
      }

      output.replaceChildren();

      const heading = document.createElement("h3");
      heading.textContent = "Your Automatic Prompt";

      const textarea = document.createElement("textarea");
      textarea.value = prompt;
      textarea.readOnly = true;
      textarea.style.width = "100%";
      textarea.style.minHeight = "180px";
      textarea.style.padding = "12px";

      const copyButton = document.createElement("button");
      copyButton.className = "generate-btn";
      copyButton.textContent = "Copy Prompt";

      copyButton.addEventListener("click", async function () {
        try {
          await navigator.clipboard.writeText(prompt);
          copyButton.textContent = "Copied!";
        } catch (error) {
          textarea.select();
          document.execCommand("copy");
          copyButton.textContent = "Copied!";
        }
      });

      output.append(heading, textarea, copyButton);

      message.textContent = "Your prompt is ready!";

      output.scrollIntoView({
        behavior: "smooth"
      });

    });
  }

  console.log("AI Affiliate Studio is ready!");
// ==========================================
// PRODUCT PHOTOGRAPHY GENERATOR
// ==========================================

document.addEventListener("DOMContentLoaded", function () {
  const productImage = document.getElementById("productImage");
  const productPreview = document.getElementById("productPreview");
  const generateButton = document.getElementById("productGenerate");
  const productMessage = document.getElementById("productMessage");
  const productOutput = document.getElementById("productOutput");

  if (!productImage || !generateButton || !productOutput) return;

  let uploadedProductImage = "";

  // PRODUCT IMAGE PREVIEW
  productImage.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      productMessage.textContent = "Please upload a valid image.";
      return;
    }

    uploadedProductImage = URL.createObjectURL(file);

    if (productPreview) {
      productPreview.src = uploadedProductImage;
      productPreview.style.display = "block";
    }

    productMessage.textContent = "Product image uploaded successfully!";
  });

  // GENERATE PRODUCT PHOTOGRAPHY PROMPT
  generateButton.addEventListener("click", function () {
    if (!productImage.files.length) {
      productMessage.textContent = "Please upload your product image first.";
      return;
    }

    const background = document.getElementById("productBackground").value;
    const bgColor = document.getElementById("productBgColor").value;
    const surface = document.getElementById("productSurface").value;
    const style = document.getElementById("productStyle").value;
    const angle = document.getElementById("productAngle").value;
    const lighting = document.getElementById("productLighting").value;
    const props = document.getElementById("productProps").value;
    const ratio = document.getElementById("productRatio").value;
    const quality = document.getElementById("productQuality").value;

    const prompt = `
Create a professional ${style} product photograph using the uploaded reference image.

PRODUCT PRESERVATION — VERY IMPORTANT:
Use the uploaded product as the exact visual reference.
Preserve the product's original physical appearance and identity.
Do not redesign, replace, reinterpret, or modify the product.

Keep ALL original details unchanged, including:
- Original shape, structure, size, and proportions
- Original colors, materials, and textures
- Packaging and product components
- Brand name, logo, and label
- All printed words, letters, numbers, symbols, and spelling
- Original placement and design of product details

Do not invent, remove, rewrite, translate, or distort any product text.
Do not add fake logos, labels, or product features.
Only change the environment, background, lighting, and presentation.

SCENE SETTINGS:
Background: ${background}
Background color: ${bgColor}
Display surface: ${surface}
Photography style: ${style}
Camera angle: ${angle}
Lighting: ${lighting}
Decorative props: ${props}

IMAGE SETTINGS:
Aspect ratio: ${ratio}
Quality: ${quality}

COMPOSITION:
Keep the entire product clearly visible and recognizable.
Make the product the main subject of the photograph.
Use realistic shadows, natural perspective, and professional composition.
Ensure that props do not cover the product or its label.

FINAL RESULT:
A realistic, polished, professional affiliate product photograph
with the exact original product appearance preserved.
`;

    productOutput.innerHTML = `
      <div class="panel prompt-result">
        <h3>Generated Product Photography Prompt</h3>
        <textarea id="productPromptText" rows="16" readonly></textarea>
        <button class="generate-btn" id="copyProductPrompt">
          Copy Prompt
        </button>
      </div>
    `;

    document.getElementById("productPromptText").value = prompt.trim();

    document.getElementById("copyProductPrompt").addEventListener("click", async function () {
      const text = document.getElementById("productPromptText").value;

      try {
        await navigator.clipboard.writeText(text);
        this.textContent = "Copied!";
      } catch (error) {
        document.getElementById("productPromptText").select();
        document.execCommand("copy");
        this.textContent = "Copied!";
      }
    });

    productMessage.textContent = "Your product photography prompt is ready!";
  });
});
  

});
