// START ROLE-BASED DASHBOARD CONTROL
window.applyRoleVisibility = async function(user, verifiedRole = null) {
  const authPanel =
    document.getElementById("auth-panel");

  const main =
    document.querySelector("main.container");

  const restaurantPanel =
    document.getElementById("restaurant-dashboard-panel");

  const adminPanel =
    document.getElementById("admin-dashboard-panel");

  const riderPanel =
    document.getElementById("mfo-rider-dashboard");

  const riderAssignmentPanel =
    document.getElementById("mfo-rider-assignment");

  const ordersPanel =
    document.getElementById("my-orders-panel");

  const myOrdersButton =
    document.getElementById("my-orders-button");

  const restaurantButton =
    document.getElementById("restaurant-dashboard-button");

  function hideAllProtectedPanels() {
   const navigation = document.getElementById("mfo-app-navigation");
   const navigationItems = document.getElementById("mfo-navigation-items");
    if (navigation) navigation.hidden = true;
    if (navigationItems) navigationItems.innerHTML = ""; 
    if (main) main.hidden = true;
    if (restaurantPanel) restaurantPanel.hidden = true;
    if (adminPanel) adminPanel.hidden = true;
    if (riderPanel) riderPanel.hidden = true;
    if (riderAssignmentPanel) riderAssignmentPanel.hidden = true;
    if (ordersPanel) ordersPanel.hidden = true;
    if (myOrdersButton) myOrdersButton.hidden = true;
    if (restaurantButton) restaurantButton.hidden = true;
  }

  // Signed-out users see authentication only.
  if (!user) {
    hideAllProtectedPanels();

    if (authPanel) authPanel.hidden = false;

    return;
  }

  // Read the user's role from Supabase.
  let role = verifiedRole;

if (!role) {
  const { data: profile, error } = await supabaseClient
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (error || !profile?.role) {
    console.error("Could not verify account role:", error);
    if (authPanel) authPanel.hidden = true;
    hideAllProtectedPanels();
    alert("Your account role could not be verified. Please contact support.");
    return;
  }

  role = profile.role;
}

role = String(role).toLowerCase().trim();

  const isAdmin =
    role === "admin";

  const isCustomer =
    ["customer", "buyer"].includes(role);

    const isRestaurant =
    role === "restaurant_owner";

    const isRider = [
    "rider",
    "delivery",
    "delivery_worker",
    "delivery-worker"
  ].includes(role);

  // Reject unsupported roles.
  if (!isAdmin && !isCustomer && !isRestaurant && !isRider) {
    if (authPanel) authPanel.hidden = true;

    hideAllProtectedPanels();

    console.error("Unsupported account role:", role);

    alert("This account has no supported dashboard role.");

    return;
  }
   
     // Build navigation for the verified account role.
  const navigation = document.getElementById("mfo-app-navigation");
  const navigationItems = document.getElementById("mfo-navigation-items");

  if (navigation && navigationItems) {
    navigation.hidden = false;
    navigationItems.innerHTML = "";

    const navigationByRole = {
      customer: ["Home", "Restaurants", "Orders", "Account"],
      buyer: ["Home", "Restaurants", "Orders", "Account"],
      restaurant_owner: ["Overview", "Menu", "Orders", "Earnings", "Account"],
      rider: ["Overview", "Deliveries", "History", "Earnings", "Account"],
      delivery: ["Overview", "Deliveries", "History", "Earnings", "Account"],
      delivery_worker: ["Overview", "Deliveries", "History", "Earnings", "Account"],
      "delivery-worker": ["Overview", "Deliveries", "History", "Earnings", "Account"],
      admin: ["Overview", "Orders", "Restaurants", "Riders", "Pricing", "Reports"]
    };

    const roleTabs = navigationByRole[role] || [];

    roleTabs.forEach((tab, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = tab;

             button.addEventListener("click", () => {
        if (isCustomer) {

        const hero = document.querySelector(".mfo-hero");
        const promoHeading = document.querySelector(".mfo-section-title");
        const promoServices = document.querySelector(".mfo-services");
        const promoNotice = document.getElementById("mfo-service-notice");
        const search = document.getElementById("search");
        const categories = document.querySelector(".categories");
        const account = document.getElementById("mfo-customer-account");
        const restaurantHeading = document.querySelector("#restaurants")?.previousElementSibling;
        const restaurantList = document.getElementById("restaurants");
        const cartBar = document.querySelector(".cart-bar");
        const serviceHome = document.getElementById("mfo-service-home");
        const isServiceHome = tab === "Home";
        const isFood = tab === "Restaurants";

        if (serviceHome) {
        serviceHome.hidden = !isServiceHome;
        }     

        const isAccount = tab === "Account";
        const isOrders = tab === "Orders";
        const showFood = isFood;

        if (hero) hero.hidden = !showFood;
        if (promoHeading) promoHeading.hidden = !showFood;
        if (promoServices) promoServices.hidden = !showFood;
        if (promoNotice) promoNotice.hidden = !showFood;
        if (search) search.hidden = !showFood;
        if (categories) categories.hidden = !showFood;
        if (restaurantHeading) restaurantHeading.hidden = !showFood;
        if (restaurantList) restaurantList.hidden = !showFood;
        if (cartBar) cartBar.hidden = !showFood;
        if (account) account.hidden = !isAccount;
        if (isAccount) {
        window.dispatchEvent(new Event("mfo-customer-account-open"));
        }

        if (ordersPanel) {
        ordersPanel.hidden = !isOrders;

        if (isOrders) {
        loadMyOrders();
        }
        }

                } else if (isAdmin) {

          // Admin dashboard sections.
          const adminSections = {
            "Overview": "admin-overview",
            "Orders": "admin-orders-section",
            "Restaurants": "admin-restaurants-section",
            "Riders": "admin-riders-section",
            "Pricing": "admin-pricing-section"
          };

          // Hide all admin sections first.
          Object.values(adminSections).forEach(id => {
            const section = document.getElementById(id);
            if (section) section.hidden = true;
          });

          // Show the selected section.
          const selectedId = adminSections[tab];

          if (selectedId) {
            const selectedSection =
              document.getElementById(selectedId);

            if (selectedSection) {
  selectedSection.hidden = false;

  // Move directly to the selected dashboard section.
  selectedSection.style.scrollMarginTop = "90px";

  selectedSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}
          }

          // Show rider assignment tools only on Riders.
          if (riderAssignmentPanel) {
            riderAssignmentPanel.hidden = tab !== "Riders";
          }

          // Reports is not built yet.
          const adminMessage = document.getElementById(
            "admin-dashboard-message"
          );

          if (adminMessage) {
            adminMessage.textContent =
              tab === "Reports"
                ? "Reports dashboard is not available yet."
                : "";
          }

                  
} else if (isRestaurant) {

  const restaurantPanel =
    document.getElementById("restaurant-dashboard-panel");

  const restaurantMessage =
    document.getElementById("restaurant-dashboard-message");

  if (restaurantPanel) {
    restaurantPanel.hidden = false;
    restaurantPanel.style.scrollMarginTop = "90px";
  }

  if (tab === "Orders") {

    if (typeof loadRestaurantDashboard === "function") {
      loadRestaurantDashboard();
    }

  } else if (tab === "Menu") {

    if (restaurantMessage) {
      restaurantMessage.textContent = "";
    }

    const menuSection =
      document.getElementById("restaurant-menu-section");

    if (menuSection) {
      menuSection.hidden = false;
      menuSection.scrollIntoView({
        behavior: "auto",
        block: "start"
      });
    }
  }

  } else if (isRider) {

  const riderPanel =
    document.getElementById("mfo-rider-dashboard");

  const riderMessage =
    document.getElementById("mfo-rider-message");

  const riderOrders =
    document.getElementById("mfo-rider-orders");

  const riderHistory =
    document.getElementById("mfo-rider-history");

  if (riderPanel) {
    riderPanel.hidden = false;
  }

  if (tab === "Deliveries") {

    if (riderOrders) riderOrders.hidden = false;
    if (riderHistory) riderHistory.hidden = true;

    const refreshButton =
      document.getElementById("mfo-rider-refresh");

    if (refreshButton) {
      refreshButton.click();
    }

  } else if (tab === "History") {

    if (riderOrders) riderOrders.hidden = true;
    if (riderHistory) riderHistory.hidden = false;

    window.dispatchEvent(
      new Event("mfo-rider-history-open")
    );

  } else if (riderMessage) {

    riderMessage.textContent =
      tab + " section is coming soon.";

  }

  if (riderPanel) {
    riderPanel.style.scrollMarginTop = "90px";

    riderPanel.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

}

   // END CUSTOMER, ADMIN, RESTAURANT AND RIDER NAVIGATION


        navigationItems.querySelectorAll("button").forEach(item => {
          item.classList.toggle("active", item === button);
        });
      });

      if (index === 0) {
        button.classList.add("active");
      }

      navigationItems.appendChild(button);
    });
         const foodService = document.getElementById("mfo-food-service");

    if (foodService) {
      foodService.onclick = () => {
        const restaurantsTab = Array.from(
          navigationItems.querySelectorAll("button")
        ).find(button => button.textContent === "Restaurants");

        if (restaurantsTab) {
          restaurantsTab.click();
        }
      };
    }
  }

  if (authPanel) authPanel.hidden = true;
     
  // Customer interface.
  if (main) main.hidden = !isCustomer;

  const serviceHome = document.getElementById("mfo-service-home");

  if (serviceHome) {
    serviceHome.hidden = !isCustomer;
  }

  const hero = document.querySelector(".mfo-hero");
  const promoHeading = document.querySelector(".mfo-section-title");
  const promoServices = document.querySelector(".mfo-services");
  const promoNotice = document.getElementById("mfo-service-notice");
  const search = document.getElementById("search");
  const categories = document.querySelector(".categories");
  const restaurantHeading = document.querySelector("#restaurants")?.previousElementSibling;
  const restaurantList = document.getElementById("restaurants");
  const cartBar = document.querySelector(".cart-bar");

  if (hero) hero.hidden = true;
  if (promoHeading) promoHeading.hidden = true;
  if (promoServices) promoServices.hidden = true;
  if (promoNotice) promoNotice.hidden = true;
  if (search) search.hidden = true;
  if (categories) categories.hidden = true;
  if (restaurantHeading) restaurantHeading.hidden = true;
  if (restaurantList) restaurantList.hidden = true;
  if (cartBar) cartBar.hidden = true; 

  if (ordersPanel) {
  ordersPanel.hidden = true;
}

  if (myOrdersButton) {
    myOrdersButton.hidden = !isCustomer;
  }

  // Restaurant interface.
  if (restaurantPanel) {
    restaurantPanel.hidden = !isRestaurant;
  }

  if (restaurantButton) {
    restaurantButton.hidden = !isRestaurant;
  }

 if (riderAssignmentPanel) {
  riderAssignmentPanel.hidden = !isAdmin;
}

  // Rider interface.
  if (riderPanel) {
    riderPanel.hidden = !isRider;
  }

  // Admin interface.
  if (adminPanel) {
    adminPanel.hidden = !isAdmin;
  }
};

// END ROLE-BASED DASHBOARD CONTROL

// START ADMIN DASHBOARD STATISTICS

async function loadAdminDashboardStats() {
  const ordersElement =
    document.getElementById("admin-total-orders");

  const salesElement =
    document.getElementById("admin-total-sales");

  const restaurantsElement =
    document.getElementById("admin-total-restaurants");

  const ridersElement =
    document.getElementById("admin-total-riders");

  const customersElement =
    document.getElementById("admin-total-customers");

  try {
    // Load real orders, excluding test orders.
    const { data: orders, error: ordersError } =
      await supabaseClient
        .from("orders")
        .select("id, total_amount, is_test_order")
        .eq("is_test_order", false);

    if (ordersError) throw ordersError;

    const totalOrders = (orders || []).length;

const totalSales = (orders || []).reduce(
  (sum, order) => sum + (Number(order.total_amount) || 0),
  0
);

    if (ordersElement) {
      ordersElement.textContent = totalOrders.toLocaleString();
    }

    if (salesElement) {
      salesElement.textContent =
        totalSales.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        }) + " ETB";
    }

    // Load restaurant count.
    const { count: restaurantCount, error: restaurantError } =
      await supabaseClient
        .from("restaurants")
        .select("id", {
          count: "exact",
          head: true
        });

    if (restaurantError) throw restaurantError;

    if (restaurantsElement) {
      restaurantsElement.textContent =
        (restaurantCount ?? 0).toLocaleString();
    }

    // Load rider and customer counts using the existing secure RPC.
    const { data: profileCounts, error: profileError } =
      await supabaseClient.rpc("get_admin_profile_counts");

    if (profileError) throw profileError;

    const counts = Array.isArray(profileCounts)
      ? profileCounts[0]
      : profileCounts;

    if (!counts) {
      throw new Error("Admin profile counts were not returned.");
    }

    if (ridersElement) {
      ridersElement.textContent =
        Number(counts.total_riders ?? 0).toLocaleString();
    }

    if (customersElement) {
      customersElement.textContent =
        Number(counts.total_customers ?? 0).toLocaleString();
    }

    console.log("Admin dashboard statistics loaded successfully.");

  } catch (error) {
    console.error("Admin statistics failed to load:", error);
  }
}

