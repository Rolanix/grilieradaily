// ============================================================================
// GRILIERA DAILY — Storefront Interactive Engine (Menu, Modifiers, Zones, Cart)
// ============================================================================

(function () {
  const DATA = window.GRILIERA_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "griliera_daily_cart_v1";
  const ZONE_KEY = "griliera_daily_zone_v1";

  const state = {
    category: "all",
    search: "",
    zoneId: localStorage.getItem(ZONE_KEY) || "aleksandr",
    fulfillment: "delivery", // "delivery" | "pickup"
    cart: loadCart(),
    heroIndex: 0
  };

  const heroShowcases = [
    {
      dishId: "khachapuri",
      img: "assets/img/uploaded/khachapuri-hero.jpg",
      tag: "Тёплый зал с панорамными окнами",
      title: "Хачапури по-аджарски на доске",
      desc: "Тягучая моцарелла и фета, сливочное масло, деревенский желток и хрустящие бортики из печи.",
      price: "690 ₽",
      weight: "450 г"
    },
    {
      dishId: "burger-julienne",
      img: "assets/img/menu/burger-julienne.jpg",
      tag: "Хит доставки",
      title: "Бургер с грибным жюльеном",
      desc: "Мраморная котлета с открытого мангала, сливочно-грибной жюльен и воздушная булочка бриошь.",
      price: "710 ₽",
      weight: "330 г"
    },
    {
      dishId: "shashlyk-pork",
      img: "assets/img/menu/shashlyk-pork.jpg",
      tag: "С живых углей",
      title: "Шашлык из свиной шеи",
      desc: "На берёзовых углях с тонким лавашом, маринованным красным луком и фирменным томатным соусом.",
      price: "650 ₽",
      weight: "270 г"
    },
    {
      dishId: "pizza-salmon",
      img: "assets/img/menu/pizza-salmon.jpg",
      tag: "Фирменный рецепт шефа",
      title: "Пицца с лососем и лаймом",
      desc: "Филе лосося, брокколи аль денте, два сыра, устричный соус и свежая цедра лайма.",
      price: "860 ₽",
      weight: "480 г"
    }
  ];

  // DOM refs
  const els = {
    kitchenStatus: document.getElementById("kitchenStatus"),
    siteHeader: document.getElementById("siteHeader"),
    headerZoneBtn: document.getElementById("headerZoneBtn"),
    headerZoneName: document.getElementById("headerZoneName"),
    openCartBtn: document.getElementById("openCartBtn"),
    headerCartCount: document.getElementById("headerCartCount"),
    headerCartTotal: document.getElementById("headerCartTotal"),
    heroPickupBtn: document.getElementById("heroPickupBtn"),
    heroShowcaseImg: document.getElementById("heroShowcaseImg"),
    heroShowcaseTag: document.getElementById("heroShowcaseTag"),
    heroShowcaseTitle: document.getElementById("heroShowcaseTitle"),
    heroShowcaseDesc: document.getElementById("heroShowcaseDesc"),
    heroShowcasePrice: document.getElementById("heroShowcasePrice"),
    heroShowcaseWeight: document.getElementById("heroShowcaseWeight"),
    heroSwitchBtn: document.getElementById("heroSwitchBtn"),
    heroAddBtn: document.getElementById("heroAddBtn"),
    catTabs: document.getElementById("catTabs"),
    menuSearchInput: document.getElementById("menuSearchInput"),
    menuGrid: document.getElementById("menuGrid"),
    hallLedgerGrid: document.getElementById("hallLedgerGrid"),
    offersGrid: document.getElementById("offersGrid"),
    reviewsGrid: document.getElementById("reviewsGrid"),
    zoneList: document.getElementById("zoneList"),
    modalZoneList: document.getElementById("modalZoneList"),
    backdrop: document.getElementById("backdrop"),
    cartDrawer: document.getElementById("cartDrawer"),
    closeCartBtn: document.getElementById("closeCartBtn"),
    modeDeliveryBtn: document.getElementById("modeDeliveryBtn"),
    modePickupBtn: document.getElementById("modePickupBtn"),
    deliveryProgressBox: document.getElementById("deliveryProgressBox"),
    cartItemsContainer: document.getElementById("cartItemsContainer"),
    checkoutForm: document.getElementById("checkoutForm"),
    deliveryFields: document.getElementById("deliveryFields"),
    pickupFields: document.getElementById("pickupFields"),
    checkoutZoneSelect: document.getElementById("checkoutZoneSelect"),
    checkoutAddressInput: document.getElementById("checkoutAddressInput"),
    pickupTimeSelect: document.getElementById("pickupTimeSelect"),
    pickupNoteInput: document.getElementById("pickupNoteInput"),
    customerNameInput: document.getElementById("customerNameInput"),
    customerPhoneInput: document.getElementById("customerPhoneInput"),
    paymentSelect: document.getElementById("paymentSelect"),
    orderCommentInput: document.getElementById("orderCommentInput"),
    consentCheckbox: document.getElementById("consentCheckbox"),
    openPrivacyCartBtn: document.getElementById("openPrivacyCartBtn"),
    openPrivacyFooterBtn: document.getElementById("openPrivacyFooterBtn"),
    privacyModal: document.getElementById("privacyModal"),
    closePrivacyModalBtn: document.getElementById("closePrivacyModalBtn"),
    orderReceiptBox: document.getElementById("orderReceiptBox"),
    receiptNumber: document.getElementById("receiptNumber"),
    receiptSummary: document.getElementById("receiptSummary"),
    sendTelegramBtn: document.getElementById("sendTelegramBtn"),
    sendWhatsappBtn: document.getElementById("sendWhatsappBtn"),
    copyReceiptBtn: document.getElementById("copyReceiptBtn"),
    newOrderBtn: document.getElementById("newOrderBtn"),
    cartFooter: document.getElementById("cartFooter"),
    footCount: document.getElementById("footCount"),
    footSubtotal: document.getElementById("footSubtotal"),
    footDeliveryLabel: document.getElementById("footDeliveryLabel"),
    footDeliveryCost: document.getElementById("footDeliveryCost"),
    footGrandTotal: document.getElementById("footGrandTotal"),
    submitOrderBtn: document.getElementById("submitOrderBtn"),
    dishModal: document.getElementById("dishModal"),
    dishModalContent: document.getElementById("dishModalContent"),
    closeDishModalBtn: document.getElementById("closeDishModalBtn"),
    zoneModal: document.getElementById("zoneModal"),
    closeZoneModalBtn: document.getElementById("closeZoneModalBtn"),
    mobileNav: document.getElementById("mobileNav"),
    openMobileNavBtn: document.getElementById("openMobileNavBtn"),
    closeMobileNavBtn: document.getElementById("closeMobileNavBtn"),
    mobilePickupBtn: document.getElementById("mobilePickupBtn"),
    toast: document.getElementById("toast")
  };

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch {}
  }

  function formatRub(val) {
    if (val === null || val === undefined) return "по меню зала";
    return Number(val).toLocaleString("ru-RU") + " ₽";
  }

  function getActiveZone() {
    return DATA.zones.find((z) => z.id === state.zoneId) || DATA.zones[0];
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2600);
  }

  function updateKitchenStatus() {
    const hour = new Date().getHours();
    const isOpen = hour >= DATA.business.openHour && hour < DATA.business.closeHour;
    if (isOpen) {
      els.kitchenStatus.textContent = "Кухня открыта · 11:00–22:00 · Готовим 25–35 мин";
      els.kitchenStatus.classList.remove("is-closed");
    } else {
      els.kitchenStatus.textContent = "Сейчас кухня отдыхает · Предзаказ на завтра с 11:00";
      els.kitchenStatus.classList.add("is-closed");
    }
  }

  function renderHeroShowcase() {
    const item = heroShowcases[state.heroIndex];
    els.heroShowcaseImg.src = item.img;
    els.heroShowcaseImg.alt = item.title;
    els.heroShowcaseTag.textContent = item.tag;
    els.heroShowcaseTitle.textContent = item.title;
    els.heroShowcaseDesc.textContent = item.desc;
    els.heroShowcasePrice.textContent = item.price;
    els.heroShowcaseWeight.textContent = item.weight;
  }

  function renderCategories() {
    els.catTabs.innerHTML = DATA.categories
      .map((cat) => {
        const active = state.category === cat.id ? "is-active" : "";
        return `<button class="cat-tab ${active}" data-cat="${cat.id}" type="button">${cat.label}</button>`;
      })
      .join("");
  }

  function normalizeSearchText(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/ё/g, "е")
      .replace(/[^a-zа-я0-9\s-]/gi, " ");
  }

  function stemRuWord(word) {
    if (word.length <= 4) return word;
    return word.replace(/(ами|ями|ого|его|ому|ему|ими|ыми|ую|юю|ой|ей|ом|ем|ах|ях|ов|ев|ий|ый|ое|ее|ие|ые|а|я|о|е|у|ю|и|ы|ь)$/, "");
  }

  function getFilteredDishes() {
    const qRaw = normalizeSearchText(state.search).trim();
    const tokens = qRaw ? qRaw.split(/\s+/).map(stemRuWord).filter(Boolean) : [];
    return DATA.dishes.filter((dish) => {
      if (state.category !== "all" && dish.category !== state.category) return false;
      if (tokens.length) {
        const hay = normalizeSearchText(`${dish.name} ${dish.desc} ${dish.categoryLabel} ${dish.keywords || ""}`);
        const ok = tokens.every((tok) => hay.includes(tok));
        if (!ok) return false;
      }
      return true;
    });
  }

  function getFilteredLedgerGroups() {
    const qRaw = normalizeSearchText(state.search).trim();
    const tokens = qRaw ? qRaw.split(/\s+/).map(stemRuWord).filter(Boolean) : [];
    return DATA.hallLedger
      .map((group) => {
        const items = group.items.filter((item) => {
          const itemCat = item.category || group.category;
          if (state.category !== "all" && itemCat !== state.category) return false;
          if (tokens.length) {
            const hay = normalizeSearchText(`${item.name} ${item.note} ${group.groupTitle}`);
            return tokens.every((tok) => hay.includes(tok));
          }
          return true;
        });
        return { groupTitle: group.groupTitle, items };
      })
      .filter((g) => g.items.length > 0);
  }

  function getDishQtyInCart(dishId) {
    return state.cart
      .filter((c) => c.id === dishId)
      .reduce((sum, c) => sum + c.qty, 0);
  }

  function renderMenuGrid() {
    const list = getFilteredDishes();
    const ledgerGroups = getFilteredLedgerGroups();

    if (!list.length && !ledgerGroups.length) {
      els.menuGrid.style.display = "grid";
      els.menuGrid.innerHTML = `
        <div style="grid-column:1/-1; padding:42px; text-align:center; background:var(--bg-ivory); border-radius:16px; border:1px solid var(--border-light);">
          <p style="margin:0 0 12px; font-family:var(--font-serif); font-size:1.6rem;">По вашему запросу ничего не нашлось</p>
          <button class="btn btn--outline-dark btn--sm" id="resetFiltersBtn" type="button">Показать всё меню</button>
        </div>
      `;
      const resetBtn = document.getElementById("resetFiltersBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.category = "all";
          state.search = "";
          els.menuSearchInput.value = "";
          renderCategories();
          renderMenuGrid();
          renderHallLedger();
        });
      }
      return;
    }

    if (!list.length) {
      els.menuGrid.style.display = "none";
      els.menuGrid.innerHTML = "";
      return;
    }

    els.menuGrid.style.display = "grid";
    els.menuGrid.innerHTML = list
      .map((dish) => {
        const qty = getDishQtyInCart(dish.id);
        const badgeHtml = dish.badge
          ? `<span class="dish-badge ${dish.promo ? "dish-badge--promo" : "dish-badge--hit"}">${dish.badge}</span>`
          : `<span></span>`;
        const weightHtml = dish.weight ? `<span class="dish-badge dish-badge--weight">${dish.weight}</span>` : "";

        const actionHtml =
          qty > 0
            ? `<div class="qty-control">
                 <button type="button" data-action="dec" data-id="${dish.id}" aria-label="Уменьшить">−</button>
                 <span>${qty}</span>
                 <button type="button" data-action="inc" data-id="${dish.id}" aria-label="Добавить">+</button>
               </div>`
            : `<button class="btn btn--primary btn--sm" type="button" data-action="add" data-id="${dish.id}">+ В заказ</button>`;

        return `
          <article class="dish-card">
            <div class="dish-card__media" data-open-dish="${dish.id}">
              <img src="${dish.img}" alt="${dish.name}" loading="lazy" />
              <div class="dish-card__badges">
                ${badgeHtml}
                ${weightHtml}
              </div>
            </div>
            <div class="dish-card__body">
              <div class="dish-card__cat">${dish.categoryLabel}</div>
              <h3 class="dish-card__title" data-open-dish="${dish.id}">${dish.name}</h3>
              <p class="dish-card__desc">${dish.desc}</p>
              <div class="dish-card__footer">
                <div class="dish-card__price">${formatRub(dish.price)}</div>
                <div class="dish-card__actions">
                  ${dish.modifiers && dish.modifiers.length ? `<button class="btn btn--outline-dark btn--sm" type="button" data-open-dish="${dish.id}" title="Выбрать допы">Опции</button>` : ""}
                  ${actionHtml}
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderHallLedger() {
    const ledgerSection = document.getElementById("hallLedgerSection");
    const groups = getFilteredLedgerGroups();
    if (!groups.length) {
      if (ledgerSection) ledgerSection.style.display = "none";
      return;
    }
    if (ledgerSection) {
      ledgerSection.style.display = "block";
      ledgerSection.style.marginTop = getFilteredDishes().length ? "48px" : "24px";
    }
    els.hallLedgerGrid.innerHTML = groups
      .map((group) => {
        const rows = group.items
          .map((item) => {
            const priceLabel = item.price !== null ? formatRub(item.price) : "по меню зала";
            return `
              <div class="ledger-row">
                <div>
                  <div class="ledger-row__name">${item.name}</div>
                  <div class="ledger-row__note">${item.note}</div>
                </div>
                <div class="ledger-row__right">
                  <span class="ledger-row__price">${priceLabel}</span>
                  <button class="mini-add" type="button" data-ledger-add="${item.id}" aria-label="Добавить ${item.name} в заказ">+</button>
                </div>
              </div>
            `;
          })
          .join("");
        return `
          <div>
            <h4 class="ledger-group__title">${group.groupTitle}</h4>
            ${rows}
          </div>
        `;
      })
      .join("");
  }

  function renderOffers() {
    els.offersGrid.innerHTML = DATA.combos
      .map((c) => {
        const oldHtml = c.oldPrice ? `<span class="offer-card__old">${formatRub(c.oldPrice)}</span>` : "";
        return `
          <article class="offer-card">
            <div class="offer-card__img">
              <img src="${c.img}" alt="${c.title}" loading="lazy" />
              <span class="offer-card__tag">${c.tag}</span>
            </div>
            <div class="offer-card__body">
              <h3 class="offer-card__title">${c.title}</h3>
              <p class="offer-card__desc">${c.desc}</p>
              <div class="offer-card__foot">
                <div>
                  <span class="offer-card__price">${formatRub(c.price)}</span>
                  ${oldHtml}
                </div>
                <button class="btn btn--gold btn--sm" type="button" data-combo-add="${c.id}">+ Добавить сет</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderReviews() {
    els.reviewsGrid.innerHTML = DATA.reviews
      .map((r) => {
        const stars = "★".repeat(r.stars);
        return `
          <article class="review-card">
            <div>
              <div class="review-card__stars" aria-label="Оценка ${r.stars} из 5">${stars}</div>
              <p class="review-card__quote" style="margin-top:12px;">«${r.quote}»</p>
            </div>
            <div class="review-card__meta">
              <div>
                <div class="review-card__author">${r.author}</div>
                <div>${r.badge}</div>
              </div>
              <span>${r.date}</span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderZones() {
    const active = getActiveZone();
    els.headerZoneName.textContent = active.short;

    const buildButtons = (container) => {
      container.innerHTML = DATA.zones
        .map((z) => {
          const selected = z.id === state.zoneId ? "is-selected" : "";
          return `
            <button class="zone-item ${selected}" type="button" data-select-zone="${z.id}">
              <div>
                <div class="zone-item__name">${z.name}</div>
                <div class="zone-item__eta">${z.eta}</div>
              </div>
              <div class="zone-item__terms">
                <strong>0 ₽ от ${z.freeFrom.toLocaleString("ru-RU")} ₽</strong>
                <span>до порога ${z.fee} ₽ · мин. ${z.minOrder} ₽</span>
              </div>
            </button>
          `;
        })
        .join("");
    };

    buildButtons(els.zoneList);
    buildButtons(els.modalZoneList);

    els.checkoutZoneSelect.innerHTML = DATA.zones
      .map((z) => `<option value="${z.id}" ${z.id === state.zoneId ? "selected" : ""}>${z.name} (${z.eta})</option>`)
      .join("");

    document.querySelectorAll(".map-pin").forEach((pin) => {
      pin.classList.toggle("is-selected", pin.dataset.selectZone === state.zoneId);
    });
  }

  function addToCart(itemObj) {
    const key = `${itemObj.id}::${itemObj.optionsText || ""}`;
    const existing = state.cart.find((c) => c.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        key,
        id: itemObj.id,
        name: itemObj.name,
        price: itemObj.price,
        img: itemObj.img || "assets/img/uploaded/khachapuri-hero.jpg",
        optionsText: itemObj.optionsText || "",
        qty: 1
      });
    }
    saveCart();
    renderMenuGrid();
    renderCart();
    showToast(`Добавлено: ${itemObj.name}`);
  }

  function findAnyCatalogItem(id) {
    const dish = DATA.dishes.find((d) => d.id === id);
    if (dish) return dish;
    const combo = DATA.combos.find((c) => c.id === id);
    if (combo) return combo;
    for (const grp of DATA.hallLedger) {
      const found = grp.items.find((i) => i.id === id);
      if (found) return found;
    }
    return null;
  }

  function changeItemQty(targetKeyOrId, delta, byKey = false) {
    let idx = -1;
    if (byKey) {
      idx = state.cart.findIndex((c) => c.key === targetKeyOrId);
    } else {
      for (let i = state.cart.length - 1; i >= 0; i--) {
        if (state.cart[i].id === targetKeyOrId) {
          idx = i;
          break;
        }
      }
    }

    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveCart();
    renderMenuGrid();
    renderCart();
  }

  function computeCartTotals() {
    const zone = getActiveZone();
    let count = 0;
    let subtotal = 0;
    let hasUnpriced = false;

    state.cart.forEach((item) => {
      count += item.qty;
      if (item.price === null || item.price === undefined) {
        hasUnpriced = true;
      } else {
        subtotal += item.price * item.qty;
      }
    });

    let deliveryCost = 0;
    if (state.fulfillment === "delivery" && count > 0) {
      deliveryCost = subtotal >= zone.freeFrom ? 0 : zone.fee;
    }

    return {
      count,
      subtotal,
      deliveryCost,
      grandTotal: subtotal + deliveryCost,
      hasUnpriced,
      zone
    };
  }

  function renderCart() {
    const t = computeCartTotals();
    els.headerCartCount.textContent = String(t.count);
    els.headerCartTotal.textContent = formatRub(t.subtotal);
    els.footCount.textContent = String(t.count);
    els.footSubtotal.textContent = formatRub(t.subtotal) + (t.hasUnpriced ? " + зал" : "");

    if (state.fulfillment === "pickup") {
      els.footDeliveryLabel.textContent = "Самовывоз (А-121 / OZON)";
      els.footDeliveryCost.textContent = "0 ₽";
      els.deliveryProgressBox.innerHTML = `
        <strong>Режим «Заберу по пути»:</strong> готовим за 25–35 мин или к нужному времени. Без минимальной суммы заказа.
      `;
    } else {
      els.footDeliveryLabel.textContent = `Доставка (${t.zone.short})`;
      els.footDeliveryCost.textContent = t.count === 0 ? "0 ₽" : t.deliveryCost === 0 ? "Бесплатно (0 ₽)" : formatRub(t.deliveryCost);

      const remain = Math.max(0, t.zone.freeFrom - t.subtotal);
      const pct = Math.min(100, Math.round((t.subtotal / t.zone.freeFrom) * 100));
      els.deliveryProgressBox.innerHTML =
        remain === 0 && t.count > 0
          ? `<strong>Отлично!</strong> Бесплатная доставка в «${t.zone.short}» (40–60 мин) активирована.`
          : `Доставка 40–60 мин. До бесплатной в <strong>${t.zone.short}</strong> осталось <strong>${formatRub(remain)}</strong> (обычно ${t.zone.fee} ₽).
             <div class="progress-bar"><div class="progress-bar__fill" style="width:${pct}%"></div></div>`;
    }

    els.footGrandTotal.textContent = formatRub(t.grandTotal) + (t.hasUnpriced ? " + уточн." : "");

    if (!state.cart.length) {
      els.cartItemsContainer.innerHTML = `
        <div style="padding:26px 16px; text-align:center; border:1px dashed var(--border-dark-strong); border-radius:12px; color:var(--text-light-muted);">
          Корзина пока пуста.<br/>Добавьте пиццу, бургер с мангала, завтрак или кофе на песке из меню.
        </div>
      `;
      els.submitOrderBtn.disabled = true;
      els.submitOrderBtn.style.opacity = "0.5";
    } else {
      els.submitOrderBtn.disabled = false;
      els.submitOrderBtn.style.opacity = "1";
      els.cartItemsContainer.innerHTML = state.cart
        .map((item) => {
          const lineSum = item.price !== null ? formatRub(item.price * item.qty) : "по меню зала";
          return `
            <div class="cart-item">
              <img src="${item.img}" alt="${item.name}" />
              <div>
                <div class="cart-item__title">${item.name}</div>
                ${item.optionsText ? `<div class="cart-item__opts">${item.optionsText}</div>` : ""}
                <div class="cart-item__price">${lineSum}</div>
              </div>
              <div class="qty-control">
                <button type="button" data-cart-dec="${encodeURIComponent(item.key)}">−</button>
                <span>${item.qty}</span>
                <button type="button" data-cart-inc="${encodeURIComponent(item.key)}">+</button>
              </div>
            </div>
          `;
        })
        .join("");
    }
  }

  function setFulfillment(mode) {
    state.fulfillment = mode;
    els.modeDeliveryBtn.classList.toggle("is-active", mode === "delivery");
    els.modePickupBtn.classList.toggle("is-active", mode === "pickup");
    els.deliveryFields.style.display = mode === "delivery" ? "flex" : "none";
    els.pickupFields.style.display = mode === "pickup" ? "flex" : "none";
    renderCart();
  }

  function openBackdrop() {
    els.backdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeAllOverlays() {
    els.backdrop.classList.remove("is-open");
    els.cartDrawer.classList.remove("is-open");
    els.cartDrawer.setAttribute("aria-hidden", "true");
    els.dishModal.classList.remove("is-open");
    els.dishModal.setAttribute("aria-hidden", "true");
    els.zoneModal.classList.remove("is-open");
    els.zoneModal.setAttribute("aria-hidden", "true");
    els.privacyModal.classList.remove("is-open");
    els.privacyModal.setAttribute("aria-hidden", "true");
    els.mobileNav.classList.remove("is-open");
    els.mobileNav.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function openPrivacyModal() {
    openBackdrop();
    els.privacyModal.classList.add("is-open");
    els.privacyModal.setAttribute("aria-hidden", "false");
  }

  function closePrivacyModal() {
    els.privacyModal.classList.remove("is-open");
    els.privacyModal.setAttribute("aria-hidden", "true");
    const cartOpen = els.cartDrawer.classList.contains("is-open");
    if (!cartOpen) {
      els.backdrop.classList.remove("is-open");
      document.body.style.overflow = "";
    }
  }

  function openCart(presetMode) {
    if (presetMode) setFulfillment(presetMode);
    els.orderReceiptBox.style.display = "none";
    els.checkoutForm.style.display = "flex";
    els.cartFooter.style.display = "block";
    closeAllOverlays();
    openBackdrop();
    els.cartDrawer.classList.add("is-open");
    els.cartDrawer.setAttribute("aria-hidden", "false");
  }

  function openZoneModal() {
    closeAllOverlays();
    openBackdrop();
    els.zoneModal.classList.add("is-open");
    els.zoneModal.setAttribute("aria-hidden", "false");
  }

  function openDishModal(dishId) {
    const dish = DATA.dishes.find((d) => d.id === dishId);
    if (!dish) return;

    const selectedMods = new Map();
    const modGroupsHtml = (dish.modifiers || [])
      .map((grp, gIdx) => {
        const chips = grp.options
          .map((opt, oIdx) => {
            const pLabel = opt.price > 0 ? ` (+${opt.price} ₽)` : "";
            return `<button type="button" class="mod-chip" data-gidx="${gIdx}" data-oidx="${oIdx}">${opt.label}${pLabel}</button>`;
          })
          .join("");
        return `
          <div>
            <div class="mod-group__title">${grp.group}</div>
            <div class="mod-chips">${chips}</div>
          </div>
        `;
      })
      .join("");

    els.dishModalContent.innerHTML = `
      <div class="modal__dish-img">
        <img src="${dish.img}" alt="${dish.name}" />
      </div>
      <div class="modal__dish-body">
        <div class="dish-card__cat">${dish.categoryLabel}${dish.weight ? ` · ${dish.weight}` : ""}</div>
        <h3 id="dishModalTitle" style="margin:0; font-family:var(--font-serif); font-size:2rem; line-height:1.08;">${dish.name}</h3>
        <p style="margin:0; font-size:0.92rem; color:var(--text-light-muted);">${dish.desc}</p>
        ${modGroupsHtml}
        <div style="margin-top:auto; padding-top:16px; border-top:1px solid var(--border-dark); display:flex; align-items:center; justify-content:space-between; gap:12px;">
          <div style="font-size:1.35rem; font-weight:800; color:var(--gold);" id="modalDynamicPrice">${formatRub(dish.price)}</div>
          <button class="btn btn--primary" type="button" id="modalAddBtn">Добавить в заказ</button>
        </div>
      </div>
    `;

    const calcModalPrice = () => {
      let extra = 0;
      const labels = [];
      selectedMods.forEach((opt) => {
        extra += opt.price || 0;
        labels.push(opt.label);
      });
      return { total: dish.price + extra, optionsText: labels.join(", ") };
    };

    els.dishModalContent.querySelectorAll(".mod-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const gIdx = Number(btn.dataset.gidx);
        const oIdx = Number(btn.dataset.oidx);
        const opt = dish.modifiers[gIdx].options[oIdx];
        const key = `${gIdx}:${oIdx}`;
        if (selectedMods.has(key)) {
          selectedMods.delete(key);
          btn.classList.remove("is-active");
        } else {
          selectedMods.set(key, opt);
          btn.classList.add("is-active");
        }
        document.getElementById("modalDynamicPrice").textContent = formatRub(calcModalPrice().total);
      });
    });

    document.getElementById("modalAddBtn").addEventListener("click", () => {
      const calc = calcModalPrice();
      addToCart({
        id: dish.id,
        name: dish.name,
        price: calc.total,
        img: dish.img,
        optionsText: calc.optionsText
      });
      closeAllOverlays();
    });

    closeAllOverlays();
    openBackdrop();
    els.dishModal.classList.add("is-open");
    els.dishModal.setAttribute("aria-hidden", "false");
  }

  function formatRuPhone(raw) {
    let digits = String(raw || "").replace(/\D/g, "");
    if (!digits) return "";
    if (digits[0] === "8") digits = "7" + digits.slice(1);
    if (digits[0] !== "7") digits = "7" + digits;
    digits = digits.slice(0, 11);
    let res = "+7";
    if (digits.length > 1) res += " (" + digits.slice(1, 4);
    if (digits.length >= 4) res += ")";
    if (digits.length > 4) res += " " + digits.slice(4, 7);
    if (digits.length > 7) res += "-" + digits.slice(7, 9);
    if (digits.length > 9) res += "-" + digits.slice(9, 11);
    return res;
  }

  function buildOrderText(orderNum) {
    const t = computeCartTotals();
    const name = els.customerNameInput.value.trim();
    const phone = els.customerPhoneInput.value.trim();
    const clientStr = name ? `${name}, ${phone}` : phone;
    const payment = els.paymentSelect.value;
    const comment = els.orderCommentInput.value.trim();

    const lines = [
      `🔥 Заказ #${orderNum} — Грильера Дейли`,
      state.fulfillment === "delivery"
        ? `🚚 Доставка (40–60 мин): ${t.zone.name}${els.checkoutAddressInput.value.trim() ? `, ${els.checkoutAddressInput.value.trim()}` : ""}`
        : `🚗 Самовывоз (по пути): ${els.pickupTimeSelect.value}${els.pickupNoteInput.value.trim() ? ` (${els.pickupNoteInput.value.trim()})` : ""}`,
      `📞 Клиент: ${clientStr}`,
      `💳 Оплата: ${payment}`,
      "",
      "Состав заказа:"
    ];

    state.cart.forEach((item, idx) => {
      const priceStr = item.price !== null ? formatRub(item.price * item.qty) : "по меню зала";
      const opts = item.optionsText ? ` [${item.optionsText}]` : "";
      lines.push(`${idx + 1}. ${item.name}${opts} × ${item.qty} = ${priceStr}`);
    });

    lines.push("");
    if (state.fulfillment === "delivery") {
      lines.push(`Доставка: ${t.deliveryCost === 0 ? "Бесплатно (0 ₽)" : formatRub(t.deliveryCost)}`);
    }
    lines.push(`Итого: ${formatRub(t.grandTotal)}${t.hasUnpriced ? " (+ позиции по меню зала)" : ""}`);
    if (comment) lines.push(`Комментарий: ${comment}`);
    return lines.join("\n");
  }

  function handleCheckoutSubmit() {
    if (!state.cart.length) return;
    const t = computeCartTotals();

    if (state.fulfillment === "delivery" && t.subtotal < t.zone.minOrder && !t.hasUnpriced) {
      showToast(`Минимальный заказ для «${t.zone.short}» — ${formatRub(t.zone.minOrder)} (или выберите самовывоз)`);
      return;
    }

    const name = els.customerNameInput.value.trim();
    if (name.length < 2) {
      els.customerNameInput.focus();
      showToast("Укажите ваше имя");
      return;
    }

    const phoneDigits = els.customerPhoneInput.value.replace(/\D/g, "");
    if (phoneDigits.length !== 11) {
      els.customerPhoneInput.focus();
      showToast("Введите полный номер телефона: +7 (___) ___-__-__");
      return;
    }

    if (state.fulfillment === "delivery" && els.checkoutAddressInput.value.trim().length < 3) {
      els.checkoutAddressInput.focus();
      showToast("Укажите улицу, дом или корпус в посёлке");
      return;
    }

    if (!els.consentCheckbox.checked) {
      els.consentCheckbox.focus();
      showToast("Поставьте галочку согласия на обработку персональных данных");
      return;
    }

    const orderNum = "GD-" + Math.floor(1000 + Math.random() * 9000);
    const summaryText = buildOrderText(orderNum);

    els.receiptNumber.textContent = `Заявка #${orderNum} · осталось нажать кнопку отправки`;
    els.receiptSummary.textContent = summaryText;

    const encoded = encodeURIComponent(summaryText);
    els.sendTelegramBtn.href = `https://t.me/+79522054080?text=${encoded}`;
    els.sendWhatsappBtn.href = `https://wa.me/79522054080?text=${encoded}`;

    els.checkoutForm.style.display = "none";
    els.cartFooter.style.display = "none";
    els.orderReceiptBox.style.display = "block";
    showToast("Почти готово! Нажмите кнопку ниже, чтобы отправить заказ на кухню");
  }

  // Event Wiring
  window.addEventListener("scroll", () => {
    els.siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
  }, { passive: true });

  els.heroSwitchBtn.addEventListener("click", () => {
    state.heroIndex = (state.heroIndex + 1) % heroShowcases.length;
    renderHeroShowcase();
  });

  els.heroAddBtn.addEventListener("click", () => {
    const active = heroShowcases[state.heroIndex];
    const dish = findAnyCatalogItem(active.dishId);
    if (dish) addToCart(dish);
  });

  els.heroPickupBtn.addEventListener("click", () => openCart("pickup"));
  els.mobilePickupBtn.addEventListener("click", () => openCart("pickup"));
  els.openCartBtn.addEventListener("click", () => openCart());
  els.closeCartBtn.addEventListener("click", closeAllOverlays);
  els.headerZoneBtn.addEventListener("click", openZoneModal);
  els.closeZoneModalBtn.addEventListener("click", closeAllOverlays);
  els.closeDishModalBtn.addEventListener("click", closeAllOverlays);
  els.backdrop.addEventListener("click", closeAllOverlays);

  els.openMobileNavBtn.addEventListener("click", () => {
    closeAllOverlays();
    els.mobileNav.classList.add("is-open");
    els.mobileNav.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
  els.closeMobileNavBtn.addEventListener("click", closeAllOverlays);
  els.mobileNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeAllOverlays));

  els.catTabs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.category = btn.dataset.cat;
    renderCategories();
    renderMenuGrid();
    renderHallLedger();
  });

  els.menuSearchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderMenuGrid();
    renderHallLedger();
  });

  els.customerPhoneInput.addEventListener("input", (e) => {
    e.target.value = formatRuPhone(e.target.value);
  });

  els.customerPhoneInput.addEventListener("keydown", (e) => {
    if (e.key !== "Backspace") return;
    const val = els.customerPhoneInput.value;
    if (els.customerPhoneInput.selectionStart === val.length && /\D$/.test(val) && val.length > 2) {
      e.preventDefault();
      const digits = val.replace(/\D/g, "").slice(0, -1);
      els.customerPhoneInput.value = digits.length <= 1 ? "" : formatRuPhone(digits);
    }
  });

  els.openPrivacyCartBtn.addEventListener("click", openPrivacyModal);
  els.openPrivacyFooterBtn.addEventListener("click", openPrivacyModal);
  els.closePrivacyModalBtn.addEventListener("click", closePrivacyModal);

  els.menuGrid.addEventListener("click", (e) => {
    const actionBtn = e.target.closest("[data-action]");
    if (actionBtn) {
      const id = actionBtn.dataset.id;
      const act = actionBtn.dataset.action;
      if (act === "add" || act === "inc") {
        const dish = findAnyCatalogItem(id);
        if (dish) addToCart(dish);
      } else if (act === "dec") {
        changeItemQty(id, -1, false);
      }
      return;
    }

    const openEl = e.target.closest("[data-open-dish]");
    if (openEl) {
      openDishModal(openEl.dataset.openDish);
    }
  });

  els.hallLedgerGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-ledger-add]");
    if (!btn) return;
    const item = findAnyCatalogItem(btn.dataset.ledgerAdd);
    if (item) {
      addToCart({
        id: item.id,
        name: item.name,
        price: item.price,
        img: "assets/img/uploaded/khachapuri-hero.jpg",
        optionsText: item.price === null ? "Уточнить стоимость при звонке" : ""
      });
    }
  });

  els.offersGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-combo-add]");
    if (!btn) return;
    const combo = findAnyCatalogItem(btn.dataset.comboAdd);
    if (combo) {
      addToCart({
        id: combo.id,
        name: combo.title,
        price: combo.price,
        img: combo.img,
        optionsText: combo.tag
      });
    }
  });

  const handleZoneClick = (e) => {
    const btn = e.target.closest("[data-select-zone]");
    if (!btn) return;
    state.zoneId = btn.dataset.selectZone;
    localStorage.setItem(ZONE_KEY, state.zoneId);
    renderZones();
    renderCart();
    const z = getActiveZone();
    showToast(`Выбрана зона: ${z.short} (бесплатно от ${formatRub(z.freeFrom)})`);
    if (els.zoneModal.classList.contains("is-open")) {
      closeAllOverlays();
    }
  };
  els.zoneList.addEventListener("click", handleZoneClick);
  els.modalZoneList.addEventListener("click", handleZoneClick);
  const vectorMapWrap = document.getElementById("vectorMapWrap");
  if (vectorMapWrap) {
    vectorMapWrap.addEventListener("click", handleZoneClick);
  }

  els.checkoutZoneSelect.addEventListener("change", (e) => {
    state.zoneId = e.target.value;
    localStorage.setItem(ZONE_KEY, state.zoneId);
    renderZones();
    renderCart();
  });

  els.modeDeliveryBtn.addEventListener("click", () => setFulfillment("delivery"));
  els.modePickupBtn.addEventListener("click", () => setFulfillment("pickup"));

  els.cartItemsContainer.addEventListener("click", (e) => {
    const inc = e.target.closest("[data-cart-inc]");
    if (inc) {
      changeItemQty(decodeURIComponent(inc.dataset.cartInc), 1, true);
      return;
    }
    const dec = e.target.closest("[data-cart-dec]");
    if (dec) {
      changeItemQty(decodeURIComponent(dec.dataset.cartDec), -1, true);
    }
  });

  els.submitOrderBtn.addEventListener("click", handleCheckoutSubmit);

  els.copyReceiptBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(els.receiptSummary.textContent);
      showToast("Текст заказа скопирован в буфер");
    } catch {
      showToast("Не удалось скопировать автоматически");
    }
  });

  els.newOrderBtn.addEventListener("click", () => {
    state.cart = [];
    saveCart();
    renderMenuGrid();
    renderCart();
    els.orderReceiptBox.style.display = "none";
    els.checkoutForm.style.display = "flex";
    els.cartFooter.style.display = "block";
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (els.privacyModal.classList.contains("is-open")) {
        closePrivacyModal();
      } else {
        closeAllOverlays();
      }
    }
  });

  // Init
  updateKitchenStatus();
  renderHeroShowcase();
  renderCategories();
  renderMenuGrid();
  renderHallLedger();
  renderOffers();
  renderReviews();
  renderZones();
  renderCart();
})();
