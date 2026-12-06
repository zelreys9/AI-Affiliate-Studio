
document.addEventListener("DOMContentLoaded", function () {

  // ==========================================
  // NAVIGATION
  // ==========================================

  const sidebar = document.querySelector(".sidebar");
  const menuToggle = document.getElementById("menuToggle");

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      sidebar.classList.toggle("open");
      menuToggle.setAttribute(
        "aria-expanded",
        sidebar.classList.contains("open")
      );
    });
  }

  function openTool(toolName) {
    const target = document.getElementById(toolName);

    if (!target || !target.classList.contains("tool-section")) return;

    document.querySelectorAll(".tool-section").forEach(section => {
      section.classList.remove("active");
    });

    target.classList.add("active");

    document.querySelectorAll(".nav-btn").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.tool === toolName
      );
    });

    sidebar.classList.remove("open");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  document.addEventListener("click", function (event) {
    const button = event.target.closest("[data-tool]");

    if (!button) return;

    event.preventDefault();
    openTool(button.dataset.tool);
  });


  // ==========================================
  // IMAGE PREVIEW
  // ==========================================

  function setupPreview(inputId, previewId) {

    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);

    if (!input || !preview) return;

    input.addEventListener("change", function () {

      const file = this.files[0];

      if (!file) return;

      if (!file.type.startsWith("image/")) {
        alert("Please upload a valid image.");
        this.value = "";
        preview.style.display = "none";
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

  setupPreview("modelImage", "modelPreview");
  setupPreview("outfitImage", "outfitPreview");
  setupPreview("productImage", "productPreview");
  setupPreview("ugcImage", "ugcPreview");


  // ==========================================
  // HELPER FUNCTIONS
  // ==========================================

  function getValue(id) {
    const element = document.getElementById(id);
    return element ? element.value.trim() : "";
  }

  function createPromptOutput(outputId, prompt, messageId, successMessage) {

    const output = document.getElementById(outputId);
    const message = document.getElementById(messageId);

    if (!output) return;

    output.replaceChildren();

    const container = document.createElement("div");
    container.className = "panel prompt-result";

    const heading = document.createElement("h3");
    heading.textContent = "Your Generated AI Prompt";

    const textarea = document.createElement("textarea");
    textarea.readOnly = true;
    textarea.value = prompt;
    textarea.rows = 18;

    const copyButton = document.createElement("button");
    copyButton.className = "copy-btn";
    copyButton.textContent = "Copy Prompt";

    copyButton.addEventListener("click", async function () {

      try {
        await navigator.clipboard.writeText(prompt);
        copyButton.textContent = "✓ Copied Successfully!";
      } catch (error) {

        textarea.focus();
        textarea.select();

        const copied = document.execCommand("copy");

        copyButton.textContent = copied
          ? "✓ Copied Successfully!"
          : "Please select and copy the text manually.";
      }

    });

    container.append(heading, textarea, copyButton);
    output.appendChild(container);

    if (message) {
      message.textContent = successMessage;
    }

    output.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }


  // ==========================================
  // 1. FASHION TRY-ON GENERATOR
  // ==========================================

  const fashionButton = document.getElementById("fashionGenerate");

  fashionButton.addEventListener("click", function () {

    const model = document.getElementById("modelImage");
    const outfit = document.getElementById("outfitImage");
    const message = document.getElementById("fashionMessage");

    if (!model.files.length || !outfit.files.length) {
      message.textContent = "Please upload both model and outfit reference images.";
      return;
    }

    const prompt = `
Create an ultra-realistic professional fashion affiliate photograph.

REFERENCE IMAGE INSTRUCTIONS:

IMAGE 1 — MODEL IDENTITY:
Use the uploaded model reference as the exact identity reference.

FACE PRESERVATION:
- Preserve the original face and identity.
- Do not change facial features.
- Do not alter eye shape, nose, lips, jawline, or facial proportions.
- Maintain natural skin texture.
- Do not generate a different person.

IMAGE 2 — OUTFIT:
Use the uploaded outfit reference as the exact clothing reference.

OUTFIT PRESERVATION:
- Reproduce the exact clothing design.
- Preserve the original color and fabric.
- Maintain the original neckline and sleeves.
- Preserve buttons, zippers, patterns, prints, and accessories.
- Do not redesign or add clothing details.
- Do not substitute the outfit with a similar design.

MODEL SETTINGS:
Gender: ${getValue("fashionGender")}
Face Mode: ${getValue("faceMode")}
Body Framing: ${getValue("bodyFraming")}
Pose: ${getValue("fashionPose")}
Camera Angle: ${getValue("fashionAngle")}
Fashion Style: ${getValue("fashionStyle")}

ENVIRONMENT:
Background: ${getValue("fashionBackground")}
Background Color: ${getValue("fashionBgColor")}
Lighting: ${getValue("fashionLighting")}

IMAGE SETTINGS:
Aspect Ratio: ${getValue("fashionRatio")}
Quality: ${getValue("fashionQuality")}

FINAL REQUIREMENTS:
Create a realistic photograph with accurate human proportions.
Keep the face consistent with the model reference.
Keep the clothing consistent with the outfit reference.
Ensure natural hands, fingers, legs, and feet.
Do not crop the feet when full-body framing is selected.
Maintain realistic fabric texture, natural shadows, and professional photography quality.

The final image must look like a real fashion photograph, not an illustration.
`;

    createPromptOutput(
      "fashionOutput",
      prompt.trim(),
      "fashionMessage",
      "Your Fashion Try-On prompt is ready!"
    );

  });


  // ==========================================
  // 2. PRODUCT PHOTOGRAPHY GENERATOR
  // ==========================================

  const productButton = document.getElementById("productGenerate");

  productButton.addEventListener("click", function () {

    const image = document.getElementById("productImage");
    const message = document.getElementById("productMessage");

    if (!image.files.length) {
      message.textContent = "Please upload your product reference image first.";
      return;
    }

    const prompt = `
Create an ultra-realistic professional commercial product photograph.

PRODUCT REFERENCE:
Use the uploaded product image as the exact visual reference.

IMPORTANT — STRICT PRODUCT PRESERVATION:

The product must remain visually identical to the original reference.

DO NOT CHANGE:
- Product shape and structure
- Product proportions and dimensions
- Original colors
- Original materials and textures
- Packaging and design
- Brand name and logo
- Product labels and printed information
- All original words, letters, numbers, and spelling
- Product components and accessories
- Original product features

TEXT AND LOGO PROTECTION:
All visible product text must remain unchanged.
Do not invent, rewrite, translate, replace, or remove any text.
Do not create fake branding, logos, or labels.
Do not add features that are not present in the reference.

ONLY MODIFY THE ENVIRONMENT AND PRESENTATION.

BACKGROUND SETTINGS:
Background: ${getValue("productBackground")}
Background Color: ${getValue("productBgColor")}
Display Surface: ${getValue("productSurface")}
Decorative Props: ${getValue("productProps")}

PHOTOGRAPHY SETTINGS:
Photography Style: ${getValue("productStyle")}
Camera Angle: ${getValue("productAngle")}
Lighting: ${getValue("productLighting")}

IMAGE SETTINGS:
Aspect Ratio: ${getValue("productRatio")}
Quality: ${getValue("productQuality")}

COMPOSITION:
- Keep the entire product clearly visible.
- Maintain accurate product proportions.
- Keep the original product label readable.
- Do not let decorative props cover the product.
- Use realistic shadows and natural reflections.
- Make the product the main subject.
- Use professional commercial composition.

FINAL RESULT:
Create a premium-looking product photograph suitable for affiliate marketing.
The environment may change, but the original product identity, design, features, and text must remain unchanged.
`;

    createPromptOutput(
      "productOutput",
      prompt.trim(),
      "productMessage",
      "Your Product Photography prompt is ready!"
    );

  });


  // ==========================================
  // 3. AI UGC CREATOR
  // ==========================================

  const ugcButton = document.getElementById("ugcGenerate");

  ugcButton.addEventListener("click", function () {

    const image = document.getElementById("ugcImage");
    const message = document.getElementById("ugcMessage");

    if (!image.files.length) {
      message.textContent = "Please upload your product reference image first.";
      return;
    }

    const productName = getValue("ugcProductName") || "Uploaded product";
    const features = getValue("ugcFeatures") || "Use only the visible and verified product details.";

    const prompt = `
Create a realistic AI UGC affiliate marketing video.

PRODUCT INFORMATION:

Product Name: ${productName}
Product Category: ${getValue("ugcCategory")}

ACTUAL PRODUCT FEATURES:
${features}

PRODUCT REFERENCE PRESERVATION:

Use the uploaded product image as the exact product reference.

Preserve:
- Original product appearance
- Exact colors and proportions
- Original shape and materials
- Brand name and logo
- Packaging and labels
- Printed text and spelling
- All visible product features

Never redesign, replace, or modify the product.
Never invent additional product claims or features.
Keep all original product details consistent throughout the video.

VIDEO PRESENTATION:

Video Style: ${getValue("ugcStyle")}
Presenter: ${getValue("ugcPresenter")}
Presenter Personality: ${getValue("ugcPersonality")}
Language: ${getValue("ugcLanguage")}

VIDEO SETTINGS:

Duration: ${getValue("ugcDuration")}
Aspect Ratio: ${getValue("ugcRatio")}
Video Quality: ${getValue("ugcQuality")}

MOVEMENT INSTRUCTIONS:

Hand Movement: ${getValue("ugcHands")}
Body Movement: ${getValue("ugcBody")}
Camera Movement: ${getValue("ugcCamera")}
Shot Type: ${getValue("ugcShot")}

Make movements smooth, natural, and realistic.
Avoid robotic gestures, unnatural hand positions, and sudden movements.
Maintain consistent presenter appearance.
Keep the product visible and recognizable during demonstrations.

BACKGROUND AND ENVIRONMENT:

Background: ${getValue("ugcBackground")}
Background Color: ${getValue("ugcBgColor")}
Lighting: ${getValue("ugcLighting")}

SCRIPT AND MARKETING DIRECTION:

Opening Hook: ${getValue("ugcHook")}

Create an engaging opening that immediately attracts attention.
Introduce the product naturally.
Explain its actual features and benefits without inventing claims.
Include a natural product demonstration.
Use conversational delivery rather than sounding overly scripted.

Call to Action: ${getValue("ugcCTA")}

Language: ${getValue("ugcLanguage")}

ADDITIONAL INSTRUCTIONS:
${getValue("ugcExtra") || "No additional instructions."}

VIDEO STRUCTURE:

1. OPENING:
Start with an engaging hook.

2. PRODUCT INTRODUCTION:
Show the product clearly and introduce its actual features.

3. DEMONSTRATION:
Use the selected hand movements and camera movements.
Show relevant product details.

4. CLOSING:
End with a natural call to action.

AUDIO AND DELIVERY:
Use natural voice delivery.
Match the selected presenter personality.
Maintain clear pronunciation and realistic lip synchronization when a speaking presenter is used.
Keep background audio subtle.

FINAL REQUIREMENTS:
Create a polished, realistic UGC-style affiliate video.
Maintain product consistency throughout every scene.
Avoid distorted hands, unrealistic movements, flickering, and changing product details.
Make the final video look like authentic social media content.
`;

    createPromptOutput(
      "ugcOutput",
      prompt.trim(),
      "ugcMessage",
      "Your UGC Video Prompt is ready!"
    );

  });


  console.log("AI Affiliate Studio successfully initialized!");

});
