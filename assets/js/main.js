/* =========================================================
   HELPER: LOAD HTML PARTIALS
========================================================= */
function loadHTML(id, file) {
  const container = document.getElementById(id);
  if (!container) return;

  fetch(file)
    .then((response) => {
      if (!response.ok) throw new Error("Failed to load " + file);
      return response.text();
    })
    .then((html) => {
      container.innerHTML = html;
    })
    .catch((error) => {
      console.error(error);
    });
}

/* =========================================================
   DOM READY (SINGLE ENTRY POINT)
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // Global Partials
  loadHTML("header", "partials/header.html");
  loadHTML("footer", "partials/footer.html");
  loadHTML("blog-section", "partials/blog-section.html");
  loadHTML("team-section", "partials/team-section.html");

  // Page-specific logic
  loadProductDetails();
  loadProjectDetails();
  loadCareerDetails();
  initTeamSlider();

  setTimeout(() => {
    initTeamSlider();
  }, 200);
});

/* ==============================================================================================
   PRODUCTS SECTION DATA
================================================================================================= */

/* =========================================================
   PRODUCT DATA 
========================================================= */
const productsData = {
  "civil-structural-works": {
    title: "Civil & Structural Works",
    subtitle: "Building Strong Foundations",
    description:
      `Our civil and structural works services focus on the execution of robust and durable infrastructure across institutional, public, and urban environments. We undertake a wide range of construction activities including foundations, RCC structures, and core civil components, executed through disciplined planning and systematic site management.
      
      Each project is carried out in accordance with approved drawings, technical specifications, and applicable construction standards. Emphasis is placed on structural integrity, construction quality, and long-term performance, ensuring that built assets remain reliable under diverse operational conditions.`,
    images: [
      "assets/images/service-1.1.png",
      "assets/images/service-1.2.png",
    ],
  },

  "urban-infra-development": {
    title: "Urban Infrastructure Development",
    subtitle: "Shaping Functional Urban Spaces",
    description:
      `We deliver urban infrastructure development services aimed at supporting functional, sustainable, and well-integrated urban environments. Our scope includes roads, drainage systems, site development, and associated public infrastructure works executed to meet urban planning and utility requirements.
      
      Through coordinated execution, quality-focused practices, and adherence to safety norms, we ensure infrastructure solutions that contribute to efficient mobility, water management, and long-term urban usability. Our approach balances functionality, durability, and compliance with municipal and public-sector standards.`,
     images: [
      "assets/images/service-2.1.png",
      "assets/images/service-2.2.png",
     ], 
  },
  "epc-turnkey-execution": {
    title: "EPC & Turnkey Execution",
    subtitle: "End-to-End Project Delivery",
    description:
      `Our project execution services cover the coordinated delivery of infrastructure works from planning through on-site execution and completion. We manage project sequencing, resource coordination, and construction activities to ensure timely delivery while maintaining quality and safety benchmarks.
      
      By integrating engineering oversight, site coordination, and progress monitoring, we ensure smooth execution across varying project scales and environments. The focus remains on reliability, execution discipline, and delivering infrastructure solutions aligned with client and project requirements.`,
    images: [
      "assets/images/service-3.1.png",
      "assets/images/service-3.2.png",
    ],
  },

  "maintanence-rehabilitation": {
    title: "Maintenance & Rehabilitation",
    subtitle: "Extending Infrastructure Life",
    description:
      `We provide maintenance and rehabilitation services aimed at extending the service life and performance of existing infrastructure assets. Our work includes repair, strengthening, and restoration of structural components affected by aging, usage, or environmental factors.
      
      All rehabilitation activities are carried out with careful assessment, quality-controlled execution, and safety-focused practices. The objective is to enhance durability, restore functionality, and ensure infrastructure assets continue to perform effectively over the long term.`,
    images: [
      "assets/images/service-4.1.png",
      "assets/images/service-4.2.png",
    ],

    

    
  },
};

