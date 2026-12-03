let products = [
    {
        id: 1,
        title: "Bag",
        price: 500,
        stock: 10,
        category: "Accessories"
    },
    {
        id: 2,
        title: "Smartphone",
        price: 300,
        stock: 20,
        category: "Electronics"
    }
];

export const getAllProducts = (req, res) => {
    res.json(products);
};

export const getProductById = (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);
};

export const createProduct = (req, res) => {
    const data = req.body;

    if (!data.title || typeof data.title !== "string" || !data.title.trim()) {
        return res.status(400).json({
            message: "Title is required"
        });
    }

    if (typeof data.price !== "number" || data.price <= 0) {
        return res.status(400).json({
            message: "Price must be greater than 0"
        });
    }

    if (typeof data.stock !== "number" || data.stock < 0) {
        return res.status(400).json({
            message: "Stock must be 0 or greater"
        });
    }

    if (!data.category || typeof data.category !== "string" || !data.category.trim()) {
        return res.status(400).json({
            message: "Category is required"
        });
    }

    const newProduct = {
        id: products.length + 1,
        title: data.title.trim(),
        price: data.price,
        stock: data.stock,
        category: data.category.trim()
    };

    products.push(newProduct);

    res.status(201).json(newProduct);
};

export const updateProduct = (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    Object.assign(product, req.body);

    res.json(product);
};

export const deleteProduct = (req, res) => {
    const id = Number(req.params.id);

    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    products.splice(index, 1);

    res.status(204).send();
};