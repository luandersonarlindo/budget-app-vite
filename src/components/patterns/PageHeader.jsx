import { cn } from '@/lib/utils'

// Cabeçalho padrão das telas (modelo CabecalhoPagina do Formandos): um título (o único h1 da tela),
// no máximo uma frase de apoio e, à direita, a ação principal. O título é pesado e um pouco largo,
// como o valor escrito numa nota (mundo "A cédula"); a marca não precisa de faixa lateral.
//   before: acima do título (ex.: botão "Ver todos os meses")
//   action: a ação principal (no máximo uma; outras ações ficam abaixo, em `children`)
export default function PageHeader({ title, description, action, before, children, className }) {
    return (
        <header className={cn('mb-6 flex flex-col gap-3', className)}>
            {before}
            <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
                <div className="min-w-0 flex-1 basis-64">
                    <h1 className={`titulo leading-tight text-balance [overflow-wrap:anywhere] ${typeof title === 'string' && title.length > 28 ? 'text-[1.25rem] md:text-[1.5rem]' : 'text-[1.75rem] md:text-[2rem]'}`}>{title}</h1>
                    {description ? <p className="mt-1.5 max-w-2xl text-muted-foreground text-pretty">{description}</p> : null}
                </div>
                {action ? <div className="flex min-w-0 max-w-full flex-wrap gap-2">{action}</div> : null}
            </div>
            {children ? <div className="flex flex-wrap gap-2">{children}</div> : null}
        </header>
    )
}
