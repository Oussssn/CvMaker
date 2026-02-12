// Bölüm sıralaması
let sectionOrder = [
  { id: "summary", name: "Özet", enabled: true },
  { id: "education", name: "Eğitim", enabled: true },
  { id: "experience", name: "Deneyim", enabled: true },
  { id: "projects", name: "Projeler", enabled: true },
  { id: "skills", name: "Beceriler", enabled: true },
  { id: "certificates", name: "Sertifikalar & Kurslar", enabled: true },
  { id: "languages", name: "Diller", enabled: true },
  { id: "links", name: "Bağlantılar", enabled: true },
];

// Beceriler kategorileri: [{ title: "Ana Başlık", items: ["alt madde 1", "alt madde 2"] }]
let skillsCategories = [];

// Deneyimler: [{ company: "Şirket", position: "Ünvan", date: "Tarih", location: "Şehir", description: ["açıklama 1", "açıklama 2"] }]
let experiences = [];

// Projeler: [{ name: "Proje Adı", role: "Rol/Teknoloji", description: ["açıklama 1", "açıklama 2"] }]
let projects = [];

// Eğitimler: [{ school: "Okul", department: "Bölüm", date: "Tarih", gpa: "Ortalama" }]
let educations = [];

const SECTION_LABELS = {
  tr: {
    summary: "Özet",
    languages: "Diller",
    skills: "Beceriler",
    experience: "Deneyim",
    projects: "Projeler",
    education: "Eğitim",
    certificates: "Sertifikalar & Kurslar",
    links: "Bağlantılar",
  },
  en: {
    summary: "Summary",
    languages: "Languages",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects",
    education: "Education",
    certificates: "Certificates",
    links: "Links",
  },
};

function parseCertificates(rawText) {
  if (!rawText) return [];

  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const certs = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (/^skills?:/i.test(line)) {
      i += 1;
      continue;
    }

    const titleLine = line;
    let skillsLine = null;

    if (i + 1 < lines.length && /^skills?:/i.test(lines[i + 1])) {
      skillsLine = lines[i + 1];
      i += 2;
    } else {
      i += 1;
    }

    const cert = {
      title: "",
      org: "",
      date: "",
      skills: [],
    };

    // Date extraction
    const dateMatch = titleLine.match(/\(.*?(Issued:\s*)?([^()]+?)\)/i);
    if (dateMatch) {
      cert.date = dateMatch[2].trim();
    }

    let mainPart = titleLine.replace(/\(.*\)/g, "").trim();

    // Split title and org by dash / en-dash
    let title = mainPart;
    let org = "";

    const dashMatch = mainPart.split(/–|—|-/);
    if (dashMatch.length >= 2) {
      title = dashMatch[0].trim();
      org = dashMatch.slice(1).join("-").trim();
    }

    cert.title = title;
    cert.org = org;

    if (skillsLine) {
      const skillsPart = skillsLine.replace(/^skills?:/i, "").trim();
      cert.skills = skillsPart
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s.length > 0);
    }

    certs.push(cert);
  }

  return certs;
}

function renderSkillsCategories() {
  const container = document.getElementById("skills-container");
  container.innerHTML = "";

  skillsCategories.forEach((category, index) => {
    const categoryDiv = document.createElement("div");
    categoryDiv.className = "skill-category";
    categoryDiv.innerHTML = `
      <div class="skill-category-header">
        <input
          type="text"
          class="skill-category-title-input"
          placeholder="Ana Başlık (örn: AI & Machine Learning)"
          value="${category.title.replace(/"/g, "&quot;")}"
          data-index="${index}"
        />
        <button class="icon-btn remove-btn" type="button" data-index="${index}" title="Kategoriyi Kaldır">×</button>
      </div>
      <div class="skill-category-items">
        <textarea
          placeholder="Her satıra bir alt madde yaz..."
          data-index="${index}"
          rows="4"
        >${category.items.join("\n").replace(/"/g, "&quot;")}</textarea>
      </div>
    `;

    const titleInput = categoryDiv.querySelector(".skill-category-title-input");
    const itemsTextarea = categoryDiv.querySelector("textarea");
    const removeBtn = categoryDiv.querySelector(".remove-btn");

    titleInput.addEventListener("input", (e) => {
      skillsCategories[index].title = e.target.value;
      renderCv();
    });

    itemsTextarea.addEventListener("input", (e) => {
      skillsCategories[index].items = e.target.value
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => l.length > 0);
      renderCv();
    });

    removeBtn.addEventListener("click", () => {
      skillsCategories.splice(index, 1);
      renderSkillsCategories();
      renderCv();
    });

    container.appendChild(categoryDiv);
  });
}

