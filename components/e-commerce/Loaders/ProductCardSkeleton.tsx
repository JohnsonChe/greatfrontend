import SkeletonItem from "./SkeletonItem";
import { useId } from "react";
import { clsx } from "clsx";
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
			<ProductImageSkeleton className="product-image-skeleton mb-4" />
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
	className,
}: { productCardSkeletonSize?: number; className?: string }) => {
	return (
		<div className={clsx('product-card-skeleton-gallery', className)}>
			{Array.from({ length: productCardSkeletonSize }).map((_) => (
				<ProductCardSkeleton key={useId()} />
			))}
		</div>
	);
};