// END ADMIN DASHBOARD STATISTICS

// START ADMIN RESTAURANT APPLICATIONS

async function loadAdminRestaurantApplications() {
  const container = document.getElementById(
    "admin-restaurants-list"
  );

  if (!container) return;

  container.textContent = "Loading restaurants...";

  try {
    const { data: authData, error: authError } =
      await supabaseClient.auth.getUser();

    if (authError) throw authError;
    if (!authData.user) throw new Error("Please sign in.");

    const { data: profile, error: profileError } =
      await supabaseClient
        .from("profiles")
        .select("role")
        .eq("id", authData.user.id)
        .single();

    if (profileError) throw profileError;
    if (profile.role !== "admin") {
      throw new Error("Administrator access required.");
    }

    const { data: restaurants, error } =
      await supabaseClient
        .from("restaurants")
        .select(
          "id, name, description, address, phone, created_at, is_approved, is_open, application_status"
        )
        .order("created_at", { ascending: false });

    if (error) throw error;

    container.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent =
      "Restaurant Management (" + restaurants.length + ")";

    container.appendChild(heading);

    const refreshButton = document.createElement("button");
    refreshButton.textContent = "Refresh Restaurants";
    refreshButton.addEventListener(
      "click",
      loadAdminRestaurantApplications
    );

    container.appendChild(refreshButton);

    if (restaurants.length === 0) {
      const empty = document.createElement("p");
      empty.textContent = "No restaurants found.";
      container.appendChild(empty);
      return;
    }

    restaurants.forEach(function (restaurant) {
      const card = document.createElement("div");

      card.style.cssText =
        "background:#fff;padding:16px;margin:15px 0;" +
        "border-radius:12px;border:1px solid #ddd;";

      const name = document.createElement("h3");
      name.textContent = restaurant.name;

      const details = document.createElement("p");
      details.textContent =
        "Address: " + (restaurant.address || "Not provided") +
        " | Phone: " + (restaurant.phone || "Not provided");

      const status = document.createElement("p");

      function updateStatusText() {
        if (restaurant.application_status === "pending") {
          status.textContent = "Status: Pending application";
        } else if (
          restaurant.application_status === "suspended"
        ) {
          status.textContent = "Status: Suspended";
        } else if (restaurant.is_approved) {
          status.textContent =
            "Status: Approved | " +
            (restaurant.is_open ? "Open" : "Closed");
        } else {
          status.textContent =
            "Status: " +
            (restaurant.application_status || "Not approved");
        }
      }

      updateStatusText();

      card.appendChild(name);
      card.appendChild(details);
      card.appendChild(status);

      // Pending application controls
      if (restaurant.application_status === "pending") {
        ["approved", "rejected"].forEach(function (decision) {
          const button = document.createElement("button");
          button.textContent =
            decision === "approved" ? "Approve" : "Reject";

          button.style.marginRight = "8px";

          button.addEventListener("click", async function () {
            if (!confirm("Are you sure you want to " + decision +
              " this application?")) return;

            button.disabled = true;

            try {
              const { error } = await supabaseClient.rpc(
                "review_restaurant_application",
                {
                  p_restaurant_id: restaurant.id,
                  p_decision: decision
                }
              );

              if (error) throw error;

              alert("Application " + decision + " successfully.");

              await loadAdminRestaurantApplications();

              if (typeof loadAdminDashboardStats === "function") {
                await loadAdminDashboardStats();
              }
            } catch (error) {
              alert(error.message);
              button.disabled = false;
            }
          });

          card.appendChild(button);
        });
      }

      // Approved restaurant management
      if (
        restaurant.is_approved ||
        restaurant.application_status === "suspended"
      ) {
        // Open / Close
        if (restaurant.application_status !== "suspended") {
          const openButton = document.createElement("button");

          openButton.textContent =
            restaurant.is_open ? "Close Restaurant" : "Open Restaurant";

          openButton.style.marginRight = "8px";

          openButton.addEventListener("click", async function () {
            openButton.disabled = true;

            try {
              const { error } = await supabaseClient
                .from("restaurants")
                .update({
                  is_open: !restaurant.is_open
                })
                .eq("id", restaurant.id);

              if (error) throw error;

              await loadAdminRestaurantApplications();
            } catch (error) {
              alert(error.message);
              openButton.disabled = false;
            }
          });

          card.appendChild(openButton);
        }

        // Edit restaurant information
        const editButton = document.createElement("button");
        editButton.textContent = "Edit Details";
        editButton.style.marginRight = "8px";

        editButton.addEventListener("click", async function () {
          const newName = prompt(
            "Restaurant name:",
            restaurant.name || ""
          );
          if (newName === null) return;

          const newDescription = prompt(
            "Restaurant description:",
            restaurant.description || ""
          );
          if (newDescription === null) return;

          const newAddress = prompt(
            "Restaurant address:",
            restaurant.address || ""
          );
          if (newAddress === null) return;

          const newPhone = prompt(
            "Restaurant phone:",
            restaurant.phone || ""
          );
          if (newPhone === null) return;

          if (!newName.trim()) {
            alert("Restaurant name cannot be empty.");
            return;
          }

          editButton.disabled = true;

          try {
            const { error } = await supabaseClient
              .from("restaurants")
              .update({
                name: newName.trim(),
                description: newDescription.trim(),
                address: newAddress.trim(),
                phone: newPhone.trim()
              })
              .eq("id", restaurant.id);

            if (error) throw error;

            alert("Restaurant details updated.");
            await loadAdminRestaurantApplications();
          } catch (error) {
            alert(error.message);
            editButton.disabled = false;
          }
        });

        card.appendChild(editButton);

        // Suspend / Reactivate
        const suspensionButton = document.createElement("button");

        const isSuspended =
          restaurant.application_status === "suspended";

        suspensionButton.textContent =
          isSuspended ? "Reactivate" : "Suspend";

        suspensionButton.addEventListener(
          "click",
          async function () {
            const action = isSuspended
              ? "reactivate"
              : "suspend";

            if (!confirm(
              "Are you sure you want to " + action +
              " this restaurant?"
            )) return;

            suspensionButton.disabled = true;

            try {
              const { error } = await supabaseClient.rpc(
                "admin_manage_restaurant_status",
                {
                  p_restaurant_id: restaurant.id,
                  p_action: action
                }
              );

              if (error) throw error;

              alert("Restaurant " + action + "d successfully.");

              await loadAdminRestaurantApplications();
            } catch (error) {
              alert(error.message);
              suspensionButton.disabled = false;
            }
          }
        );

        card.appendChild(suspensionButton);
      }

      container.appendChild(card);
    });

  } catch (error) {
    console.error("Restaurant management error:", error);

    container.textContent =
      "Could not load restaurants: " + error.message;
  }
}