function addSkillCategory() {
  skillsCategories.push({
    title: "",
    items: [],
  });
  renderSkillsCategories();
  renderCv();
}

function renderExperiences() {
  const container = document.getElementById("experience-container");
  container.innerHTML = "";

  experiences.forEach((experience, index) => {
    const experienceDiv = document.createElement("div");
    experienceDiv.className = "experience-item";
    experienceDiv.innerHTML = `
      <div class="experience-item-header">
        <button class="icon-btn remove-btn" type="button" data-index="${index}" title="Deneyimi Kaldır">×</button>
      </div>
      <div class="experience-item-fields">
        <div class="experience-item-field">
          <label>Şirket Adı</label>
          <input
            type="text"
            placeholder="Örn: Google, Microsoft"
            value="${experience.company.replace(/"/g, "&quot;")}"
            data-index="${index}"
            data-field="company"
          />
        </div>
        <div class="experience-item-field">
          <label>Ünvan</label>
          <input
            type="text"
            placeholder="Örn: Software Engineer, Intern"
            value="${experience.position.replace(/"/g, "&quot;")}"
            data-index="${index}"
            data-field="position"
          />
        </div>
      </div>
      <div class="experience-item-fields">
        <div class="experience-item-field">
          <label>Tarih</label>
          <input
            type="text"
            placeholder="Örn: Ocak 2023 - Şubat 2024"
            value="${experience.date.replace(/"/g, "&quot;")}"
            data-index="${index}"
            data-field="date"
          />
        </div>
        <div class="experience-item-field">
          <label>Şehir</label>
          <input
            type="text"
            placeholder="Örn: İstanbul, Türkiye"
            value="${experience.location.replace(/"/g, "&quot;")}"
            data-index="${index}"
            data-field="location"
          />
        </div>
      </div>
      <div class="experience-item-fields full-width">
        <div class="experience-item-field">
          <label>Açıklama (her satıra bir madde)</label>
          <textarea
            placeholder="Her satıra bir açıklama yaz..."
            data-index="${index}"
            data-field="description"
            rows="4"
          >${experience.description.map(d => d.replace(/"/g, "&quot;")).join("\n")}</textarea>
        </div>
      </div>
    `;

    const companyInput = experienceDiv.querySelector('[data-field="company"]');
    const positionInput = experienceDiv.querySelector('[data-field="position"]');
    const dateInput = experienceDiv.querySelector('[data-field="date"]');
    const locationInput = experienceDiv.querySelector('[data-field="location"]');
    const descriptionTextarea = experienceDiv.querySelector('[data-field="description"]');
    const removeBtn = experienceDiv.querySelector(".remove-btn");

    companyInput.addEventListener("input", (e) => {
      experiences[index].company = e.target.value;
      renderCv();
    });

    positionInput.addEventListener("input", (e) => {
      experiences[index].position = e.target.value;
      renderCv();
    });

    dateInput.addEventListener("input", (e) => {
      experiences[index].date = e.target.value;
      renderCv();
    });

    locationInput.addEventListener("input", (e) => {
      experiences[index].location = e.target.value;
      renderCv();
    });

    descriptionTextarea.addEventListener("input", (e) => {
      experiences[index].description = e.target.value
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => l.length > 0);
      renderCv();
    });

    removeBtn.addEventListener("click", () => {
      experiences.splice(index, 1);
      renderExperiences();
      renderCv();
    });

    container.appendChild(experienceDiv);
  });
}

function addExperience() {
  experiences.push({
    company: "",
    position: "",
    date: "",
    location: "",
    description: [],
  });
  renderExperiences();
  renderCv();
}

