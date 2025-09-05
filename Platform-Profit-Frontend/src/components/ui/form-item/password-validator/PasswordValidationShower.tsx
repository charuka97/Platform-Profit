import { FC } from "react";
import PasswordRule from "./PasswordRule";
import { IPasswordValidation } from "./PasswordValidation.interface";

interface PasswordValidationShowerProps {
	value?: IPasswordValidation;
}

const PasswordValidationShower: FC<PasswordValidationShowerProps> = ({
	value,
}) => {
	return (
		<div className="flex flex-col gap-2">
			<PasswordRule
				isValidated={value?.length}
				description={"Must be at least 8 characters"}
			/>
			<PasswordRule
				isValidated={value?.number}
				description={"Must contains at least one Number"}
			/>
			<PasswordRule
				isValidated={value?.lowercase}
				description={"Must contain at least one Lowercase letter"}
			/>
			<PasswordRule
				isValidated={value?.uppercase}
				description={"Must contain at least one Uppercase letter"}
			/>
			<PasswordRule
				isValidated={value?.specialChar}
				description={"Must contain at least one Special character"}
			/>
		</div>
	);
};

export default PasswordValidationShower;
