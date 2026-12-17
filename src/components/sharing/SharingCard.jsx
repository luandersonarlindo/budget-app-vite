import { useCallback, useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Copy, Home, Lock, Store, UserMinus, Users } from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import ConfirmDialog from '../ui/confirm-dialog'
import PinSettings from '../PinSettings'
import { PIN_SETTINGS_EVENT } from '../../utils/pin'
import { hasPin, pinSupported } from '../../utils/pin'
import { vaultStatus } from '../../utils/sync'
import { whatsappShareLink } from '../../utils/weekSummary'
import { href } from '../../utils/route'
import { CONTROLLER } from '../../utils/company'
import { ROLE_LABELS, ROLE_SEES, inviteMessage, inviteWhat } from '../../utils/sharing'
import {
    acceptInvite, businessSpace, clearPendingInvite, createInvite, createSpace, deleteSpace, fetchSpaces, homeSpace,
    leaveSpace, listMembers, readInvite, readPendingInvite, removePerson, syncSpaces, useSpaces
} from '../../utils/spaces'

const KIND = {
    casa: { title: 'Casa dividida', icon: Home, start: 'Dividir os gastos da casa' },
    negocio: { title: 'Negócio dividido', icon: Store, start: 'Dividir o negócio' }
}

// Quem fez e quem conferiu, dito antes de dividir (S2-9, recomendação 2).
function WhoAnswers() {
    return (
        <p className="text-xs text-muted-foreground">
            O app é feito por uma pessoa só ({CONTROLLER.name}). A parte dividida sai trancada do seu celular e fica no banco em
            São Paulo, sem que ninguém do servidor consiga ler. <strong>Ninguém de fora revisou a segurança ainda.</strong>{' '}
            <a className="underline" href={href('/quem-responde')}>Quem responde pelo app</a>
        </p>
    )
}

function PinOffer() {
    const [open, setOpen] = useState(false)
    const [on, setOn] = useState(hasPin)
    if (on || !pinSupported()) return null
    return (
        <div className="flex flex-col gap-2 rounded-md border border-primary/40 bg-primary/5 p-3 text-sm">
            <p className="flex items-start gap-2">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                Quem pegar seu celular vê o que é "Só meu". Ligar uma senha (PIN) para abrir o app?
            </p>
            <Button size="sm" className="self-start" onClick={() => setOpen(true)}>Ligar o PIN</Button>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Senha para abrir o app</DialogTitle>
                        <DialogDescription>Fica só neste aparelho.</DialogDescription>
                    </DialogHeader>
                    <PinSettings startEditing onChange={() => { setOn(hasPin()); window.dispatchEvent(new Event(PIN_SETTINGS_EVENT)) }} />
                </DialogContent>
            </Dialog>
        </div>
    )
}

