const LOCAL_FALLBACK_KEY = "urban_cafe_orders_browser_cache";
const ORDERS_EVENT = "urban_cafe_orders_updated";

// Cross-browser (Firefox / Chrome / Incognito / Devices) ke liye apna shared endpoint URL yahan set karein
// Example: "https://your-domain.com/api/orders" ya shared JSON endpoint
const SHARED_ORDERS_API_URL = "";

function readBrowserCache() {
  try {
    const raw = window.localStorage.getItem(LOCAL_FALLBACK_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    if (Array.isArray(parsed?.orders)) return parsed.orders;
    return [];
  } catch {
    return [];
  }
}

function writeBrowserCache(ordersList) {
  const safeList = Array.isArray(ordersList) ? ordersList : [];
  try {
    window.localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify(safeList));
  } catch {
    // Ignore storage quota or restricted mode errors
  }
  window.dispatchEvent(new CustomEvent(ORDERS_EVENT, { detail: safeList }));
}

function extractOrdersArray(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.orders)) return payload.orders;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.record?.orders)) return payload.record.orders;
  if (Array.isArray(payload?.record)) return payload.record;
  return [];
}

function normalizeOrder(orderData) {
  const qty = Math.max(1, Number(orderData.quantity) || 1);
  const unitPrice = Number(orderData.unitPrice) || 0;
  const totalAmount = Number(orderData.totalAmount) || unitPrice * qty;

  return {
    orderNumber:
      orderData.orderNumber ||
      `ORD-${Date.now().toString().slice(-6)}-${Math.floor(
        Math.random() * 90 + 10
      )}`,
    placedAt: orderData.placedAt || new Date().toLocaleString(),
    product: {
      id: orderData.product?.id ?? null,
      name: orderData.product?.name || "Cafe Item",
      category: orderData.product?.category || "Menu",
      packageType: orderData.product?.packageType || "",
    },
    quantity: qty,
    unitPrice,
    totalAmount,
    customer: {
      fullName: orderData.customer?.fullName || "",
      phone: orderData.customer?.phone || "",
      address: orderData.customer?.address || "",
      notes: orderData.customer?.notes || "",
    },
  };
}

export async function getSharedOrders() {
  if (!SHARED_ORDERS_API_URL) {
    return readBrowserCache();
  }

  const response = await fetch(SHARED_ORDERS_API_URL, {
    method: "GET",
    cache: "no-store",
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Orders fetch failed with status ${response.status}`);
  }

  const data = await response.json();
  const list = extractOrdersArray(data);
  writeBrowserCache(list);
  return list;
}

export async function saveSharedOrder(orderData) {
  const newOrder = normalizeOrder(orderData);

  if (!SHARED_ORDERS_API_URL) {
    const current = readBrowserCache();
    const updated = [newOrder, ...current];
    writeBrowserCache(updated);
    return newOrder;
  }

  const current = await getSharedOrders().catch(() => readBrowserCache());
  const updatedList = [newOrder, ...current];

  const response = await fetch(SHARED_ORDERS_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      order: newOrder,
      orders: updatedList,
    }),
  });

  if (!response.ok) {
    throw new Error(`Order save failed with status ${response.status}`);
  }

  writeBrowserCache(updatedList);
  return newOrder;
}

export async function deleteSharedOrder(orderNumber) {
  const current = SHARED_ORDERS_API_URL
    ? await getSharedOrders().catch(() => readBrowserCache())
    : readBrowserCache();

  const updatedList = current.filter(
    (item) => item.orderNumber !== orderNumber
  );

  if (!SHARED_ORDERS_API_URL) {
    writeBrowserCache(updatedList);
    return updatedList;
  }

  const response = await fetch(SHARED_ORDERS_API_URL, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      deleteOrderNumber: orderNumber,
      orders: updatedList,
    }),
  });

  if (!response.ok) {
    throw new Error(`Order delete failed with status ${response.status}`);
  }

  writeBrowserCache(updatedList);
  return updatedList;
}