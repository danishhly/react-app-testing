import Counter from './Counter';
import { render, screen, fireEvent } from '@testing-library/react';

describe(Counter, () => {
    it('Counter displays correct initial count', () => {
        render(<Counter initialCount = {5} />);
        const countValue1 = Number(screen.getByTestId("count").textContent);
        expect(countValue1).toEqual(5);
    });

    it('Count should increment when Add button is clicked', () => {
        render(<Counter initialCount={0} />);
        const addButton = screen.getByRole("button", {name: "Add"});
        fireEvent.click(addButton);
        const countValue2 = Number(screen.getByTestId("count").textContent);
        expect(countValue2).toEqual(1);
    });

    it('Count should decrement when Subtract button is clicked', () => {
        render(<Counter initialCount ={0} />);
        const SubtractButtn = screen.getByRole("button", {name: "Subtract"});
        fireEvent.click(SubtractButtn);
        const countValue3 = Number(screen.getByTestId("count").textContent);
        expect(countValue3).toEqual(-1);
    });

    it('Count should reset to initial count when Reset button is clicked', () => {
        render(<Counter initialCount={0} />);
        const resetButtn = screen.getByRole("button", {name: "Reset"});
        fireEvent.click(resetButtn);
        const countValue4 = Number(screen.getByTestId("count").textContent);
        expect(countValue4).toEqual(50);
    });

    it('Count should switch signs when Switch Signs button is clicked', () => {
        render(<Counter initialCount={20} />);
        const switchSignsButtn = screen.getByRole("button", {name: "Switch Signs"});
        fireEvent.click(switchSignsButtn);
        const countValue5 = Number(screen.getByTestId("count").textContent);
        expect(countValue5).toEqual(-20);
    });
})