// Convite que chegou pelo link: diz quem chamou, o papel e o que a pessoa vai ver ANTES de aceitar.
function PendingInvite({ userId, userName, vaultOn, onDone }) {
    const [pending] = useState(readPendingInvite)
    const [invite, setInvite] = useState(null)
    const [error, setError] = useState(null)
    const [name, setName] = useState(userName || '')
    const [code, setCode] = useState(pending?.code || '')
    const [busy, setBusy] = useState(false)
    const [gone, setGone] = useState(false)

    useEffect(() => {
        if (!pending) return
        readInvite(pending.id).then(setInvite).catch((e) => setError(e.message))
    }, [pending])

    if (!pending || gone) return null
    const needsVault = invite && invite.role !== 'caixa' && !vaultOn
    const what = invite ? inviteWhat(invite.kind, invite.role) : ''

    return (
        <div className="space-y-3 rounded-md border border-primary p-3 text-sm" role="region" aria-label="Convite para dividir">
            {error && <p className="font-medium text-destructive">{error}</p>}
            {!invite && !error && <p>Abrindo o convite…</p>}
            {invite && (
                <>
                    <p className="font-medium">{invite.ownerName} chamou você para {what}.</p>
                    <p><strong>{ROLE_LABELS[invite.role]}.</strong> {ROLE_SEES[invite.role]}</p>
                    {invite.kind === 'negocio' && invite.role === 'socio' && (
                        <p>Se você já anota um negócio neste aparelho, ele se junta ao de {invite.ownerName}.</p>
                    )}
                    <p>Você pode sair quando quiser, e sair não avisa ninguém.</p>
                    {needsVault ? (
                        <p className="font-medium">Para entrar, ligue antes a cópia na conta (logo abaixo). É ela que guarda a chave da parte dividida.</p>
                    ) : (
                        <>
                            {invite.role !== 'caixa' && !pending.code && (
                                <div>
                                    <Label htmlFor="invite-code" className="mb-1">Código que {invite.ownerName} disse para você</Label>
                                    <Input id="invite-code" value={code} maxLength={20} autoComplete="off" autoCapitalize="characters"
                                        placeholder="XXXX-XXXX-XXXX" onChange={(e) => setCode(e.target.value)} />
                                    <p className="mt-1 text-xs text-muted-foreground">Ele não vem no link. Se não recebeu, peça por telefone ou pessoalmente.</p>
                                </div>
                            )}
                            <div>
                                <Label htmlFor="invite-name" className="mb-1">Seu nome para {invite.ownerName}</Label>
                                <Input id="invite-name" value={name} maxLength={80} onChange={(e) => setName(e.target.value)} />
                            </div>
                        </>
                    )}
                </>
            )}
            <div className="flex flex-wrap gap-2">
                {invite && !needsVault && (
                    <Button size="sm" className="min-h-11" disabled={busy || !name.trim() || (invite.role !== 'caixa' && !code.trim())} onClick={async () => {
                        setBusy(true)
                        setError(null)
                        try {
                            await acceptInvite(userId, { id: pending.id, code: code.trim() }, name.trim())
                            toast.success('Pronto, você entrou.')
                            syncSpaces(userId).catch(() => {})
                            setGone(true)
                            onDone()
                        } catch (e) {
                            setError(e.message)
                        } finally {
                            setBusy(false)
                        }
                    }}>Entrar</Button>
                )}
                <Button size="sm" variant="ghost" className="min-h-11" onClick={() => { clearPendingInvite(); setGone(true); onDone() }}>Recusar</Button>
            </div>
        </div>
    )
}

// Depois de criar o convite: o link vai pelo WhatsApp e o código, por outro caminho (D7, opção C).
function InviteCodeDialog({ sent, onClose }) {
    const open = Boolean(sent)
    return (
        <Dialog open={open} onOpenChange={(value) => { if (!value) onClose() }}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Código do convite</DialogTitle>
                    <DialogDescription>
                        Mande o link pelo WhatsApp e diga este código para a pessoa por telefone ou pessoalmente.
                        Não mande o código pelo WhatsApp: sem ele, quem vir a conversa não consegue entrar.
                    </DialogDescription>
                </DialogHeader>
                {sent && (
                    <>
                        <p className="text-center font-mono text-2xl tracking-widest" aria-label={`Código: ${sent.code.split('').join(' ')}`}>{sent.code}</p>
                        <p className="text-xs text-muted-foreground">Vale 7 dias e uma vez só, junto com o link.</p>
                        <div className="flex flex-wrap gap-2">
                            <Button onClick={() => window.open(sent.whatsapp, '_blank', 'noopener')}>Mandar o link pelo WhatsApp</Button>
                            <Button variant="outline" onClick={() => navigator.clipboard?.writeText(sent.code).then(() => toast.success('Código copiado.')).catch(() => {})}>
                                <Copy className="h-4 w-4" />Copiar o código
                            </Button>
                        </div>
                    </>
                )}
            </DialogContent>
        </Dialog>
    )
}