/* =========================================================
   LOAD PRODUCT DETAILS (SAFE ON ALL PAGES)
========================================================= */
function loadProductDetails() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");

  if (!productId || !productsData[productId]) return;

  const product = productsData[productId];

  // Hero / Title
  const titleEl = document.getElementById("product-title");
  if (titleEl) titleEl.innerText = product.title;

  // Content section
  const subtitleEl = document.getElementById("product-subtitle");
  const descEl = document.getElementById("product-description");

  if (subtitleEl) subtitleEl.innerText = product.subtitle;
  if (descEl) descEl.innerText = product.description;

  // Images
  const img1 = document.getElementById("product-image-1");
  const img2 = document.getElementById("product-image-2");

  if (img1) img1.src = product.images[0];
  if (img2) img2.src = product.images[1];
}

/* =========================================================
   PRODUCT LISTING DATA
========================================================= */
const productListingData = [
  {
    title: "Civil & Structural Works",
    description:
      "Execution of foundations, RCC structures, roads, and drainage systems with a focus on strength, durability, and quality standards.",
    image: "assets/images/service-1.1.png",
    alt: "Civil & Structural Works",
    id: "civil-structural-works",
  },
  {
    title: "Urban Infrastructure Development",
    description:
      "Construction of internal roads, site development, and essential urban infrastructure works.",
    image: "assets/images/service-2.1.png",
    alt: "Urban Infrastructure Development",
    id: "urban-infra-development",
  },
  {
    title: "EPC & Turnkey Execution",
    description:
      "End-to-end infrastructure project execution covering planning, coordination, construction, and timely handover.",
    image: "assets/images/service-3.1.png",
    alt: "EPC & Turnkey Execution",
    id: "epc-turnkey-execution",
  },
  {
    title: "Maintenance & Rehabilitation",
    description:
      "Repair, strengthening, renovation, and lifecycle maintenance of existing infrastructure assets.",
    image: "assets/images/service-4.1.png",
    alt: "Maintenance & Rehabilitation",
    id: "maintanence-rehabilitation",
  },
];

/* =========================================================
   RENDER PRODUCT LISTING (NO HTML STRINGS)
========================================================= */
function renderProductListing() {
  const container = document.getElementById("products-container");
  const template = document.getElementById("product-card-template");

  if (!container || !template) return;

  productListingData.forEach((product) => {
    const clone = template.content.cloneNode(true);

    clone.querySelector(".product-image").src = product.image;
    clone.querySelector(".product-image").alt = product.alt;
    clone.querySelector(".product-title").innerText = product.title;
    clone.querySelector(".product-description").innerText = product.description;
    clone.querySelector(".product-link").href =
      `products-details.html?id=${product.id}`;

    container.appendChild(clone);
  });
}

/* =========================================================
   INIT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  renderProductListing();
});

/* ==============================================================================================
   CAREER SECTION DATA
================================================================================================= */

