import { Pencil, Trash2 } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card'
import { Badge } from './ui/badge'

const CategoryManager = ({ categories, onEdit, onRemove }) => {
    const hasCategories = Array.isArray(categories) && categories.length > 0
    const hasCustomCategories = categories.some(cat => !cat.isDefault)

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {hasCategories && categories.map((cat) => {
                    const key = cat.id ?? cat.name
                    const isCustom = !cat.isDefault

                    return (
                        <Card
                            key={key}
                            className="hover:shadow-md transition-shadow duration-200"
                        >
                            <CardHeader className="pb-2">
                                <div className="flex items-start justify-between gap-2">
                                    <div className="min-w-0">
                                        <CardTitle className="text-base [overflow-wrap:anywhere]">{cat.name}</CardTitle>
                                        {Number(cat.defaultPercent) > 0 && (
                                            <p className="mt-1 text-sm text-muted-foreground tabular-nums">
                                                Sugestão: {cat.defaultPercent}% do que entra
                                            </p>
                                        )}
                                    </div>
                                    {/* Só o tipo criado pela pessoa leva selo: "Do app" se repetia em todos (rodada 5). */}
                                    {isCustom && <Badge variant="secondary">Meu</Badge>}
                                </div>
                                {cat.description && (
                                    <CardDescription className="mt-2 line-clamp-2">
                                        {cat.description}
                                    </CardDescription>
                                )}
                            </CardHeader>

                            {isCustom && (
                                <CardContent className="pt-2 border-t flex justify-end gap-1">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => onEdit(cat)}
                                    >
                                        <Pencil className="h-4 w-4" />
                                        Editar
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => onRemove(cat)}
                                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                        Apagar
                                    </Button>
                                </CardContent>
                            )}
                        </Card>
                    )
                })}
            </div>

            {!hasCustomCategories && (
                <p className="text-sm text-muted-foreground">
                    Estes tipos já vêm prontos e não mudam. Para ter um seu, como Saúde ou Pets, toque em "Novo tipo de gasto".
                </p>
            )}
        </div>
    )
}

export default CategoryManager