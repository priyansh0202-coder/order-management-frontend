import { render, screen, fireEvent } from '@testing-library/react';
import MenuItem from '../components/MenuItem';

const mockProduct = {
    id: 1,
    name: 'Test Pizza',
    description: 'Delicious cheese pizza',
    price: 299,
    image: 'https://example.com/pizza.jpg'
};

describe('MenuItem Component', () => {
    it('renders product details correctly', () => {
        const addToCart = jest.fn();
        const removeFromCart = jest.fn();
        render(<MenuItem item={mockProduct} addToCart={addToCart} removeFromCart={removeFromCart} quantity={0} />);

        expect(screen.getByText('Test Pizza')).toBeInTheDocument();
        expect(screen.getByText('Delicious cheese pizza')).toBeInTheDocument();
        expect(screen.getByText('₹299')).toBeInTheDocument();
        expect(screen.getByRole('img')).toHaveAttribute('src', mockProduct.image);
    });

    it('calls addToCart when "Add to Cart" button is clicked', () => {
        const addToCart = jest.fn();
        const removeFromCart = jest.fn();
        render(<MenuItem item={mockProduct} addToCart={addToCart} removeFromCart={removeFromCart} quantity={0} />);

        const button = screen.getByRole('button', { name: /add to cart/i });
        fireEvent.click(button);

        expect(addToCart).toHaveBeenCalledTimes(1);
        expect(addToCart).toHaveBeenCalledWith(mockProduct);
    });

    it('renders quantity controls and responds to clicks when quantity > 0', () => {
        const addToCart = jest.fn();
        const removeFromCart = jest.fn();
        render(<MenuItem item={mockProduct} addToCart={addToCart} removeFromCart={removeFromCart} quantity={2} />);

        expect(screen.getByText('2')).toBeInTheDocument();

        const plusButton = screen.getByLabelText(/increase quantity/i);
        const minusButton = screen.getByLabelText(/decrease quantity/i);

        fireEvent.click(plusButton);
        expect(addToCart).toHaveBeenCalledWith(mockProduct);

        fireEvent.click(minusButton);
        expect(removeFromCart).toHaveBeenCalledWith(mockProduct);
    });
});
