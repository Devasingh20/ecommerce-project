import { Product } from "./Product";
export function ProductsGrid({ products, loadCart }) {
    return (
        <div className="products-grid">
            {
                products.map((product) => {
                    //BTW, useState must be called at the top level. React Hook "useState" cannot be called inside a callback. React Hooks must be called in a React function component or a custom React Hook function. to fix this problem we can separate each products into its component.
                    return (
                        <Product key={product.id} product={product} loadCart={loadCart} />
                    );

                })
            }
        </div>
    );
}