function renderProjects() {
  const container = document.getElementById("projects-container");
  container.innerHTML = "";

  projects.forEach((project, index) => {
    const projectDiv = document.createElement("div");
    projectDiv.className = "project-item";
    projectDiv.innerHTML = `
      <div class="project-item-header">
        <button class="icon-btn remove-btn" type="button" data-index="${index}" title="Projeyi Kaldır">×</button>
      </div>
      <div class="project-item-fields">
        <div class="project-item-field">
          <label>Proje Adı</label>
          <input
            type="text"
            placeholder="Örn: AI Chatbot Platform"
            value="${project.name.replace(/"/g, "&quot;")}"
            data-index="${index}"
            data-field="name"
          />
        </div>
        <div class="project-item-field">
          <label>Rol / Teknoloji</label>
          <input
            type="text"
            placeholder="Örn: Full Stack Developer, React, Python"
            value="${project.role.replace(/"/g, "&quot;")}"
            data-index="${index}"
            data-field="role"
          />
        </div>
      </div>
      <div class="project-item-fields full-width">
        <div class="project-item-field">
          <label>Açıklama (her satıra bir madde)</label>
          <textarea
            placeholder="Her satıra bir açıklama yaz..."
            data-index="${index}"
            data-field="description"
            rows="4"
          >${project.description.map(d => d.replace(/"/g, "&quot;")).join("\n")}</textarea>
        </div>
      </div>
    `;

    const nameInput = projectDiv.querySelector('[data-field="name"]');
    const roleInput = projectDiv.querySelector('[data-field="role"]');
    const descriptionTextarea = projectDiv.querySelector('[data-field="description"]');
    const removeBtn = projectDiv.querySelector(".remove-btn");

    nameInput.addEventListener("input", (e) => {
      projects[index].name = e.target.value;
      renderCv();
    });

    roleInput.addEventListener("input", (e) => {
      projects[index].role = e.target.value;
      renderCv();
    });

    descriptionTextarea.addEventListener("input", (e) => {
      projects[index].description = e.target.value
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => l.length > 0);
      renderCv();
    });

    removeBtn.addEventListener("click", () => {
      projects.splice(index, 1);
      renderProjects();
      renderCv();
    });

    container.appendChild(projectDiv);
  });
}

function addProject() {
  projects.push({
    name: "",
    role: "",
    description: [],
  });
  renderProjects();
  renderCv();
}

function renderEducations() {
  const container = document.getElementById("education-container");
  container.innerHTML = "";

  educations.forEach((education, index) => {
    const educationDiv = document.createElement("div");
    educationDiv.className = "education-item";
    educationDiv.innerHTML = `
      <div class="education-item-header">
        <button class="icon-btn remove-btn" type="button" data-index="${index}" title="Eğitimi Kaldır">×</button>
      </div>
      <div class="education-item-fields">
        <div class="education-item-field">
          <label>Okul</label>
          <input
            type="text"
            placeholder="Örn: Boğaziçi Üniversitesi"
            value="${education.school.replace(/"/g, "&quot;")}"
            data-index="${index}"
            data-field="school"
          />
        </div>
        <div class="education-item-field">
          <label>Bölüm</label>
          <input
            type="text"
            placeholder="Örn: Bilgisayar Mühendisliği"
            value="${(education.department || "").replace(/"/g, "&quot;")}"
            data-index="${index}"
            data-field="department"
          />
        </div>
      </div>
      <div class="education-item-fields">
        <div class="education-item-field">
          <label>Tarih</label>
          <input
            type="text"
            placeholder="Örn: 2018 - 2022"
            value="${education.date.replace(/"/g, "&quot;")}"
            data-index="${index}"
            data-field="date"
          />
        </div>
        <div class="education-item-field">
          <label>Ortalama (GPA)</label>
          <input
            type="text"
            placeholder="Örn: 3.5/4.0 veya 85/100"
            value="${education.gpa.replace(/"/g, "&quot;")}"
            data-index="${index}"
            data-field="gpa"
          />
        </div>
      </div>
    `;

    const schoolInput = educationDiv.querySelector('[data-field="school"]');
    const departmentInput = educationDiv.querySelector('[data-field="department"]');
    const dateInput = educationDiv.querySelector('[data-field="date"]');
    const gpaInput = educationDiv.querySelector('[data-field="gpa"]');
    const removeBtn = educationDiv.querySelector(".remove-btn");

    schoolInput.addEventListener("input", (e) => {
      educations[index].school = e.target.value;
      renderCv();
    });

    departmentInput.addEventListener("input", (e) => {
      educations[index].department = e.target.value;
      renderCv();
    });

    dateInput.addEventListener("input", (e) => {
      educations[index].date = e.target.value;
      renderCv();
    });

    gpaInput.addEventListener("input", (e) => {
      educations[index].gpa = e.target.value;
      renderCv();
    });

    removeBtn.addEventListener("click", () => {
      educations.splice(index, 1);
      renderEducations();
      renderCv();
    });

    container.appendChild(educationDiv);
  });
}

