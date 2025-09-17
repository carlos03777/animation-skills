/* ============================
   Skills: fondo animado + ventana de categorías
============================ */

document.addEventListener('DOMContentLoaded', () => {
  // Configuración visual del fondo animado
  const config = {
    spacing: 200,
    itemsVisible: 18,
    duration: 6,
    stagger: 0.12,
    x: 40,
    y: 40,
    blur: 19,
    imgSize: 'clamp(28px, 3.2vw, 56px)',
  }

  // Logos SVG para el fondo
  const logos = [
    "assets/img/adobe.svg", "assets/img/android.svg", "assets/img/bootstrap.svg",
    "assets/img/canva.svg", "assets/img/css3.svg", "assets/img/database.svg",
    "assets/img/django.svg", "assets/img/figma.svg", "assets/img/github.svg",
    "assets/img/illustrator.svg", "assets/img/indesign.svg", "assets/img/js.svg",
    "assets/img/linkedin.svg", "assets/img/linux.svg", "assets/img/notion-svgrepo-com.svg",
    "assets/img/photoshop-svgrepo-com.svg", "assets/img/python.svg", "assets/img/ubuntu-svgrepo-com.svg",
  ]

  const section = document.querySelector('.skills')
  const bg = section.querySelector('.skills-bg')
  const layers = Array.from(bg.querySelectorAll('ul'))

  // Estilos dinámicos para animación y barras
  const style = document.createElement('style')
  style.textContent = `
    .skills-bg ul {
      position: absolute;
      inset: 0;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .skills-bg .skill-slot {
      position: absolute;
      transform: translate(-50%, -50%);
      display: grid;
      place-items: center;
    }
    .skills-bg .skill-logo {
      display: grid;
      place-items: center;
      width: ${config.imgSize};
      height: ${config.imgSize};
      opacity: 0;
      animation: skills-appear ${config.duration}s infinite;
    }
    .skills-bg .skill-logo img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: drop-shadow(0 0 6px #fff) drop-shadow(0 0 12px #fff);
    }
    @keyframes skills-appear {
      0% {
        filter: blur(${config.blur}px);
        opacity: 0;
        transform: translate(-${config.x}px, ${config.y}px) scale(0.9);
      }
      40%, 60% {
        filter: blur(0);
        opacity: 1;
        transform: translate(0, 0) scale(1);
      }
      100% {
        filter: blur(${config.blur}px);
        opacity: 0;
        transform: translate(${config.x}px, -${config.y}px) scale(0.9);
      }
    }

    .skill-bar {
      background: rgba(255,255,255,0.1);
      border-radius: 10px;
      overflow: hidden;
      height: 10px;
      margin: 0.3rem 0;
    }
    .skill-fill {
      background: var(--accent, #e55050);
      height: 100%;
      transition: width 0.5s ease-in-out;
    }
    .skill-percent {
      font-size: 0.8rem;
      opacity: 0.8;
    }
  `
  document.head.appendChild(style)

  // Generar rejilla de logos animados
  const generateLogos = () => {
    layers.forEach(ul => ul.innerHTML = "")

    const { width: w, height: h } = section.getBoundingClientRect()
    const cols = Math.floor(w / config.spacing)
    const rows = Math.floor(h / config.spacing)
    const offsetX = (w - cols * config.spacing) / 2
    const offsetY = (h - rows * config.spacing) / 2

    let idx = 0
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const ul = layers[(r + c) % layers.length]

        const slot = document.createElement('div')
        slot.className = "skill-slot"
        slot.style.left = `${offsetX + c * config.spacing + config.spacing / 2}px`
        slot.style.top  = `${offsetY + r * config.spacing + config.spacing / 2}px`

        const logoDiv = document.createElement('div')
        logoDiv.className = "skill-logo"
        logoDiv.style.animationDelay = `${-(idx % config.itemsVisible) * (config.duration / config.itemsVisible)}s`

        const img = document.createElement('img')
        img.src = logos[(idx + r + c) % logos.length]
        logoDiv.appendChild(img)

        slot.appendChild(logoDiv)
        ul.appendChild(slot)

        idx++
      }
    }
  }

  window.addEventListener('resize', generateLogos)
  generateLogos()




  /* ============================
     Ventana de categorías
  ============================= */

  const skillsData = {
    frontend: {
      title: "Frontend",
      items: [
        { name: "HTML", percent: 90 },
        { name: "CSS", percent: 85 },
        { name: "JavaScript", percent: 70 },
        { name: "React", percent: 65 },
      ],
    },
    backend: {
      title: "Backend",
      items: [
        { name: "Node.js", percent: 75 },
        { name: "Express", percent: 70 },
        { name: "MongoDB", percent: 60 },
        { name: "SQL", percent: 55 },
      ],
    },
    design: {
      title: "Diseño & Multimedia",
      items: [
        { name: "Figma", percent: 80 },
        { name: "Adobe Photoshop", percent: 70 },
        { name: "Adobe Illustrator", percent: 65 },
        { name: "Premiere Pro", percent: 60 },
      ],
    },
    tools: {
      title: "Herramientas",
      items: [
        { name: "Git / GitHub", percent: 85 },
        { name: "VS Code", percent: 90 },
        { name: "Docker", percent: 50 },
        { name: "Postman", percent: 70 },
      ],
    },
  }

  const categories = document.querySelectorAll(".skill-category")
  const skillsTitle = document.querySelector(".skills-title")
  const skillsList = document.getElementById("skills-list")

  // Renderizar habilidades según categoría
  const renderSkills = (category) => {
    const data = skillsData[category]
    skillsTitle.textContent = data.title

    skillsList.innerHTML = data.items.map(skill => `
      <div class="skill">
        <span>${skill.name}</span>
        <div class="skill-bar">
          <div class="skill-fill" style="width: ${skill.percent}%"></div>
        </div>
        <span class="skill-percent">${skill.percent}%</span>
      </div>
    `).join("")
  }

  // Interacción con categorías
  categories.forEach(cat => {
    cat.addEventListener("click", () => {
      categories.forEach(c => c.classList.remove("active"))
      cat.classList.add("active")
      renderSkills(cat.dataset.category)
    })
  })

  // Render inicial
  renderSkills("frontend")
})

