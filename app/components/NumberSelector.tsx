"use client";
import { useState } from "react";
import Button from "./Button";
import Scene from "./Scene";

const NumberSelector = () => {
    const [digit, setDigit] = useState(1);

    const increment = () => setDigit((d) => Math.min(d + 1, 9));
    const decrement = () => setDigit((d) => Math.max(d - 1, 1));

    return (
        <div className="relative h-[240px] w-full max-w-[760px]  sm:max-w-[820px]">
            <figure className="pointer-events-none absolute inset-0 -z-2">
                <div className="h-full w-full">
                    <Scene digit={digit} />
                </div>
            </figure>

            <div className="relative flex h-full w-full items-center justify-center gap-20 sm:gap-25 pt-20">
                <div className="mb-6 scale-75 sm:scale-90 md:scale-100">
                    <Button text="−" onClick={decrement} />
                </div>
                <div className="mb-6 scale-75 sm:scale-90 md:scale-100">
                    <Button text="+" onClick={increment} />
                </div>
            </div>
        </div>
    );
};

export default NumberSelector;
