import { FileDown, Printer } from 'lucide-react'
import { Button } from '../ui/button'
import { deliverFile } from '../../utils/fileDelivery'
import { toCSV } from '../../utils/proof'

// RF-51: levar o registro para fora do app, para servir de prova (pensão, sociedade, contador).
// A planilha abre no Excel; o PDF sai pelo "Imprimir > Salvar como PDF" do próprio celular.
function ProofButtons({ rows, fileName, title, disabled = false }) {
    return (
        <div className="print-hide flex flex-wrap gap-2">
            <Button size="sm" variant="outline" disabled={disabled} onClick={() => deliverFile(new File([toCSV(rows)], fileName, { type: 'text/csv;charset=utf-8' }), { title })}>
                <FileDown className="h-4 w-4" aria-hidden />Baixar planilha
            </Button>
            <Button size="sm" variant="outline" disabled={disabled} onClick={() => window.print()}>
                <Printer className="h-4 w-4" aria-hidden />Salvar em PDF
            </Button>
        </div>
    )
}

export default ProofButtons
