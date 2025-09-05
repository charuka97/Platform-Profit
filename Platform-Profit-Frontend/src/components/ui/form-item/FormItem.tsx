import { Form } from "antd";
import { twMerge } from "tailwind-merge";
import { FC, ReactNode } from "react";
import { FormItemProps as AntdFormItemProps } from "antd/lib/form";
interface formItemProps extends AntdFormItemProps {
	isRequired?: boolean;
	labelRightsideElement?: ReactNode;
}

const FormItem: FC<formItemProps> = ({
	label,
	labelRightsideElement,
	children,
	className,
	isRequired = true,
	...props
}) => {
	return (
		<div className={twMerge("block", className)}>
			{label ? (
				<div className="flex flex-row justify-between">
					<h5 className="mb-1 text-sm text-slate-500">
						{label}
						{isRequired ? <span className="text-red-500">*</span> : null}
					</h5>
					{labelRightsideElement}
				</div>
			) : null}
			<Form.Item {...props} className={twMerge("w-full mb-0")}>
				{children}
			</Form.Item>
		</div>
	);
};

export default FormItem;
