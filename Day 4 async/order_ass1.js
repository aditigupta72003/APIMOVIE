function analyzeOrders(orders) {
  let revenue = 0;
  let skuRevenueMap = {};
  let userSpendMap = {};

  for (let order of orders) {
    let subtotal = 0;

    for (let item of order.items) {
      const itemTotal = item.qty * item.price;
      subtotal += itemTotal;

      if (!skuRevenueMap[item.sku]) {
        skuRevenueMap[item.sku] = 0;
      }
      skuRevenueMap[item.sku] += itemTotal;
    }

    if (order.coupon) {
      const { type, value } = order.coupon;
      if (type === "PCT") {
        subtotal = subtotal * (1 - value / 100);
      } else if (type === "FLAT") {
        subtotal = Math.max(0, subtotal - value);
      }
    }

    revenue += subtotal;

    if (!userSpendMap[order.userId]) {
      userSpendMap[order.userId] = 0;
    }
    userSpendMap[order.userId] += subtotal;
  }

  const topSkus = Object.entries(skuRevenueMap)
    .map(([sku, rev]) => ({ sku, revenue: rev }))
    .sort((a, b) => b.revenue - a.revenue)
    

  const userSpend = Object.entries(userSpendMap)
    .sort((a, b) => b[1] - a[1]);

  return {
    revenue: Number(revenue.toFixed(2)),
    orders: orders.length,
    aov: Number((revenue / orders.length).toFixed(2)),
    topSkus,
    userSpend
  };
}

// 💡 DATA
const orders = [
  {
    id: "o1",
    userId: "u1",
    items: [ { sku: "A", qty: 2, price: 100 }, { sku: "B", qty: 1, price: 250 } ],
    coupon: { type: "PCT", value: 10 }
  },
  {
    id: "o2",
    userId: "u2",
    items: [ { sku: "A", qty: 1, price: 100 }, { sku: "C", qty: 5, price: 20 } ]
  },
  {
    id: "o3",
    userId: "u1",
    items: [ { sku: "B", qty: 3, price: 250 } ],
    coupon: { type: "FLAT", value: 100 }
  },
];

console.log(analyzeOrders(orders));
