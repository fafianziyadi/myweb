
const animals = [
  {
    name: "Komodo",
    category: "Reptil",
    location: "Nusa Tenggara Timur",
    scientific: "Varanus komodoensis",
    image: "images/komodo.jpg",
    description: "Komodo adalah kadal terbesar yang masih hidup. Satwa ini menjadi predator penting di ekosistem pulau-pulau kering Nusa Tenggara.",
    habitat: "Savana, hutan musim, dan semak kering",
    food: "Rusa, babi hutan, dan hewan lain",
    status: "Terancam (Endangered)",
    fact: "Komodo memiliki indra penciuman tajam dan menggunakan lidahnya untuk membantu mendeteksi bau."
  },
  {
    name: "Orangutan Sumatra",
    category: "Primata",
    location: "Sumatra",
    scientific: "Pongo abelii",
    image: "images/orangutan-sumatra.jpg",
    description: "Orangutan Sumatra banyak menghabiskan waktu di pepohonan. Satwa ini membantu penyebaran biji dan regenerasi hutan.",
    habitat: "Hutan hujan tropis dataran rendah",
    food: "Buah, daun, kulit kayu, dan serangga",
    status: "Kritis (Critically Endangered)",
    fact: "Orangutan dikenal mampu menggunakan alat sederhana dan memiliki kemampuan belajar yang tinggi."
  },
  {
    name: "Jalak Bali",
    category: "Burung",
    location: "Bali",
    scientific: "Leucopsar rothschildi",
    image: "images/jalak-bali.jpg",
    description: "Jalak Bali merupakan burung endemik Bali dengan bulu putih dan kulit biru di sekitar mata. Kelestariannya bergantung pada perlindungan habitat.",
    habitat: "Hutan musim dan savana",
    food: "Serangga dan buah-buahan",
    status: "Kritis (Critically Endangered)",
    fact: "Jalak Bali memiliki jambul putih yang dapat ditegakkan saat berkomunikasi."
  },
  {
    name: "Anoa",
    category: "Mamalia",
    location: "Sulawesi",
    scientific: "Bubalus spp.",
    image: "images/anoa.jpg",
    description: "Anoa adalah kerbau liar berukuran kecil yang hidup di hutan Sulawesi. Satwa pemalu ini menghadapi ancaman kehilangan habitat dan perburuan.",
    habitat: "Hutan tropis dan kawasan pegunungan",
    food: "Rumput, daun, dan tumbuhan",
    status: "Terancam",
    fact: "Anoa sering disebut kerbau kerdil karena ukurannya lebih kecil daripada kerbau domestik."
  },
  {
    name: "Babirusa",
    category: "Mamalia",
    location: "Sulawesi dan pulau sekitarnya",
    scientific: "Babyrousa spp.",
    image: "images/babirusa.jpg",
    description: "Babirusa merupakan mamalia unik dari kawasan Indonesia bagian timur. Pejantan memiliki taring atas yang dapat melengkung ke arah atas.",
    habitat: "Hutan tropis dekat sumber air",
    food: "Buah, akar, dan tumbuhan",
    status: "Bervariasi menurut spesies",
    fact: "Taring babirusa jantan dapat tumbuh menembus kulit moncongnya."
  },
  {
    name: "Bekantan",
    category: "Primata",
    location: "Kalimantan",
    scientific: "Nasalis larvatus",
    image: "images/bekantan.jpg",
    description: "Bekantan adalah primata berhidung panjang yang hidup di hutan mangrove dan rawa Kalimantan. Kelangsungan hidupnya bergantung pada habitat tepian sungai.",
    habitat: "Mangrove, rawa, dan hutan tepi sungai",
    food: "Daun, buah, dan biji",
    status: "Terancam (Endangered)",
    fact: "Bekantan merupakan perenang yang baik dan dapat berpindah di antara tepian sungai."
  },
  {
    name: "Cenderawasih",
    category: "Burung",
    location: "Papua",
    scientific: "Paradisaeidae",
    image: "images/cenderawasih.jpg",
    description: "Burung cenderawasih terkenal dengan bulu dan perilaku kawinnya yang menawan. Berbagai jenisnya hidup di hutan Papua dan pulau-pulau sekitarnya.",
    habitat: "Hutan tropis Papua",
    food: "Buah dan serangga",
    status: "Beragam menurut spesies",
    fact: "Beberapa cenderawasih jantan melakukan tarian khusus untuk menarik pasangan."
  },
  {
    name: "Kakatua Jambul Kuning",
    category: "Burung",
    location: "Indonesia bagian timur",
    scientific: "Cacatua sulphurea",
    image: "images/kakatua.jpg",
    description: "Kakatua jambul kuning mudah dikenali dari jambulnya. Populasinya tertekan oleh perdagangan satwa ilegal dan hilangnya habitat.",
    habitat: "Hutan, savana, dan kawasan pepohonan",
    food: "Biji, buah, dan tunas",
    status: "Kritis (Critically Endangered)",
    fact: "Jambul kuningnya dapat ditegakkan sebagai salah satu bentuk komunikasi."
  },
  {
    name: "Harimau Sumatra",
    category: "Mamalia",
    location: "Sumatra",
    scientific: "Panthera tigris sumatrae",
    image: "images/harimau-sumatra.jpg",
    description: "Harimau Sumatra merupakan subspesies harimau yang masih hidup di Indonesia. Sebagai predator puncak, satwa ini membantu menjaga keseimbangan ekosistem.",
    habitat: "Hutan hujan tropis dan hutan pegunungan",
    food: "Rusa dan babi hutan",
    status: "Kritis (Critically Endangered)",
    fact: "Pola belang harimau berbeda pada setiap individu."
  },
  {
    name: "Monyet Hitam Sulawesi",
    category: "Primata",
    location: "Sulawesi",
    scientific: "Macaca nigra",
    image: "images/monyet-hitam.jpg",
    description: "Monyet hitam Sulawesi atau yaki memiliki bulu hitam dan jambul khas. Satwa sosial ini hidup berkelompok di hutan Sulawesi.",
    habitat: "Hutan tropis",
    food: "Buah, biji, daun, dan hewan kecil",
    status: "Kritis (Critically Endangered)",
    fact: "Yaki memiliki jambul dan kulit wajah yang mudah dikenali."
  },
  {
    name: "Kura-kura Leher Ular Rote",
    category: "Reptil",
    location: "Pulau Rote, Nusa Tenggara Timur",
    scientific: "Chelodina mccordi",
    image: "images/kura-rote.jpg",
    description: "Kura-kura air tawar ini dikenal karena lehernya yang panjang. Persebarannya terbatas sehingga sangat rentan terhadap perubahan habitat.",
    habitat: "Rawa dan lahan basah air tawar",
    food: "Hewan air kecil",
    status: "Kritis (Critically Endangered)",
    fact: "Leher panjang merupakan salah satu ciri paling menonjol dari kura-kura ini."
  },
  {
    name: "Katak Merah",
    category: "Amfibi",
    location: "Jawa Barat",
    scientific: "Leptophryne cruentata",
    image: "images/katak-merah.jpg",
    description: "Katak merah merupakan amfibi langka yang hidup di kawasan pegunungan Jawa Barat. Kelangsungan hidupnya berkaitan dengan kondisi aliran air dan hutan.",
    habitat: "Hutan pegunungan dan aliran air jernih",
    food: "Serangga kecil",
    status: "Kritis (Critically Endangered)",
    fact: "Amfibi sangat sensitif terhadap perubahan kualitas air dan kondisi lingkungan."
  }
];

