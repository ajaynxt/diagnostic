const body = document.body;
const header = document.getElementById("siteHeader");
const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");

window.addEventListener("scroll",()=>header.classList.toggle("scrolled",window.scrollY > 20));

menuButton.addEventListener("click",()=>{
  const open = mainNav.classList.toggle("open");
  body.classList.toggle("locked",open);
  menuButton.setAttribute("aria-expanded",String(open));
});

mainNav.querySelectorAll("a").forEach(link=>{
  link.addEventListener("click",()=>{
    mainNav.classList.remove("open");
    body.classList.remove("locked");
    menuButton.setAttribute("aria-expanded","false");
  });
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealItems = document.querySelectorAll(".reveal");

if("IntersectionObserver" in window && !reducedMotion){
  const revealObserver = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },{threshold:.1});
  revealItems.forEach(item=>revealObserver.observe(item));
}else{
  revealItems.forEach(item=>item.classList.add("visible"));
}

const heroSearch = document.getElementById("heroSearch");
const heroSearchInput = document.getElementById("heroSearchInput");
const catalogSearch = document.getElementById("catalogSearch");
const testSection = document.getElementById("tests");

function runHeroSearch(term){
  catalogSearch.value = term;
  filterTests();
  testSection.scrollIntoView({behavior:reducedMotion ? "auto" : "smooth"});
}

heroSearch.addEventListener("submit",event=>{
  event.preventDefault();
  runHeroSearch(heroSearchInput.value.trim());
});

document.querySelectorAll("[data-quick-search]").forEach(button=>{
  button.addEventListener("click",()=>{
    heroSearchInput.value = button.dataset.quickSearch;
    runHeroSearch(button.dataset.quickSearch);
  });
});

const testCards = [...document.querySelectorAll(".test-card")];
const testFilterButtons = [...document.querySelectorAll("[data-test-filter]")];
const testEmpty = document.getElementById("testEmpty");
let activeTestFilter = "All";

function filterTests(){
  const term = catalogSearch.value.trim().toLowerCase();
  let visible = 0;

  testCards.forEach(card=>{
    const categoryMatch = activeTestFilter === "All" || card.dataset.category === activeTestFilter;
    const textMatch = !term || card.dataset.keywords.includes(term) || card.textContent.toLowerCase().includes(term);
    const show = categoryMatch && textMatch;
    card.hidden = !show;
    if(show) visible++;
  });

  testEmpty.hidden = visible !== 0;
}

catalogSearch.addEventListener("input",filterTests);

testFilterButtons.forEach(button=>{
  button.addEventListener("click",()=>{
    activeTestFilter = button.dataset.testFilter;
    testFilterButtons.forEach(item=>item.classList.toggle("active",item === button));
    filterTests();
  });
});

const packageCards = [...document.querySelectorAll("[data-package-category]")];
const packageFilterButtons = [...document.querySelectorAll("[data-package-filter]")];

packageFilterButtons.forEach(button=>{
  button.addEventListener("click",()=>{
    const filter = button.dataset.packageFilter;
    packageFilterButtons.forEach(item=>item.classList.toggle("active",item === button));
    packageCards.forEach(card=>{
      card.hidden = filter !== "All" && card.dataset.packageCategory !== filter;
    });
  });
});

let selectedItem = "";
const selectionDock = document.getElementById("selectionDock");
const selectionText = document.getElementById("selectionText");
const bookingSelection = document.getElementById("bookingSelection");

function selectItem(item){
  selectedItem = item;
  selectionText.textContent = item;
  bookingSelection.value = item;
  selectionDock.hidden = false;
}

document.querySelectorAll("[data-test]").forEach(button=>{
  button.addEventListener("click",()=>selectItem(button.dataset.test));
});

document.getElementById("clearSelection").addEventListener("click",()=>{
  selectedItem = "";
  bookingSelection.value = "General Test Enquiry";
  selectionDock.hidden = true;
});

const bookingModal = document.getElementById("bookingModal");
const bookingClose = document.getElementById("bookingClose");
const bookingForm = document.getElementById("bookingForm");
const bookingDate = bookingForm.elements.date;
const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate()+1);
bookingDate.min = tomorrow.toISOString().split("T")[0];
bookingDate.value = bookingDate.min;

function openDialog(dialog){
  dialog.showModal();
  body.classList.add("locked");
}

function closeDialog(dialog){
  dialog.close();
  body.classList.remove("locked");
}

document.querySelectorAll("[data-open-booking]").forEach(button=>{
  button.addEventListener("click",()=>openDialog(bookingModal));
});

bookingClose.addEventListener("click",()=>closeDialog(bookingModal));
bookingModal.addEventListener("click",event=>{
  if(event.target === bookingModal) closeDialog(bookingModal);
});
bookingModal.addEventListener("close",()=>body.classList.remove("locked"));

const packageModal = document.getElementById("packageModal");
const packageClose = document.getElementById("packageClose");
const packageModalTitle = document.getElementById("packageModalTitle");
const packageModalCount = document.getElementById("packageModalCount");
const selectPackage = document.getElementById("selectPackage");
let activePackage = "";

const packageCounts = {
  "Mediora Complete":"72",
  "Her Health Plus":"58",
  "Golden Years Care":"81",
  "Cardiac Insight":"36"
};

document.querySelectorAll("[data-package]").forEach(button=>{
  button.addEventListener("click",()=>{
    activePackage = button.dataset.package;
    packageModalTitle.textContent = activePackage;
    packageModalCount.textContent = packageCounts[activePackage] || "—";
    openDialog(packageModal);
  });
});

selectPackage.addEventListener("click",()=>{
  selectItem(activePackage);
  closeDialog(packageModal);
});