/* =========================================================
   CAREER DATA (EDIT / EXTEND THIS)
========================================================= */
const careerData = {
  "civil-site-engineer": {
    title: "Civil / Site Engineer",
    subtitle: "Design & Engineering | Full Time | 2–5 Years",
    description:
      "Hands-on role offering exposure to real-world infrastructure execution and on-site decision-making.",
    specs: [
      "Education: B.E. / B.Tech / Diploma – Civil Engineering",
      "Experience: 2–5 years of site execution experience",
      "2–5 years of site execution experience",
      "Interpret drawings, BOQs, and technical specifications",
      "Location: Jabalpur / Indore",
    ],
  },

  "project-supervisor": {
    title: "Project / Site Supervisor",
    subtitle: "Site Operations | Full Time | 5–8 Years",
    description:
      "Leadership-focused role with direct responsibility for on-ground execution and project progress.",
    specs: [
      "Diploma / Degree in Civil Engineering",
      "5–8 years of experience in civil or infrastructure projects",
      "Strong site coordination and team-handling skills",
      "Production planning & workflow optimization",
      "Location: Jabalpur",
    ],
  },

  "quality-safety-engineer": {
    title: "Quality & Safety Engineer",
    subtitle: "Quality Assurance | Full Time | 3–6 Years",
    description:
      "Critical role ensuring safe execution and quality-driven delivery across infrastructure projects.",
    specs: [
      "B.E. / B.Tech / Diploma – Civil Engineering",
      "Sound knowledge of site safety norms and quality assurance practices",
      "Maintain quality and safety documentation as per project requirements",
      "Conduct site inspections and ensure compliance with approved drawings and specifications",
      "Location: Jabalpur",
    ],
  },

  "sales-marketing-executive": {
    title: "Business Development Executive",
    subtitle: "Growth & Client Relations | Full Time | 3–6 Years",
    description:
      "Opportunity to work closely with leadership on infrastructure growth and project acquisition.",
    specs: [
      "MBA / B.Tech preferred",
      "3–6 years of experience in infrastructure or construction sector",
      "Familiarity with tendering processes and client coordination",
      "Willingness to travel",
      "Location: PAN India",
    ],
  },

  "purchase-vendor-development-officer": {
    title: "Purchase & Vendor Development Officer",
    subtitle: "Procurement | Full Time | 3–7 Years",
    description:
      "Strategic role supporting smooth project execution through efficient procurement and vendor partnerships.",
    specs: [
      "Graduate / MBA preferred",
      "3–6 years of procurement experience in construction or infrastructure sector",
      "Strong vendor coordination and cost management skills",
      "Strong vendor coordination and cost management skills",
      "Location: Jabalpur",
    ],
  },

  "accounts-executive": {
    title: "Accounts & Compliance Executive",
    subtitle: "Finance & Compliance | Full Time | 3–6 Years",
    description:
      "Handle billing, GST, audits, compliance, and financial reporting.",
    specs: [
      "B.Com / M.Com / CA Inter",
      "GST, TDS, audit experience",
      "Ensure GST compliance, statutory filings, and audit coordination",
      "Maintain financial records in coordination with project and management teams",
      "Location: Jabalpur",
    ],
  },
};

/* =========================================================
   LOAD CAREER DETAILS (SAFE ON ALL PAGES)
========================================================= */
function loadCareerDetails() {
  const params = new URLSearchParams(window.location.search);
  const careerId = params.get("id");
  if (!careerId || !careerData[careerId]) return;

  const career = careerData[careerId];

  document.getElementById("Career-title").innerText = career.title;
  document.getElementById("Career-subtitle").innerText = career.subtitle;
  document.getElementById("Career-description").innerText = career.description;

  const specsBox = document.getElementById("Career-specs");
  specsBox.innerHTML = "";

  career.specs.forEach((item) => {
    const li = document.createElement("li");
    li.innerText = item;
    specsBox.appendChild(li);
  });
}

/* =========================================================
   CAREER LISTING DATA
========================================================= */
const careerListingData = {
  "civil-site-engineer": {
    title: "Civil / Site Engineer",
    description:
      "Work on planning, execution, and supervision of civil and infrastructure works, ensuring quality, safety, and compliance with project specifications.",
  },

  "project-supervisor": {
    title: "Project / Site Supervisor",
    description:
      "Oversee on-site operations, coordinate manpower and resources, and ensure timely execution of infrastructure projects in line with quality and safety standards.",
  },

  "quality-safety-engineer": {
    title: "Quality & Safety Engineer",
    description:
      "Monitor site quality practices, inspections, and safety compliance to ensure infrastructure works meet approved standards and regulatory requirements.",
  },

  "sales-marketing-executive": {
    title: "Business Development Executive",
    description:
      "Develop client relationships, support tendering processes, and expand market presence across civil and infrastructure projects.",
  },

  "purchase-vendor-development-officer": {
    title: "Purchase & Vendor Development Officer",
    description:
      "Manage procurement of construction materials, coordinate with vendors and subcontractors, and optimize costs for infrastructure project execution.",
  },

  "accounts-executive": {
    title: "Accounts & Compliance Executive",
    description:
      "Handle billing, GST compliance, audits, and financial reporting in coordination with internal teams and project requirements.",
  },
};

