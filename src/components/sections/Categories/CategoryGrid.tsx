import type { CategoryItem } from '../../../types/category'
import CategoryCard from './CategoryCard'

type CategoryGridProps = {
  categories: CategoryItem[]
}

const CategoryGrid = ({ categories }: CategoryGridProps) => {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {categories.map((category, index) => (
        <CategoryCard key={category.id} category={category} index={index} />
      ))}
    </div>
  )
}

export default CategoryGrid
