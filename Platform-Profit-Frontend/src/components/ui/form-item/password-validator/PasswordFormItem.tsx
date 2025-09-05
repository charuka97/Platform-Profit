import { FC, ReactNode, useState } from "react";

import {
	FormItem,
	IPasswordValidation,
	InputField,
	PasswordValidationShower,
} from "..";
import { PasswordRules } from "./PasswordValidation.interface";

interface PasswordFormItemProps {
	label?: ReactNode;
	name: string;
	placeholder?: string;
}

const PasswordFormItem: FC<PasswordFormItemProps> = ({
	label,
	name,
	placeholder,
	...props
}) => {
	const [validation, setValidation] = useState<IPasswordValidation>({
		required: undefined,
		length: undefined,
		number: undefined,
		lowercase: undefined,
		uppercase: undefined,
		specialChar: undefined,
	});

	const passwordRules: PasswordRules = {
		required: {
			rule: (value: string) => value?.length > 0,
			message: "Password is required",
		},
		length: {
			rule: (value: string) => value?.length >= 8,
			message: "Must be at least 8 characters",
		},
		number: {
			rule: (value: string) => /[0-9]/.test(value),
			message: "Must contain at least one number",
		},
		lowercase: {
			rule: (value: string) => /[a-z]/.test(value),
			message: "Must contain at least one lowercase letter",
		},
		uppercase: {
			rule: (value: string) => /[A-Z]/.test(value),
			message: "Must contain at least one uppercase letter",
		},
		specialChar: {
			rule: (value: string) => /[^A-Za-z0-9]/.test(value),
			message: "Must contain at least one special character",
		},
	};

	const validatePassword = (value: string) => {
		const newValidation: IPasswordValidation = {};

		for (const rule in passwordRules) {
			const key = rule as keyof IPasswordValidation;
			newValidation[key] = value ? passwordRules?.[key]?.rule(value) : false;
		}

		setValidation(newValidation);
	};

	const checkPrice = (_: any, value: string) => {
		validatePassword(value);
		for (const rule in passwordRules) {
			const key = rule as keyof IPasswordValidation;
			if (!passwordRules[key]?.rule(value)) {
				return Promise.reject(new Error(passwordRules?.[key]?.message));
			}
		}
		return Promise.resolve();
	};

	return (
		<div className="flex flex-col">
			<FormItem
				{...props}
				label={label}
				name={name}
				help={false}
				rules={[{ validator: checkPrice }]}
			>
				<InputField type="password" placeholder={placeholder} />
			</FormItem>
			<PasswordValidationShower value={validation} />
		</div>
	);
};

export default PasswordFormItem;
