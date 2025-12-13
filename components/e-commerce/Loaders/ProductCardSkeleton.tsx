import SkeletonItem from "./SkeletonItem";
import { useId } from "react";
export const ProductImageSkeleton = ({ className }: { className: string }) => (
	<SkeletonItem
		variant="pill"
		height="18.75em"
		width="18.75em"
		className={className}
	/>
);
export const ColorLabelSkeleton = () => <SkeletonItem />;
export const TitleLabelSkeleton = () => (
	<SkeletonItem width="10.5em" className="mb-3" />
);
export const ColorSwatchSkeleton = () => (
	<SkeletonItem variant="circle" width="1em" height="1em" />
);
export const PriceSkeleton = () => (
	<SkeletonItem width="1.891875em" height="1.25em" />
);

export const DiscountSkeleton = () => (
	<SkeletonItem width="1.733125em" height="0.9375em" />
);

export const ProductCardSkeleton = () => {
	return (
		<div className="product-card-skeleton">
			<ProductImageSkeleton className="mb-4" />
			<ColorLabelSkeleton />
			<TitleLabelSkeleton />
			<div className="price-discount">
				<PriceSkeleton />
				<DiscountSkeleton />
			</div>
			<div className="color-swatches">
				<ColorSwatchSkeleton />
				<ColorSwatchSkeleton />
			</div>
		</div>
	);
};

export const ProductCardSkeletonGallery = ({
	productCardSkeletonSize = 9,
	numOfColumns = 3,
}: { productCardSkeletonSize?: number; numOfColumns?: number }) => {
	return (
		<div
		style={
			{
				"--product-card-skeleton-gallery-cols": numOfColumns,
			} as React.CSSProperties
		}
		className="product-card-skeleton-gallery"
		>
			{Array.from({ length: productCardSkeletonSize }).map((_) => (
				<ProductCardSkeleton key={useId()} />
			))}
		</div>
	);
};
