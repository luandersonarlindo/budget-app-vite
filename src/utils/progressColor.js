export function getProgressColor(percentual) {
    if (percentual >= 90) return '[&>div]:bg-destructive'
    if (percentual >= 70) return '[&>div]:bg-warning'
    return '[&>div]:bg-success'
}