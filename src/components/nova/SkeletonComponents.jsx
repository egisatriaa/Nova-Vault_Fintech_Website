import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardHeader, CardContent } from '@/components/ui/card';

export function StatCardSkeleton() {
    return (
        <Card className="border-none shadow-sm flex flex-col justify-center h-[160px] bg-muted/20">
            <CardHeader className="flex flex-row items-center gap-3 space-y-0 p-6 pb-2">
                <Skeleton className="size-10 shrink-0 rounded-xl" />
                <Skeleton className="h-4 w-20" />
            </CardHeader>
            <CardContent className="flex items-end justify-between p-6 pt-0">
                <Skeleton className="h-10 w-32" />
                <Skeleton className="h-6 w-12 rounded-md" />
            </CardContent>
        </Card>
    );
}

export function ChartSkeleton() {
    return (
        <Card className="bg-card/50 backdrop-blur-md border-border/50 shadow-sm h-[400px] flex flex-col p-6 gap-6">
            <div className="flex justify-between items-center">
                <div className="space-y-2">
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="h-4 w-48" />
                </div>
                <Skeleton className="h-10 w-24 rounded-xl" />
            </div>
            <Skeleton className="flex-1 w-full rounded-xl" />
        </Card>
    );
}

export function TransactionSkeleton() {
    return (
        <Card className="bg-card/30 border-border/50 shadow-sm p-6 space-y-4">
            <div className="flex justify-between items-center mb-6">
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-4 w-20" />
            </div>
            <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                    <div
                        key={i}
                        className="flex items-center justify-between py-2 border-b border-border/10 last:border-0"
                    >
                        <div className="flex items-center gap-4">
                            <Skeleton className="size-10 shrink-0 rounded-xl" />
                            <div className="grid gap-2">
                                <Skeleton className="h-4 w-24" />
                                <Skeleton className="h-3 w-16" />
                            </div>
                        </div>
                        <Skeleton className="h-4 w-20" />
                    </div>
                ))}
            </div>
        </Card>
    );
}

export function CardSkeleton() {
    return (
        <Card className="bg-card/30 border-border/50 shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-4 w-12" />
            </div>
            <Skeleton className="max-w-[360px] mx-auto w-full aspect-[1.586] rounded-2xl mb-6" />
            <div className="flex items-center gap-3 max-w-[360px] mx-auto">
                <Skeleton className="flex-1 h-10 rounded-xl" />
                <Skeleton className="flex-1 h-10 rounded-xl" />
            </div>
        </Card>
    );
}

export function PlanSkeleton() {
    return (
        <Card className="bg-card/30 border-border/50 shadow-sm p-6 space-y-6">
            <div className="flex justify-between items-center">
                <Skeleton className="h-6 w-20" />
                <Skeleton className="size-5" />
            </div>
            <div className="flex items-center gap-4 justify-between">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                        <Skeleton className="size-12 rounded-2xl" />
                        <Skeleton className="h-3 w-10" />
                    </div>
                ))}
            </div>
        </Card>
    );
}

export function QuickTransferSkeleton() {
    return (
        <Card className="bg-card/30 border-border/50 shadow-sm p-6 space-y-6">
            <div className="flex justify-between items-center">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="size-4" />
            </div>
            <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2">
                {[...Array(5)].map((_, i) => (
                    <div
                        key={i}
                        className="flex flex-col items-center gap-2 min-w-[50px]"
                    >
                        <Skeleton className="size-10 shrink-0 rounded-full" />
                        <Skeleton className="h-3 w-12" />
                    </div>
                ))}
            </div>
        </Card>
    );
}
