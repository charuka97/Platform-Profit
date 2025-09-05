import { ButtonHTMLAttributes, forwardRef } from "react";
import { VariantProps, cva } from "class-variance-authority";

import { cn } from "@utils/tailwindMergeHelper";
import { Spinner } from "..";

const buttonVariants = cva(
	"inline-flex items-center truncate overflow-hidden justify-center gap-x-2 text-sm font-normal transition-colors cursor-pointer  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background select-none",
	{
		variants: {
			variant: {
				primary: "bg-primary text-primary-foreground hover:bg-primary",
				// primary: "bg-blue-500 text-white hover:bg-blue-600",
				secondary:
					"bg-secondary text-secondary-foreground hover:bg-secondary/80",
				outline:
					"border border-input hover:bg-accent hover:text-accent-foreground",
				destructive:
					"bg-destructive text-destructive-foreground hover:bg-destructive/90",
				ghost: "hover:bg-accent hover:text-accent-foreground",
				link: "underline-offset-4 hover:underline text-primary",
				higtlight_default: "bg-slate-200 text-secondary-foreground",
				higtlight_active: "bg-blue-100 text-primary",
			},
			size: {
				default: "h-10 py-2 px-4",
				lg: "h-11 px-8",
				sm: "h-9 px-3",
			},
			shape: {
				default: "rounded-md",
				rounded: "rounded-full",
			},
		},
		defaultVariants: {
			variant: "primary",
			size: "default",
			shape: "default",
		},
	}
);

interface ButtonProps
	extends ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonVariants> {
	isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	({ variant, size, shape, className, isLoading, disabled, ...props }, ref) => {
		return (
			<button
				{...props}
				role="button"
				ref={ref}
				className={cn(buttonVariants({ variant, size, shape, className }))}
				disabled={disabled}
				// data-cy="button"
			>
				{isLoading ? <Spinner /> : null}
				{props.children}
			</button>
		);
	}
);
export default Button;