function addEducation() {
  educations.push({
    school: "",
    date: "",
    gpa: "",
  });
  renderEducations();
  renderCv();
}

function renderSectionOrderControls() {
  const lang = document.getElementById("ui-language")?.value || "tr";
  const labels = SECTION_LABELS[lang] || SECTION_LABELS.tr;

  const container = document.getElementById("section-order-list");
  container.innerHTML = "";

  sectionOrder.forEach((section, index) => {
    const sectionLabel = labels[section.id] || section.name || section.id;
    const item = document.createElement("div");
    item.className = "section-order-item";
    item.innerHTML = `
      <span class="section-name">${sectionLabel}</span>
      <button class="icon-btn move-btn" type="button" data-index="${index}" data-dir="up" title="Yukarı" ${index === 0 ? "disabled" : ""}>▲</button>
      <button class="icon-btn move-btn" type="button" data-index="${index}" data-dir="down" title="Aşağı" ${index === sectionOrder.length - 1 ? "disabled" : ""}>▼</button>
    `;

    const upBtn = item.querySelector('[data-dir="up"]');
    const downBtn = item.querySelector('[data-dir="down"]');

    upBtn.addEventListener("click", () => {
      if (index > 0) {
        [sectionOrder[index], sectionOrder[index - 1]] = [
          sectionOrder[index - 1],
          sectionOrder[index],
        ];
        renderSectionOrderControls();
        renderCv();
      }
    });

    downBtn.addEventListener("click", () => {
      if (index < sectionOrder.length - 1) {
        [sectionOrder[index], sectionOrder[index + 1]] = [
          sectionOrder[index + 1],
          sectionOrder[index],
        ];
        renderSectionOrderControls();
        renderCv();
      }
    });

    container.appendChild(item);
  });
}

