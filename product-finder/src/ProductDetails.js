import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function ProductDetails() {
    const { id } = useParams();
    const [data, setData] = useState(null);

    useEffect(() => {
        axios.get(`https://localhost:7066/api/Product/${id}`)
            .then(res => setData(res.data));
    }, [id]);

    if (!data) return <h2>Loading...</h2>;

    return (
        <div style={{ padding: "20px" }}>
            <h2>{data.product.name}</h2>
            <p>{data.product.description}</p>

            <h3>Specifications</h3>
            <p>Brand: {data.product.brand}</p>
            <p>RAM: {data.product.ram}</p>
            <p>Price: ₹{data.product.price}</p>

            <h3>Vendors</h3>
            {data.vendors.map((v, i) => (
                <div key={i}>
                    <p>Vendor: {v.vendorName}</p>
                    <p>Price: ₹{v.price}</p>
                    <p>Stock: {v.stock}</p>
                </div>
            ))}
        </div>
    );
}

export default ProductDetails;