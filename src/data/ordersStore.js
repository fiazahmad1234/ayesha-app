const ORDERS_CHANGE_EVENT = "urban_cafe_memory_orders_changed";

// Pure JavaScript Array jisme saare orders store honge
export const ordersArray = [];

function notifyListeners() {
  window.dispatchEvent(
    new CustomEvent(ORDERS_CHANGE_EVENT, { detail: [...ordersArray] })
  );
}

export function getOrdersFromArray() {
  return [...ordersArray];
}

export function addOrderToArray(orderData) {
  const quantity = Math.max(1, Number(orderData.quantity) || 1);
  const unitPrice = Number(orderData.unitPrice) || 0;
  const totalAmount = Number(orderData.totalAmount) || unitPrice * quantity;

  const newOrder = {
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
    quantity,
    unitPrice,
    totalAmount,
    customer: {
      fullName: orderData.customer?.fullName || "",
      phone: orderData.customer?.phone || "",
      address: orderData.customer?.address || "",
      notes: orderData.customer?.notes || "",
    },
  };

  ordersArray.unshift(newOrder);
  notifyListeners();
  return newOrder;
}

export function deleteOrderFromArray(orderNumber) {
  const index = ordersArray.findIndex(
    (item) => item.orderNumber === orderNumber
  );
  if (index !== -1) {
    ordersArray.splice(index, 1);
    notifyListeners();
  }
  return [...ordersArray];
}

export function subscribeOrdersArray(listener) {
  const handleChange = () => listener([...ordersArray]);
  window.addEventListener(ORDERS_CHANGE_EVENT, handleChange);
  return () => window.removeEventListener(ORDERS_CHANGE_EVENT, handleChange);
}