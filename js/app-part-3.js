/* =====================================================================
   app-part-3.js — GRAPHICS, RIDERS, ADMIN & START: premium graphics,
   rider dashboard, rider assignment, test payment, role visibility,
   admin dashboard/orders, dashboard separation, app start.
   Must load THIRD (last).
   ===================================================================== */

 // ===== MEKELLE FOOD ORDER: PREMIUM GRAPHICS =====
(function premiumGraphicsUpgrade() {
if (document.getElementById("mfo-premium-graphics")) return;

const style = document.createElement("style");
style.id = "mfo-premium-graphics";

style.textContent = `
:root {
--mfo-orange: #e85d04;
--mfo-orange-light: #fff0e5;
--mfo-ink: #241b16;
--mfo-muted: #756b64;
--mfo-line: #f0e6df;
--mfo-surface: #ffffff;
}

body {
  background: #fffaf6;
  color: var(--mfo-ink);
}

header {
  position: relative;
  padding: 28px 20px 30px;
  background: linear-gradient(135deg, #c74700, #e85d04 58%, #ff9848);
  border-radius: 0 0 28px 28px;
  box-shadow: 0 8px 28px #b744001b;
}

header h1 {
  max-width: 650px;
  font-size: clamp(25px, 5vw, 34px);
  line-height: 1.2;
  letter-spacing: -0.8px;
}

header p {
  margin-top: 8px;
  line-height: 1.6;
  color: #fff8f2;
}

.container {
  max-width: 1000px;
  padding: 22px 16px;
}

.mfo-hero {
  padding: 28px 22px;
  border: 1px solid #ffe1ca;
  background: linear-gradient(120deg, #fff0e3, #fff9f2);
}

.mfo-hero h2 {
  max-width: 440px;
  color: #42210e;
}

.mfo-hero-icon {
  filter: drop-shadow(0 7px 7px #9d4b2020);
}

.mfo-section-title,
main.container > h2 {
  color: #302119;
  letter-spacing: -0.35px;
}

#search {
  min-height: 52px;
  outline: none;
  transition: border-color .2s, box-shadow .2s;
}

#search:focus {
  border-color: var(--mfo-orange);
  box-shadow: 0 0 0 4px #e85d041c;
}

.mfo-services {
  gap: 12px;
}

.mfo-service {
  min-height: 125px;
  border-color: var(--mfo-line);
  box-shadow: 0 3px 12px #41200c06;
}

.restaurant {
  border: 1px solid var(--mfo-line);
  border-radius: 20px;
  box-shadow: 0 5px 20px #45210d0a;
  transition: transform .18s ease, box-shadow .18s ease;
}

.restaurant-info {
  padding: 19px;
}

.restaurant-info h3 {
  font-size: 20px;
  line-height: 1.35;
  letter-spacing: -.3px;
}

.restaurant-info p {
  color: var(--mfo-muted);
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.restaurant-info button {
  width: 100%;
  margin-top: 12px;
  min-height: 46px;
}

.restaurant-info button:focus-visible,
button:focus-visible {
  outline: 3px solid #ffb77f;
  outline-offset: 3px;
}

.badge {
  padding: 7px 11px;
  font-weight: 700;
}

.categories {
  padding-top: 5px;
  padding-bottom: 14px;
  scrollbar-width: thin;
}

.category {
  min-height: 42px;
  border-color: var(--mfo-line);
}

.cart-bar {
  position: sticky;
  bottom: 10px;
  border: 1px solid #ffffff20;
  background: #251b16;
  box-shadow: 0 10px 30px #00000024;
}

.cart-bar button {
  min-height: 44px;
  white-space: nowrap;
}

.cart-panel {
  background: #fffaf6;
}

.cart-item,
.cart-total {
  border: 1px solid var(--mfo-line);
  box-shadow: 0 4px 16px #40200b07;
}

.cart-checkout {
  min-height: 46px;
}

#my-orders-panel,
#restaurant-dashboard-panel,
#mfo-rider-dashboard,
#mfo-rider-assignment {
  border-radius: 20px;
}

footer {
  margin-top: 36px;
  padding: 30px 18px;
  border-top: 1px solid var(--mfo-line);
  background: #fff5ed;
  line-height: 1.8;
}

@media (hover: hover) and (pointer: fine) {
  .restaurant:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 28px #45210d12;
  }

  .mfo-service:hover {
    box-shadow: 0 8px 20px #45210d10;
  }
}

@media (min-width: 700px) {
  main.container {
    padding-top: 30px;
  }

  #restaurants {
    align-items: start;
  }
}

@media (max-width: 380px) {
  header {
    padding: 22px 15px 25px;
  }

  .mfo-hero {
    padding: 22px 16px;
  }

  .mfo-service {
    padding: 14px 11px;
  }

  .cart-bar {
    padding: 12px;
    gap: 8px;
  }

  .cart-bar button {
    padding: 10px;
  }
}

`;

document.head.appendChild(style);
})(); 

