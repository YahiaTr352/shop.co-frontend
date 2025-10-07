
import { Helmet } from "react-helmet";
import Products from "../../components/products/products";

export default function ViewAllOnSale() {
    return (
        <>
            <Helmet>
                <title>SHOP.CO | On Sale - Best Deals & Discounts</title>
                <meta
                    name="description"
                    content="Discover all products currently on sale at SHOP.CO. Shop the best deals and enjoy discounts across categories."
                />
            </Helmet>
            
            <Products endPoint="onSale-products" pageType="New Arrivals" initialFilters={{ isTrending: true }} />
        </>
    )
}