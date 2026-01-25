import React from "react";
import { cva, type VariantProps } from "class-variance-authority";

export const textVariants = cva("", {
    variants: {
        variant: {
            "body-sm-bold": "text-sm leading-5 font-semibold",
            "body-md-bold": "text-base leading-6 font-semibold",
        },
        textColor: {
            primary: "text-yellow-light",
            secondary: "text-red",
        }
    },
    defaultVariants: {
        variant: "body-md-bold",
        textColor: "primary",
    },
});

interface TextProps extends VariantProps<typeof textVariants> {
    as?: keyof React.JSX.IntrinsicElements;
    children: React.ReactNode;
    className?: string;
}

export default function Text({ as = "span", variant, textColor, children, className, ...props }: TextProps) {

    return React.createElement(
        as,
        {
            className: textVariants({ variant, textColor, className }),
            ...props
        },
        children
    );
}