const animalGrid = document.getElementById("animalGrid");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");
const filters = document.getElementById("filters");
const clearSearch = document.getElementById("clearSearch");
const backdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");

let selectedCategory = "Semua";
let previouslyFocusedElement = null;

function renderAnimals() {
  const query = searchInput.value.trim().toLocaleLowerCase("id");

  const filteredAnimals = animals.filter(animal => {
    const matchesCategory =
      selectedCategory === "Semua" ||
      animal.category === selectedCategory;

    const searchableText = [
      animal.name,
      animal.category,
      animal.location,
      animal.habitat,
      animal.scientific,
      animal.description
    ].join(" ").toLocaleLowerCase("id");

    return matchesCategory && searchableText.includes(query);
  });

  animalGrid.replaceChildren();
  resultCount.textContent = `${filteredAnimals.length} satwa`;
  noResults.hidden = filteredAnimals.length > 0;
  clearSearch.hidden = query.length === 0;

  filteredAnimals.forEach(animal => {
    const card = document.createElement("article");
    card.className = "animal-card";

    const button = document.createElement("button");
    button.className = "card-click";
    button.type = "button";
    button.setAttribute("aria-label", `Lihat detail ${animal.name}`);

    button.innerHTML = `
      <div class="animal-image">
        <img src="${animal.image}" alt="${animal.name}" loading="lazy">
        <span class="category-tag">${animal.category.toUpperCase()}</span>
      </div>
      <div class="animal-info">
        <span class="origin">📍 ${animal.location.toUpperCase()}</span>
        <h3>${animal.name}</h3>
        <p>${animal.description}</p>
        <div class="card-bottom">
          <span>Kenali satwa Nusantara</span>
          <span class="view-detail">Lihat Detail ↗</span>
        </div>
      </div>
    `;

    const image = button.querySelector("img");
    image.addEventListener("error", () => {
      image.style.display = "none";
    }, { once: true });

    button.addEventListener("click", () => openModal(animal));

    card.appendChild(button);
    animalGrid.appendChild(card);
  });
}