/* =========================================================
   RENDER CAREER LISTING
========================================================= */
function renderCareerListing() {
  const container = document.getElementById("careers-container");
  const template = document.getElementById("career-card-template");

  if (!container || !template) return;

  Object.entries(careerListingData).forEach(([id, career]) => {
    const clone = template.content.cloneNode(true);

    clone.querySelector(".career-title").innerText = career.title;
    clone.querySelector(".career-description").innerText = career.description;
    clone.querySelector(".career-link").href = `careers-details.html?id=${id}`;

    container.appendChild(clone);
  });
}

/* =========================================================
   INIT
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  renderCareerListing();
});

/* ==============================================================================================
   PROJECTS SECTION DATA
================================================================================================= */

/* =========================================================
   PROJECTS DETAILS PAGE DATA 
========================================================= */
const projectsData = {
  "chattisgarh-niwas": {
    title: "Chhattisgarh Niwas, Raipur",
    subtitle: "Public Infrastructure Development Project",
    description:
      `Chhattisgarh Niwas is a public infrastructure project developed to serve as a functional and durable institutional facility, designed to support administrative and residential requirements. The project involved comprehensive civil construction works executed through structured planning, coordinated site management, and disciplined on-ground execution.

      The scope of work included core civil and structural construction, site development, and supporting infrastructure, carried out in accordance with approved drawings, technical specifications, and applicable quality standards. Emphasis was placed on construction quality, structural integrity, and long-term usability, ensuring the facility performs reliably under regular operational conditions.

      Throughout the project lifecycle, careful attention was given to execution sequencing, safety practices, and coordination among stakeholders to maintain timelines and quality benchmarks. The project reflects a balanced approach to functionality, durability, and public utility, aligning with the requirements of institutional infrastructure development.`,
    images: [
      "assets/images/CB-3.jpeg",
      "assets/images/CB-1.jpeg",
    ],
  },

  "trs-bhawan": {
    title: "TRS Bhawan, New Delhi",
    subtitle: "Institutional & Public Building Project",
    description:
      `TRS Bhawan is an institutional infrastructure project developed to serve as a functional and durable public facility, supporting administrative, organizational, and public interface requirements. The project involved coordinated civil construction works executed with a strong emphasis on planning, execution discipline, and quality standards.
      
      The scope of work included core civil and structural construction, internal layout development, and supporting infrastructure, carried out in accordance with approved drawings, technical specifications, and applicable construction norms. Particular attention was given to structural integrity, build quality, and long-term usability to ensure the facility remains reliable under regular operational conditions.
      
      Throughout the execution phase, the project focused on systematic coordination, adherence to timelines, and on-site quality control. TRS Bhawan reflects a balanced approach to functionality, durability, and institutional utility, aligning with the requirements of public and organizational infrastructure development.`,
    images: [
      "assets/images/TRS-1.png",
      "assets/images/TRS-2.png",
    ],
  },

  "boys-hostel": {
    title: "Boys Hostel, LNIPE Gwalior",
    subtitle: "Institutional Residential Infrastructure Project",
    description:
      `The Boys Hostel at LNIPE, Gwalior is an institutional residential infrastructure project developed to support student accommodation requirements within an academic campus environment. The project involved the execution of civil construction works focused on functionality, durability, and long-term residential use.
      
      The scope of work included structural construction, internal building works, and associated site development, carried out in accordance with approved drawings, technical specifications, and applicable construction standards. Emphasis was placed on structural integrity, quality of construction, and efficient space planning to ensure a safe and comfortable living environment for occupants.
      
      Throughout the project lifecycle, execution was managed through structured planning, disciplined site coordination, and adherence to safety and quality practices. The completed facility reflects a balanced approach to residential comfort, operational efficiency, and institutional infrastructure requirements, aligning with the needs of an academic campus setting.`,
    images: [
      "assets/images/LNIPE-1.png",
      "assets/images/LNIPE-2.png"
    ],
  },
};

