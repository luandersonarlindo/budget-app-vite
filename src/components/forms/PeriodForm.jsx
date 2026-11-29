import { useState } from 'react'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import FieldError from '../ui/field-error';
import { monthKey, monthLabel } from '../../utils/months'

export default function PeriodForm({ period, onSave, onCancel }) {
    const [name, setName] = useState(() => period?.name || monthLabel(monthKey()))
    const [error, setError] = useState(null)

    return (
        <Card className="max-w-xl">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <CardTitle>{period ? 'Editar período' : 'Novo período'}</CardTitle>
                </div>
            </CardHeader>

            <CardContent className="space-y-4">
                <div>
                    <Label className="mb-2" htmlFor="periodName">Nome do período</Label>
                    <Input
                        id="periodName"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex: Maio 2026"
                        aria-invalid={Boolean(error)}
                    />
                    <p className="mt-1 text-sm text-muted-foreground">Ex.: Novembro 2026. Depois você anota as vendas e os gastos dentro dele.</p>
                    <FieldError message={error} />
                </div>

                <div className="flex gap-2 justify-end">
                    <Button variant="outline" onClick={onCancel}>
                        Cancelar
                    </Button>
                    <Button
                        onClick={() => {
                            if (!name.trim()) {
                                setError('Escreva o nome do período. Ex.: Novembro 2026')
                                return
                            }
                            onSave(name.trim())
                        }}
                    >
                        Salvar
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}
