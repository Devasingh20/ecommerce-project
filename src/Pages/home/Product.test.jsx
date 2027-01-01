import { it, expect, describe, vi } from 'vitest';
import { formatMoney } from '../../utils/money';
import { render, screen } from '@testing-library/react';
import { Product } from './Product';
import userEvent from '@testing-library/user-event';
import axios from 'axios';

// we use vi.mock to mock the axios module because we don't want to make actual HTTP requests in our tests. we just want to test the rendering of the Product component and the user interactions with it. if we use the actual axios module, it will make HTTP requests and cause unexpected behavior in the tests. so we will use a mock function instead. vi creates a fake function that does not do anything. and this fake function is called Mock.
vi.mock('axios');
//integration test for the product component
describe('Product Component', () => {
    it('displays the product details correctly', () => {
        const product = {
            id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
            image: "images/products/athletic-cotton-socks-6-pairs.jpg",
            name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
            rating: {
                stars: 4.5,
                count: 87
            },
            priceCents: 1090,
            keywords: ["socks", "sports", "apparel"]
        }
        //mock the loadCart function because it is passed as a prop to the Product component and connected to the cart context, which is not available in this test environment. We just want to test the rendering of the product component, not the functionality of the loadCart function. if we use the actual loadCart it might be change the state of the cart and cause unexpected behavior in the test. so we will use a mock function instead. vi creates a fake function that does not do anything. and this fake function is called Mock.
        const loadCart = vi.fn();

        render(<Product product={product} loadCart={loadCart} />);

        //we cannot see the fake web page but we can check it using the screen object from testing library. screen is a utility that allows us to query the DOM and check if the elements are rendered correctly.
        expect(screen.getByText(product.name)).toBeInTheDocument();
        expect(screen.getByText(formatMoney(product.priceCents))).toBeInTheDocument();
        //data-testid is an attribute that we can add to the elements in the component to make them easier to query in the tests. we can use it to select the image element and check if it has the correct src attribute.
        //we can use the getByTestId query to select the image element by its data-testid attribute. then we can use the toHaveAttribute matcher to check if it has the correct src attribute.
        expect(screen.getByTestId('product-image')).toHaveAttribute('src', product.image);
    })

    //User intetraction test for the product component
    it('adds the product to the cart', async () => {
        const product = {
            id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
            image: "images/products/athletic-cotton-socks-6-pairs.jpg",
            name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
            rating: {
                stars: 4.5,
                count: 87
            },
            priceCents: 1090,
            keywords: ["socks", "sports", "apparel"]
        }
        const loadCart = vi.fn();

        render(<Product product={product} loadCart={loadCart} />);
        //here we use userEvent.setup() to create a user object that simulates the user interactions with the component. then we use user.click() to click on the add to cart button. this will trigger the addToCart function in the Product component.
        const user = userEvent.setup();
        const addToCartButton = screen.getByTestId('add-to-cart-button');
        await user.click(addToCartButton);

        //we can check if the axios.post method was called with the correct arguments. we can use the toHaveBeenCalledWith matcher to check if the mock function was called with the correct product id and quantity.
        expect(axios.post).toHaveBeenCalledWith('/api/cart-items', {
            productId: product.id,
            quantity: 1
        });

        //we can check if the loadCart function was called after the product was added to the cart. we can use the toHaveBeenCalled matcher to check if the mock function was called.
        expect(loadCart).toHaveBeenCalled();
    })
})