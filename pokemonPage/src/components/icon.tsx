import React from "react";
import { cva, type VariantProps } from "class-variance-authority";

export const IconVariants = cva("", {
    variants: {
        variant: {
            fill: "fill-red",
        },
        animate: {
            true: "animate-pulse"
        }
    },
    defaultVariants: {
        variant: "fill",
        animate: true
    }
});

interface IconProps extends React.ComponentProps<"svg">, VariantProps<typeof IconVariants> {
    svg: React.FC<React.ComponentProps<"svg">>;
}

export default function Icon({ className, svg: SvgComponent, variant, animate, ...props }: IconProps) {

    return (
        <SvgComponent className={IconVariants({ variant, animate, className })} {...props} />
    );
}
