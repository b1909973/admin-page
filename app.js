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

const posts = [
  {
    id: 1,
    project_id: 1,
    title: "Căn hộ 2 phòng ngủ Sunny Garden",
    slug: "can-ho-2-phong-ngu-sunny-garden",
    price: 3200000000,
    area: 85.5,
    bedrooms: 2,
    bathrooms: 2,
    floor_number: 12,
    furniture: "Full nội thất",
    description: "Căn hộ view đẹp, thiết kế hiện đại.",
    thumbnail: "https://via.placeholder.com/120x80.png?text=Sunny+Garden+Post",
    is_featured: true,
    view_count: 120,
    created_at: "2026-06-21 10:00:00",
    updated_at: "2026-06-21 10:00:00",
  },
];

const sections = [
  {
    id: 1,
    project_id: 1,
    section_type: "hero",
    title: "Giới thiệu Sunny Garden",
    subtitle: "Vị trí và tiện ích",
    content: "Phần giới thiệu ngắn về dự án.",
    image_url: "https://via.placeholder.com/300x150.png?text=Section",
    sort_order: 0,
    is_active: true,
    created_at: "2026-06-21 11:00:00",
    updated_at: "2026-06-21 11:00:00",
  },
];

const projectList = document.getElementById("project-list");
const postList = document.getElementById("post-list");
const projectCount = document.getElementById("project-count");
const projectCountText = document.getElementById("project-count-text");
const statusFilter = document.getElementById("status");
const regionFilter = document.getElementById("region");
const searchInput = document.getElementById("search");
const postSearchInput = document.getElementById("post-search");
const openModalBtn = document.getElementById("open-modal-btn");
const projectModal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");
const modalCancel = document.getElementById("modal-cancel");
const modalForm = document.getElementById("modal-form");
const openPostModalBtn = document.getElementById("open-post-modal-btn");
const postModal = document.getElementById("post-modal");
const postModalClose = document.getElementById("post-modal-close");
const postModalCancel = document.getElementById("post-modal-cancel");
const postModalForm = document.getElementById("post-modal-form");
const postProjectSelect = document.getElementById("post-project-select");
const sectionList = document.getElementById("section-list");
const openSectionModalBtn = document.getElementById("open-section-modal-btn");
const sectionModal = document.getElementById("section-modal");
const sectionModalClose = document.getElementById("section-modal-close");
const sectionModalCancel = document.getElementById("section-modal-cancel");
const sectionModalForm = document.getElementById("section-modal-form");
const sectionProjectSelect = document.getElementById("section-project-select");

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

