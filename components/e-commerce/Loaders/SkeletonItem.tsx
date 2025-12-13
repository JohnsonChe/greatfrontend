import { clsx } from "clsx";
import "./SkeletonItem.css";

type SkeletonItemProps = {
	width?: string;
	height?: string;
	animation?: "pulse" | "shimmer";
	variant?: "rectangle" | "circle" | "pill";
	className?: string;
};
const SkeletonItem = ({
	width,
	height,
	animation = "pulse",
	variant = "pill",
	className = "",
}: SkeletonItemProps) => {
	return (
		<span
			className={clsx(
				"skeleton-item",
				`${animation}`,
				variant === "pill" && "pill",
				variant === "circle" && "circle",
				className,
			)}
			style={
				{
					...(width ? { "--skeleton-item-width": width } : {}),
					...(height ? { "--skeleton-item-height": height } : {}),
				} as React.CSSProperties
			}
		/>
	);
};

export default SkeletonItem;
