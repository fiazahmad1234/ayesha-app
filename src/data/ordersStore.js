const STORAGE_KEY = "urban_cafe_orders_array";

function loadInitialOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const ordersArray = loadInitialOrders();

function syncArrayToStorage(nextArray) {
  ordersArray.length = 0;
  ordersArray.push(...nextArray);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ordersArray));
  } catch {
    // Ignore storage errors if private mode blocks writes
  }
}

export function addOrderToArray(newOrder) {
  const updated = [newOrder, ...ordersArray];
  syncArrayToStorage(updated);
  return ordersArray;
}

export function removeOrderFromArray(orderNumber) {
  const updated = ordersArray.filter((item) => item.orderNumber !== orderNumber);
  syncArrayToStorage(updated);
  return ordersArray;
}