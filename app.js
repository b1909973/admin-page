const projects = [
  {
    name: "Sunny Garden",
    location: "Hà Nội",
    status: "planned",
    progress: 25,
    value: "120 tỷ",
  },
  {
    name: "Ocean View",
    location: "Đà Nẵng",
    status: "building",
    progress: 45,
    value: "180 tỷ",
  },
  {
    name: "Green City",
    location: "Hồ Chí Minh",
    status: "building",
    progress: 60,
    value: "230 tỷ",
  },
  {
    name: "Lake Square",
    location: "Bình Dương",
    status: "completed",
    progress: 100,
    value: "90 tỷ",
  },
  {
    name: "City Prime",
    location: "Hải Phòng",
    status: "completed",
    progress: 100,
    value: "145 tỷ",
  },
  {
    name: "River Park",
    location: "Cần Thơ",
    status: "planned",
    progress: 30,
    value: "160 tỷ",
  },
];

const statusLabels = {
  planned: "Lập kế hoạch",
  building: "Đang xây dựng",
  completed: "Hoàn thành",
};

const projectList = document.getElementById("project-list");
const statusFilter = document.getElementById("status");
const regionFilter = document.getElementById("region");
const searchInput = document.getElementById("search");

function renderProjects(items) {
  projectList.innerHTML = items
    .map((project) => {
      return `
        <tr>
          <td>${project.name}</td>
          <td>${project.location}</td>
          <td><span class="status-pill ${project.status}">${statusLabels[project.status]}</span></td>
          <td>
            <div class="progress-bar">
              <div class="progress-fill" aria-valuenow="${project.progress}"></div>
            </div>
            <span>${project.progress}%</span>
          </td>
          <td>${project.value}</td>
          <td class="project-actions"><button>Xem</button></td>
        </tr>
      `;
    })
    .join("");
}

function applyFilters() {
  const statusValue = statusFilter.value;
  const regionValue = regionFilter.value;
  const searchTerm = searchInput.value.trim().toLowerCase();

  const filtered = projects.filter((project) => {
    const statusMatch = statusValue === "all" || project.status === statusValue;
    const regionMatch = regionValue === "all" || (regionValue === "north" && ["Hà Nội", "Hải Phòng"].includes(project.location)) || (regionValue === "central" && ["Đà Nẵng"].includes(project.location)) || (regionValue === "south" && ["Hồ Chí Minh", "Bình Dương", "Cần Thơ"].includes(project.location));
    const searchMatch =
      searchTerm === "" ||
      project.name.toLowerCase().includes(searchTerm) ||
      project.location.toLowerCase().includes(searchTerm);

    return statusMatch && regionMatch && searchMatch;
  });

  renderProjects(filtered);
}

statusFilter.addEventListener("change", applyFilters);
regionFilter.addEventListener("change", applyFilters);
searchInput.addEventListener("input", applyFilters);

const openModalBtn = document.getElementById("open-modal-btn");
const projectModal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");
const modalCancel = document.getElementById("modal-cancel");
const modalForm = document.getElementById("modal-form");

function openModal() {
  projectModal.classList.remove("hidden");
}

function closeModal() {
  projectModal.classList.add("hidden");
  modalForm.reset();
}

function getFormData(form) {
  const data = {};
  new FormData(form).forEach((value, key) => {
    if (key === "is_featured") {
      data[key] = true;
    } else {
      data[key] = value;
    }
  });
  if (!data.hasOwnProperty("is_featured")) {
    data.is_featured = false;
  }
  return data;
}

modalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = getFormData(modalForm);
  const newProject = {
    id: projects.length + 1,
    name: formData.name,
    slug: formData.slug || formData.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
    address: formData.address,
    hotline: formData.hotline,
    status: formData.status,
    progress: Number(formData.progress || 0),
    value: formData.value,
    is_featured: formData.is_featured,
  };
  projects.push(newProject);
  applyFilters();
  closeModal();
});

openModalBtn.addEventListener("click", openModal);
modalClose.addEventListener("click", closeModal);
modalCancel.addEventListener("click", closeModal);
projectModal.addEventListener("click", (event) => {
  if (event.target === projectModal) {
    closeModal();
  }
});

renderProjects(projects);
