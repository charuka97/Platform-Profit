import { FC, ReactNode } from "react";
import { Information, Verify } from "iconsax-react";

interface PasswordRuleProps {
	description?: ReactNode;
	isValidated?: boolean | undefined;
}

const PasswordRule: FC<PasswordRuleProps> = ({ description, isValidated }) => {
	return (
		<p
			className={`flex flex-row gap-1 text-xs ${
				isValidated === undefined
					? "text-slate-500"
					: !isValidated
					? "text-red-500"
					: "text-green-500"
			}`}
		>
			{isValidated ? <Verify size={14} /> : <Information size={14} />}
			{description}
		</p>
	);
};

export default PasswordRule;
