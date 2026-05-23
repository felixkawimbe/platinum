import React, { useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Shipment } from '../types';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Download, FileText, X, Printer, ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';

interface ShipmentReceiptProps {
  shipment: Shipment;
  onClose: () => void;
}

export default function ShipmentReceipt({ shipment, onClose }: ShipmentReceiptProps) {
  const receiptRef = useRef<HTMLDivElement>(null);

  const downloadPDF = async () => {
    if (!receiptRef.current) return;
    
    const canvas = await html2canvas(receiptRef.current, {
      scale: 2,
      backgroundColor: '#ffffff'
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a5'
    });

    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Receipt-${shipment.tracking_number}.pdf`);
  };

  const handlePrint = () => {
    // Ensure window is focused so print dialog can trigger in all browsers
    window.focus();
    // Brief delay to allow browser to prepare for printing
    setTimeout(() => {
      window.print();
    }, 100);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 print:p-0 print:block print:bg-white print:static overflow-y-auto">
      <style>{`
        @media print {
          @page {
            size: 57mm auto;
            margin: 0;
          }
          /* Standard reset for print */
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
          }
          /* Hide everything by default */
          body * {
            visibility: hidden !important;
          }
          /* Show specifically the print content container and its children */
          .print-content, .print-content * {
            visibility: visible !important;
          }
          /* Force placement at fixed coordinates for single-page thermal print */
          .print-content {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 57mm !important;
            min-height: 100% !important;
            padding: 4mm !important;
            margin: 0 !important;
            display: block !important;
          }
          /* Ensure no weird UI artifacts appear */
          .no-print {
            display: none !important;
          }
        }
      `}</style>
      <div className="bg-white rounded-[2.5rem] max-w-md w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300 print:shadow-none print:max-w-none print:w-full print:rounded-none">
        
        {/* Controls */}
        <div className="p-6 border-b border-[#d2d2d7]/30 flex justify-between items-center bg-[#f5f5f7] no-print">
          <div className="flex items-center gap-2">
            <button 
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-white border border-[#d2d2d7]/30 rounded-full text-[12px] font-bold text-[#1d1d1f] hover:bg-gray-50 flex items-center gap-2 shadow-sm active:scale-95 transition-all"
            >
              <ArrowLeft size={16} />
              <span>Back</span>
            </button>
            <div className="h-4 w-[1px] bg-[#d2d2d7]/50 mx-2" />
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-[#86868b]">Receipt</h3>
          </div>
          <div className="flex items-center gap-3">
            <button 
              type="button"
              onClick={handlePrint}
              className="bg-[#0071e3] text-white px-5 py-2 rounded-full text-[12px] font-bold shadow-apple hover:bg-[#005bb5] transition-all flex items-center gap-2"
            >
              <Printer size={16} />
              <span>Print</span>
            </button>
            <button 
              type="button"
              onClick={downloadPDF}
              className="bg-white border border-[#d2d2d7]/30 text-[#1d1d1f] p-2.5 rounded-full hover:bg-gray-50 transition-all shadow-sm active:scale-95"
              title="Download PDF"
            >
              <Download size={18} />
            </button>
            <button 
              onClick={onClose}
              className="bg-white border border-[#d2d2d7]/30 text-[#86868b] p-2.5 rounded-full hover:bg-gray-50 transition-all active:scale-95"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Receipt Content */}
        <div className="p-6 print:p-0 space-y-8 print:space-y-4 print-content" ref={receiptRef}>
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-xl font-black tracking-tighter text-[#1d1d1f] mb-1 uppercase">Platinum <span className="text-[#0071e3]">Courier Services</span></h2>
              <p className="text-[11px] font-bold text-[#86868b] uppercase tracking-widest">Precision Logistics Hub</p>
              <div className="mt-4 text-[12px] font-medium text-[#86868b] leading-relaxed">
                <p>Plot 1234, Great North Road</p>
                <p>Lusaka, Zambia</p>
                <p className="mt-1 text-[#1d1d1f]">+260 971 000 000</p>
              </div>
            </div>
            <div className="bg-[#f5f5f7] p-2.5 rounded-2xl border border-[#d2d2d7]/20 qr-container">
              <QRCodeSVG value={shipment.tracking_number} size={72} level="H" />
            </div>
          </div>

          <div className="grid grid-cols-2 print:grid-cols-1 gap-6 border-y border-[#d2d2d7]/30 py-6 print:py-4 print:gap-4">
            <div className="space-y-3">
              <p className="text-[11px] font-bold text-[#86868b] uppercase tracking-widest">From</p>
              <div className="space-y-1">
                <h4 className="text-[14px] font-bold text-[#1d1d1f]">{shipment.sender_name}</h4>
                <p className="text-[12px] font-medium text-[#86868b]">{shipment.origin}</p>
                <p className="text-[11px] font-medium text-[#86868b]">{shipment.sender_phone || 'No phone'}</p>
              </div>
            </div>
            <div className="space-y-3">
              <p className="text-[11px] font-bold text-[#86868b] uppercase tracking-widest">To</p>
              <div className="space-y-1">
                <h4 className="text-[14px] font-bold text-[#1d1d1f]">{shipment.receiver_name}</h4>
                <p className="text-[12px] font-medium text-[#86868b]">{shipment.destination}</p>
                <p className="text-[11px] font-medium text-[#86868b]">{shipment.receiver_phone || 'No phone'}</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <DetailRow label="Tracking" value={shipment.tracking_number} valueClass="text-[#0071e3] font-bold" />
            <DetailRow label="Date" value={format(new Date(shipment.created_at || Date.now()), 'PPP')} />
            {shipment.estimated_delivery && (
              <DetailRow label="Est. Ready" value={shipment.estimated_delivery} valueClass="text-[#0071e3] font-bold" />
            )}
            <DetailRow label="Size" value={shipment.parcel_size?.toUpperCase() || 'STANDARD'} />
            
            {shipment.dispatch_method && (
              <DetailRow label="Dispatch Method" value={shipment.dispatch_method.toUpperCase()} valueClass="text-black font-bold" />
            )}
            {shipment.dispatch_company_driver && (
              <DetailRow label="Carrier/Driver" value={shipment.dispatch_company_driver} />
            )}
            {shipment.dispatch_date && (
              <DetailRow 
                label="Dispatch Time" 
                value={(() => {
                  try {
                    return format(new Date(shipment.dispatch_date), 'PP p');
                  } catch (e) {
                    return shipment.dispatch_date;
                  }
                })()} 
              />
            )}
            
            {shipment.product_description && (
              <div className="pt-2 border-t border-[#d2d2d7]/10">
                <p className="text-[10px] font-bold text-[#86868b] uppercase tracking-widest mb-1 text-left">Description</p>
                <p className="text-[12px] font-medium text-[#1d1d1f] leading-relaxed italic text-left">
                  "{shipment.product_description}"
                </p>
              </div>
            )}
            
            <div className="pt-4 mt-4 print:mt-2 print:pt-2 border-t border-[#d2d2d7]/30 flex justify-between items-center">
              <span className="text-[14px] font-bold text-[#1d1d1f]">Total Investment</span>
              <span className="text-xl font-bold text-[#1d1d1f]">K {shipment.price?.toLocaleString() || '0.00'}</span>
            </div>
          </div>

          <div className="bg-[#f5f5f7] p-6 rounded-2xl border border-[#d2d2d7]/30">
            <p className="text-[10px] font-bold text-[#86868b] leading-relaxed text-center uppercase tracking-widest leading-relaxed">
              Scan the QR code or visit our platform to monitor progress. <br />
              Thank you for trusting Platinum Courier Services.
            </p>
          </div>
        </div>

        <div className="p-6 bg-[#f5f5f7] grid grid-cols-2 gap-4 border-t border-[#d2d2d7]/10 no-print">
           <button 
             type="button"
             onClick={onClose}
             className="w-full py-3 bg-white border border-[#d2d2d7]/30 rounded-full text-[13px] font-bold text-[#1d1d1f] hover:bg-gray-50 flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98]"
           >
             <X size={16} className="text-[#86868b]" />
             <span>Exit</span>
           </button>
           <button 
             type="button"
             onClick={handlePrint}
             className="w-full py-3 bg-[#0071e3] text-white rounded-full text-[13px] font-bold shadow-apple hover:bg-[#005bb5] flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
           >
             <Printer size={16} />
             <span>Print Receipt</span>
           </button>
        </div>
        <div className="pb-6 pt-2 bg-[#f5f5f7] flex flex-col items-center no-print">
           <p className="text-[9px] font-bold text-[#d2d2d7] uppercase tracking-[0.3em]">Operational Token Ref: {shipment.id?.substring(0,12) || 'NEW-SHIPMENT'}</p>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value, valueClass = "text-[#1d1d1f]" }: { label: string, value: string, valueClass?: string }) {
  return (
    <div className="flex justify-between items-center text-[13px]">
      <span className="font-bold text-[#86868b] uppercase tracking-widest">{label}</span>
      <span className={`font-semibold ${valueClass}`}>{value}</span>
    </div>
  );
}