packageClose.addEventListener("click",()=>closeDialog(packageModal));
packageModal.addEventListener("click",event=>{
  if(event.target === packageModal) closeDialog(packageModal);
});
packageModal.addEventListener("close",()=>body.classList.remove("locked"));

const reportModal = document.getElementById("reportModal");
const reportClose = document.getElementById("reportClose");
const reportResult = document.getElementById("reportResult");
const reportLogin = reportModal.querySelector(".report-login");

document.querySelectorAll("[data-open-report]").forEach(button=>{
  button.addEventListener("click",()=>{
    reportLogin.hidden = false;
    reportResult.hidden = true;
    openDialog(reportModal);
  });
});

document.getElementById("openDemoReport").addEventListener("click",()=>{
  reportLogin.hidden = true;
  reportResult.hidden = false;
});

reportClose.addEventListener("click",()=>closeDialog(reportModal));
reportModal.addEventListener("click",event=>{
  if(event.target === reportModal) closeDialog(reportModal);
});
reportModal.addEventListener("close",()=>body.classList.remove("locked"));

const prescriptionModal = document.getElementById("prescriptionModal");
const prescriptionClose = document.getElementById("prescriptionClose");

document.querySelectorAll("[data-open-prescription]").forEach(button=>{
  button.addEventListener("click",()=>openDialog(prescriptionModal));
});

prescriptionClose.addEventListener("click",()=>closeDialog(prescriptionModal));
prescriptionModal.addEventListener("click",event=>{
  if(event.target === prescriptionModal) closeDialog(prescriptionModal);
});
prescriptionModal.addEventListener("close",()=>body.classList.remove("locked"));

function setFieldError(input,message){
  input.setAttribute("aria-invalid",String(Boolean(message)));
  const error = input.closest("label")?.querySelector(".field-error");
  if(error) error.textContent = message;
  return !message;
}

function validate(input){
  if(input.type === "checkbox"){
    return setFieldError(input,input.required && !input.checked ? "Please confirm the demo notice." : "");
  }
  if(input.required && !input.value.trim()) return setFieldError(input,"This field is required.");
  if(input.name === "phone" && input.value.trim() && !/^[0-9+\s()-]{8,18}$/.test(input.value.trim())){
    return setFieldError(input,"Enter a valid phone number.");
  }
  return setFieldError(input,"");
}

function validateForm(form){
  const required = [...form.querySelectorAll("[required]")];
  const valid = required.map(validate).every(Boolean);
  if(!valid) required.find(item=>item.getAttribute("aria-invalid")==="true")?.focus();
  return valid;
}

bookingForm.querySelectorAll("[required]").forEach(input=>{
  input.addEventListener("blur",()=>validate(input));
  if(input.type === "checkbox") input.addEventListener("change",()=>validate(input));
});

bookingForm.addEventListener("submit",event=>{
  event.preventDefault();
  if(!validateForm(bookingForm)) return;

  const data = new FormData(bookingForm);
  const message = [
    "Hello Ajay, I am viewing the Mediora Diagnostics demo.",
    "",
    "Demo home-collection enquiry:",
    `Patient: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Test / Package: ${data.get("selection")}`,
    `Preferred Date: ${data.get("date")}`,
    `Preferred Slot: ${data.get("slot")}`,
    `Collection Type: ${data.get("collection")}`,
    `Address / Notes: ${data.get("notes") || ""}`,
    "",
    "I also want information about a diagnostic lab website."
  ].join("\n");

  window.open(`https://wa.me/919929562585?text=${encodeURIComponent(message)}`,"_blank","noopener");
});

const centreSearch = document.getElementById("centreSearch");
const centreCards = [...document.querySelectorAll("[data-centre]")];

centreSearch.addEventListener("input",()=>{
  const term = centreSearch.value.trim().toLowerCase();
  centreCards.forEach(card=>{
    card.hidden = Boolean(term) && !card.dataset.centre.includes(term) && !card.textContent.toLowerCase().includes(term);
  });
});

document.querySelectorAll("[data-enquiry]").forEach(button=>{
  button.addEventListener("click",()=>{
    const topic = button.dataset.enquiry;
    window.open(`https://wa.me/919929562585?text=${encodeURIComponent(`Hello Ajay, I am viewing the Mediora Diagnostics website demo. I want details about: ${topic}.`)}`,"_blank","noopener");
  });
});

document.querySelectorAll(".faq-list article>button").forEach(button=>{
  button.addEventListener("click",()=>{
    const open = button.getAttribute("aria-expanded") === "true";
    document.querySelectorAll(".faq-list article>button").forEach(item=>item.setAttribute("aria-expanded","false"));
    button.setAttribute("aria-expanded",String(!open));
  });
});

const priceForm = document.getElementById("priceForm");
priceForm.querySelectorAll("[required]").forEach(input=>input.addEventListener("blur",()=>validate(input)));

priceForm.addEventListener("submit",event=>{
  event.preventDefault();
  if(!validateForm(priceForm)) return;

  const data = new FormData(priceForm);
  const message = [
    "Hello Ajay, I want a diagnostic lab website price.",
    "",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Lab / Business: ${data.get("business") || ""}`,
    `Website Type: ${data.get("type")}`,
    `Project Details: ${data.get("message") || ""}`,
    "",
    "Reference: Mediora Diagnostics Demo"
  ].join("\n");

  window.open(`https://wa.me/919929562585?text=${encodeURIComponent(message)}`,"_blank","noopener");
});

document.addEventListener("keydown",event=>{
  if(event.key !== "Escape") return;
  [bookingModal,packageModal,reportModal,prescriptionModal].forEach(dialog=>{
    if(dialog.open) closeDialog(dialog);
  });
});
