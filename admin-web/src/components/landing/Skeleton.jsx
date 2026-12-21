import React from 'react';

export function SkeletonBox({ className = '' }) {
  return <div className={`landing-shimmer rounded-xl ${className}`} aria-hidden="true" />;
}

export function WalletBalanceSkeleton() {
  return (
    <div className="p-4 rounded-2xl bg-white border border-[#EAE7F1] space-y-3" aria-busy="true">
      <div className="flex items-center justify-between">
        <SkeletonBox className="h-3.5 w-24 rounded-md" />
        <SkeletonBox className="h-6 w-12 rounded-full" />
      </div>
      <SkeletonBox className="h-7 w-36 rounded-lg" />
      <SkeletonBox className="h-2.5 w-28 rounded-md" />
    </div>
  );
}

export function TransactionsSkeleton({ rows = 3 }) {
  return (
    <div className="space-y-2.5" aria-busy="true">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="flex items-center justify-between p-2.5 rounded-xl bg-white/80 border border-[#EAE7F1]"
        >
          <div className="flex items-center gap-2.5">
            <SkeletonBox className="w-8 h-8 rounded-lg" />
            <div className="space-y-1.5">
              <SkeletonBox className="h-3 w-24 rounded" />
              <SkeletonBox className="h-2.5 w-16 rounded" />
            </div>
          </div>
          <SkeletonBox className="h-3.5 w-14 rounded" />
        </div>
      ))}
    </div>
  );
}

export function FinancialCardSkeleton() {
  return (
    <div className="p-5 rounded-2xl bg-white border border-[#EAE7F1] space-y-4" aria-busy="true">
      <div className="flex items-center justify-between">
        <SkeletonBox className="w-10 h-10 rounded-xl" />
        <SkeletonBox className="h-5 w-16 rounded-full" />
      </div>
      <SkeletonBox className="h-6 w-32 rounded-lg" />
      <SkeletonBox className="h-3 w-full rounded" />
      <SkeletonBox className="h-3 w-3/4 rounded" />
    </div>
  );
}

export function CounterSkeleton() {
  return (
    <div className="p-5 rounded-2xl bg-white border border-[#EAE7F1] space-y-2.5" aria-busy="true">
      <SkeletonBox className="w-9 h-9 rounded-xl" />
      <SkeletonBox className="h-7 w-24 rounded-lg" />
      <SkeletonBox className="h-3 w-28 rounded" />
    </div>
  );
}

export function TicketSkeleton() {
  return (
    <div className="p-4 rounded-2xl bg-white border border-[#EAE7F1] space-y-3" aria-busy="true">
      <div className="flex justify-between items-center">
        <SkeletonBox className="h-4 w-24 rounded" />
        <SkeletonBox className="h-5 w-20 rounded-full" />
      </div>
      <SkeletonBox className="h-10 w-full rounded-xl" />
      <div className="flex justify-between">
        <SkeletonBox className="h-3 w-16 rounded" />
        <SkeletonBox className="h-3 w-16 rounded" />
      </div>
    </div>
  );
}

export function PhoneSkeleton() {
  return (
    <div
      className="w-[300px] sm:w-[322px] rounded-[48px] bg-[#1F1836] p-[11px] shadow-card border border-white/15"
      aria-busy="true"
    >
      <div className="bg-[#F8F7FC] rounded-[38px] p-4 min-h-[620px] sm:min-h-[655px] flex flex-col justify-between">
        <div className="space-y-4">
          <div className="w-24 h-5 mx-auto rounded-full bg-[#252238]/10" />
          <div className="flex items-center justify-between">
            <div className="space-y-1.5">
              <SkeletonBox className="h-3 w-20 rounded" />
              <SkeletonBox className="h-4 w-32 rounded" />
            </div>
            <SkeletonBox className="w-10 h-10 rounded-full" />
          </div>
          <SkeletonBox className="h-36 w-full rounded-2xl" />
          <div className="grid grid-cols-2 gap-2.5">
            <SkeletonBox className="h-10 w-full rounded-xl" />
            <SkeletonBox className="h-10 w-full rounded-xl" />
          </div>
          <TransactionsSkeleton rows={3} />
        </div>
        <div className="w-28 h-1 mx-auto rounded-full bg-[#252238]/15" />
      </div>
    </div>
  );
}