/* =========================================================
   LOAD PROJECT DETAILS (SAFE ON ALL PAGES)
========================================================= */
function loadProjectDetails() {
  const params = new URLSearchParams(window.location.search);
  const projectId = params.get("id");

  if (!projectId || !projectsData[projectId]) return;

  const project = projectsData[projectId];

  // Hero / Title
  const titleEl = document.getElementById("project-title");
  if (titleEl) titleEl.innerText = project.title;

  // Content section
  const subtitleEl = document.getElementById("project-subtitle");
  const descEl = document.getElementById("project-description");

  if (subtitleEl) subtitleEl.innerText = project.subtitle;
  if (descEl) descEl.innerText = project.description;

  // Images
  const img1 = document.getElementById("project-image-1");
  const img2 = document.getElementById("project-image-2");

  if (img1) img1.src = project.images[0];
  if (img2) img2.src = project.images[1];
}

/* =========================================================
   PROJECT LISTING DATA
========================================================= */
const projectListingData = [
  {
    title: "Chhattisgarh Niwas, Raipur",
    description:
      "Public institutional infrastructure delivered with a focus on durability, functionality, and execution quality.",
    image: "assets/images/CB-3.jpeg",
    alt: "Chattisgarh Niwas",
    id: "chattisgarh-niwas",
  },
  {
    title: "TRS Bhawan, New Delhi",
    description:
      "Public institutional infrastructure delivered with a focus on durability, functionality, and execution quality.",
    image: "assets/images/TRS-1.png",
    alt: "Telugu Rashtra Samithi Bhawan",
    id: "trs-bhawan",
  },
  {
    title: "Boys Hostel, LNIPE Gwalior",
    description:
      "Residential academic infrastructure developed to support safe, functional, and efficient student accommodation.",
    image: "assets/images/LNIPE-1.png",
    alt: "Hostel Building LNIPE Gwalior",
    id: "boys-hostel",
  },
];

/* =========================================================
   RENDER PROJECT LISTING (NO HTML STRINGS)
========================================================= */
function renderProjectListing() {
  const container = document.getElementById("projects-container");
  const template = document.getElementById("project-card-template");

  if (!container || !template) return;

  projectListingData.forEach((product) => {
    const clone = template.content.cloneNode(true);

    clone.querySelector(".project-image").src = product.image;
    clone.querySelector(".project-image").alt = product.alt;
    clone.querySelector(".project-title").innerText = product.title;
    clone.querySelector(".project-description").innerText = product.description;
    clone.querySelector(".project-link").href =
      `projects-details.html?id=${product.id}`;

    container.appendChild(clone);
  });
}

/* =========================================================
   INIT
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  renderProjectListing();
});

/* ==============================================================================================
   TEAM SECTION DATA
================================================================================================= */

/* =========================================================
   TEAM SLIDER (SAFE INITIALIZATION)
========================================================= */
function initTeamSlider() {
  const track = document.querySelector(".team-track");
  const slides = document.querySelectorAll(".team-slide");
  const dots = document.querySelectorAll(".slider-indicator .dot");

  if (!track || !slides.length || !dots.length) return;

  let currentIndex = 0;

  function isMobile() {
    return window.innerWidth < 992;
  }

  function updateSlider(index) {
    if (!isMobile()) {
      track.style.transform = "none";
      return;
    }

    index = Math.max(0, Math.min(index, slides.length - 1));

    const slideWidth = slides[0].getBoundingClientRect().width;
    track.style.transform = `translateX(-${index * slideWidth}px)`;

    dots.forEach((dot) => dot.classList.remove("active"));
    if (dots[index]) dots[index].classList.add("active");

    currentIndex = index;
  }

  // Dot clicks
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      updateSlider(parseInt(dot.dataset.index, 10));
    });
  });

  // Touch support
  let startX = 0;

  track.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  });

  track.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;

    if (startX - endX > 50) {
      updateSlider(currentIndex + 1);
    } else if (endX - startX > 50) {
      updateSlider(currentIndex - 1);
    }
  });

  // Recalculate on resize
  window.addEventListener("resize", () => {
    updateSlider(currentIndex);
  });

  // Init
  updateSlider(0);
}

