import { SelectProps } from "antd/lib";

type TagRender = SelectProps["tagRender"];

const SelectTag: TagRender = (props) => {

	const { label, value, closable, onClose } = props;

	const onPreventMouseDown = (event: React.MouseEvent<HTMLSpanElement>) => {
		event.preventDefault();
		event.stopPropagation();
	};
	return (
		<div
			onMouseDown={onPreventMouseDown}
			style={{ marginRight: 3 }}
			className="inline-flex flex-row flex-nowrap gap-0.5 text-white bg-blue-500 ps-2 rounded-md overflow-hidden my-0.5"
		>
			<span className="py-0.5">{label}</span>

			<span
				className="px-2 py-0.5 cursor-pointer hover:bg-blue-600"
				onClick={onClose}
			>
				x
			</span>
		</div>
	);
};

export default SelectTag;