// =====================================================
// MEKELLE FOOD ORDER — RIDER DASHBOARD
// =====================================================

(function setupMekelleRiderDashboard() {
  if (document.getElementById("mfo-rider-dashboard")) return;

  const style = document.createElement("style");

  style.textContent = `
    #mfo-rider-dashboard {
      margin: 20px auto;
      max-width: 850px;
      padding: 18px;
      background: #fff;
      border: 1px solid #eee;
      border-radius: 16px;
      color: #222;
    }

    #mfo-rider-dashboard button {
      background: #e85d04;
      color: white;
      border: none;
      padding: 11px 15px;
      margin: 5px 5px 5px 0;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
    }

    #mfo-rider-dashboard button:disabled {
      opacity: .5;
      cursor: not-allowed;
    }

    #mfo-rider-dashboard .mfo-rider-order {
      border: 1px solid #eee;
      padding: 14px;
      margin: 12px 0;
      border-radius: 12px;
      overflow-wrap: anywhere;
    }

    #mfo-rider-dashboard .mfo-muted {
      color: #666;
      font-size: 14px;
    }

    #mfo-rider-dashboard [aria-live] {
      overflow-wrap: anywhere;
    }
  `;

  document.head.appendChild(style);

  const panel = document.createElement("section");
  panel.id = "mfo-rider-dashboard";

  panel.innerHTML = `
    <h2>🚴 Delivery Worker Dashboard</h2>
    <p class="mfo-muted">
      Manage assigned deliveries and update their progress.
    </p>

    <button type="button" id="mfo-rider-refresh">
      Refresh Deliveries
    </button>

    <button type="button" id="mfo-rider-location">
      Share My GPS Location
    </button>

    <p id="mfo-rider-message" aria-live="polite">
      Sign in to view your deliveries.
    </p>

    <div id="mfo-rider-orders"></div>

<div id="mfo-rider-history" hidden></div>
  `;

    const footer = document.querySelector("footer");

  if (footer) {
    document.body.insertBefore(panel, footer);
  } else {
    document.body.appendChild(panel);
  }
  const ordersContainer = document.getElementById("mfo-rider-orders");
  const historyContainer = document.getElementById("mfo-rider-history"); 
  const refreshButton = document.getElementById("mfo-rider-refresh");
  const locationButton = document.getElementById("mfo-rider-location");
  const message = document.getElementById("mfo-rider-message");

  function say(text) {
    message.textContent = text;
  }

  function addText(parent, tag, text, className) {
    const element = document.createElement(tag);
    element.textContent = text;

    if (className) element.className = className;

    parent.appendChild(element);
    return element;
  }

  async function getUser() {
    if (!window.supabaseClient) {
      throw new Error("The Supabase connection is not available.");
    }

    const { data, error } =
      await window.supabaseClient.auth.getUser();

    if (error) throw error;

    if (!data.user) {
      throw new Error("Please sign in before opening the rider dashboard.");
    }

    return data.user;
  }

  let deliveriesLoadVersion = 0;
  async function loadDeliveries() {
  const loadVersion = ++deliveriesLoadVersion;

  ordersContainer.replaceChildren();

    try {
      const user = await getUser();

      say("Loading your assigned deliveries...");

      const { data, error } = await window.supabaseClient
        .from("delivery_assignments")
        .select(`
          id,
          order_id,
          worker_id,
          status,
          created_at,
          orders (
            id,
            delivery_address,
            food_total,
            delivery_fee,
            total_amount,
            payment_status,
            order_status,
            restaurants (
              name,
              address,
              phone
            )
          )
        `)
        .eq("worker_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;

      if (loadVersion !== deliveriesLoadVersion) return;

            const assignments = (data || []).filter(
        assignment => assignment.status !== "delivered"
      );

      if (!assignments.length) {
        say("No active deliveries right now. Check History for completed deliveries.");
        return;
      }

      say("Your active deliveries: " + assignments.length);

      assignments.forEach(function (assignment) {
        const order = assignment.orders;

        if (!order) return;

        const card = document.createElement("article");
        card.className = "mfo-rider-order";

        addText(card, "h3", "Order #" + order.id.slice(0, 8));

        addText(
          card,
          "p",
          "Delivery status: " + assignment.status
        );

        addText(
          card,
          "p",
          "Payment: " + order.payment_status
        );

        addText(
          card,
          "p",
          "Order status: " + order.order_status
        );

        addText(
          card,
          "p",
          "Restaurant: " +
            (order.restaurants?.name || "Restaurant")
        );

        addText(
          card,
          "p",
          "Pickup address: " +
            (order.restaurants?.address || "Not provided")
        );

        addText(
          card,
          "p",
          "Delivery address: " +
            (order.delivery_address || "Not provided")
        );

        addText(
          card,
          "p",
          "Order total: " +
            Number(order.total_amount || 0).toLocaleString() +
            " ETB"
        );

        const action = document.createElement("button");
        action.type = "button";

        if (order.payment_status !== "paid") {
          action.textContent = "Waiting for payment";
          action.disabled = true;
        } else if (
          assignment.status === "assigned" &&
          order.order_status === "ready"
        ) {
          action.textContent = "Accept Delivery";
          action.dataset.nextStatus = "accepted";
        } else if (
          assignment.status === "accepted" &&
          order.order_status === "ready"
        ) {
          action.textContent = "Confirm Pickup";
          action.dataset.nextStatus = "picked_up";
        } else if (
          assignment.status === "picked_up" &&
          order.order_status === "picked_up"
        ) {
          action.textContent = "Mark Delivered";
          action.dataset.nextStatus = "delivered";
        } else if (assignment.status === "delivered") {
          action.textContent = "Delivery Completed";
          action.disabled = true;
        } else {
          action.textContent = "Waiting for Restaurant";
          action.disabled = true;
        }

        if (action.dataset.nextStatus) {
          action.addEventListener("click", async function () {
            action.disabled = true;
            say("Updating delivery status...");

            try {
              const { error } = await window.supabaseClient.rpc(
                "update_delivery_status",
                {
                  p_order_id: assignment.order_id,
                  p_new_status: action.dataset.nextStatus
                }
              );

              if (error) throw error;

              say("Delivery status updated successfully.");
              await loadDeliveries();
            } catch (error) {
              say("Could not update delivery: " + error.message);
              action.disabled = false;
            }
          });
        }

        card.appendChild(action);
        ordersContainer.appendChild(card);
      });
    } catch (error) {
      say(error.message || "Could not load deliveries.");
    }
  }

  let riderGpsRefreshTimer = null;

async function shareLocation() {
  if (!navigator.geolocation) {
    say("GPS location is not supported by this browser.");
    return;
  }

  locationButton.disabled = true;

  navigator.geolocation.getCurrentPosition(
    async function (position) {
      try {
        const user = await getUser();

        const { error } = await window.supabaseClient
          .from("rider_locations")
          .upsert(
            {
              worker_id: user.id,
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              updated_at: new Date().toISOString()
            },
            { onConflict: "worker_id" }
          );

        if (error) throw error;

        say("GPS location updated successfully.");
      } catch (error) {
        say("Could not save GPS location: " + error.message);
      } finally {
        locationButton.disabled = false;
      }
    },
    function (error) {
      say(
        error.code === 1
          ? "Location permission was denied. Allow location access."
          : "Could not get your location. Check GPS and try again."
      );

      locationButton.disabled = false;
    },
    {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 10000
    }
  );
}

function startRiderGpsRefresh() {
  if (riderGpsRefreshTimer) return;

  shareLocation();

  riderGpsRefreshTimer = window.setInterval(function () {
    shareLocation();
  }, 30000);
}

function stopRiderGpsRefresh() {
  if (riderGpsRefreshTimer) {
    window.clearInterval(riderGpsRefreshTimer);
    riderGpsRefreshTimer = null;
  }
}

async function loadDeliveryHistory() {
  historyContainer.replaceChildren();

  try {
    const user = await getUser();
    say("Loading your completed deliveries...");

    const { data, error } = await window.supabaseClient
      .from("delivery_assignments")
      .select(`
        id,
        order_id,
        worker_id,
        status,
        delivered_at,
        orders (
          id,
          delivery_fee,
          restaurants (
            name
          )
        )
      `)
      .eq("worker_id", user.id)
      .eq("status", "delivered")
      .not("delivered_at", "is", null)
      .order("delivered_at", { ascending: false });

    if (error) throw error;

    const history = data || [];

    if (!history.length) {
      say("No completed deliveries yet.");
      const emptyMessage = document.createElement("p");
      emptyMessage.textContent =
        "Your completed deliveries will appear here.";
      historyContainer.appendChild(emptyMessage);
      return;
    }

    const dateGroups = new Map();

    history.forEach(function (assignment) {
      const completedDate = new Date(assignment.delivered_at);

      if (Number.isNaN(completedDate.getTime())) return;

      const dateKey = [
        completedDate.getFullYear(),
        String(completedDate.getMonth() + 1).padStart(2, "0"),
        String(completedDate.getDate()).padStart(2, "0")
      ].join("-");

      if (!dateGroups.has(dateKey)) {
        const section = document.createElement("section");
        section.className = "mfo-rider-history-day";

        const heading = document.createElement("h3");
        heading.textContent = completedDate.toLocaleDateString(
          undefined,
          {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
          }
        );

        const list = document.createElement("div");
        list.className = "mfo-rider-history-list";

        section.appendChild(heading);
        section.appendChild(list);
        historyContainer.appendChild(section);

        dateGroups.set(dateKey, list);
      }

      const order = assignment.orders || {};
      const card = document.createElement("article");
      card.className = "mfo-rider-history-card";

      const orderTitle = document.createElement("h4");
      const orderReference = String(
        assignment.order_id || order.id || ""
      ).slice(-8);

      orderTitle.textContent =
        "Order #" + (orderReference || "Unknown");

      const restaurant = document.createElement("p");
      restaurant.textContent =
        "Restaurant: " +
        (order.restaurants?.name || "Restaurant");

      const fee = document.createElement("p");
      fee.textContent =
        "Delivery fee: " +
        Number(order.delivery_fee || 0).toLocaleString() +
        " ETB";

      const time = document.createElement("p");
      time.textContent =
        "Completed: " +
        completedDate.toLocaleTimeString(undefined, {
          hour: "numeric",
          minute: "2-digit"
        });

      const status = document.createElement("p");
      status.textContent = "Status: Completed";

      card.appendChild(orderTitle);
      card.appendChild(restaurant);
      card.appendChild(fee);
      card.appendChild(time);
      card.appendChild(status);

      dateGroups.get(dateKey).appendChild(card);
    });

    say("Completed deliveries: " + history.length);

  } catch (error) {
    say(
      "Could not load delivery history: " +
      (error.message || "Unknown error")
    );
  }
}
   
  refreshButton.addEventListener("click", loadDeliveries);
  locationButton.addEventListener("click", shareLocation);

  if (window.supabaseClient) {
    window.supabaseClient.auth.onAuthStateChange(function () {
      window.setTimeout(loadDeliveries, 500);
    });

    window.addEventListener("mfo-rider-dashboard-open", function () {
      loadDeliveries();
    });

    window.addEventListener("mfo-rider-history-open", function () {
      loadDeliveryHistory();
    });

    window.supabaseClient
      .channel("rider-delivery-assignments")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "delivery_assignments"
        },
                function () {
          loadDeliveries();

          if (historyContainer && !historyContainer.hidden) {
            loadDeliveryHistory();
          }
        }
      )
      .subscribe();
  }

})();