// FILTER KATEGORI
filters.addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;

  selectedCategory = button.dataset.category;

  filters.querySelectorAll(".filter").forEach(filter => {
    const isActive = filter === button;
    filter.classList.toggle("active", isActive);
    filter.setAttribute("aria-pressed", String(isActive));
  });

  renderAnimals();
});

// PENCARIAN
searchInput.addEventListener("input", renderAnimals);

clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  renderAnimals();
  searchInput.focus();
});

// BUKA POP-UP
function openModal(animal) {
  previouslyFocusedElement = document.activeElement;

  document.getElementById("modalCategory").textContent =
    `${animal.category.toUpperCase()} · FAUNA NUSANTARA`;

  document.getElementById("modalTitle").textContent = animal.name;
  document.getElementById("modalScientific").textContent = animal.scientific;
  document.getElementById("modalDescription").textContent = animal.description;
  document.getElementById("modalHabitat").textContent = animal.habitat;
  document.getElementById("modalLocation").textContent = animal.location;
  document.getElementById("modalFood").textContent = animal.food;
  document.getElementById("modalStatus").textContent = animal.status;
  document.getElementById("modalFact").textContent = animal.fact;

  const modalImage = document.getElementById("modalImage");
  modalImage.style.display = "block";
  modalImage.src = animal.image;
  modalImage.alt = animal.name;

  modalImage.onerror = () => {
    modalImage.style.display = "none";
  };

  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  // Mulai dari bagian atas setiap kali pop-up dibuka.
  backdrop.scrollTop = 0;

  const modalDetails = document.querySelector(".modal-details");
  if (modalDetails) modalDetails.scrollTop = 0;

  modalClose.focus();
}

// TUTUP POP-UP
function closeModal() {
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  if (previouslyFocusedElement) {
    previouslyFocusedElement.focus();
  }
}

modalClose.addEventListener("click", closeModal);

// Klik area gelap di luar kartu pop-up.
backdrop.addEventListener("click", event => {
  if (event.target === backdrop) closeModal();
});

// Tutup dengan tombol Escape.
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && backdrop.classList.contains("open")) {
    closeModal();
  }
});

// TAMPILKAN KARTU PERTAMA KALI
renderAnimals();
