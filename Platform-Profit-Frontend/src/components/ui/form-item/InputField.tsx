import { FC } from "react";
import { cn } from "@utils/tailwindMergeHelper";
import { twMerge } from "tailwind-merge";
import { TextAreaProps } from "antd/es/input";
import { VariantProps, cva } from "class-variance-authority";
import { Input, InputNumber, InputNumberProps, InputProps } from "antd";

const inputFeildVariants = cva(
	// "custom-input w-full py-1.5 px-3.5 border-gray-100 border-[1.5px] flex flex-row items-center flex-nowrap text-base leading-6 rounded-md shadow-sm appearance-none focus:ring-2 focus:ring-blue-200 focus:outline-none text-slate-900 placeholder-slate-400  ring-1 ring-slate-100 hover:border-blue-200",
	"custom-input w-full py-1.5 px-3.5 border-slate-200 border-[1.5px] flex flex-row items-center flex-nowrap text-sm leading-6 rounded-md appearance-none focus:ring-2 focus:ring-blue-200 focus:outline-none text-slate-900 placeholder-slate-400 duration-300 hover:border-blue-200",
	{
		variants: {
			hasLeftIcon: {
				disable: "gap-0.5",
				enable: "gap-2.5",
			},
			backgroundColor: {
				slate: "bg-slate-50",
				white: "bg-white",
			},
		},
		defaultVariants: {
			hasLeftIcon: "disable",
			backgroundColor: "white",
		},
	}
);
interface InputFieldProps
	extends InputProps,
	VariantProps<typeof inputFeildVariants> {
}

interface InputNumberFieldProps extends InputNumberProps, VariantProps<typeof inputFeildVariants> { }
interface TextAreaFieldProps
	extends TextAreaProps,
	VariantProps<typeof inputFeildVariants> {
}

const InputField: FC<InputFieldProps> = ({
	backgroundColor,
	prefix,
	className,
	value,
	onChange,
	...props
}) => {
	const sharedProps = {
		...props,
		value,
		onChange,
		className: twMerge(
			"px-0 py-0 leading-3 border-none shadow-none outline-none focus:right-0 focus:outline-none placeholder-slate-400 active:outline-none ring-0 focus:shadow-none text-sm",
			backgroundColor === "white" ? "bg-white" : "bg-transparent"
		),
	};

	return (
		<div
			className={cn(
				inputFeildVariants({
					hasLeftIcon: prefix ? "enable" : "disable",
					className,
					backgroundColor,
				})
			)}
		>
			{prefix ? <span className="text-slate-400">{prefix}</span> : null}

			{props.type === "password" ? (
				<Input.Password {...sharedProps} />
			) : (
				<Input {...sharedProps} />
			)}
		</div>
	);
};

const NumberInputField: FC<InputNumberFieldProps> = ({
	backgroundColor,
	prefix,
	className,
	...props
}) => {

	const sharedProps = {
		...props,
		className: twMerge(
			"px-0 py-0 leading-3 border-none shadow-none outline-none focus:right-0 focus:outline-none placeholder-slate-400 active:outline-none ring-0 focus:shadow-none text-sm",
			backgroundColor === "white" ? "bg-white" : "bg-transparent"
		),
	};

	return (
		<div
			className={cn(
				inputFeildVariants({
					hasLeftIcon: prefix ? "enable" : "disable",
					className,
					backgroundColor,
				})
			)}
		>
			{prefix ? <span className="text-slate-400">{prefix}</span> : null}

			<InputNumber type="number" min={1} {...sharedProps} />
		</div>
	);
};

const TextAreaField: FC<TextAreaFieldProps> = ({
	prefix,
	className,
	autoSize,
	maxLength,
	showCount,
	...props
}) => {
	return (
		<div
			className={cn(
				inputFeildVariants({
					hasLeftIcon: prefix ? "enable" : "disable",
					className,
				})
			)}
		>
			{prefix ? <span className="text-slate-400">{prefix}</span> : null}
			<Input.TextArea
				{...props}
				className="px-0 leading-3 bg-transparent border-none shadow-none outline-none focus:right-0 focus:outline-none placeholder-slate-400 active:outline-none ring-0 focus:shadow-none resize-vertical"
				autoSize={autoSize ?? { minRows: 3, maxRows: 5 }}
				showCount={showCount ?? true}
				maxLength={maxLength}
			/>
		</div>
	);
};

export default InputField;
export { TextAreaField, NumberInputField };
