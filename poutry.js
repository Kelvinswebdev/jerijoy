document.addEventListener("DOMContentLoaded", () => {
  const lineDetails = {
    poultry: {
      kicker: "Poultry Line",
      title: "Whole Birds, Drumsticks, Thighs, Fillets & Gizzards",
      summary:
        "Raised with attention to bird health, nutrition, and clean handling, then dressed and frozen promptly to preserve natural texture and flavor for roasting, frying, stews, and catering.",
      points: [
        "Whole dressed broilers, drumsticks, thighs, boneless breasts, turkey parts, and cleaned gizzards",
        "Suitable for everyday household meals as well as high-turnover restaurant kitchens",
        "Cleanly trimmed and cold-stored for dependable freshness"
      ],
      supplyNote:
        "Available for walk-in pickup at our cold store, with repeat supply options for regular food businesses.",
      image:
        "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Fresh dressed poultry cuts prepared for cold storage",
      badge: "Blast-Frozen & Farm Direct",
      defaultType: "retail"
    },
    beef: {
      kicker: "Beef Line",
      title: "Boneless Cuts, Brisket, Ribs, Shin & Traditional Offals",
      summary:
        "Selected beef cuts prepared for rich soups, slow-cooked stews, grills, and event dishes, kept chilled and frozen under controlled cold-room conditions.",
      points: [
        "Boneless beef, brisket, ribs, shin, oxtail, tripe, and cowhide options",
        "Portioned to support both home cooking and commercial food preparation",
        "Handled under hygienic cold-chain routines from dressing to storage"
      ],
      supplyNote:
        "Speak with us ahead of time for large event quantities or recurring restaurant restocks.",
      image:
        "https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Prime beef cuts neatly portioned on a butcher block",
      badge: "Temperature-Controlled Cuts",
      defaultType: "wholesale"
    },
    pork: {
      kicker: "Pork Line",
      title: "Chops, Belly, Spare Ribs & Roasting Cuts",
      summary:
        "Clean, well-handled pork selections suited for grilling, roasting, pan-searing, and local specialties, stored at steady freezer temperatures.",
      points: [
        "Pork chops, belly cuts, spare ribs, and family-friendly portions",
        "Prepared cleanly with attention to handling and cold preservation",
        "Great for home cooks, grills, and hospitality kitchens"
      ],
      supplyNote:
        "Check cold-room availability or send an enquiry for scheduled orders.",
      image:
        "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Fresh pork chops and ribs prepared for cooking",
      badge: "Hygienically Dressed & Chilled",
      defaultType: "retail"
    },
    mutton: {
      kicker: "Mutton & Goat Line",
      title: "Goat Meat (Chevon) & Mutton Cuts for Kitchens & Events",
      summary:
        "Flavorful goat and mutton cuts ideal for traditional soups, khebab, celebrations, and family gatherings, kept cold and neatly prepared.",
      points: [
        "Shoulder, leg, and mixed cuts for soups, grilling, and festive meals",
        "Supported by our broader livestock and farm network",
        "Available for individual buyers and group or event enquiries"
      ],
      supplyNote:
        "For celebrations, group orders, or special cut requests, reach out early via our enquiry form.",
      image:
        "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Prepared mutton and goat meat cuts for traditional dishes and grilling",
      badge: "Farm-Backed Supply",
      defaultType: "retail"
    }
  };

  const tabs = document.querySelectorAll(".line-tab");
  const lineImage = document.getElementById("lineImage");
  const lineBadge = document.getElementById("lineBadge");
  const lineKicker = document.getElementById("lineKicker");
  const lineTitle = document.getElementById("lineTitle");
  const lineSummary = document.getElementById("lineSummary");
  const linePoints = document.getElementById("linePoints");
  const lineSupplyNote = document.getElementById("lineSupplyNote");

  const lineEnquireBtn = document.getElementById("lineEnquireBtn");
  const openOrderModalBtn = document.getElementById("openOrderModal");
  const customerTypeSelect = document.getElementById("customerType");
  const orderDetailsField = document.getElementById("orderDetails");

  let currentKey = "poultry";

  function renderLine(key) {
    const data = lineDetails[key];
    if (!data) return;

    currentKey = key;
    lineKicker.textContent = data.kicker;
    lineTitle.textContent = data.title;
    lineSummary.textContent = data.summary;
    lineSupplyNote.textContent = data.supplyNote;
    lineBadge.textContent = data.badge;

    lineImage.classList.add("is-fading");
    setTimeout(() => {
      lineImage.src = data.image;
      lineImage.alt = data.imageAlt;
      lineImage.classList.remove("is-fading");
    }, 150);

    linePoints.innerHTML = "";
    data.points.forEach((pointText) => {
      const li = document.createElement("li");
      li.textContent = pointText;
      linePoints.appendChild(li);
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      renderLine(tab.dataset.line);
    });
  });

  if (lineEnquireBtn) {
    lineEnquireBtn.addEventListener("click", () => {
      const active = lineDetails[currentKey];
      if (customerTypeSelect && active.defaultType) {
        customerTypeSelect.value = active.defaultType;
      }
      if (orderDetailsField) {
        orderDetailsField.value = `Hello Jerijoy Fresh Point, I would like more information about your ${active.kicker.toLowerCase()} (${active.title}).`;
      }
      if (openOrderModalBtn) {
        openOrderModalBtn.click();
      }
    });
  }
});