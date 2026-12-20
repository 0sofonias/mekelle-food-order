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
  const container =
    document.getElementById("mfo-rider-history");

  if (!container || !window.supabaseClient) return;

  const { data: authData, error: authError } =
    await window.supabaseClient.auth.getUser();

  const user = authData?.user;

  if (authError || !user) {
    container.innerHTML =
      "<p>Please sign in to view delivery history.</p>";
    return;
  }

  container.innerHTML = "<p>Loading delivery history...</p>";

  try {
    const { data: assignments, error } =
      await window.supabaseClient
        .from("delivery_assignments")
        .select(`
          id,
          order_id,
          worker_id,
          status,
          delivered_at,
          orders (
            id,
            restaurants (name)
          )
        `)
        .eq("worker_id", user.id)
        .eq("status", "delivered")
        .not("delivered_at", "is", null)
        .order("delivered_at", { ascending: false });

    if (error) throw error;

    if (!assignments || assignments.length === 0) {
      container.innerHTML =
        "<p>No completed deliveries yet.</p>";
      return;
    }

    const orderIds = [
      ...new Set(assignments.map(a => a.order_id))
    ];

    const [
      earningsResult,
      tipsResult,
      allocationsResult
    ] = await Promise.all([
      window.supabaseClient
        .from("worker_earnings")
        .select("order_id, worker_id, amount, status, paid_at")
        .eq("worker_id", user.id)
        .in("order_id", orderIds),

      window.supabaseClient
        .from("rider_tips")
        .select("order_id, worker_id, amount, status, paid_at")
        .eq("worker_id", user.id)
        .in("order_id", orderIds),

      window.supabaseClient
        .from("payment_allocations")
        .select("id, order_id, recipient_id, recipient_type, amount, status, settled_at")
        .eq("recipient_id", user.id)
        .eq("recipient_type", "delivery_worker")
        .in("order_id", orderIds)
    ]);

    if (earningsResult.error) throw earningsResult.error;
    if (tipsResult.error) throw tipsResult.error;
    if (allocationsResult.error) throw allocationsResult.error;

    const allocationIds =
      (allocationsResult.data || []).map(a => a.id);

    let settlements = [];

    if (allocationIds.length > 0) {
      const { data, error: settlementError } =
        await window.supabaseClient
          .from("payout_settlements")
          .select("allocation_id, recipient_id, amount, tip_amount, status, settled_at")
          .eq("recipient_id", user.id)
          .eq("recipient_type", "delivery_worker")
          .in("allocation_id", allocationIds);

      if (settlementError) throw settlementError;

      settlements = data || [];
    }

    const money = value =>
      `${Number(value || 0).toFixed(2)} ETB`;

    container.innerHTML = assignments.map(assignment => {
      const orderId = assignment.order_id;

      const earning = (earningsResult.data || []).find(
        item => item.order_id === orderId
      );

      const tip = (tipsResult.data || []).find(
        item => item.order_id === orderId
      );

      const allocation = (allocationsResult.data || []).find(
        item => item.order_id === orderId
      );

      const settlement = allocation
        ? settlements.find(
            item => item.allocation_id === allocation.id
          )
        : null;

      const deliveryAmount = Number(earning?.amount || 0);
      const tipAmount = Number(tip?.amount || 0);

      const totalAmount = settlement
        ? Number(settlement.amount || 0)
        : deliveryAmount + tipAmount;

      const payoutStatus =
        settlement?.status ||
        earning?.status ||
        tip?.status ||
        "pending";

      const isPaid =
        payoutStatus === "paid" &&
        Boolean(settlement?.settled_at || earning?.paid_at || tip?.paid_at);

      const statusLabel = isPaid
        ? "Paid"
        : payoutStatus === "eligible"
          ? "Eligible for payout — Not paid"
          : `Payout status: ${payoutStatus}`;

      const restaurant =
        assignment.orders?.restaurants?.name ||
        "Restaurant";

      const completedAt = assignment.delivered_at
        ? new Date(assignment.delivered_at).toLocaleString()
        : "";

      return `
        <div class="mfo-history-card">
          <h4>Order #${orderId.slice(-8)}</h4>
          <p>Restaurant: ${restaurant}</p>
          <p>Completed: ${completedAt}</p>
          <p>Status: Completed</p>
          <hr>
          <p>Delivery earnings: ${money(deliveryAmount)}</p>
          <p>Rider tip: ${money(tipAmount)}</p>
          <p><strong>Total payout: ${money(totalAmount)}</strong></p>
          <p>Payout: ${statusLabel}</p>
        </div>
      `;
    }).join("");

} catch (error) {
  console.error("Rider history error:", error);

  container.innerHTML = `
    <p>History error:</p>
    <p>${String(error?.message || error)}</p>
  `;
}
}

   
  refreshButton.addEventListener("click", loadDeliveries);
locationButton.addEventListener("click", function () {
  startRiderGpsRefresh();
});
   
window.supabaseClient?.auth.onAuthStateChange(
  (event, session) => {
    if (session?.user) {
      startRiderGpsRefresh();
    } else {
      stopRiderGpsRefresh();
    }
  }
);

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
