"use client";

import { useRef, useEffect } from "react";
import { Camera, Loader2 } from "lucide-react";
import { toast } from "sonner";
import useFetch from "@/hooks/use-fetch";
import { scanReceipt } from "@/actions/transaction";

export function ReceiptScanner({ onScanComplete }) {
  const fileInputRef = useRef(null);

  const {
    loading: scanReceiptLoading,
    fn: scanReceiptFn,
    data: scannedData,
  } = useFetch(scanReceipt);

  const handleReceiptScan = async (file) => {
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size should be less than 5MB");
      return;
    }

    await scanReceiptFn(file);
  };

 const onScanRef = useRef(onScanComplete);
useEffect(() => {
  onScanRef.current = onScanComplete;
}, [onScanComplete]);

useEffect(() => {
  if (!scannedData || scanReceiptLoading) return;

  // Gemini returns {} when the image is not a receipt, which parses into
  // NaN / Invalid Date. Reject that instead of writing it into the form.
  if (!Number.isFinite(scannedData.amount)) {
    toast.error("Couldn't read a receipt from that image");
    return;
  }

  onScanRef.current(scannedData); // stable ref call
}, [scanReceiptLoading, scannedData]);


  return (
    <div>
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/*"
        capture="environment"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleReceiptScan(file);
        }}
      />
      <button
        type="button"
        className="flex w-full cursor-pointer items-center gap-3 rounded-[12px] border-[1.5px] border-dashed border-brand/50 bg-brand-soft px-4 py-3.5 text-left transition-colors hover:border-brand disabled:cursor-not-allowed disabled:opacity-70"
        onClick={() => fileInputRef.current?.click()}
        disabled={scanReceiptLoading}
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-brand text-on-brand">
          {scanReceiptLoading ? (
            <Loader2 className="size-5 animate-spin" />
          ) : (
            <Camera className="size-5" />
          )}
        </span>
        <span className="min-w-0">
          <span className="block font-semibold text-brand-text">
            {scanReceiptLoading ? "Scanning Receipt..." : "Scan Receipt with AI"}
          </span>
          <span className="block text-[12.5px] text-muted-foreground">
            Snap or upload a receipt and the amount, date and category fill in for you.
          </span>
        </span>
      </button>
    </div>
  );
}