function renderPosts(items) {
  postList.innerHTML = items
    .map((post) => {
      const project = projects.find((proj) => proj.id === post.project_id);
      return `
        <tr>
          <td>${post.title}</td>
          <td>${post.slug || "-"}</td>
          <td>${project ? project.name : "-"}</td>
          <td>${post.price ? post.price.toLocaleString("vi-VN") + " đ" : "-"}</td>
          <td>${post.area ? post.area + " m²" : "-"}</td>
          <td>${post.bedrooms || 0}/${post.bathrooms || 0}</td>
          <td><span class="badge badge-${post.is_featured}">${post.is_featured ? "Có" : "Không"}</span></td>
          <td class="project-actions">
            <button type="button">Xem</button>
            <button type="button">Sửa</button>
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderSections(items) {
  sectionList.innerHTML = items
    .map((s) => {
      const project = projects.find((p) => p.id === s.project_id);
      return `
        <tr>
          <td>${s.section_type || '-'}</td>
          <td>${s.title || '-'}</td>
          <td>${s.subtitle || '-'}</td>
          <td>${project ? project.name : '-'}</td>
          <td>${s.image_url ? '<a href="' + s.image_url + '" target="_blank">view</a>' : '-'}</td>
          <td>${s.sort_order || 0}</td>
          <td>${s.is_active ? 'Hoạt động' : 'Vô hiệu'}</td>
          <td class="project-actions">
            <button type="button">Xem</button>
            <button type="button">Sửa</button>
          </td>
        </tr>
      `;
    })
    .join('');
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

function openPostModal() {
  populateProjectSelect();
  postModal.classList.remove("hidden");
}

function closePostModal() {
  postModal.classList.add("hidden");
  postModalForm.reset();
}

function openSectionModal() {
  populateProjectSelect();
  sectionModal.classList.remove("hidden");
}

function closeSectionModal() {
  sectionModal.classList.add("hidden");
  if (sectionModalForm) sectionModalForm.reset();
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

function populateProjectSelect() {
  const options = projects.map((project) => `<option value="${project.id}">${project.name}</option>`).join("");
  postProjectSelect.innerHTML = options;
  if (sectionProjectSelect) sectionProjectSelect.innerHTML = options;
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

postModalForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const rawData = getFormData(postModalForm);
  const newPost = {
    id: posts.length + 1,
    project_id: Number(rawData.project_id),
    title: rawData.title,
    slug:
      rawData.slug ||
      rawData.title
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, ""),
    price: rawData.price ? Number(rawData.price) : null,
    area: rawData.area ? Number(rawData.area) : null,
    bedrooms: rawData.bedrooms ? Number(rawData.bedrooms) : 0,
    bathrooms: rawData.bathrooms ? Number(rawData.bathrooms) : 0,
    floor_number: rawData.floor_number ? Number(rawData.floor_number) : 0,
    furniture: rawData.furniture,
    description: rawData.description,
    thumbnail: rawData.thumbnail,
    is_featured: rawData.is_featured,
    view_count: 0,
    created_at: new Date().toISOString().slice(0, 19).replace("T", " "),
    updated_at: new Date().toISOString().slice(0, 19).replace("T", " "),
  };

  posts.push(newPost);
  renderPosts(posts);
  closePostModal();
});

sectionModalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const rawData = getFormData(sectionModalForm);
  const newSection = {
    id: sections.length + 1,
    project_id: Number(rawData.project_id),
    section_type: rawData.section_type,
    title: rawData.title,
    subtitle: rawData.subtitle,
    content: rawData.content,
    image_url: rawData.image_url,
    sort_order: rawData.sort_order ? Number(rawData.sort_order) : 0,
    is_active: !!rawData.is_active,
    created_at: new Date().toISOString().slice(0, 19).replace("T", " "),
    updated_at: new Date().toISOString().slice(0, 19).replace("T", " "),
  };
  sections.push(newSection);
  renderSections(sections);
  closeSectionModal();
});

openModalBtn.addEventListener("click", openModal);
modalClose.addEventListener("click", closeModal);
modalCancel.addEventListener("click", closeModal);
projectModal.addEventListener("click", (event) => {
  if (event.target === projectModal) {
    closeModal();
  }
});

openPostModalBtn.addEventListener("click", openPostModal);
postModalClose.addEventListener("click", closePostModal);
postModalCancel.addEventListener("click", closePostModal);
postModal.addEventListener("click", (event) => {
  if (event.target === postModal) {
    closePostModal();
  }
});

openSectionModalBtn.addEventListener("click", openSectionModal);
sectionModalClose.addEventListener("click", closeSectionModal);
sectionModalCancel.addEventListener("click", closeSectionModal);
sectionModal.addEventListener("click", (event) => {
  if (event.target === sectionModal) {
    closeSectionModal();
  }
});

statusFilter.addEventListener("change", applyFilters);
regionFilter.addEventListener("change", applyFilters);
searchInput.addEventListener("input", applyFilters);
postSearchInput.addEventListener("input", () => {
  const term = postSearchInput.value.trim().toLowerCase();
  const filtered = posts.filter((post) => {
    const project = projects.find((proj) => proj.id === post.project_id);
    return (
      term === "" ||
      post.title.toLowerCase().includes(term) ||
      (post.slug && post.slug.toLowerCase().includes(term)) ||
      (project && project.name.toLowerCase().includes(term)) ||
      (post.description && post.description.toLowerCase().includes(term))
    );
  });
  renderPosts(filtered);
});

renderProjects(projects);
renderPosts(posts);
