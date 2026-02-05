db.pizzaOrders.find({ quantity: { $lt: 5 }, credit_card_type: "mastercard" })
db.pizzaOrders.find({ size: "small" }, { quantity: { $gte: 1, $lte: 5 } })
db.pizzaOrders.find({ quantity: { $gte: 10 }, payment_method: { $ne: "creadit_card" } })