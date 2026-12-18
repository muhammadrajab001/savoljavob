const serviceContent = {
  licenses: {
    title: "Иҷозатнома",
    description: "Маълумот оид ба гирифтани иҷозатнома, тамдиди муҳлати амал ва аз нав бақайдгирии он барои фаъолияти дахлдор дар соҳаи нақлиёт.",
    items: [
      "Шиносоӣ бо талаботи гирифтани иҷозатнома.",
      "Омода намудани ариза ва ҳуҷҷатҳои зарурӣ.",
      "Пешниҳоди ҳуҷҷатҳо ба мақоми ваколатдор.",
      "Гирифтани маълумот оид ба натиҷаи баррасии ариза.",
      "Муроҷиат барои тамдид ё аз нав бақайдгирӣ."
    ]
  },
  permits: {
    title: "Иҷозатномаҳои боркашонӣ",
    description: "Маълумот дар бораи иҷозатномаҳои зарурӣ барои анҷом додани ҳамлу нақли бор дар дохили кишвар ва самтҳои байналмилалӣ.",
    items: [
      "Муайян намудани навъи иҷозатнома вобаста ба самти ҳамлу нақл.",
      "Шиносоӣ бо шарту талаботи амалкунанда.",
      "Омода намудани ҳуҷҷатҳои нақлиётӣ ва ҳуҷҷатҳои дахлдор.",
      "Пешниҳоди дархост тибқи тартиби муқарраршуда.",
      "Гирифтани маълумот дар бораи натиҷаи баррасӣ."
    ]
  },
  register: {
    title: "Феҳристи боркашонон",
    description: "Маълумот оид ба тартиби бақайдгирии интиқолдиҳандагон ва ворид намудани маълумот дар бораи онҳо ба феҳристи дахлдор.",
    items: [
      "Шиносоӣ бо шартҳои дохил шудан ба феҳрист.",
      "Омода намудани маълумоти ташкилот ё соҳибкор.",
      "Пешниҳоди ариза ва ҳуҷҷатҳои тасдиқкунанда.",
      "Навсозии маълумот ҳангоми тағйир ёфтани реквизитҳо.",
      "Гирифтани маълумот оид ба мақоми бақайдгирӣ."
    ]
  },
  appeals: {
    title: "Муроҷиатҳои шаҳрвандон",
    description: "Шаҳрвандон ва ташкилотҳо метавонанд вобаста ба масъалаҳои соҳаи нақлиёт ариза, шикоят, савол ё пешниҳод ирсол намоянд.",
    items: [
      "Интихоби навъи муроҷиат: ариза, шикоят, дархост ё пешниҳод.",
      "Пур кардани маълумоти тамос ва матни муроҷиат.",
      "Замима намудани ҳуҷҷатҳои зарурӣ, агар мавҷуд бошанд.",
      "Ирсоли муроҷиат бо риояи талаботи шакли пешниҳод.",
      "Интизор шудани ҷавоб дар муҳлати пешбининамудаи қонунгузорӣ."
      
    ]

  }
};

const modal = document.getElementById("serviceModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalList = document.getElementById("modalList");

document.querySelectorAll(".details-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const content = serviceContent[button.dataset.service];
    if (!content) return;

    modalTitle.textContent = content.title;
    modalDescription.textContent = content.description;
    modalList.replaceChildren();

    content.items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalList.appendChild(li);
    });

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  });
});

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

modal.querySelectorAll("[data-close]").forEach((element) => {
  element.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});