/* ==============================================================================================
   GALLERY SECTION DATA
================================================================================================= */

/* =========================================================
   GALLERY DATA
========================================================= */
const galleryData = [
  {
    title: "Distribution Transformer Manufacturing",
    image: "assets/images/cb-1.jpeg",
    alt: "Distribution Transformer Manufacturing",
  },
  {
    title: "Power Transformer Assembly",
    image: "assets/images/cb-2.jpeg",
    alt: "Power Transformer Assembly",
  },
  {
    title: "Testing & Quality Inspection",
    image: "assets/images/cb-3.jpeg",
    alt: "Testing & Quality Inspection",
  },
  {
    title: "Factory Floor",
    image: "assets/images/cb-4.jpeg",
    alt: "Factory Floor",
  },
  {
    title: "Core Assembly Process",
    image: "assets/images/cb-5.jpeg",
    alt: "Core Assembly Process",
  },
  {
    title: "Final Dispatch",
    image: "assets/images/cb-6.jpeg",
    alt: "Final Dispatch",
  },
  {
    title: "Final Dispatch",
    image: "assets/images/cb-6.jpeg",
    alt: "Final Dispatch",
  },
  {
    title: "Final Dispatch",
    image: "assets/images/TRS-1.png",
    alt: "Final Dispatch",
  },
  {
    title: "Final Dispatch",
    image: "assets/images/LNIPE-1.png",
    alt: "Final Dispatch",
  },
];

/* =========================================================
   RENDER GALLERY
========================================================= */
function renderGallery() {
  const container = document.getElementById("gallery-container");
  const template = document.getElementById("gallery-card-template");

  if (!container || !template) return;

  galleryData.forEach((item) => {
    const clone = template.content.cloneNode(true);

    clone.querySelector(".gallery-image").src = item.image;
    clone.querySelector(".gallery-image").alt = item.alt;
    clone.querySelector(".gallery-title").innerText = item.title;

    container.appendChild(clone);
  });
}

/* =========================================================
   INIT (SAFE ON ALL PAGES)
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  renderGallery();
});

/* =========================================================
   HERO SLIDER
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".hero-dots .dot");
  let current = 0;
  const interval = 5000;

  // Set background images
  slides.forEach((slide) => {
    const bg = slide.getAttribute("data-bg");
    slide.style.backgroundImage = `url(${bg})`;
  });

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
      dots[i].classList.toggle("active", i === index);
    });
    current = index;
  }

  function nextSlide() {
    showSlide((current + 1) % slides.length);
  }

  let sliderInterval = setInterval(nextSlide, interval);

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      clearInterval(sliderInterval);
      showSlide(index);
      sliderInterval = setInterval(nextSlide, interval);
    });
  });
const counters = document.querySelectorAll(".counter");
  if (!counters.length) return;

  let started = false;

  const runCounter = () => {
    counters.forEach(counter => {
      const target = Number(counter.dataset.target);
      let count = 0;
      const increment = target / 100;

      const update = () => {
        count += increment;
        if (count < target) {
          counter.textContent = Math.ceil(count);
          requestAnimationFrame(update);
        } else {
          counter.textContent = target + "+";
        }
      };

      update();
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        started = true;
        runCounter();
      }
    });
  }, { threshold: 0.4 });

  // 👇 OBSERVE THE FIRST COUNTER (IMPORTANT)
  observer.observe(counters[0]);
  document.addEventListener("DOMContentLoaded", function () {

  const texts = document.querySelectorAll(".director-slider-text");
  const images = document.querySelectorAll(".director-image-slider img");

  let index = 0;

  setInterval(() => {
    texts[index].classList.remove("active");
    images[index].classList.remove("active");

    index = (index + 1) % texts.length;

    texts[index].classList.add("active");
    images[index].classList.add("active");

  }, 5000); // change slide every 5 seconds

});
});