// =====================================================
// MEKELLE FOOD ORDER — RESTAURANT RIDER ASSIGNMENT
// =====================================================

(function setupRestaurantRiderAssignment() {
  if (document.getElementById("mfo-rider-assignment")) return;

  const style = document.createElement("style");
  style.textContent = `
    #mfo-rider-assignment {
      max-width: 850px;
      margin: 20px auto;
      padding: 18px;
      background: #fff;
      color: #222;
      border: 1px solid #eee;
      border-radius: 16px;
    }

    #mfo-rider-assignment .mfo-assignment-card {
      border: 1px solid #eee;
      border-radius: 12px;
      padding: 14px;
      margin: 12px 0;
      overflow-wrap: anywhere;
    }

    #mfo-rider-assignment select,
    #mfo-rider-assignment button {
      min-height: 44px;
      padding: 10px;
      margin: 5px 5px 5px 0;
      border-radius: 8px;
    }

    #mfo-rider-assignment select {
      max-width: 100%;
      border: 1px solid #ccc;
      background: #fff;
    }

    #mfo-rider-assignment button {
      border: none;
      background: #e85d04;
      color: #fff;
      font-weight: 600;
      cursor: pointer;
    }

    #mfo-rider-assignment button:disabled {
      opacity: .55;
      cursor: not-allowed;
    }

    #mfo-rider-assignment .mfo-assignment-muted {
      color: #666;
      font-size: 14px;
    }
  `;
  document.head.appendChild(style);

  const panel = document.createElement("section");
  panel.id = "mfo-rider-assignment";

  panel.innerHTML = `
    <h2>🚴 Restaurant Delivery Dispatch</h2>
    <p class="mfo-assignment-muted">
      Assign delivery workers to paid orders that are ready for pickup.
    </p>
    <button type="button" id="mfo-dispatch-refresh">
      Refresh Orders
    </button>
    <p id="mfo-dispatch-message" aria-live="polite">
      Sign in to load restaurant orders.
    </p>
    <div id="mfo-dispatch-orders"></div>
  `;

  document.body.appendChild(panel);

  const client = () => window.supabaseClient;
  const message = panel.querySelector("#mfo-dispatch-message");
  const ordersBox = panel.querySelector("#mfo-dispatch-orders");
  const refreshButton = panel.querySelector("#mfo-dispatch-refresh");

  function setMessage(text) {
    message.textContent = text;
  }

  function addText(parent, tag, text) {
    const element = document.createElement(tag);
    element.textContent = text;
    parent.appendChild(element);
    return element;
  }

  async function loadDispatchOrders() {
    ordersBox.replaceChildren();

    try {
      if (!client()) {
        throw new Error("The Supabase connection is unavailable.");
      }

      const { data: authData, error: authError } =
        await client().auth.getUser();

      if (authError) throw authError;
      if (!authData.user) {
        throw new Error("Please sign in first.");
      }

      setMessage("Loading your restaurant orders...");

      const { data: profile, error: profileError } =
  await client()
    .from("profiles")
    .select("role")
    .eq("id", authData.user.id)
    .single();

if (profileError) throw profileError;

if (profile?.role !== "admin") {
  throw new Error("Only administrators can access delivery dispatch.");
}

const { data: restaurants, error: restaurantError } =
  await client()
    .from("restaurants")
    .select("id, name")
    .eq("is_approved", true);

      if (restaurantError) throw restaurantError;

      if (!restaurants || restaurants.length === 0) {
        setMessage(
          "No restaurant is linked to this account. Sign in with the account that owns your restaurant."
        );
        return;
      }

      const restaurantIds = restaurants.map(r => r.id);

      const { data: orders, error: ordersError } =
        await client()
          .from("orders")
          .select(`
            id,
            restaurant_id,
            delivery_address,
            sender_name,
            sender_phone,
            sender_address,
            recipient_name,
            recipient_phone,
            total_amount,
            payment_status,
            order_status,
            created_at,
            delivery_worker_id
          `)
          .in("restaurant_id", restaurantIds)
          .in("order_status", ["ready"])
          .eq("payment_status", "paid")
          .order("created_at", { ascending: false });

      if (ordersError) throw ordersError;

      const { data: workers, error: workersError } =
        await client().rpc("get_delivery_workers");

      if (workersError) throw workersError;

      const workerList = workers || [];
      const orderList = orders || [];

      if (!orderList.length) {
        setMessage(
          "No paid orders are currently ready for rider assignment."
        );
        return;
      }

      setMessage(
        "Ready orders: " + orderList.length +
        " · Delivery workers found: " + workerList.length
      );

      for (const order of orderList) {
        const card = document.createElement("article");
        card.className = "mfo-assignment-card";

        const restaurant = restaurants.find(
          r => r.id === order.restaurant_id
        );

        addText(card, "h3", "Order #" + order.id.slice(0, 8));
        addText(card, "p", "Restaurant: " + (restaurant?.name || "Restaurant"));
        addText(card, "p", "Payment: Paid");
        addText(card, "p", "Order status: Ready");
        addText(
          card,
          "p",
          "Delivery address: " + (order.delivery_address || "Not provided")
        );
                // SENDER DETAILS
        addText(card, "h4", "📤 Sender Details");
        addText(card, "p", "Name: " + (order.sender_name || "Not provided"));
        addText(card, "p", "Phone: " + (order.sender_phone || "Not provided"));
        addText(card, "p", "Address: " + (order.sender_address || "Not provided"));

                
        // RECIPIENT DETAILS
        addText(card, "h4", "📥 Recipient Details");
        addText(card, "p", "Name: " + (order.recipient_name || "Not provided"));
        addText(card, "p", "Phone: " + (order.recipient_phone || "Not provided"));
        addText(
          card,
          "p",
          "Order total: " +
            Number(order.total_amount || 0).toLocaleString() + " ETB"
        );

        const isAssigned = Boolean(order.delivery_worker_id);

        if (isAssigned) {
          const assignedWorker = workerList.find(
            w => w.worker_id === order.delivery_worker_id
          );

          addText(
            card,
            "p",
            "Assigned rider: " +
              (assignedWorker?.worker_name || "Already assigned")
          );
        }

        if (workerList.length === 0) {
          addText(
            card,
            "p",
            "No delivery workers are registered with an eligible role."
          );
          ordersBox.appendChild(card);
          continue;
        }

        const select = document.createElement("select");
        select.setAttribute(
          "aria-label",
          isAssigned ? "Select replacement delivery worker" : "Select delivery worker"
        );

        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = isAssigned
          ? "Choose a replacement rider"
          : "Choose a delivery worker";
        select.appendChild(placeholder);

        workerList
          .filter(worker => worker.worker_id !== order.delivery_worker_id)
          .forEach(worker => {
            const option = document.createElement("option");
            option.value = worker.worker_id;
            option.textContent =
              worker.worker_name +
              (worker.worker_phone ? " · " + worker.worker_phone : "");
            select.appendChild(option);
          });

        card.appendChild(select);

        const assignButton = document.createElement("button");
        assignButton.type = "button";
        assignButton.textContent = isAssigned
          ? "Reassign Rider"
          : "Assign Rider";

        assignButton.addEventListener("click", async () => {
          if (!select.value) {
            setMessage(
              isAssigned
                ? "Choose a replacement rider first."
                : "Choose a delivery worker first."
            );
            return;
          }

          if (
            isAssigned &&
            !window.confirm(
              "Reassign this order to the selected rider? The previous rider will lose this assignment."
            )
          ) {
            return;
          }

          assignButton.disabled = true;
          select.disabled = true;

          setMessage(
            isAssigned
              ? "Reassigning delivery worker..."
              : "Assigning delivery worker..."
          );

          try {
            const functionName = isAssigned
              ? "reassign_delivery_worker"
              : "assign_delivery_worker";

            const { error } = await client().rpc(functionName, {
              p_order_id: order.id,
              p_worker_id: select.value
            });

            if (error) throw error;

            setMessage(
              isAssigned
                ? "Rider reassigned successfully."
                : "Rider assigned successfully."
            );

            await loadDispatchOrders();
          } catch (error) {
            setMessage(
              (isAssigned ? "Reassignment failed: " : "Assignment failed: ") +
              error.message
            );
            assignButton.disabled = false;
            select.disabled = false;
          }
        });

        card.appendChild(assignButton);
        ordersBox.appendChild(card);
   
      }
    } catch (error) {
      setMessage(
        "Could not load dispatch orders: " +
        (error.message || "Unknown error")
      );
    }
  }

  refreshButton.addEventListener("click", loadDispatchOrders);

  if (client()) {
    client().auth.onAuthStateChange(() => {
      window.setTimeout(loadDispatchOrders, 0);
    });
  }

})();  