// END ADMIN RESTAURANT APPLICATIONS


// START ADMIN ORDER DETAILS MODAL

async function showAdminOrderDetails(orderId) {
  // Remove an older popup if one exists
  document.getElementById("admin-order-details-modal")?.remove();

  const overlay = document.createElement("div");
  overlay.id = "admin-order-details-modal";

  overlay.style.cssText = `
    position:fixed;
    inset:0;
    z-index:99999;
    background:rgba(10,20,35,0.75);
    display:flex;
    align-items:center;
    justify-content:center;
    padding:16px;
    overflow-y:auto;
  `;

  const panel = document.createElement("div");
  panel.style.cssText = `
    background:#fff;
    width:100%;
    max-width:650px;
    max-height:90vh;
    overflow-y:auto;
    border-radius:18px;
    padding:22px;
    color:#172033;
    box-shadow:0 20px 60px rgba(0,0,0,0.25);
  `;

  panel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <h2 style="margin:0;color:#172033;">Order Details</h2>
      <button id="admin-order-modal-close"
        style="border:0;background:#f1f3f5;border-radius:9px;
        padding:9px 13px;font-size:18px;cursor:pointer;">
        ×
      </button>
    </div>
    <div id="admin-order-details-content" style="margin-top:20px;">
      <p style="text-align:center;color:#777;">Loading order details...</p>
    </div>
  `;

  overlay.appendChild(panel);
  document.body.appendChild(overlay);

  const closeModal = () => overlay.remove();

  panel.querySelector("#admin-order-modal-close")
    .addEventListener("click", closeModal);

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeModal();
  });

  const content = panel.querySelector("#admin-order-details-content");

  try {
    const { data: order, error: orderError } = await supabaseClient
      .from("orders")
      .select(`
        id, customer_id, restaurant_id, delivery_address,
        food_total, delivery_fee, service_fee, total_amount,
        payment_status, order_status, created_at, delivered_at,
        customer_phone, recipient_type, recipient_name,
        recipient_phone, sender_name, sender_phone,
        sender_address, tip_amount, delivery_distance_km,
        restaurant_commission, restaurant_net_amount,
        rider_earning, platform_delivery_commission,
        is_test_order
      `)
      .eq("id", orderId)
      .single();

    if (orderError) throw orderError;

    const { data: items, error: itemsError } = await supabaseClient
      .from("order_items")
      .select("item_name, unit_price, quantity, line_total")
      .eq("order_id", orderId);

    if (itemsError) throw itemsError;

    const { data: customer } = await supabaseClient
      .from("profiles")
      .select("full_name")
      .eq("id", order.customer_id)
      .maybeSingle();

    const { data: restaurant } = await supabaseClient
      .from("restaurants")
      .select("name")
      .eq("id", order.restaurant_id)
      .maybeSingle();

    content.innerHTML = "";

    const money = value =>
      `${(Number(value) || 0).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })} ETB`;

    const addSection = (heading) => {
      const title = document.createElement("h3");
      title.textContent = heading;
      title.style.cssText =
        "margin:22px 0 10px;color:#172033;font-size:16px;";
      content.appendChild(title);
    };

    const addInfo = (label, value) => {
      const line = document.createElement("div");
      line.style.cssText =
        "display:flex;justify-content:space-between;gap:12px;" +
        "padding:9px 0;border-bottom:1px solid #eee;";

      const left = document.createElement("span");
      left.textContent = label;
      left.style.color = "#687386";

      const right = document.createElement("strong");
      right.textContent =
        value === null || value === undefined || value === ""
          ? "—"
          : String(value);
      right.style.textAlign = "right";

      line.append(left, right);
      content.appendChild(line);
    };

    addSection("Order Information");
    addInfo("Order ID", order.id);
    addInfo("Order status", order.order_status);
    addInfo("Payment status", order.payment_status);
    addInfo("Order date", new Date(order.created_at).toLocaleString());
    addInfo("Delivered date",
      order.delivered_at
        ? new Date(order.delivered_at).toLocaleString()
        : "Not delivered");

    addSection("Customer & Restaurant");
    addInfo("Customer", customer?.full_name || "Customer");
    addInfo("Customer phone", order.customer_phone);
    addInfo("Restaurant", restaurant?.name || "Restaurant");

    addSection("Delivery Information");
    addInfo("Delivery address", order.delivery_address);
    addInfo("Recipient type", order.recipient_type);
    addInfo("Recipient name", order.recipient_name);
    addInfo("Recipient phone", order.recipient_phone);
    addInfo("Sender name", order.sender_name);
    addInfo("Sender phone", order.sender_phone);
    addInfo("Delivery distance",
      order.delivery_distance_km
        ? `${order.delivery_distance_km} km`
        : "—");

    addSection("Food Items");

    if (items?.length) {
      items.forEach(item => {
        const line = document.createElement("div");
        line.style.cssText =
          "padding:12px 0;border-bottom:1px solid #eee;";

        const name = document.createElement("strong");
        name.textContent = item.item_name;

        const details = document.createElement("div");
        details.style.cssText =
          "display:flex;justify-content:space-between;" +
          "gap:10px;margin-top:5px;color:#687386;font-size:13px;";

        const quantity = document.createElement("span");
        quantity.textContent =
          `${item.quantity} × ${money(item.unit_price)}`;

        const subtotal = document.createElement("strong");
        subtotal.textContent = money(item.line_total);

        details.append(quantity, subtotal);
        line.append(name, details);
        content.appendChild(line);
      });
    } else {
      addInfo("Items", "No food items found");
    }

    addSection("Payment Breakdown");
    addInfo("Food total", money(order.food_total));
    addInfo("Delivery fee", money(order.delivery_fee));
    addInfo("Service fee", money(order.service_fee));
    addInfo("Tip", money(order.tip_amount));
    addInfo("Final total", money(order.total_amount));

    if (order.is_test_order) {
      addInfo("Order type", "Test order");
    }

    addSection("Admin Financial Information");
    addInfo("Restaurant commission", money(order.restaurant_commission));
    addInfo("Restaurant net amount", money(order.restaurant_net_amount));
    addInfo("Rider earning", money(order.rider_earning));
    addInfo("Platform delivery commission",
      money(order.platform_delivery_commission));

  } catch (error) {
    console.error("Order details failed:", error);

    content.textContent =
      "Unable to load order details. Please try again.";
  }
}

// END ADMIN ORDER DETAILS MODAL


// START ADMIN ORDERS MANAGEMENT

async function loadAdminOrders() {
  const tableBody = document.getElementById("admin-orders-table-body");
  const message = document.getElementById("admin-orders-message");
  const searchInput = document.getElementById("admin-order-search");

  if (!tableBody) return;

  if (message) {
    message.textContent = "Loading orders...";
  }

  tableBody.innerHTML = `
    <tr>
      <td colspan="6" style="padding:18px;text-align:center;">
        Loading orders...
      </td>
    </tr>
  `;

  try {
    const { data: orders, error } = await supabaseClient
      .from("orders")
      .select(`
        id,
        customer_id,
        restaurant_id,
        total_amount,
        order_status,
        created_at,
        is_test_order
      `)
      .order("created_at", { ascending: false });

    if (error) throw error;

    const realOrders = orders || [];

    const customerIds = [
      ...new Set(
        realOrders
          .map(order => order.customer_id)
          .filter(Boolean)
      )
    ];

    const restaurantIds = [
      ...new Set(
        realOrders
          .map(order => order.restaurant_id)
          .filter(Boolean)
      )
    ];

    let customerNames = {};
    let restaurantNames = {};

    if (customerIds.length > 0) {
      const { data: customers, error: customerError } =
        await supabaseClient
          .from("profiles")
          .select("id, full_name")
          .in("id", customerIds);

      if (customerError) {
        console.error("Customer names could not be loaded:", customerError);
      } else {
        (customers || []).forEach(customer => {
          customerNames[customer.id] =
            customer.full_name || "Customer";
        });
      }
    }

    if (restaurantIds.length > 0) {
      const { data: restaurants, error: restaurantError } =
        await supabaseClient
          .from("restaurants")
          .select("id, name")
          .in("id", restaurantIds);

      if (restaurantError) {
        console.error("Restaurant names could not be loaded:", restaurantError);
      } else {
        (restaurants || []).forEach(restaurant => {
          restaurantNames[restaurant.id] =
            restaurant.name || "Restaurant";
        });
      }
    }

    function escapeOrderText(value) {
      return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[character]);
    }

    function shortOrderId(id) {
      return String(id || "").slice(0, 8).toUpperCase();
    }

    function formatOrderDate(date) {
      if (!date) return "—";

      const parsedDate = new Date(date);

      if (Number.isNaN(parsedDate.getTime())) return "—";

      return parsedDate.toLocaleString();
    }

    function renderOrders() {
      const searchTerm =
        (searchInput?.value || "").trim().toLowerCase();

      const filteredOrders = realOrders.filter(order => {
        const id = shortOrderId(order.id).toLowerCase();
        const status = String(order.order_status || "pending").toLowerCase();
        const customer = String(
          customerNames[order.customer_id] || "Customer"
        ).toLowerCase();
        const restaurant = String(
          restaurantNames[order.restaurant_id] || "Restaurant"
        ).toLowerCase();

        return (
          id.includes(searchTerm) ||
          status.includes(searchTerm) ||
          customer.includes(searchTerm) ||
          restaurant.includes(searchTerm)
        );
      });

      if (filteredOrders.length === 0) {
        tableBody.innerHTML = `
          <tr>
            <td colspan="6" style="padding:18px;text-align:center;">
              No matching orders found.
            </td>
          </tr>
        `;

        if (message) {
          message.textContent =
            `Showing 0 of ${realOrders.length} orders.`;
        }

        return;
      }

      tableBody.innerHTML = filteredOrders.map(order => {
        const status = String(order.order_status || "pending");
        const safeStatus = escapeOrderText(status);
        const statusColor =
          status.toLowerCase() === "delivered" ? "#15803d" :
          status.toLowerCase() === "cancelled" ? "#b91c1c" :
          "#9a5700";

        return `
          <tr data-order-id="${order.id}" style="cursor:pointer;">
            <td style="padding:12px;border-bottom:1px solid #eee;">
              #${escapeOrderText(shortOrderId(order.id))}
            </td>
            <td style="padding:12px;border-bottom:1px solid #eee;">
              ${escapeOrderText(customerNames[order.customer_id] || "Customer")}
            </td>
            <td style="padding:12px;border-bottom:1px solid #eee;">
              ${escapeOrderText(restaurantNames[order.restaurant_id] || "Restaurant")}
            </td>
            <td style="padding:12px;border-bottom:1px solid #eee;white-space:nowrap;">
              ${(Number(order.total_amount) || 0).toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
              })} ETB
            </td>
            <td style="padding:12px;border-bottom:1px solid #eee;">
              <span style="
                display:inline-block;
                padding:5px 9px;
                border-radius:20px;
                background:#fff3e8;
                color:${statusColor};
                font-size:12px;
                font-weight:600;
              ">${safeStatus}</span>
            </td>
            <td style="padding:12px;border-bottom:1px solid #eee;white-space:nowrap;">
              ${escapeOrderText(formatOrderDate(order.created_at))}
            </td>
          </tr>
        `;
      }).join("");

      if (message) {
        message.textContent =
          `Showing ${filteredOrders.length} of ${realOrders.length} orders.`;
      }
    }

    if (searchInput && !searchInput.dataset.ordersSearchAttached) {
      searchInput.addEventListener("input", renderOrders);
      searchInput.dataset.ordersSearchAttached = "true";
    }

    renderOrders();

 
    // Allow admin to open an order by tapping its row
    if (!tableBody.dataset.orderClickAttached) {
      tableBody.addEventListener("click", (event) => {
        const row = event.target.closest("tr[data-order-id]");
        if (!row) return;

        const orderId = row.dataset.orderId;
        showAdminOrderDetails(orderId);
         
      });

      tableBody.dataset.orderClickAttached = "true";
    }
    

  } catch (error) {
    console.error("Admin orders failed to load:", error);

    tableBody.innerHTML = `
      <tr>
        <td colspan="6" style="padding:18px;text-align:center;color:#b91c1c;">
          Unable to load orders. Please try refreshing.
        </td>
      </tr>
    `;

    if (message) {
      message.textContent =
        "Order loading error: " + (error?.message || "Unknown error");
    }
  }
}

// END ADMIN ORDERS MANAGEMENT

// START ADMIN PRICING SETTINGS

async function loadAdminPricingSettings() {
  try {
    const { data, error } = await supabaseClient.rpc(
  "get_admin_platform_pricing"
);

    if (error) throw error;

    if (!data || data.restaurant_commission_rate == null) {
    throw new Error("Pricing settings returned no valid data.");
    }

    document.getElementById("admin-restaurant-commission").value =
      data.restaurant_commission_rate;

    document.getElementById("admin-service-fee").value =
      data.service_fee_rate;

    document.getElementById("admin-rider-commission").value =
      data.rider_commission_rate;

    document.getElementById("admin-base-delivery-fee").value =
      data.base_delivery_fee;

    document.getElementById("admin-base-delivery-distance").value =
      data.base_delivery_distance_km;

    document.getElementById("admin-extra-delivery-fee").value =
      data.extra_delivery_fee;

    [
  "admin-restaurant-commission",
  "admin-service-fee",
  "admin-rider-commission",
  "admin-base-delivery-fee",
  "admin-base-delivery-distance",
  "admin-extra-delivery-fee"
].forEach(id => {
  document.getElementById(id).disabled = false;
});

const saveButton = document.getElementById("save-pricing-settings");
saveButton.disabled = false;
saveButton.style.opacity = "1";

    updateAdminTotalAppFee();

  } catch (error) {
    console.error("Pricing settings failed to load:", error);
  }
}

function updateAdminTotalAppFee() {
  const restaurantRate = Number(
    document.getElementById("admin-restaurant-commission").value
  );

  const serviceRate = Number(
    document.getElementById("admin-service-fee").value
  );

  document.getElementById("admin-total-app-fee").textContent =
    (restaurantRate + serviceRate).toFixed(2) + "%";
}

async function saveAdminPricingSettings() {
  const message = document.getElementById("pricing-save-message");
  const button = document.getElementById("save-pricing-settings");

  const restaurantRate = Number(
    document.getElementById("admin-restaurant-commission").value
  );

  const serviceRate = Number(
    document.getElementById("admin-service-fee").value
  );

  const riderRate = Number(
    document.getElementById("admin-rider-commission").value
  );

  const baseFee = Number(
    document.getElementById("admin-base-delivery-fee").value
  );

  const baseDistance = Number(
    document.getElementById("admin-base-delivery-distance").value
  );

  const extraFee = Number(
    document.getElementById("admin-extra-delivery-fee").value
  );

  const values = [
    restaurantRate,
    serviceRate,
    riderRate,
    baseFee,
    baseDistance,
    extraFee
  ];

  if (
    values.some(value => !Number.isFinite(value)) ||
    [restaurantRate, serviceRate, riderRate].some(
      value => value < 0 || value > 100
    ) ||
    baseFee < 0 ||
    baseDistance <= 0 ||
    extraFee < 0
  ) {
    message.textContent = "Please enter valid pricing values.";
    message.style.color = "#b91c1c";
    return;
  }

  button.disabled = true;
  button.textContent = "Saving...";

  try {
    const { data, error } = await supabaseClient.rpc(
      "update_platform_pricing",
      {
        p_restaurant_commission_rate: restaurantRate,
        p_service_fee_rate: serviceRate,
        p_rider_commission_rate: riderRate,
        p_base_delivery_fee: baseFee,
        p_base_delivery_distance_km: baseDistance,
        p_extra_delivery_fee: extraFee
      }
    );

    if (error) throw error;

    message.textContent =
      data?.message || "Pricing changes saved successfully.";

    message.style.color = "#15803d";

    updateAdminTotalAppFee();

  } catch (error) {
    console.error("Pricing save failed:", error);

    message.textContent =
      error.message || "Unable to save pricing settings.";

    message.style.color = "#b91c1c";

  } finally {
    button.disabled = false;
    button.textContent = "💾 Save Pricing Changes";
  }
}

// Connect pricing controls
(function setupAdminPricingControls() {
  const restaurantInput =
    document.getElementById("admin-restaurant-commission");

  const serviceInput =
    document.getElementById("admin-service-fee");

  const saveButton =
    document.getElementById("save-pricing-settings");

  if (!restaurantInput || !serviceInput || !saveButton) {
    console.error("Admin pricing controls not found.");
    return;
  }

  if (saveButton.dataset.pricingAttached === "true") return;

  restaurantInput.addEventListener("input", updateAdminTotalAppFee);
  serviceInput.addEventListener("input", updateAdminTotalAppFee);
  saveButton.addEventListener("click", saveAdminPricingSettings);

  saveButton.dataset.pricingAttached = "true";

  updateAdminTotalAppFee();
})();

// END ADMIN PRICING SETTINGS

// KEEP DASHBOARDS SEPARATED

// KEEP DASHBOARDS SEPARATED
(function enforceDashboardSeparation() {
  let lastUserId = null;
  let lastRole = null;
  let refreshInProgress = false;

  async function refreshRoleScreens() {
    if (refreshInProgress) return;
    refreshInProgress = true;

    try {
      const { data, error } =
        await supabaseClient.auth.getSession();

      if (error) throw error;

      const user = data?.session?.user;

      if (!user) {
        lastUserId = null;
        lastRole = null;
        await window.applyRoleVisibility(null);
        return;
      }

      const { data: profile, error: profileError } =
        await supabaseClient
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .maybeSingle();

      if (profileError || !profile?.role) {
        await window.applyRoleVisibility(user);
        return;
      }

      const role = String(profile.role).toLowerCase().trim();

      const isNewUserOrRole =
        user.id !== lastUserId || role !== lastRole;

      if (isNewUserOrRole) {
        lastUserId = user.id;
        lastRole = role;

        await window.applyRoleVisibility(user, role);

        if (role === "admin") {
          await loadAdminDashboardStats();
          await loadAdminRestaurantApplications();
          await loadAdminOrders();
        }
      }

      // Always reload saved pricing for an authenticated admin.
      if (role === "admin") {
        await loadAdminPricingSettings();
      }

    } catch (error) {
      console.error("Dashboard refresh failed:", error);
    } finally {
      refreshInProgress = false;
    }
  }

  if (window.supabaseClient) {
    window.supabaseClient.auth.onAuthStateChange(() => {
      window.setTimeout(refreshRoleScreens, 0);
    });
  }

  refreshRoleScreens();
})();


// ADMIN ADD RIDER FORM
document.addEventListener("DOMContentLoaded", () => {
  const addRiderButton = document.getElementById("admin-add-rider-button");
  const addRiderForm = document.getElementById("admin-add-rider-form");
  const cancelRiderButton = document.getElementById("admin-cancel-rider-button");
  const saveRiderButton = document.getElementById("admin-save-rider-button");

  const nameInput = document.getElementById("new-rider-name");
  const phoneInput = document.getElementById("new-rider-phone");
  const passwordInput = document.getElementById("new-rider-password");
  const message = document.getElementById("admin-add-rider-message");

  if (!addRiderForm) {
    console.error("Rider registration form not found.");
    return;
  }

  if (addRiderButton) {
    addRiderButton.addEventListener("click", () => {
      addRiderForm.style.display = "block";
      message.textContent = "";
    });
  }

  if (cancelRiderButton) {
    cancelRiderButton.addEventListener("click", () => {
      addRiderForm.style.display = "none";
      message.textContent = "";
    });
  }

  if (saveRiderButton) {
    saveRiderButton.addEventListener("click", async () => {
      const full_name = nameInput.value.trim();
      const phone = phoneInput.value.trim();
      const password = passwordInput.value;

      message.style.color = "#b45309";
      message.textContent = "";

      if (!full_name || !phone || !password) {
        message.textContent = "Please complete all fields.";
        return;
      }

      if (password.length < 8) {
        message.textContent = "Password must contain at least 8 characters.";
        return;
      }

      if (typeof supabaseClient === "undefined") {
        message.textContent = "Application connection is unavailable.";
        return;
      }

      saveRiderButton.disabled = true;
      saveRiderButton.textContent = "Registering...";

      try {
        const { data, error } = await supabaseClient.functions.invoke(
          "admin-create-rider",
          {
            body: {
              full_name,
              phone,
              password
            }
          }
        );

        if (error) {
          let details = error.message || "Registration failed.";

          if (error.context && typeof error.context.json === "function") {
            try {
              const response = await error.context.json();
              if (response.error) details = response.error;
              else if (response.message) details = response.message;
            } catch (_) {}
          }

          throw new Error(details);
        }

        if (!data || !data.success) {
          throw new Error(data?.error || "Rider registration failed.");
        }

        message.style.color = "green";
        message.textContent =
          "Rider registered successfully: " +
          (data.rider?.full_name || full_name);

        nameInput.value = "";
        phoneInput.value = "";
        passwordInput.value = "";

      } catch (error) {
        console.error("Rider registration error:", error);

        message.style.color = "red";
        message.textContent =
          error.message || "Could not register rider. Please try again.";

      } finally {
        saveRiderButton.disabled = false;
        saveRiderButton.textContent = "Register Rider";
      }
    });
  }
});
// END ADMIN ADD RIDER FORM

// CUSTOMER ACCOUNT: LOAD AND SAVE PROFILE
(() => {
  if (window.mfoCustomerAccountInitialized) return;
  window.mfoCustomerAccountInitialized = true;

  const form = document.getElementById("mfo-customer-profile-form");
  if (!form) return;

  const nameInput = document.getElementById("mfo-profile-name");
  const phoneInput = document.getElementById("mfo-profile-phone");
  const addressInput = document.getElementById("mfo-profile-address");
  const emailInput = document.getElementById("mfo-profile-email");
  const saveButton = document.getElementById("mfo-profile-save");
  const message = document.getElementById("mfo-profile-message");

  async function loadCustomerProfile() {
    message.textContent = "Loading profile...";

    const { data: authData, error: authError } =
      await supabaseClient.auth.getUser();

    if (authError || !authData.user) {
      message.textContent = "Please sign in to view your profile.";
      return;
    }

    const user = authData.user;
    emailInput.value = user.email || "";

    const { data, error } = await supabaseClient
      .from("profiles")
      .select("full_name, phone, address")
      .eq("id", user.id)
      .maybeSingle();

    if (error) {
      message.textContent = "Could not load your profile.";
      console.error("Profile loading error:", error);
      return;
    }

    nameInput.value = data?.full_name || "";
    phoneInput.value = data?.phone || "";
    addressInput.value = data?.address || "";

    message.textContent = "";
  }

  window.addEventListener("mfo-customer-account-open", loadCustomerProfile);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    saveButton.disabled = true;
    message.textContent = "Saving...";

    const { data: authData, error: authError } =
      await supabaseClient.auth.getUser();

    if (authError || !authData.user) {
      message.textContent = "Please sign in before saving.";
      saveButton.disabled = false;
      return;
    }

    const { error } = await supabaseClient
      .from("profiles")
      .update({
        full_name: nameInput.value.trim(),
        phone: phoneInput.value.trim(),
        address: addressInput.value.trim()
      })
      .eq("id", authData.user.id);

    if (error) {
  message.textContent = "Save failed: " + error.message;
  console.error("Profile saving error:", error);
}
    else {
      message.textContent = "Profile saved successfully.";
    }

    saveButton.disabled = false;
  });
})();

// START APP
try {
  loadRestaurants();
} catch (error) {
  console.error("START APP ERROR:", error);
}


// MAS DELIVERY SIGN OUT
window.masSignOut = async function () {
  const button = document.getElementById("sign-out-button");

  try {
    if (button) button.disabled = true;

    const { error } = await window.supabaseClient.auth.signOut();

    if (error) throw error;

    alert("Signed out successfully.");
    window.location.reload();

  } catch (error) {
    console.error("Sign-out failed:", error);
    alert("Sign-out failed: " + error.message);

    if (button) button.disabled = false;
  }
};
