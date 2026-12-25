
document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // 1. მონაცემები
  const destinations = [
    {
      id: 1,
      city: "Paris",
      country: "France",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900",
      description: "Discover the city of love, art, fashion and unforgettable experiences.",
      flight: 450,
      days: 5,
      rating: 4.9,
      category: "Romantic",
      hotels: [
        { name: "Hotel Paris Centre", price: 120, rating: 4.8 },
        { name: "Eiffel Boutique Hotel", price: 155, rating: 4.9 },
        { name: "Paris Comfort Stay", price: 85, rating: 4.4 }
      ]
    },
    {
      id: 2,
      city: "Rome",
      country: "Italy",
      image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=900",
      description: "Explore ancient architecture, beautiful streets and Italian cuisine.",
      flight: 380,
      days: 4,
      rating: 4.8,
      category: "Culture",
      hotels: [
        { name: "Roma Boutique Hotel", price: 95, rating: 4.7 },
        { name: "Colosseum Grand Hotel", price: 130, rating: 4.9 },
        { name: "Central Rome Stay", price: 75, rating: 4.3 }
      ]
    },
    {
      id: 3,
      city: "Santorini",
      country: "Greece",
      image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=900",
      description: "Enjoy breathtaking sea views and beautiful Mediterranean sunsets.",
      flight: 520,
      days: 6,
      rating: 5.0,
      category: "Beach",
      hotels: [
        { name: "Blue Sea Resort", price: 140, rating: 4.9 },
        { name: "Santorini Sunset Hotel", price: 180, rating: 5.0 },
        { name: "Aegean View Rooms", price: 90, rating: 4.5 }
      ]
    },
    {
      id: 4,
      city: "Barcelona",
      country: "Spain",
      image: "https://images.unsplash.com/photo-1539037116277-4db20889d4d?w=900",
      description: "Experience sunny beaches, architecture and exciting city life.",
      flight: 410,
      days: 5,
      rating: 4.8,
      category: "City",
      hotels: [
        { name: "Barcelona City Hotel", price: 110, rating: 4.7 },
        { name: "Catalonia Plaza", price: 145, rating: 4.8 },
        { name: "Sunny Barcelona Stay", price: 80, rating: 4.4 }
      ]
    },
    {
      id: 5,
      city: "Istanbul",
      country: "Turkey",
      image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=900",
      description: "Discover a magical city connecting European and Asian cultures.",
      flight: 220,
      days: 3,
      rating: 4.7,
      category: "Culture",
      hotels: [
        { name: "Istanbul Grand Hotel", price: 65, rating: 4.6 },
        { name: "Bosphorus Palace", price: 110, rating: 4.9 },
        { name: "Old Town Hotel", price: 45, rating: 4.3 }
      ]
    },
    {
      id: 6,
      city: "London",
      country: "United Kingdom",
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=900",
      description: "Explore iconic landmarks, museums and the charm of London.",
      flight: 560,
      days: 5,
      rating: 4.9,
      category: "City",
      hotels: [
        { name: "London Royal Hotel", price: 150, rating: 4.8 },
        { name: "Westminster Suites", price: 190, rating: 4.9 },
        { name: "London Budget Stay", price: 95, rating: 4.4 }
      ]
    },
    {
      id: 7,
      city: "Prague",
      country: "Czech Republic",
      image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=900",
      description: "Walk through fairytale streets and discover historic architecture.",
      flight: 320,
      days: 4,
      rating: 4.8,
      category: "Romantic",
      hotels: [
        { name: "Prague Central Hotel", price: 80, rating: 4.7 },
        { name: "Royal Prague Suites", price: 125, rating: 4.9 },
        { name: "Old Town Rooms", price: 55, rating: 4.3 }
      ]
    },
    {
      id: 8,
      city: "Dubai",
      country: "United Arab Emirates",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900",
      description: "Experience luxury shopping, modern architecture and desert adventures.",
      flight: 490,
      days: 6,
      rating: 4.9,
      category: "Luxury",
      hotels: [
        { name: "Dubai Marina Hotel", price: 160, rating: 4.8 },
        { name: "Palm Luxury Resort", price: 240, rating: 5.0 },
        { name: "Downtown Dubai Stay", price: 105, rating: 4.5 }
      ]
    }
  ];

  // 2. მთავარი პარამეტრები

  const state = {
    currency: localStorage.getItem("travelyCurrency") || "EUR",
    theme: localStorage.getItem("travelyTheme") || "light",
    favorites: JSON.parse(localStorage.getItem("travelyFavorites") || "[]"),
    bookings: JSON.parse(localStorage.getItem("travelyBookings") || "[]"),
    user: JSON.parse(sessionStorage.getItem("travelyUser") || "null"),
    currentTrips: [...destinations]
  };

  const $ = selector => document.querySelector(selector);

  const money = amount => {
    const value = state.currency === "GEL"
      ? amount * 2.95
      : amount;

    return state.currency === "GEL"
      ? `₾${Math.round(value)}`
      : `€${Math.round(value)}`;
  };

  const saveFavorites = () => {
    localStorage.setItem(
      "travelyFavorites",
      JSON.stringify(state.favorites)
    );
  };

  const saveBookings = () => {
    localStorage.setItem(
      "travelyBookings",
      JSON.stringify(state.bookings)
    );
  };

  // 3. დამატებითი დიზაინი


  const styles = document.createElement("style");

  styles.textContent = `
    .travel-section {
      padding: 65px 6%;
      background: var(--page-bg, #fbf8ff);
      color: var(--page-text, #16132c);
      transition: .3s;
    }

    .section-heading {
      text-align: center;
      margin-bottom: 35px;
    }

    .section-heading h2 {
      font-size: clamp(27px, 4vw, 40px);
      margin-bottom: 10px;
    }

    .section-heading p {
      color: #89839a;
    }

    .travel-toolbar {
      max-width: 1250px;
      margin: 0 auto 25px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 15px;
      flex-wrap: wrap;
    }

    .travel-toolbar input,
    .travel-toolbar select {
      padding: 12px 15px;
      border-radius: 12px;
      border: 1px solid #e7ddec;
      background: white;
      color: #16132c;
      outline: none;
    }

    .trip-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 25px;
      max-width: 1250px;
      margin: auto;
    }

    .trip-card {
      background: white;
      color: #16132c;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 8px 28px rgba(30,20,55,.08);
      transition: .3s;
      position: relative;
    }

    .trip-card:hover {
      transform: translateY(-6px);
    }

    .trip-image {
      width: 100%;
      height: 220px;
      object-fit: cover;
      display: block;
    }

    .favorite-btn {
      position: absolute;
      top: 14px;
      right: 14px;
      width: 40px;
      height: 40px;
      border: none;
      border-radius: 50%;
      background: white;
      font-size: 21px;
      cursor: pointer;
    }

    .trip-info {
      padding: 20px;
    }

    .trip-info h3 {
      font-size: 21px;
      margin-bottom: 8px;
    }

    .trip-info p {
      font-size: 14px;
      line-height: 1.6;
      color: #77718c;
      min-height: 45px;
    }

    .trip-meta {
      display: flex;
      justify-content: space-between;
      margin-top: 15px;
      font-size: 13px;
      color: #77718c;
    }

    .trip-price {
      font-size: 22px;
      font-weight: 800;
      color: #e45bc7;
      margin: 15px 0;
    }

    .travel-primary,
    .travel-secondary {
      width: 100%;
      border: none;
      padding: 13px;
      border-radius: 30px;
      font-weight: 700;
      cursor: pointer;
      transition: .2s;
    }

    .travel-primary {
      background: linear-gradient(135deg,#f778dc,#ea5dc9);
      color: #16132c;
    }

    .travel-secondary {
      background: #f8eafa;
      color: #16132c;
      margin-top: 10px;
    }

    .travel-primary:hover,
    .travel-secondary:hover {
      transform: scale(1.02);
    }

    .travel-overlay {
      position: fixed;
      inset: 0;
      background: rgba(15,10,30,.75);
      backdrop-filter: blur(7px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 18px;
      z-index: 9999;
      overflow-y: auto;
    }

    .travel-overlay.show {
      display: flex;
    }

    .travel-modal {
      background: white;
      color: #16132c;
      width: 100%;
      max-width: 680px;
      padding: 30px;
      border-radius: 24px;
      position: relative;
      max-height: 90vh;
      overflow-y: auto;
      animation: travelShow .25s ease;
    }

    @keyframes travelShow {
      from {opacity:0;transform:translateY(18px)}
      to {opacity:1;transform:translateY(0)}
    }

    .close-modal {
      position: absolute;
      right: 18px;
      top: 15px;
      border: none;
      background: #f6eafa;
      color: #16132c;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      font-size: 22px;
      cursor: pointer;
    }

    .travel-modal h2 {
      font-size: 26px;
      margin-bottom: 8px;
      padding-right: 35px;
    }

    .modal-subtitle {
      color: #858094;
      font-size: 14px;
      margin-bottom: 24px;
    }

    .filter-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
    }

    .filter-field {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 15px;
    }

    .filter-field label {
      font-size: 13px;
      font-weight: 700;
    }

    .filter-field input,
    .filter-field select {
      width: 100%;
      padding: 13px;
      border: 1px solid #e5ddeb;
      border-radius: 11px;
      outline: none;
      background: #fcfaff;
      color: #16132c;
    }

    .filter-field input:focus,
    .filter-field select:focus {
      border-color: #ed76d5;
      box-shadow: 0 0 0 3px rgba(237,118,213,.12);
    }

    .filter-options {
      display: flex;
      gap: 18px;
      flex-wrap: wrap;
      margin: 10px 0 22px;
      font-size: 13px;
    }

    .filter-options label {
      display: flex;
      align-items: center;
      gap: 7px;
    }

    .profile-options {
      display: flex;
      gap: 12px;
      margin: 22px 0;
    }

    .profile-options button {
      flex: 1;
      padding: 13px;
      border-radius: 30px;
      border: 1px solid #ed76d5;
      background: white;
      color: #16132c;
      font-weight: 700;
      cursor: pointer;
    }

    .profile-options button:last-child {
      background: #ed76d5;
    }

    .auth-form input {
      width: 100%;
      padding: 14px;
      margin-bottom: 13px;
      border: 1px solid #e5ddeb;
      border-radius: 11px;
    }

    .auth-switch {
      text-align: center;
      margin-top: 18px;
      color: #77718c;
      font-size: 13px;
    }

    .auth-switch span {
      color: #df56bd;
      font-weight: 700;
      cursor: pointer;
    }

    .hotel-option {
      padding: 15px;
      border: 1px solid #eee5f2;
      border-radius: 13px;
      margin: 10px 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
    }

    .hotel-option button {
      border: none;
      background: #f8eafa;
      padding: 9px 14px;
      border-radius: 20px;
      cursor: pointer;
    }

    .detail-image {
      width: 100%;
      height: 230px;
      object-fit: cover;
      border-radius: 15px;
      margin: 15px 0;
    }

    .travel-toast {
      position: fixed;
      bottom: 25px;
      left: 50%;
      transform: translate(-50%, 100px);
      background: #211839;
      color: white;
      padding: 14px 22px;
      border-radius: 30px;
      z-index: 10001;
      transition: .3s;
      text-align: center;
      max-width: 90%;
    }

    .travel-toast.show {
      transform: translate(-50%, 0);
    }

    .empty-results {
      grid-column: 1/-1;
      text-align: center;
      padding: 45px 15px;
      color: #77718c;
    }

    .utility-buttons {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }

    .utility-buttons button {
      padding: 10px 15px;
      border: 1px solid #e5ddeb;
      border-radius: 20px;
      background: white;
      cursor: pointer;
      color: #16132c;
    }

    .dark-travely {
      --page-bg: #171326;
      --page-text: #ffffff;
    }

    .dark-travely .travel-section {
      background: #171326;
      color: white;
    }

    .dark-travely .trip-card {
      background: #28213d;
      color: white;
    }

    .dark-travely .trip-info p,
    .dark-travely .trip-meta {
      color: #c3bad2;
    }

    .dark-travely .travel-toolbar input,
    .dark-travely .travel-toolbar select {
      background: #28213d;
      color: white;
      border-color: #514563;
    }

    .dark-travely .section-heading p {
      color: #c3bad2;
    }

    .hotel-heading {
      margin-top: 20px;
      margin-bottom: 10px;
    }

    .account-info {
      padding: 20px;
      border-radius: 15px;
      background: #fbf4ff;
      margin: 20px 0;
      line-height: 1.8;
    }

    .booking-item {
      padding: 15px;
      border: 1px solid #eee5f2;
      border-radius: 13px;
      margin-bottom: 12px;
      line-height: 1.7;
    }

    .booking-item button {
      border: none;
      background: #f8eafa;
      padding: 8px 12px;
      border-radius: 15px;
      cursor: pointer;
      margin-top: 8px;
    }

    @media(max-width:850px) {
      .trip-grid {
        grid-template-columns: repeat(2,1fr);
      }
    }

    @media(max-width:560px) {
      .trip-grid {
        grid-template-columns: 1fr;
      }

      .travel-section {
        padding: 45px 18px;
      }

      .filter-grid {
        grid-template-columns: 1fr;
        gap: 0;
      }

      .travel-modal {
        padding: 25px 18px;
      }

      .profile-options {
        flex-direction: column;
      }

      .trip-image {
        height: 210px;
      }

      .travel-toolbar {
        flex-direction: column;
        align-items: stretch;
      }

      .travel-toolbar input,
      .travel-toolbar select {
        width: 100%;
      }
    }
  `;

  document.head.appendChild(styles);

  // 4. შეთავაზებების სექცია


  const exploreSection = document.createElement("section");
  exploreSection.id = "explore-section";
  exploreSection.className = "travel-section";

  exploreSection.innerHTML = `
    <div class="section-heading">
      <h2>Explore the World ✈️</h2>
      <p>Discover beautiful places and plan your next adventure.</p>
    </div>

    <div class="travel-toolbar">
      <input type="search" id="trip-search"
        placeholder="Search destination...">

      <select id="trip-sort">
        <option value="popular">Most popular</option>
        <option value="low">Price: Low to High</option>
        <option value="high">Price: High to Low</option>
        <option value="rating">Highest rated</option>
        <option value="days">Trip duration</option>
      </select>

      <select id="trip-category">
        <option value="all">All categories</option>
        <option value="Beach">Beach</option>
        <option value="Culture">Culture</option>
        <option value="Romantic">Romantic</option>
        <option value="City">City</option>
        <option value="Luxury">Luxury</option>
      </select>

      <div class="utility-buttons">
        <button id="currency-btn">€ EUR</button>
        <button id="theme-btn">☾ Dark mode</button>
        <button id="favorites-btn">♡ Favorites</button>
      </div>
    </div>

    <div class="trip-grid" id="trip-grid"></div>
  `;

  document.querySelector(".hero-wrapper")
    .insertAdjacentElement("afterend", exploreSection);

  const tripGrid = $("#trip-grid");

  // 5. შეტყობინებები
  const toast = document.createElement("div");
  toast.className = "travel-toast";
  document.body.appendChild(toast);

  let toastTimer;

  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  // 6. შეთავაზებების გამოტანა

  function showTrips(list) {
    state.currentTrips = list;
    tripGrid.innerHTML = "";

    if (!list.length) {
      tripGrid.innerHTML = `
        <div class="empty-results">
          <h3>No destinations found 😔</h3>
          <p>Try changing your search or filters.</p>
          <br>
          <button class="travel-primary" id="show-all-trips">
            Show all destinations
          </button>
        </div>
      `;

      $("#show-all-trips").addEventListener("click", () => {
        $("#trip-search").value = "";
        $("#trip-category").value = "all";
        showTrips(destinations);
      });

      return;
    }

    list.forEach(trip => {
      const isFavorite = state.favorites.includes(trip.id);

      const card = document.createElement("article");
      card.className = "trip-card";

      const image = document.createElement("img");
      image.className = "trip-image";
      image.src = trip.image;
      image.alt = trip.city;
      image.loading = "lazy";

      const favorite = document.createElement("button");
      favorite.className = "favorite-btn";
      favorite.textContent = isFavorite ? "♥" : "♡";
      favorite.setAttribute("aria-label", "Add to favorites");

      favorite.addEventListener("click", () => {
        toggleFavorite(trip.id);
      });

      const info = document.createElement("div");
      info.className = "trip-info";

      const title = document.createElement("h3");
      title.textContent = `${trip.city}, ${trip.country}`;

      const description = document.createElement("p");
      description.textContent = trip.description;

      const meta = document.createElement("div");
      meta.className = "trip-meta";
      meta.innerHTML = `
        <span>★ ${trip.rating}</span>
        <span>◷ ${trip.days} days</span>
        <span>${trip.category}</span>
      `;

      const price = document.createElement("div");
      price.className = "trip-price";
      price.textContent = `From ${money(trip.flight)}`;

      const details = document.createElement("button");
      details.className = "travel-primary";
      details.textContent = "Explore destination";

      details.addEventListener("click", () => {
        openDestination(trip);
      });

      info.append(title, description, meta, price, details);
      card.append(image, favorite, info);
      tripGrid.appendChild(card);
    });
  }
  // 7. ძიება და დალაგება

  function updateTrips() {
    const query = $("#trip-search").value.trim().toLowerCase();
    const category = $("#trip-category").value;
    const sort = $("#trip-sort").value;

    let list = destinations.filter(trip => {
      const matchesText =
        trip.city.toLowerCase().includes(query) ||
        trip.country.toLowerCase().includes(query);

      const matchesCategory =
        category === "all" || trip.category === category;

      return matchesText && matchesCategory;
    });

    if (sort === "low") {
      list.sort((a, b) => a.flight - b.flight);
    }

    if (sort === "high") {
      list.sort((a, b) => b.flight - a.flight);
    }

    if (sort === "rating") {
      list.sort((a, b) => b.rating - a.rating);
    }

    if (sort === "days") {
      list.sort((a, b) => a.days - b.days);
    }

    if (sort === "popular") {
      list.sort((a, b) => b.rating - a.rating);
    }

    showTrips(list);
  }

  $("#trip-search").addEventListener("input", updateTrips);
  $("#trip-sort").addEventListener("change", updateTrips);
  $("#trip-category").addEventListener("change", updateTrips);

  // 8. ფავორიტები

  function toggleFavorite(id) {
    if (state.favorites.includes(id)) {
      state.favorites = state.favorites.filter(item => item !== id);
      notify("Removed from favorites");
    } else {
      state.favorites.push(id);
      notify("Added to favorites ♥");
    }

    saveFavorites();

    const showingFavorites = $("#favorites-btn").dataset.active === "true";

    if (showingFavorites) {
      showTrips(destinations.filter(trip =>
        state.favorites.includes(trip.id)
      ));
    } else {
      updateTrips();
    }
  }

  $("#favorites-btn").addEventListener("click", () => {
    const active = $("#favorites-btn").dataset.active !== "true";

    $("#favorites-btn").dataset.active = String(active);
    $("#favorites-btn").textContent = active ? "♥ All favorites" : "♡ Favorites";

    if (active) {
      showTrips(destinations.filter(trip =>
        state.favorites.includes(trip.id)
      ));
    } else {
      updateTrips();
    }
  });
  // 9. ვალუტის შეცვლა

  function updateCurrency() {
    state.currency = state.currency === "EUR" ? "GEL" : "EUR";

    localStorage.setItem("travelyCurrency", state.currency);

    $("#currency-btn").textContent =
      state.currency === "EUR" ? "€ EUR" : "₾ GEL";

    updateTrips();
    notify("Currency changed to " + state.currency);
  }

  $("#currency-btn").textContent =
    state.currency === "EUR" ? "€ EUR" : "₾ GEL";

  $("#currency-btn").addEventListener("click", updateCurrency);

  // 10. Dark Mode

  function applyTheme() {
    document.body.classList.toggle(
      "dark-travely",
      state.theme === "dark"
    );

    $("#theme-btn").textContent =
      state.theme === "dark" ? "☀ Light mode" : "☾ Dark mode";
  }

  applyTheme();

  $("#theme-btn").addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";

    localStorage.setItem("travelyTheme", state.theme);

    applyTheme();
  });
  // 11. უნივერსალური ფანჯარა

  function createModal() {
    const overlay = document.createElement("div");
    overlay.className = "travel-overlay";

    document.body.appendChild(overlay);

    overlay.addEventListener("click", event => {
      if (event.target === overlay) {
        overlay.classList.remove("show");
      }
    });

    return overlay;
  }

  const filterModal = createModal();
  const profileModal = createModal();
  const detailsModal = createModal();
  const accountModal = createModal();

  function openModal(modal, content) {
    modal.innerHTML = `
      <div class="travel-modal">
        <button class="close-modal" aria-label="Close">&times;</button>
        <div class="modal-content"></div>
      </div>
    `;

    const contentBox = modal.querySelector(".modal-content");

    if (typeof content === "string") {
      contentBox.innerHTML = content;
    } else {
      contentBox.appendChild(content);
    }

    modal.classList.add("show");

    modal.querySelector(".close-modal").addEventListener("click", () => {
      modal.classList.remove("show");
    });
  }
  // 12. FILTERS

  const filterForm = document.createElement("form");

  filterForm.id = "advanced-filter-form";

  filterForm.innerHTML = `
    <h2>Find Your Perfect Trip ✈️</h2>

    <p class="modal-subtitle">
      Customize your journey and discover the best offers.
    </p>

    <div class="filter-grid">

      <div class="filter-field">
        <label>Departure city</label>
        <input id="departure" placeholder="e.g. Tbilisi" required>
      </div>

      <div class="filter-field">
        <label>Destination</label>
        <input id="destination" placeholder="Where do you want to go?" required>
      </div>

      <div class="filter-field">
        <label>Departure date</label>
        <input id="departure-date" type="date" required>
      </div>

      <div class="filter-field">
        <label>Return date</label>
        <input id="return-date" type="date" required>
      </div>

      <div class="filter-field">
        <label>Adults</label>
        <select id="adults">
          <option>1</option>
          <option selected>2</option>
          <option>3</option>
          <option>4</option>
          <option>5</option>
          <option>6</option>
        </select>
      </div>

      <div class="filter-field">
        <label>Children</label>
        <select id="children">
          <option value="0">0</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
        </select>
      </div>

      <div class="filter-field">
        <label>Minimum budget (${state.currency})</label>
        <input type="number" id="min-budget" min="0" placeholder="0">
      </div>

      <div class="filter-field">
        <label>Maximum budget (${state.currency})</label>
        <input type="number" id="max-budget" min="0" placeholder="1000">
      </div>

      <div class="filter-field">
        <label>Trip duration</label>
        <select id="duration">
          <option value="all">Any duration</option>
          <option value="3">Up to 3 days</option>
          <option value="5">4–5 days</option>
          <option value="7">6–7 days</option>
        </select>
      </div>

      <div class="filter-field">
        <label>Travel style</label>
        <select id="travel-style">
          <option value="all">All types</option>
          <option value="Beach">Beach</option>
          <option value="Culture">Culture</option>
          <option value="Romantic">Romantic</option>
          <option value="City">City</option>
          <option value="Luxury">Luxury</option>
        </select>
      </div>

    </div>

    <div class="filter-options">
      <label><input type="checkbox" id="flights" checked> Flights</label>
      <label><input type="checkbox" id="hotels" checked> Hotels</label>
      <label><input type="checkbox" id="transfers"> Transfers</label>
    </div>

    <button class="travel-primary" type="submit">
      Search Trips
    </button>

    <button class="travel-secondary" type="reset">
      Reset Filters
    </button>
  `;

  // 13. ფილტრების გახსნა

  function openFilters() {
    openModal(filterModal, filterForm);
  }

  document.querySelector(".filters-btn")
    .addEventListener("click", openFilters);

  document.querySelector(".cta-btn")
    .addEventListener("click", openFilters);

  // 14. ფილტრების ძიება

