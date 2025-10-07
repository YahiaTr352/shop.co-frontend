
import { Helmet } from "react-helmet";
import Products from "../../components/products/products";

export default function ViewAllTrending() {
    return (
        <>
            <Helmet>
                <title>SHOP.CO | New Arrivals - Explore the Latest Products</title>
            </Helmet>

            <Products endPoint="trending-products" pageType="New Arrivals" initialFilters={{ isTrending: true }} />
        </>
    )
}