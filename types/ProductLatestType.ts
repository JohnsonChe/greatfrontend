import type { ProductDetailsType } from './ProductDetailsType'
import type { Pagination } from './ProductRatingType'

export interface ProductLatestType {
  data: ProductDetailsType[]
  pagination: Pagination
}