function SpaceBox({ userId, space, onChanged }) {
    const [members, setMembers] = useState(null)
    const [confirm, setConfirm] = useState(null)
    const [sent, setSent] = useState(null)
    const Icon = KIND[space.kind].icon
    const owner = space.role === 'dono'
    const roles = space.kind === 'casa' ? ['parceiro'] : ['socio', 'caixa', 'contador']

    useEffect(() => {
        listMembers(space.id).then(setMembers).catch(() => setMembers([]))
    }, [space.id, space.members])

    async function invite(role) {
        try {
            const { link, code } = await createInvite(userId, space, role)
            const whatsapp = whatsappShareLink(inviteMessage({ kind: space.kind, role, ownerName: space.myName, link }))
            if (code) setSent({ code, whatsapp })
            else window.open(whatsapp, '_blank', 'noopener')
        } catch (e) {
            toast.error(e.message)
        }
    }

    const others = (members || []).filter((member) => member.userId !== userId)
    return (
        <div className="space-y-3 rounded-md border p-3 text-sm">
            <p className="flex items-center gap-2 font-medium">
                <Icon className="h-4 w-4 text-primary" aria-hidden />
                {space.role === 'caixa' ? `Caixa do negócio de ${space.ownerName}` : space.role === 'contador' ? `Contas do negócio de ${space.ownerName}` : KIND[space.kind].title}
            </p>
            {space.role === 'caixa' && <p className="text-muted-foreground">Você lança as vendas em "Meu negócio". Não vê o resultado.</p>}
            {space.role === 'contador' && <p className="text-muted-foreground">Você só lê: abra em "Meu negócio". O negócio de {space.ownerName} não se mistura com o seu.</p>}
            {space.role !== 'caixa' && <ul className="space-y-1">
                <li>Você ({space.myName}): {ROLE_LABELS[space.role].toLowerCase()}</li>
                {others.map((member) => (
                    <li key={member.userId} className="flex flex-wrap items-center justify-between gap-2">
                        <span>{member.name}: {ROLE_LABELS[member.role].toLowerCase()}</span>
                        {owner && (
                            <Button size="sm" variant="ghost" className="min-h-11" onClick={() => setConfirm({ kind: 'remove', member })}>
                                <UserMinus className="h-4 w-4" />Tirar
                            </Button>
                        )}
                    </li>
                ))}
            </ul>}
            {space.kind === 'casa' && (
                <p className="text-muted-foreground">Cada gasto novo é "Só meu". Para dividir, escolha "Dividido" em "Quem vê", ao anotar ou editar o gasto.</p>
            )}
            {owner && (
                <div className="space-y-2">
                    {roles.map((role) => (
                        <div key={role} className="space-y-1">
                            <Button size="sm" variant="outline" className="h-auto whitespace-normal text-left" onClick={() => invite(role)}>
                                Chamar {role === 'caixa' ? 'um caixa' : role === 'socio' ? 'um sócio ou sócia' : role === 'contador' ? 'o contador ou contadora' : 'quem mora com você'} pelo WhatsApp
                            </Button>
                            <p className="text-xs text-muted-foreground">{ROLE_SEES[role]}</p>
                        </div>
                    ))}
                </div>
            )}
            <Button size="sm" variant="ghost" className="min-h-11 text-destructive" onClick={() => setConfirm({ kind: owner ? 'delete' : 'leave' })}>
                {owner ? 'Parar de dividir' : 'Sair'}
            </Button>
            <ConfirmDialog
                open={Boolean(confirm)}
                title={confirm?.kind === 'remove' ? `Tirar ${confirm.member.name}?` : confirm?.kind === 'delete' ? 'Parar de dividir?' : 'Sair?'}
                description={confirm?.kind === 'remove'
                    ? 'A pessoa deixa de ver o que for lançado daqui para a frente, porque a chave da parte dividida é trocada. O que ela já viu no aparelho dela continua lá.'
                    : confirm?.kind === 'delete'
                        ? 'A parte dividida some do servidor para todos. Os seus lançamentos continuam neste aparelho.'
                        : 'Ninguém é avisado. Os seus lançamentos continuam neste aparelho. Se quiser, depois apague a conta em "Minha conta".'}
                confirmLabel={confirm?.kind === 'remove' ? 'Tirar' : confirm?.kind === 'delete' ? 'Parar de dividir' : 'Sair'}
                onCancel={() => setConfirm(null)}
                onConfirm={async () => {
                    const current = confirm
                    setConfirm(null)
                    try {
                        if (current.kind === 'remove') await removePerson(space, current.member.userId)
                        else if (current.kind === 'delete') await deleteSpace(space)
                        else await leaveSpace(userId, space)
                        await fetchSpaces()
                        onChanged()
                    } catch (e) {
                        toast.error(e.message)
                    }
                }}
            />
            <InviteCodeDialog sent={sent} onClose={() => setSent(null)} />
        </div>
    )
}

