document.addEventListener('DOMContentLoaded', () => {
  

  // 2. Active Navigation Link Highlighting
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href').slice(1) === current) {
        a.classList.add('active');
      }
    });
  });

  // 3. Project Filter Logic
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        if (filterValue === 'all') {
          card.style.display = 'flex';
        } else {
          const category = card.getAttribute('data-category');
          if (category === filterValue) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        }
      });
    });
  });

  // 4. Project Technical Specifications Modals
  const modalOverlay = document.getElementById('project-modal');
  const modalCloseBtn = modalOverlay.querySelector('.btn-modal-close');
  const modalTitle = document.getElementById('modal-project-title');
  const modalContentTable = document.getElementById('modal-spec-table');
  const modalDescTitle = document.getElementById('modal-desc-title');
  const modalDescText = document.getElementById('modal-desc-text');

  // Technical database corresponding to Rupesh's CV
  const projectSpecs = {
    tunnel: {
      title: "Tathali-Raviopi Roadway Tunnel Design & Support Optimization",
      descTitle: "Project Context & Finite Element Analysis",
      description: "Conducted as the Final Year Engineering Project. Focused on optimizing the structural support system for a proposed roadway tunnel connecting Tathali and Raviopi. Utilized rock mass rating (RMR) and Q-systems for empirical design, followed by 2D finite element analysis in PHASE 2.0 to model displacement, shear strain, and stress distribution surrounding the tunnel boundary. The study led to a 15% reduction in support material costs while maintaining a safety factor above 1.5.",
      specs: [
        { key: "Project Phase", val: "Design & Support Optimization" },
        { key: "Tunnel Dimensions", val: "1.2 km length, 9.5 m span (double-lane roadway)" },
        { key: "Empirical Methods", val: "Q-System, Rock Mass Rating (RMR), GSI" },
        { key: "Analysis Software", val: "PHASE 2.0 (Rocscience), Civil 3D, AutoCAD" },
        { key: "Support System", val: "Fiber-reinforced shotcrete (50-100mm), rockbolts (systematic), steel ribs (in fault zone)" },
        { key: "Key Deliverables", val: "Excavation phase models, displacement profiles, support capacity curves" }
      ]
    },
    soil: {
      title: "Bhaktapur Mud Mortar Geotechnical Characterization",
      descTitle: "Investigating Regional Variability in Traditional Mortar",
      description: "Ongoing research analyzing the geotechnical properties of indigenous cohesive soils used for mud mortars in historic Bhaktapur structures. Work involves sampling across multiple wards, conducting laboratory testing (Atterberg limits, sieve analysis, direct shear, and UCS) to establish correlation coefficients between soil composition (clay/silt/sand fraction) and structural performance. Results help draft guidelines for resilient retrofitting of seismic-vulnerable mud-mortar heritage structures.",
      specs: [
        { key: "Research Area", val: "Bhaktapur Municipality, Nepal" },
        { key: "Target Parameter", val: "Shear strength parameters (c, φ) & Unconfined Compressive Strength" },
        { key: "Lab Tests Run", val: "Direct Shear, Sieve Analysis, Hydrometer test, Atterberg Limits" },
        { key: "Software / Tools", val: "Python (scipy/matplotlib for statistical correlation), Microsoft Excel" },
        { key: "Significance", val: "Seismic resilience evaluation of vernacular masonry architectures" },
        { key: "Current Status", val: "Active (Data analysis & sample characterization)" }
      ]
    },
    road: {
      title: "Bramhayani-Maheswori Road Corridor Survey & Design",
      descTitle: "Detailed Project Report (DPR) & Topographic Modeling",
      description: "Conducted site surveying, alignment styling, and Detailed Project Report preparation for the Bramhayani-Maheswori Road Corridor. Developed high-density digital elevation models (DEM) of the terrain using drone photogrammetry and GPS RTK ground control points. The digital elevation model allowed precise volumetric earthwork calculations (cut & fill balancing) and optimized geometric design of the corridor alignment to meet standard road design guidelines.",
      specs: [
        { key: "Location", val: "Bramhayani-Maheswori Corridor, Dolakha" },
        { key: "Project Type", val: "Detailed Project Report (DPR) & Alignment Design" },
        { key: "Surveying Tech", val: "RTK GNSS receivers, Total Station, UAV (Drone Mapping)" },
        { key: "Software Package", val: "QGIS, ArcGIS, Civil 3D, Agisoft Metashape" },
        { key: "Outputs Generated", val: "Digital Elevation Model (DEM), contour maps, corridor cross-sections, orthomosaic map" },
        { key: "Scope", val: "Volumetric estimation, vertical/horizontal curve layout design" }
      ]
    },
    brick: {
      title: "Clay Bricks Comparative Material Characterization",
      descTitle: "Optimal Material Selection for Structural Integrity",
      description: "Comprehensive laboratory investigation evaluating physical and mechanical parameters of local clay bricks. The research assessed compressive strength, bulk density, efflorescence, and water absorption rates. The paper was presented at the 7th Conference on Engineering and Technology and published in the International Journal on Engineering Technology (2025). The research guides structural engineers in selecting brick grades that meet national safety guidelines under seismic conditions.",
      specs: [
        { key: "Publication Link", val: "Int. Journal on Engineering Technology, 2(2), 28–35" },
        { key: "Conference Name", val: "7th Conference on Engineering and Technology (Lalitpur)" },
        { key: "Tested Standards", val: "IS 3495 (Methods of testing clay building bricks)" },
        { key: "Key Metrics", val: "Water Absorption (<15%), Compressive Strength (up to 12.5 MPa)" },
        { key: "Research Role", val: "Primary co-author & Presenter" },
        { key: "Design Impact", val: "Quantifying structural variability of local masonry units for design codes" }
      ]
    }
  };

  const openModal = (id) => {
    const data = projectSpecs[id];
    if (!data) return;

    modalTitle.textContent = data.title;
    modalDescTitle.textContent = data.descTitle;
    modalDescText.textContent = data.description;

    // Generate table rows dynamically
    modalContentTable.innerHTML = '';
    data.specs.forEach(spec => {
      const row = document.createElement('tr');
      row.innerHTML = `<th>${spec.key}</th><td>${spec.val}</td>`;
      modalContentTable.appendChild(row);
    });

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Stop background scrolling
  };

  const closeModal = () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  // Attach click listeners to "View Tech Specs" buttons
  const specButtons = document.querySelectorAll('.btn-project-spec');
  specButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const projId = btn.getAttribute('data-project');
      openModal(projId);
    });
  });

  // Close modal listeners
  modalCloseBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // Close modal on ESC key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  // 5. Contact Form Validation and Submission
  const contactForm = document.getElementById('portfolio-contact-form');
  const formStatusMsg = document.getElementById('form-status-msg');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const subject = document.getElementById('form-subject').value.trim();
      const message = document.getElementById('form-message').value.trim();

      // Simple Validation
      if (!name || !email || !subject || !message) {
        showFormMessage("Please fill in all engineering fields before submitting.", "error");
        return;
      }

      if (!validateEmail(email)) {
        showFormMessage("Please enter a valid email address.", "error");
        return;
      }

      // Real email transmission via FormSubmit API
      showFormMessage("Transmitting coordinates to Rupesh... Please wait.", "success");
      
      fetch("https://formsubmit.co/ajax/subedi.rupesh1@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: name,
          email: email,
          _subject: `Portfolio Message: ${subject}`,
          message: message,
          _captcha: "false"
        })
      })
      .then(response => response.json())
      .then(data => {
        if (data.success === "true" || data.success === true) {
          showFormMessage("Transmission successful. Rupesh has received your query and will reply shortly.", "success");
          contactForm.reset();
        } else {
          showFormMessage("Transmission error. Please try again or contact subedi.rupesh1@gmail.com directly.", "error");
        }
      })
      .catch(error => {
        console.warn("AJAX transmission failed, falling back to standard POST:", error);
        
        // Show status that we are falling back to standard transmission
        showFormMessage("Redirecting to secure transmission gateway...", "success");
        
        // Add hidden configuration fields if they aren't already present
        if (!contactForm.querySelector('input[name="_captcha"]')) {
          const captchaInput = document.createElement('input');
          captchaInput.type = 'hidden';
          captchaInput.name = '_captcha';
          captchaInput.value = 'false';
          contactForm.appendChild(captchaInput);
        }
        if (!contactForm.querySelector('input[name="_subject"]')) {
          const subjectInput = document.createElement('input');
          subjectInput.type = 'hidden';
          subjectInput.name = '_subject';
          subjectInput.value = `Portfolio Message: ${subject}`;
          contactForm.appendChild(subjectInput);
        }
        
        // Set action and submit form natively
        contactForm.action = "https://formsubmit.co/subedi.rupesh1@gmail.com";
        contactForm.method = "POST";
        
        // Submit the form natively
        contactForm.submit();
      });
    });
  }

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const showFormMessage = (text, type) => {
    formStatusMsg.textContent = text;
    formStatusMsg.className = 'form-message-container ' + type;
  };

});