// TEMPORARY DEVELOPMENT TEST PAYMENT BUTTON
(function setupTestPaymentButton() {
  const authorizedTesterIds = [
    "c71641dd-9de8-457a-861b-0571e655b4aa",
    "713ab2a5-3721-49cb-8bb1-11e3584f1cb5",
    "33d3dc64-e69f-44c4-a726-dd56a67b271d",
    "873268b1-ebcd-4aa5-be9f-55ae4a708b1e"
  ];

  const button = document.createElement("button");

  button.type = "button";
  button.textContent = "Simulate Successful Payment";

  button.style.cssText = `
    display: block;
    margin: 20px auto;
    padding: 14px 20px;
    background: #e85d04;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
  `;

  button.addEventListener("click", async function () {
    const testOrderId = window.latestTestOrderId;

    if (!testOrderId) {
      alert("Please place a new test order first.");
      return;
    }

    button.disabled = true;
    button.textContent = "Processing test payment...";

    try {
      const {
        data: { user },
        error: authError
      } = await supabaseClient.auth.getUser();

      if (
        authError ||
        !user ||
        !authorizedTesterIds.includes(user.id)
      ) {
        throw new Error(
          "Sign in with one of your authorized testing accounts."
        );
      }

      const { data, error } =
        await supabaseClient.rpc("simulate_test_payment", {
          p_order_id: testOrderId
        });

      if (error) throw error;

      alert(
        "TEST PAYMENT SUCCESSFUL\n\n" +
        "No real money was transferred.\n" +
        "Order ID: " + data.order_id
      );

      button.textContent = "Test Payment Completed";

    } catch (error) {
      alert("Test payment failed: " + error.message);
      button.disabled = false;
      button.textContent = "Simulate Successful Payment";
    }
  });

  document.body.appendChild(button);
})();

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
        console.log("Admin selected order:", orderId);

        // Order details popup will be connected here in Step 3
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
(function enforceDashboardSeparation() {
  let lastUserId = null;
  let lastRole = null;
  let refreshInProgress = false;

  async function refreshRoleScreens() {
    if (refreshInProgress) return;
    refreshInProgress = true;

    try {
      const { data, error } = await supabaseClient.auth.getSession();

      if (error) throw error;

      const user = data?.session?.user;

      if (!user) {
        lastUserId = null;
        lastRole = null;
        await window.applyRoleVisibility(null);
        return;
      }

      const { data: profile, error: profileError } = await supabaseClient
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle();

      if (profileError || !profile?.role) {
        await window.applyRoleVisibility(user);
        return;
      }

      const role = String(profile.role).toLowerCase().trim();

      if (user.id === lastUserId && role === lastRole) {
        return;
      }

    lastUserId = user.id;
      lastRole = role;

      await window.applyRoleVisibility(user, role);

      // Load admin dashboard data once.
     if (role === "admin") {
     await loadAdminDashboardStats();
     await loadAdminRestaurantApplications();
     await loadAdminOrders();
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
loadRestaurants();

// MAS DELIVERY SIGN OUT
const signOutButton = document.getElementById("sign-out-button");

if (signOutButton) {
  signOutButton.addEventListener("click", async function () {
    try {
      signOutButton.disabled = true;

      const { error } = await window.supabaseClient.auth.signOut();

      if (error) {
        throw error;
      }

      window.location.reload();

    } catch (error) {
      console.error("Sign-out failed:", error);
      alert("Sign-out failed: " + error.message);
      signOutButton.disabled = false;
    }
  });
}