// "Dividir com alguém" (passo 8: RF-44, RF-45, RF-48) em "Minha conta".
function SharingCard({ userId, userName, refreshKey = 0 }) {
    const { list } = useSpaces()
    const [vaultOn, setVaultOn] = useState(null)
    const [creating, setCreating] = useState(null)
    const [name, setName] = useState(userName || '')
    const [busy, setBusy] = useState(false)
    const [, setTick] = useState(0)

    const refresh = useCallback(() => {
        fetchSpaces().catch(() => {})
        vaultStatus(userId).then(({ status }) => setVaultOn(status === 'active')).catch(() => setVaultOn(false))
        setTick((n) => n + 1)
    }, [userId])
    useEffect(() => { refresh() }, [refresh, refreshKey])

    const home = homeSpace(list)
    const business = businessSpace(list)
    const guest = list.filter((space) => space.role === 'caixa' || space.role === 'contador')
    const canStart = (kind) => (kind === 'casa' ? !home : !business)

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Users className="h-5 w-5" />Dividir com alguém</CardTitle>
                <CardDescription>
                    A casa com quem mora com você, ou o negócio com sócio e caixa. Cada um lança no próprio celular.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
                <PendingInvite userId={userId} userName={userName} vaultOn={vaultOn} onDone={refresh} />
                {[home, business].filter(Boolean).map((space) => <SpaceBox key={space.id} userId={userId} space={space} onChanged={refresh} />)}
                {guest.map((space) => <SpaceBox key={space.id} userId={userId} space={space} onChanged={refresh} />)}
                {(home || business) && <PinOffer />}

                {vaultOn === false && (canStart('casa') || canStart('negocio')) && (
                    <p className="text-sm">Para dividir, ligue antes a <strong>cópia na conta</strong> (logo abaixo). Ela guarda a chave da parte dividida.</p>
                )}
                {vaultOn && ['casa', 'negocio'].filter(canStart).map((kind) => (
                    <Button key={kind} variant="outline" className="mr-2" onClick={() => setCreating(kind)}>{KIND[kind].start}</Button>
                ))}
                <WhoAnswers />

                <Dialog open={Boolean(creating)} onOpenChange={(open) => { if (!open) setCreating(null) }}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>{creating && KIND[creating].start}</DialogTitle>
                            <DialogDescription>
                                {creating === 'casa'
                                    ? 'Cada gasto continua "Só meu" até você escolher "Dividido". Depois você manda o convite pelo WhatsApp.'
                                    : 'Os períodos, vendas e gastos do seu negócio passam a ser vistos por quem você chamar como sócio. O caixa só lança vendas. Tudo o que mudar fica no histórico.'}
                            </DialogDescription>
                        </DialogHeader>
                        <div>
                            <Label htmlFor="space-name" className="mb-1">Seu nome para a outra pessoa</Label>
                            <Input id="space-name" value={name} maxLength={80} onChange={(e) => setName(e.target.value)} />
                        </div>
                        <WhoAnswers />
                        <Button disabled={busy || !name.trim()} onClick={async () => {
                            setBusy(true)
                            try {
                                await createSpace(userId, creating, name.trim())
                                toast.success('Pronto. Agora chame a outra pessoa pelo WhatsApp.')
                                setCreating(null)
                                refresh()
                            } catch (e) {
                                toast.error(e.message)
                            } finally {
                                setBusy(false)
                            }
                        }}>Começar</Button>
                    </DialogContent>
                </Dialog>
            </CardContent>
        </Card>
    )
}

export default SharingCard
