let orders = [];

exports.getAllOrders = (req, res) => {
    res.json(orders);
};

exports.createOrder = (req, res) => {
    const { name, email, coffeeType, comment } = req.body;
    const newOrder = {
        id: Date.now(),
        name,
        email,
        coffeeType,
        comment: comment || "",
        date: new Date().toLocaleString('ru-RU')
    };
    orders.push(newOrder);
    res.status(201).json(newOrder);
};