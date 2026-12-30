import dayjs from "dayjs";
import axios from "axios";
import { formatMoney } from "../../utils/money.js";
export function DeliveryOption({ cartItem, deliveryOptions, loadCart }) {
    return (
        <div className="delivery-options">
            <div className="delivery-options-title">
                Choose a delivery option:
            </div>
            {deliveryOptions.map((deliveryOption) => {
                let priceString = 'FREE Shipping';
                if (deliveryOption.priceCents > 0) {
                    priceString = `${formatMoney(deliveryOption.priceCents)} - Shipping`
                }

                // When we update the delivery option, we also need to update
                // the corresponding cart item in the backend. That's why we use axios.put(). aftyer that re-renders the loadCart.

                // axios.put() takes two main arguments:
                // 1. URL: Specifies which cart item needs to be updated using its productId.
                // 2. Data: Specifies the property and its new value that we want to update.

                // Here, deliveryOptionId is the property we want to update,
                // and deliveryOption.id is the new value assigned to that property.

                const updateDeliveryOption = async () => {
                    await axios.put(`/api/cart-items/${cartItem.productId}`, {
                        deliveryOptionId: deliveryOption.id
                    });
                    await loadCart();
                }


                return (
                    <div key={deliveryOption.id} className="delivery-option"
                        onClick={updateDeliveryOption} >
                        <input type="radio"
                            checked={deliveryOption.id === cartItem.deliveryOptionId}
                            onChange={() => { }}
                            className="delivery-option-input"
                            name={`delivery-option-${cartItem.productId}`}
                        />
                        <div>
                            <div className="delivery-option-date">
                                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                            </div>
                            <div className="delivery-option-price">
                                {priceString}
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}