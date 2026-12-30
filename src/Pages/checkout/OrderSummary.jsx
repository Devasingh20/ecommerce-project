import { DeliveryOption } from "./DeliveryOption.jsx";
import { CartItemDetails } from "./cartItemDetails.jsx";
import { DeliveryDate } from "./DeliveryDate.jsx";
export function OrderSummary({ cart, deliveryOptions, loadCart }) {
    return (
        <div className="order-summary">
            {
                deliveryOptions.length > 0 && cart.map((cartItem) => {
                    return (
                        <div key={cartItem.productId} className="cart-item-container" >

                            <DeliveryDate cartItem={cartItem} deliveryOptions={deliveryOptions} />
                            <div className="cart-item-details-grid">
                                <CartItemDetails cartItem={cartItem} />
                                <DeliveryOption cartItem={cartItem} deliveryOptions={deliveryOptions} loadCart={loadCart} />
                            </div>
                        </div>
                    )
                })
            }
        </div>
    )
}