filterForm.addEventListener("submit", event => {
  event.preventDefault();

  const departure = $("#departure").value.trim();
  const destinationInput = $("#destination").value.trim().toLowerCase();

  const startDate = $("#departure-date").value;
  const endDate = $("#return-date").value;

  const minInput = $("#min-budget").value;
  const maxInput = $("#max-budget").value;

  const currencyRate = state.currency === "GEL" ? 2.95 : 1;

  const minBudget =
    (minInput === "" ? 0 : Number(minInput)) / currencyRate;

  const maxBudget =
    (maxInput === "" ? Infinity : Number(maxInput)) / currencyRate;

  const adults = Number($("#adults").value);
  const children = Number($("#children").value);

  const style = $("#travel-style").value;
  const includeFlights = $("#flights").checked;
  const includeHotels = $("#hotels").checked;

  if (!includeFlights && !includeHotels) {
    notify("Select flights or hotels");
    return;
  }

  if (endDate < startDate) {
    notify("Return date must be after departure date");
    return;
  }

  if (maxBudget < minBudget) {
    notify("Check your budget");
    return;
  }

  const days = Math.ceil(
    (new Date(endDate) - new Date(startDate)) / 86400000
  );

  if (days <= 0) {
    notify("Please select valid travel dates");
    return;
  }

  // ქალაქების სახელების ამოცნობა სხვადასხვა ენაზე

  const aliases = {
    "რომი": "rome",
    "romi": "rome",
    "roma": "rome",
    "პარიზი": "paris",
    "pari": "paris",
    "სანტორინი": "santorini",
    "ბარსელონა": "barcelona",
    "სტამბოლი": "istanbul",
    "ლონდონი": "london",
    "პრაღა": "prague",
    "დუბაი": "dubai"
  };

  const destination = aliases[destinationInput] || destinationInput;

  // შესაბამისი მიმართულებების მოძებნა

  let results = destinations.filter(trip => {

    const city = trip.city.toLowerCase();
    const country = trip.country.toLowerCase();

    const matchesDestination =
      destination === "" ||
      city.includes(destination) ||
      country.includes(destination) ||
      destination.includes(city);

    const matchesStyle =
      style === "all" || trip.category === style;

    // სასტუმროს ფასის გამოთვლა

    const hotel = [...trip.hotels].sort(
      (a, b) => a.price - b.price
    )[0];

    const rooms = Math.ceil(adults / 2) + children;

    const flightCost = includeFlights
      ? trip.flight * adults
      : 0;

    const hotelCost = includeHotels
      ? hotel.price * Math.max(1, rooms) * days
      : 0;

    const totalCost = flightCost + hotelCost;

    const matchesBudget =
      totalCost >= minBudget &&
      totalCost <= maxBudget;

    return (
      matchesDestination &&
      matchesStyle &&
      matchesBudget
    );
  });

  // შედეგების მომზადება

  results = results.map(trip => ({
    ...trip,
    days: days,
    description:
      `${departure} → ${trip.city}. ${trip.description}`,
    searchDeparture: departure,
    searchDates: `${startDate} – ${endDate}`,
    searchFlights: includeFlights,
    searchHotels: includeHotels
  }));

  // შედეგების ჩვენება

  filterModal.classList.remove("show");

  $("#trip-search").value = destinationInput;
  $("#trip-category").value = style;

  $("#favorites-btn").dataset.active = "false";
  $("#favorites-btn").textContent = "♡ Favorites";

  $("#explore-section .section-heading").innerHTML = `
    <h2>Search Results ✨</h2>
    <p>
      ${results.length} matching destinations found.
      ${departure} → ${destinationInput}
    </p>
  `;

  showTrips(results);

  $("#explore-section").scrollIntoView({
    behavior: "smooth"
  });

  if (results.length > 0) {
    notify(`${results.length} matching offers found!`);
  } else {
    notify("No matching offers. Try changing your filters.");
  }
});

   
  // 15. Explore მენიუ

  const exploreLink = [...document.querySelectorAll("nav a")]
    .find(link => link.textContent.trim().toLowerCase() === "explore");

  if (exploreLink) {
    exploreLink.addEventListener("click", event => {
      event.preventDefault();

      $("#trip-search").value = "";
      $("#trip-category").value = "all";

      $("#explore-section .section-heading").innerHTML = `
        <h2>Explore the World ✈️</h2>
        <p>Discover our most popular destinations.</p>
      `;

      updateTrips();

      $("#explore-section").scrollIntoView({
        behavior: "smooth"
      });
    });
  }
  // 16. მიმართულების დეტალები

  function openDestination(trip) {

    const hotelList = trip.hotels.map((hotel, index) => `
      <div class="hotel-option">
        <div>
          <strong>${hotel.name}</strong>
          <div>★ ${hotel.rating}</div>
          <small>${money(hotel.price)} / night</small>
        </div>

        <button data-hotel-index="${index}">
          Select
        </button>
      </div>
    `).join("");

    openModal(detailsModal, `
      <h2>${trip.city}, ${trip.country}</h2>

      <img class="detail-image"
        src="${trip.image}" alt="${trip.city}">

      <p>${trip.description}</p>

      <div class="trip-meta">
        <span>★ ${trip.rating}</span>
        <span>◷ ${trip.days} days</span>
        <span>${trip.category}</span>
      </div>

      <h3 class="hotel-heading">✈️ Flight information</h3>

      <div class="account-info">
        Estimated flight price: <strong>${money(trip.flight)}</strong><br>
        Departure: Selected by traveler<br>
        Airline: Sample flight offer
      </div>

      <h3 class="hotel-heading">🏨 Choose your hotel</h3>

      <div id="hotel-list">
        ${hotelList}
      </div>

      <button class="travel-primary" id="trip-booking">
        Continue with selected hotel
      </button>
    `);

    let selectedHotel = trip.hotels[0];

    detailsModal.querySelectorAll("[data-hotel-index]")
      .forEach(button => {

        button.addEventListener("click", () => {

          selectedHotel = trip.hotels[
            Number(button.dataset.hotelIndex)
          ];

          detailsModal.querySelectorAll("[data-hotel-index]")
            .forEach(item => item.textContent = "Select");

          button.textContent = "Selected ✓";

          notify(selectedHotel.name + " selected");
        });
      });

    detailsModal.querySelector("#trip-booking")
      .addEventListener("click", () => {

        openBooking(trip, selectedHotel);
      });
  }
  // 17. დაჯავშნის ფანჯარა

  function openBooking(trip, hotel) {

    const total = trip.flight + hotel.price * trip.days;

    openModal(detailsModal, `
      <h2>Complete Your Trip ✨</h2>

      <p class="modal-subtitle">
        Review your travel information.
      </p>

      <img class="detail-image"
        src="${trip.image}" alt="${trip.city}">

      <div class="account-info">
        <strong>Destination:</strong> ${trip.city}, ${trip.country}<br>
        <strong>Flight:</strong> ${money(trip.flight)}<br>
        <strong>Hotel:</strong> ${hotel.name}<br>
        <strong>Hotel price:</strong> ${money(hotel.price)} / night<br>
        <strong>Duration:</strong> ${trip.days} nights
      </div>

      <h3 class="trip-price">
        Estimated total: ${money(total)}
      </h3>

      <p class="modal-subtitle">
        Demonstration booking. No payment will be processed.
      </p>

      <button class="travel-primary" id="confirm-booking">
        Confirm Demo Booking
      </button>
    `);

    detailsModal.querySelector("#confirm-booking")
      .addEventListener("click", () => {

        const booking = {
          id: Date.now(),
          destination: trip.city,
          country: trip.country,
          hotel: hotel.name,
          price: total,
          date: new Date().toLocaleDateString(),
          status: "Demo booking"
        };

        state.bookings.push(booking);
        saveBookings();

        detailsModal.classList.remove("show");

        notify("Your demo booking has been saved!");

        if (state.user) {
          openAccount();
        }
      });
  }

  // 18. პროფილის ფანჯარა

  function openProfile() {

    if (state.user) {
      openAccount();
      return;
    }

    openModal(profileModal, `
      <h2>Welcome to Travely ✨</h2>

      <p class="modal-subtitle">
        Your journey starts here.
      </p>

      <div class="profile-options">
        <button id="signin-btn">Sign In</button>
        <button id="signup-btn">Sign Up</button>
      </div>

      <div id="auth-content"></div>
    `);

    profileModal.querySelector("#signin-btn")
      .addEventListener("click", () => showAuth("signin"));

    profileModal.querySelector("#signup-btn")
      .addEventListener("click", () => showAuth("signup"));
  }

  document.querySelector(".profile-btn")
    .addEventListener("click", openProfile);

  // 19. ავტორიზაციის ფორმები

  function showAuth(type) {

    const signup = type === "signup";
    const content = profileModal.querySelector("#auth-content");

    content.innerHTML = `
      <h3 style="margin:20px 0">
        ${signup ? "Create your account" : "Sign In"}
      </h3>

      <form class="auth-form" id="auth-form">

        ${signup ? `
          <input id="auth-name"
            type="text"
            placeholder="Full name"
            required>
        ` : ""}

        <input id="auth-email"
          type="email"
          placeholder="Email address"
          required>

        <input id="auth-password"
          type="password"
          placeholder="Password (minimum 6 characters)"
          minlength="6"
          required>

        <button class="travel-primary" type="submit">
          ${signup ? "Create Account" : "Sign In"}
        </button>

      </form>

      <div class="auth-switch">
        ${signup ? "Already registered?" : "Don't have an account?"}
        <span id="switch-auth">
          ${signup ? "Sign In" : "Sign Up"}
        </span>
      </div>
    `;

    content.querySelector("#switch-auth")
      .addEventListener("click", () => {
        showAuth(signup ? "signin" : "signup");
      });

    content.querySelector("#auth-form")
      .addEventListener("submit", event => {

        event.preventDefault();

        const email = content.querySelector("#auth-email").value.trim();
        const password = content.querySelector("#auth-password").value;

        if (signup) {

          const name = content.querySelector("#auth-name").value.trim();

          if (name.length < 2) {
            notify("Please enter your full name");
            return;
          }

          // დემო რეჟიმი: პაროლი არ ინახება.
          const user = { name, email };

          sessionStorage.setItem(
            "travelyUser",
            JSON.stringify(user)
          );

          state.user = user;

          notify("Welcome to Travely, " + name + "!");

        } else {

          // რეალური ანგარიშის შემოწმებისთვის საჭიროა სერვერი.
          const user = {
            name: email.split("@")[0],
            email
          };

          sessionStorage.setItem(
            "travelyUser",
            JSON.stringify(user)
          );

          state.user = user;

          notify("Welcome back!");

        }

        profileModal.classList.remove("show");

        updateProfileButton();
      });
  }
  // 20. პროფილის განახლება

  function updateProfileButton() {
    const button = document.querySelector(".profile-btn");

    if (!button) return;

    button.title = state.user
      ? "My Account: " + state.user.name
      : "User Profile";
  }

 
  // 21. პირადი გვერდი

  function openAccount() {

    if (!state.user) {
      openProfile();
      return;
    }

    const myBookings = state.bookings;

    const bookingHTML = myBookings.length
      ? myBookings.map(booking => `
          <div class="booking-item">
            <strong>${booking.destination}, ${booking.country}</strong><br>
            Hotel: ${booking.hotel}<br>
            Price: ${money(booking.price)}<br>
            Date: ${booking.date}<br>
            Status: ${booking.status}
          </div>
        `).join("")
      : "<p>You have no trips yet.</p>";

    openModal(accountModal, `
      <h2>My Account 👤</h2>

      <div class="account-info">
        <strong>${state.user.name}</strong><br>
        ${state.user.email}
      </div>

      <h3>♡ My Favorites</h3>
      <p>${state.favorites.length} saved destinations</p>

      <br>

      <h3>✈️ My Trips</h3>

      <div style="margin-top:15px">
        ${bookingHTML}
      </div>

      <button class="travel-secondary" id="logout-btn">
        Sign Out
      </button>
    `);

    accountModal.querySelector("#logout-btn")
      .addEventListener("click", () => {

        sessionStorage.removeItem("travelyUser");

        state.user = null;

        accountModal.classList.remove("show");

        updateProfileButton();

        notify("You have signed out");
      });
  }

  updateProfileButton();


  // 22. ნავიგაციის სხვა ღილაკები
  const navLinks = [...document.querySelectorAll("nav a")];

  navLinks.forEach(link => {

    const label = link.textContent.trim().toLowerCase();

    if (label === "home") {
      link.addEventListener("click", event => {
        event.preventDefault();

        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      });
    }

    if (label === "about") {
      link.addEventListener("click", event => {
        event.preventDefault();

        openModal(detailsModal, `
          <h2>About Travely</h2>
          <p class="modal-subtitle">
            Dream. Explore. Travel More.
          </p>
          <p>
            Travely helps travelers discover beautiful destinations,
            explore travel inspiration and plan unforgettable journeys.
          </p>
        `);
      });
    }

    if (label === "contact") {
      link.addEventListener("click", event => {
        event.preventDefault();

        openModal(detailsModal, `
          <h2>Contact Us</h2>

          <p class="modal-subtitle">
            We would love to hear from you.
          </p>

          <form id="contact-form" class="auth-form">

            <input type="text"
              id="contact-name"
              placeholder="Your name"
              required>

            <input type="email"
              id="contact-email"
              placeholder="Your email"
              required>

            <textarea id="contact-message"
              placeholder="Your message"
              required
              style="width:100%;height:110px;padding:13px;border:1px solid #e5ddeb;border-radius:11px;margin-bottom:13px;">
            </textarea>

            <button class="travel-primary" type="submit">
              Send Message
            </button>

          </form>
        `);

        detailsModal.querySelector("#contact-form")
          .addEventListener("submit", event => {
            event.preventDefault();

            notify("Demo message completed!");

            detailsModal.classList.remove("show");
          });
      });
    }
  });

  
  // 23. საწყისი მდგომარეობა
  $("#trip-search").value = "";
  $("#trip-category").value = "all";
  $("#trip-sort").value = "popular";

  showTrips(destinations);

});
