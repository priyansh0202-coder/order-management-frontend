import { render, screen, fireEvent } from '@testing-library/react';
import Cart from '../components/Cart';

describe('Cart Component', () => {
    it('renders empty message when cart is empty', () => {
        render(<Cart cart={[]} checkout={jest.fn()} />);
        expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
    });

    it('renders cart items and total correctly', () => {
        const mockCart = [
            { id: 1, name: 'Pizza', price: 100, qty: 2, description: '', image: '' },
            { id: 2, name: 'Burger', price: 50, qty: 1, description: '', image: '' }
        ];

        render(<Cart cart={mockCart} checkout={jest.fn()} />);

        expect(screen.getByText('Pizza')).toBeInTheDocument();
        expect(screen.getByText('Qty: 2')).toBeInTheDocument();
        expect(screen.getByText('Burger')).toBeInTheDocument();

        // Total: 100*2 + 50*1 = 250
        expect(screen.getByText('₹250')).toBeInTheDocument();
    });

    it('calls checkout when button is clicked', () => {
        const checkout = jest.fn();
        const mockCart = [{ id: 1, name: 'Pizza', price: 100, qty: 1, description: '', image: '' }];

        render(<Cart cart={mockCart} checkout={checkout} />);

        const button = screen.getByRole('button', { name: /proceed to checkout/i });
        fireEvent.click(button);

        expect(checkout).toHaveBeenCalledTimes(1);
    });
});
