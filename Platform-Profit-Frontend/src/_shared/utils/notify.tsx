/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { Add } from "iconsax-react";
import { notification } from "antd";

type NotifyTypes = "success" | "info" | "warning" | "error";

const getIcon = (type: NotifyTypes) => {
	switch (type) {
		case "success":
			return "/src/assets/images/alert/tick-circle-green.svg";
		case "error":
			return "/src/assets/images/alert/info-circle-red.svg";
		case "warning":
			return "/src/assets/images/alert/danger-yellow.svg";
		default:
			return "/src/assets/images/alert/tick-circle-green.svg";
	}
};

export const notify = (type: NotifyTypes, title: string, message: string) => {
	notification[type]({
		message: title,
		description: message,
		placement: "topRight",
		duration: 2.5,
		icon: <img src={getIcon(type)} alt="" />,
		closeIcon: <Add className="rotate-45 text-2xl"/>,
	});
};
