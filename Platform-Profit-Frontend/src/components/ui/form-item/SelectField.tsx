import { FC } from "react";
import { cn } from "@utils/tailwindMergeHelper";
import { SelectTag } from ".";
import { VariantProps, cva } from "class-variance-authority";
import { Select, SelectProps } from "antd";

const SelectFieldVariants = cva(
	"custom-select w-full py-[0.13rem] bg-white border-slate-200 border-[1.5px] flex flex-row items-center flex-nowrap text-sm leading-6 rounded-md appearance-none focus:ring-2 focus:ring-blue-300 focus:outline-none text-slate-900 placeholder-slate-400 hover:border-blue-200",
);

interface SelectFieldProps
	extends SelectProps,
		VariantProps<typeof SelectFieldVariants> {}

const SelectField: FC<SelectFieldProps> = ({
	className,
	mode,
	tagRender,
	...props
}) => {
	return (
		<Select
			{...props}
			mode={mode}
			tagRender={mode === "multiple" && !tagRender ? SelectTag : tagRender}
			className={cn(SelectFieldVariants({ className }))}
		/>
	);
};

export default SelectField;
