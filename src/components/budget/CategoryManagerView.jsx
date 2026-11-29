import { Button } from '../ui/button'
import PageHeader from '../patterns/PageHeader'
import { ArrowLeft } from 'lucide-react'
import ErrorAlert from '../ui/error-alert'
import CategoryManager from '../CategoryManager'

/**
 * CategoryManagerView - Tela de gerenciamento de categorias
 * 
 * Props:
 * - categories: array
 *     Array of category objects with id and name
 *     
 * - categoryError: string | null
 *     Error message to display (null if no error)
 *     
 * - onBack: function
 *     Callback to navigate back to budget list (tela = 'lista')
 *     
 * - onAddCategory: function
 *     Callback to navigate to category form for creation (tela = 'formularioCategoria')
 *     
 * - onEditCategory: function(category)
 *     Callback when user clicks edit on a category
 *     Must navigate to category form (tela = 'formularioCategoria')
 *     
 * - onDeleteCategory: function(category)
 *     Callback when user clicks delete on a category
 *     Expected to validate if category is in use before removing
 *     
 * - onClearError: function
 *     Callback to clear the category error message
 */

function CategoryManagerView({
    categories,
    categoryError,
    onBack,
    onAddCategory,
    onEditCategory,
    onDeleteCategory,
    onClearError
}) {
    return (
        <div>
            <ErrorAlert message={categoryError} onClose={onClearError} />

            <PageHeader
                title="Tipos de gasto"
                description="Os grupos em que os gastos de cada mês são divididos, com a porcentagem sugerida."
                before={(
                    <Button variant="ghost" size="sm" className="-ml-2 self-start" onClick={onBack}>
                        <ArrowLeft className="h-4 w-4" aria-hidden />
                        Ver todos os meses
                    </Button>
                )}
                action={<Button onClick={onAddCategory}>Novo tipo de gasto</Button>}
            />

            <CategoryManager
                categories={categories}
                onEdit={onEditCategory}
                onRemove={onDeleteCategory}
                onAddNew={onAddCategory}
            />
        </div>
    )
}

export default CategoryManagerView
