const projects = [
  {
    id: 1,
    name: "Sunny Garden",
    slug: "sunny-garden",
    short_description: "Căn hộ trung tâm Hà Nội.",
    content: "Dự án với tiện ích đầy đủ và không gian xanh.",
    address: "123 Nguyễn Trãi, Hà Nội",
    thumbnail: "https://via.placeholder.com/120x80.png?text=Sunny+Garden",
    banner_image: "https://via.placeholder.com/900x300.png?text=Sunny+Garden",
    hotline: "0909123456",
    youtube_url: "https://youtu.be/example",
    latitude: 21.0025,
    longitude: 105.8198,
    seo_title: "Sunny Garden - Căn hộ Hà Nội",
    seo_description: "Dự án Sunny Garden tại Hà Nội.",
    seo_keywords: "căn hộ, hà nội, dự án",
    is_featured: true,
    status: "planned",
    progress: 25,
    created_at: "2026-06-20 08:00:00",
    updated_at: "2026-06-20 08:00:00",
  },
  {
    id: 2,
    name: "Ocean View",
    slug: "ocean-view",
    short_description: "Khu căn hộ ven biển Đà Nẵng.",
    content: "Không gian sống gần biển với tiện ích nghỉ dưỡng.",
    address: "45 Võ Nguyên Giáp, Đà Nẵng",
    thumbnail: "https://via.placeholder.com/120x80.png?text=Ocean+View",
    banner_image: "https://via.placeholder.com/900x300.png?text=Ocean+View",
    hotline: "0909765432",
    youtube_url: "https://youtu.be/example",
    latitude: 16.0667,
    longitude: 108.2333,
    seo_title: "Ocean View - Căn hộ biển Đà Nẵng",
    seo_description: "Dự án Ocean View với tầm nhìn biển.",
    seo_keywords: "căn hộ, đà nẵng, biển",
    is_featured: false,
    status: "building",
    progress: 45,
    created_at: "2026-05-01 10:30:00",
    updated_at: "2026-06-10 09:15:00",
  },
];

const statusLabels = {
  planned: "Lập kế hoạch",
  building: "Đang xây dựng",
  completed: "Hoàn thành",
};

const projectList = document.getElementById("project-list");
const projectCount = document.getElementById("project-count");
const projectCountText = document.getElementById("project-count-text");
const statusFilter = document.getElementById("status");
const regionFilter = document.getElementById("region");
const searchInput = document.getElementById("search");
const openModalBtn = document.getElementById("open-modal-btn");
const projectModal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");
const modalCancel = document.getElementById("modal-cancel");
const modalForm = document.getElementById("modal-form");

function renderProjects(items) {
  projectList.innerHTML = items
    .map((project) => {
      return `
        <tr>
          <td>${project.name}</td>
          <td>${project.slug || "-"}</td>
          <td>${project.address || "-"}</td>
          <td>${project.hotline || "-"}</td>
          <td><span class="badge badge-${project.is_featured}">${project.is_featured ? "Có" : "Không"}</span></td>
          <td><span class="status-pill ${project.status}">${statusLabels[project.status] || "Chưa xác định"}</span></td>
          <td class="project-actions">
            <button type="button">Xem</button>
            <button type="button">Sửa</button>
          </td>
        </tr>
      `;
    })
    .join("");

  projectCount.textContent = items.length;
  projectCountText.textContent = `${items.length} dự án hiển thị`;
}

function applyFilters() {
  const statusValue = statusFilter.value;
  const regionValue = regionFilter.value;
  const searchTerm = searchInput.value.trim().toLowerCase();

  const filtered = projects.filter((project) => {
    const statusMatch = statusValue === "all" || project.status === statusValue;
    const regionMatch =
      regionValue === "all" ||
      (regionValue === "north" && /Hà Nội|Hải Phòng/.test(project.address || "")) ||
      (regionValue === "central" && /Đà Nẵng/.test(project.address || "")) ||
      (regionValue === "south" && /Hồ Chí Minh|Bình Dương|Cần Thơ/.test(project.address || ""));
    const searchMatch =
      searchTerm === "" ||
      project.name.toLowerCase().includes(searchTerm) ||
      (project.slug && project.slug.toLowerCase().includes(searchTerm)) ||
      (project.address && project.address.toLowerCase().includes(searchTerm));

    return statusMatch && regionMatch && searchMatch;
  });

  renderProjects(filtered);
}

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

  const rawData = getFormData(modalForm);
  const newProject = {
    id: projects.length + 1,
    name: rawData.name,
    slug:
      rawData.slug ||
      rawData.name
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, ""),
    short_description: rawData.short_description,
    content: rawData.content,
    address: rawData.address,
    thumbnail: rawData.thumbnail,
    banner_image: rawData.banner_image,
    hotline: rawData.hotline,
    youtube_url: rawData.youtube_url,
    latitude: rawData.latitude ? Number(rawData.latitude) : null,
    longitude: rawData.longitude ? Number(rawData.longitude) : null,
    seo_title: rawData.seo_title,
    seo_description: rawData.seo_description,
    seo_keywords: rawData.seo_keywords,
    is_featured: rawData.is_featured,
    status: rawData.status,
    progress: Number(rawData.progress || 0),
    created_at: new Date().toISOString().slice(0, 19).replace("T", " "),
    updated_at: new Date().toISOString().slice(0, 19).replace("T", " "),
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

statusFilter.addEventListener("change", applyFilters);
regionFilter.addEventListener("change", applyFilters);
searchInput.addEventListener("input", applyFilters);

renderProjects(projects);
