import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();

    const [products, setProducts] = useState([]);
    const [allProducts, setAllProducts] = useState([]);

    const [filters, setFilters] = useState({
        brand: "",
        ram: "",
        price: ""
    });

    // Fetch data
    const fetchProducts = async () => {
        const res = await axios.get("https://localhost:7066/api/Product");
        setProducts(res.data);
        setAllProducts(res.data);
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Apply filters
    const applyFilters = () => {
        let filtered = allProducts;

        if (filters.brand)
            filtered = filtered.filter(p => p.brand === filters.brand);

        if (filters.ram)
            filtered = filtered.filter(p => p.ram === filters.ram);

        if (filters.price)
            filtered = filtered.filter(p => p.price <= parseInt(filters.price));

        setProducts(filtered);
    };

    // Remove filter
    const removeFilter = (type) => {
        setFilters({ ...filters, [type]: "" });
        setProducts(allProducts);
    };

    // Dynamic filter options
    const brands = [...new Set(allProducts.map(p => p.brand))];
    const rams = [...new Set(allProducts.map(p => p.ram))];

    return (
        <div style={{ fontFamily: "Arial" }}>

            {/* NAVBAR */}
            <div style={{
                background: "#111827",
                color: "#fff",
                padding: "15px 20px",
                fontSize: "20px"
            }}>
                Product Finder 🔍
            </div>

            <div style={{ display: "flex", padding: "20px" }}>

                {/* LEFT FILTER */}
                <div style={{
                    width: "25%",
                    background: "#1f2937",
                    color: "#fff",
                    padding: "20px",
                    borderRadius: "10px"
                }}>
                    <h3>Filters</h3>

                    <select onChange={(e) => setFilters({ ...filters, brand: e.target.value })}>
                        <option value="">Brand</option>
                        {brands.map(b => <option key={b}>{b}</option>)}
                    </select>

                    <br /><br />

                    <select onChange={(e) => setFilters({ ...filters, ram: e.target.value })}>
                        <option value="">RAM</option>
                        {rams.map(r => <option key={r}>{r}</option>)}
                    </select>

                    <br /><br />

                    <select onChange={(e) => setFilters({ ...filters, price: e.target.value })}>
                        <option value="">Price</option>
                        <option value="20000">Below 20K</option>
                        <option value="50000">Below 50K</option>
                        <option value="80000">Below 80K</option>
                    </select>

                    <br /><br />

                    <button onClick={applyFilters}>Apply Filters</button>
                </div>

                {/* RIGHT SIDE */}
                <div style={{ width: "75%", padding: "20px" }}>

                    {/* FILTER CHIPS */}
                    <div style={{ marginBottom: "15px" }}>
                        {filters.brand && (
                            <span style={{ marginRight: "10px" }}>
                                Brand: {filters.brand}
                                <button onClick={() => removeFilter("brand")}>✖</button>
                            </span>
                        )}

                        {filters.ram && (
                            <span style={{ marginRight: "10px" }}>
                                RAM: {filters.ram}
                                <button onClick={() => removeFilter("ram")}>✖</button>
                            </span>
                        )}

                        {filters.price && (
                            <span>
                                Price: {filters.price}
                                <button onClick={() => removeFilter("price")}>✖</button>
                            </span>
                        )}
                    </div>

                    <h2>Products</h2>

                    {products.map(p => (
                        <div key={p.id} style={{
                            border: "1px solid #ddd",
                            padding: "15px",
                            marginBottom: "10px",
                            borderRadius: "10px",
                            background: "#f9fafb"
                        }}>
                            <h3>{p.name}</h3>
                            <p>Brand: {p.brand}</p>
                            <p>Price: ₹{p.price}</p>
                            <p>{p.description}</p>
                            <p><b>RAM:</b> {p.ram}</p>

                            <button onClick={() => navigate(`/product/${p.id}`)}>
                                View Details
                            </button>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default Home;