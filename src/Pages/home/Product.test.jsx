import { it, expect, describe } from 'vitest';
import { formatMoney } from '../../utils/money';
import { render, screen } from '@testing-library/react';
import { Product } from './Product';
import { vi } from 'vitest';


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
})