function renderCv() {
  const uiLang = document.getElementById("ui-language")?.value || "tr";
  const labels = SECTION_LABELS[uiLang] || SECTION_LABELS.tr;
  const t = (id) => labels[id] || SECTION_LABELS.tr[id] || id;

  const name = document.getElementById("name").value.trim();
  const title = document.getElementById("title").value.trim();
  const location = document.getElementById("location").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const github = document.getElementById("github").value.trim();
  const linkedin = document.getElementById("linkedin").value.trim();
  const portfolio = document.getElementById("portfolio").value.trim();
  const summary = document.getElementById("summary").value.trim();
  const languagesLines = document
    .getElementById("languages")
    .value.split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  const certInput = document.getElementById("cert-input").value;
  const certificates = parseCertificates(certInput);

  const previewEl = document.getElementById("cv-preview");

  const safe = (str) =>
    str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  let html = "";

  // Header
  html += '<div class="cv-header">';
  html += `<div class="cv-name">${safe(name || "Ad Soyad")}</div>`;
  if (title) {
    html += `<div class="cv-title">${safe(title)}</div>`;
  }

  const contactParts = [];
  if (location) contactParts.push(safe(location));
  if (email) contactParts.push(safe(email));
  if (phone) contactParts.push(safe(phone));
  const linkParts = [];
  const makeLink = (label, url) =>
    `<a class="cv-link" href="${safe(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  if (github) linkParts.push(makeLink("GitHub", github));
  if (linkedin) linkParts.push(makeLink("LinkedIn", linkedin));
  if (portfolio) linkParts.push(makeLink("Portfolio", portfolio));

  if (contactParts.length > 0) {
    html += `<div class="cv-contact">${contactParts.join("  •  ")}</div>`;
  }
  if (linkParts.length > 0) {
    html += `<div class="cv-links-line">${linkParts.join("  |  ")}</div>`;
  }

  html += "</div>";

  // Sections in order
  sectionOrder.forEach((section) => {
    if (!section.enabled) return;

    if (section.id === "summary" && summary) {
      html += '<section class="cv-section" data-section="summary">';
      html += `<div class="cv-section-title">${t("summary")}</div>`;
      html += `<div class="cv-summary">${safe(summary)}</div>`;
      html += "</section>";
    } else if (section.id === "languages" && languagesLines.length > 0) {
      html += '<section class="cv-section" data-section="languages">';
      html += `<div class="cv-section-title">${t("languages")}</div>`;
      html += '<ul class="cv-list">';
      languagesLines.forEach((lang) => {
        html += `<li>${safe(lang)}</li>`;
      });
      html += "</ul>";
      html += "</section>";
    } else if (section.id === "skills" && skillsCategories.length > 0) {
      // En az bir kategori var mı ve içinde en az bir item var mı kontrol et
      const hasValidCategories = skillsCategories.some(
        (cat) => cat.title.trim() && cat.items.length > 0
      );

      if (hasValidCategories) {
        html += '<section class="cv-section" data-section="skills">';
        html += `<div class="cv-section-title">${t("skills")}</div>`;

        skillsCategories.forEach((category) => {
          if (category.title.trim() && category.items.length > 0) {
            html += '<div class="cv-skill-category">';
            const itemsText = category.items
              .filter((item) => item.trim())
              .map((item) => safe(item))
              .join(", ");
            html += `<div class="cv-skill-category-line"><span class="cv-skill-category-title">${safe(category.title)}:</span> <span class="cv-skills-inline">${itemsText}</span></div>`;
            html += "</div>";
          }
        });

        html += "</section>";
      }
    } else if (section.id === "experience" && experiences.length > 0) {
      // En az bir deneyim var mı ve içinde şirket adı var mı kontrol et
      const hasValidExperiences = experiences.some(
        (exp) => exp.company.trim()
      );

      if (hasValidExperiences) {
        html += '<section class="cv-section" data-section="experience">';
        html += `<div class="cv-section-title">${t("experience")}</div>`;

        // Kronolojik sıra (en eski en üstte)
        experiences.forEach((exp) => {
          if (exp.company.trim()) {
            html += '<div class="cv-experience-item">';
            
            // Şirket adı ve şehir (üst satır)
            html += '<div class="cv-experience-header">';
            html += `<div class="cv-experience-company">${safe(exp.company)}</div>`;
            if (exp.location.trim()) {
              html += `<div class="cv-experience-location">${safe(exp.location)}</div>`;
            }
            html += "</div>";
            
            // Ünvan ve tarih (alt satır)
            if (exp.position.trim() || exp.date.trim()) {
              html += '<div class="cv-experience-subheader">';
              if (exp.position.trim()) {
                html += `<div class="cv-experience-title">${safe(exp.position)}</div>`;
              }
              if (exp.date.trim()) {
                html += `<div class="cv-experience-date">${safe(exp.date)}</div>`;
              }
              html += "</div>";
            }

            // Açıklama
            if (exp.description && exp.description.length > 0) {
              html += '<ul class="cv-list">';
              exp.description.forEach((desc) => {
                if (desc.trim()) {
                  html += `<li>${safe(desc)}</li>`;
                }
              });
              html += "</ul>";
            }

            html += "</div>";
          }
        });

        html += "</section>";
      }
    } else if (section.id === "projects" && projects.length > 0) {
      // En az bir proje var mı ve içinde proje adı var mı kontrol et
      const hasValidProjects = projects.some(
        (proj) => proj.name.trim()
      );

      if (hasValidProjects) {
        html += '<section class="cv-section" data-section="projects">';
        html += `<div class="cv-section-title">${t("projects")}</div>`;

        // Tersine kronolojik sıra (en yeni en üstte)
        [...projects].reverse().forEach((proj) => {
          if (proj.name.trim()) {
            html += '<div class="cv-project-item">';
            
            // Proje adı ve rol
            html += '<div class="cv-project-header">';
            html += `<div class="cv-project-name">${safe(proj.name)}</div>`;
            if (proj.role.trim()) {
              html += `<div class="cv-project-role">${safe(proj.role)}</div>`;
            }
            html += "</div>";

            // Açıklama
            if (proj.description && proj.description.length > 0) {
              html += '<ul class="cv-list">';
              proj.description.forEach((desc) => {
                if (desc.trim()) {
                  html += `<li>${safe(desc)}</li>`;
                }
              });
              html += "</ul>";
            }

            html += "</div>";
          }
        });

        html += "</section>";
      }
    } else if (section.id === "education" && educations.length > 0) {
      // En az bir eğitim var mı ve içinde okul adı var mı kontrol et
      const hasValidEducations = educations.some(
        (edu) => edu.school.trim()
      );

      if (hasValidEducations) {
        html += '<section class="cv-section" data-section="education">';
        html += `<div class="cv-section-title">${t("education")}</div>`;

        educations.forEach((edu) => {
          if (edu.school.trim()) {
            html += '<div class="cv-education-item">';
            
            // Okul adı ve tarih (üst satır)
            html += '<div class="cv-education-header">';
            let schoolText = safe(edu.school);
            if (edu.department && edu.department.trim()) {
              schoolText += `, ${safe(edu.department)}`;
            }
            html += `<div class="cv-education-school">${schoolText}</div>`;
            if (edu.date.trim()) {
              html += `<div class="cv-education-date">${safe(edu.date)}</div>`;
            }
            html += "</div>";
            
            // Ortalama (alt satır)
            if (edu.gpa.trim()) {
              html += `<div class="cv-education-gpa">Ortalama: ${safe(edu.gpa)}</div>`;
            }

            html += "</div>";
          }
        });

        html += "</section>";
      }
    } else if (section.id === "certificates" && certificates.length > 0) {
      html += '<section class="cv-section" data-section="certificates">';
      html += `<div class="cv-section-title">${t("certificates")}</div>`;

      certificates.forEach((c) => {
        html += '<div class="cv-cert-item">';
        html += '<div class="cv-cert-title-row">';
        let titleRow = "";
        if (c.title) {
          titleRow += `<span class="cv-cert-title">${safe(c.title)}</span>`;
        }
        if (c.org) {
          titleRow += ` <span class="cv-cert-org">– ${safe(c.org)}</span>`;
        }
        html += `<div>${titleRow}</div>`;
        if (c.date) {
          html += `<div class="cv-cert-date">${safe(c.date)}</div>`;
        }
        html += "</div>";

        if (c.skills && c.skills.length > 0) {
          html += '<div class="cv-cert-skills-label">Beceriler:</div>';
          html += '<ul class="cv-list">';
          c.skills.forEach((s) => {
            html += `<li>${safe(s)}</li>`;
          });
          html += "</ul>";
        }

        html += "</div>";
      });

      html += "</section>";
    } else if (section.id === "links") {
      const linkLines = [];
      if (github) {
        linkLines.push(`GitHub: ${safe(github)}`);
      }
      if (linkedin) {
        linkLines.push(`LinkedIn: ${safe(linkedin)}`);
      }
      if (portfolio) {
        linkLines.push(`Portfolio: ${safe(portfolio)}`);
      }
      if (linkLines.length > 0) {
        html += '<section class="cv-section" data-section="links">';
        html += `<div class="cv-section-title">${t("links")}</div>`;
        html += '<ul class="cv-list">';
        linkLines.forEach((line) => {
          html += `<li>${line}</li>`;
        });
        html += "</ul>";
        html += "</section>";
      }
    }
  });

  previewEl.innerHTML = html;
}

function fillExampleCertificates() {
  const exampleText = `Tools of the Trade: Linux and SQL – Google (Issued: January 2025) 

Skills: Linux, SQL 

Connect and Protect: Networks and Network Security – Google (December 2024) 

Skills: Security Management Systems, Firewalls, Vulnerability Assessment 

Foundations of Cybersecurity – Google (Issued: October 2024) 

Skills: System Administration, Cybersecurity 

Play It Safe: Manage Security Risks – Google (Issued: October 2024) 

Skills: Security Risk Management 

Etik Hacker Olma Kursu – Atıl Samancıoğlu, Academy Club (Issued: 2024) 

Skills: Ethical Hacking, Cybersecurity 

Python: Sıfırdan İleri Seviyeye – Atıl Samancıoğlu, Academy Club (Issued: 2024) 

Skills: Python, Ethical Hacking, Cybersecurity`;

  const textarea = document.getElementById("cert-input");
  textarea.value = exampleText;
  renderCv();
}

function saveData() {
  const name = document.getElementById("name").value.trim() || "CV";
  const timestamp = new Date().toISOString().split("T")[0]; // YYYY-MM-DD formatı
  const filename = `${name}_${timestamp}.json`;

  const data = {
    version: "1.0",
    savedAt: new Date().toISOString(),
    name: document.getElementById("name").value,
    title: document.getElementById("title").value,
    location: document.getElementById("location").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    github: document.getElementById("github").value,
    linkedin: document.getElementById("linkedin").value,
    portfolio: document.getElementById("portfolio").value,
    summary: document.getElementById("summary").value,
    languages: document.getElementById("languages").value,
    certInput: document.getElementById("cert-input").value,
    skillsCategories: skillsCategories,
    experiences: experiences,
    projects: projects,
    educations: educations,
    sectionOrder: sectionOrder,
  };

  try {
    // JSON dosyası olarak indir
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    // Ayrıca localStorage'a da kaydet (yedek)
    localStorage.setItem("cvData", JSON.stringify(data));
    
    alert("Veriler başarıyla dosyaya kaydedildi: " + filename);
  } catch (e) {
    alert("Kaydetme hatası: " + e.message);
  }
}

function importData() {
  const fileInput = document.getElementById("import-file");
  fileInput.click();
}

function handleFileImport(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    try {
      const data = JSON.parse(e.target.result);
      
      // Form alanlarını doldur
      document.getElementById("name").value = data.name || "";
      document.getElementById("title").value = data.title || "";
      document.getElementById("location").value = data.location || "";
      document.getElementById("email").value = data.email || "";
      document.getElementById("phone").value = data.phone || "";
      document.getElementById("github").value = data.github || "";
      document.getElementById("linkedin").value = data.linkedin || "";
      document.getElementById("portfolio").value = data.portfolio || "";
      document.getElementById("summary").value = data.summary || "";
      document.getElementById("languages").value = data.languages || "";
      document.getElementById("cert-input").value = data.certInput || "";

      // Array'leri yükle
      if (data.skillsCategories) {
        skillsCategories = data.skillsCategories;
      } else {
        fillExampleSkills();
      }

      if (data.experiences) {
        experiences = data.experiences;
      }

      if (data.projects) {
        projects = data.projects;
      }

      if (data.educations) {
        educations = data.educations;
      }

      if (data.sectionOrder) {
        sectionOrder = data.sectionOrder;
      const hasLanguages = sectionOrder.some((s) => s.id === "languages");
      if (!hasLanguages) {
        sectionOrder = [
          { id: "languages", name: "Diller", enabled: true },
          ...sectionOrder,
        ];
      }
      }

      // Render et
      renderSkillsCategories();
      renderExperiences();
      renderProjects();
      renderEducations();
      renderSectionOrderControls();
      renderCv();

      alert("Veriler başarıyla yüklendi!");
    } catch (e) {
      alert("Dosya yükleme hatası: " + e.message);
      console.error("Import hatası:", e);
    }
  };

  reader.readAsText(file);
  // Input'u temizle ki aynı dosyayı tekrar seçebilsin
  event.target.value = "";
}

function loadData() {
  try {
    const savedData = localStorage.getItem("cvData");
    if (!savedData) {
      // Kayıtlı veri yoksa örnek becerileri yükle
      fillExampleSkills();
      return false; // Veri yüklenmedi
    }

    const data = JSON.parse(savedData);

    // Form alanlarını doldur
    document.getElementById("name").value = data.name || "";
    document.getElementById("title").value = data.title || "";
    document.getElementById("location").value = data.location || "";
    document.getElementById("email").value = data.email || "";
    document.getElementById("phone").value = data.phone || "";
    document.getElementById("github").value = data.github || "";
    document.getElementById("linkedin").value = data.linkedin || "";
    document.getElementById("portfolio").value = data.portfolio || "";
    document.getElementById("summary").value = data.summary || "";
    document.getElementById("languages").value = data.languages || "";
    document.getElementById("cert-input").value = data.certInput || "";

    // Array'leri yükle
    if (data.skillsCategories && data.skillsCategories.length > 0) {
      skillsCategories = data.skillsCategories;
    } else {
      fillExampleSkills();
      return false; // Örnek beceriler yüklendi
    }

    if (data.experiences) {
      experiences = data.experiences;
    }

    if (data.projects) {
      projects = data.projects;
    }

    if (data.educations) {
      educations = data.educations;
    }

    if (data.sectionOrder) {
      sectionOrder = data.sectionOrder;
      const hasLanguages = sectionOrder.some((s) => s.id === "languages");
      if (!hasLanguages) {
        sectionOrder.push({
          id: "languages",
          name: "Diller",
          enabled: true,
        });
      }
      const hasLinks = sectionOrder.some((s) => s.id === "links");
      if (!hasLinks) {
        sectionOrder.push({
          id: "links",
          name: "Bağlantılar",
          enabled: true,
        });
      }
    }

    // Render et
    renderSkillsCategories();
    renderExperiences();
    renderProjects();
    renderEducations();
    renderSectionOrderControls();
    renderCv();
    return true; // Veri başarıyla yüklendi
  } catch (e) {
    console.error("Yükleme hatası:", e);
    fillExampleSkills();
    return false;
  }
}

function fillExampleSkills() {
  skillsCategories = [
    {
      title: "AI & Machine Learning",
      items: [
        "Large Language Model (LLM) Training & Fine-Tuning",
        "AI Workflow & Pipeline Design",
        "Machine Learning & AI System Development",
        "AI Model Integration into Production Systems",
      ],
    },
    {
      title: "Cloud & DevOps",
      items: [
        "Cloud-Based AI Deployment (AWS & Azure)",
        "Dockerized Application Deployment",
        "Scalable Web Application Architecture",
      ],
    },
    {
      title: "Frontend & Backend Development",
      items: [
        "React & TypeScript Frontend Development",
        "API Design, Integration & Authentication",
        "End-to-End AI Product Development",
      ],
    },
  ];
  renderSkillsCategories();
  renderCv();
}

function setup() {
  // Kaydedilmiş verileri yükle
  const dataLoaded = loadData();

  // Eğer veri yüklenmediyse, deneyim, projeler ve eğitimleri render et
  if (!dataLoaded) {
    renderExperiences();
    renderProjects();
    renderEducations();
    renderSectionOrderControls();
  }

  const form = document.getElementById("cv-form");
  form.addEventListener("input", renderCv);

  document
    .getElementById("cert-input")
    .addEventListener("change", renderCv);

  document
    .getElementById("fill-example-btn")
    .addEventListener("click", fillExampleCertificates);

  document
    .getElementById("add-skill-category-btn")
    .addEventListener("click", addSkillCategory);

  document
    .getElementById("add-experience-btn")
    .addEventListener("click", addExperience);

  document
    .getElementById("add-project-btn")
    .addEventListener("click", addProject);

  document
    .getElementById("add-education-btn")
    .addEventListener("click", addEducation);

  document.getElementById("save-btn").addEventListener("click", saveData);

  document.getElementById("import-btn").addEventListener("click", importData);

  document
    .getElementById("import-file")
    .addEventListener("change", handleFileImport);

  document.getElementById("print-btn").addEventListener("click", () => {
    window.print();
  });

  // İlk yüklemede boş da olsa bir CV göster
  renderCv();
}

document.addEventListener("DOMContentLoaded", setup);
