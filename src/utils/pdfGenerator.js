import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generateBill = (data) => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;

    // Colors
    const primaryColor = [37, 99, 235]; // Blue
    const secondaryColor = [100, 116, 139]; // Gray

    // Header
    doc.setFontSize(20);
    doc.setTextColor(...primaryColor);
    doc.text("INVOICE", pageWidth - 20, 20, { align: 'right' });

    doc.setFontSize(10);
    doc.setTextColor(...secondaryColor);
    doc.text("Original for Recipient", pageWidth - 20, 26, { align: 'right' });

    // Company Info (Mock Amazon-like)
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text("JAY VEER ENTERPRISE", 20, 20);

    doc.setFontSize(10);
    doc.setTextColor(...secondaryColor);
    doc.text("GST Registration No: 24DUYPP9781E1ZO", 20, 36);
    doc.text("Gokuldham Township", 20, 26);
    doc.text("Dindoli, Surat", 20, 31);

    // Line
    doc.setDrawColor(226, 232, 240);
    doc.line(20, 45, pageWidth - 20, 45);

    // Bill Details
    const startY = 55;

    doc.setFontSize(10);
    doc.setTextColor(...secondaryColor);
    doc.text("Bill To:", 20, startY);

    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text(data.customerName || "Valued Customer", 20, startY + 6);
    doc.text(data.customerNumber || "", 20, startY + 12);

    doc.setFontSize(10);
    doc.setTextColor(...secondaryColor);
    doc.text("Invoice Date:", pageWidth - 60, startY);
    // doc.text("Invoice #:", pageWidth - 60, startY + 6);

    doc.setTextColor(0, 0, 0);
    doc.text(new Date().toLocaleDateString(), pageWidth - 20, startY, { align: 'right' });
    // doc.text(`INV-${Math.floor(Math.random() * 100000)}`, pageWidth - 20, startY + 6, { align: 'right' });

    // Table
    const tableColumn = ["Product Description", "Qty", "Price", "Tax", "Total"];
    const tableRows = [];

    let grandSubtotal = 0;
    let grandTaxAmount = 0;
    let grandTotal = 0;

    data.items.forEach(item => {
        const price = parseFloat(item.price);
        const qty = parseInt(item.qty);
        const taxPercent = parseFloat(item.tax) || 0;

        const subtotal = price * qty;
        const taxAmount = subtotal * (taxPercent / 100);
        const total = subtotal + taxAmount;

        grandSubtotal += subtotal;
        grandTaxAmount += taxAmount;
        grandTotal += total;

        tableRows.push([
            item.productName,
            qty,
            `Rs. ${price.toFixed(2)}`,
            `${taxPercent}%`,
            `Rs. ${total.toFixed(2)}`
        ]);
    });

    autoTable(doc, {
        startY: startY + 20,
        head: [tableColumn],
        body: tableRows,
        theme: 'plain',
        headStyles: {
            fillColor: [248, 250, 252],
            textColor: [15, 23, 42],
            fontStyle: 'bold',
            halign: 'left'
        },
        styles: {
            fontSize: 10,
            cellPadding: 5,
            lineColor: [226, 232, 240],
            lineWidth: { bottom: 0.1 }
        },
        columnStyles: {
            0: { cellWidth: 'auto' },
            1: { cellWidth: 20, halign: 'center' },
            2: { cellWidth: 30, halign: 'right' },
            3: { cellWidth: 20, halign: 'right' },
            4: { cellWidth: 30, halign: 'right' }
        }
    });

    // Totals
    const finalY = doc.lastAutoTable.finalY + 10;

    doc.setFontSize(10);
    doc.setTextColor(...secondaryColor);
    doc.text("Subtotal:", pageWidth - 60, finalY);
    doc.text("Total Tax:", pageWidth - 60, finalY + 6);

    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.font = "helvetica";
    doc.setFont("helvetica", "bold");
    doc.text("Grand Total:", pageWidth - 70, finalY + 14);

    doc.setFont("helvetica", "normal");
    doc.text(`Rs. ${grandSubtotal.toFixed(2)}`, pageWidth - 20, finalY, { align: 'right' });
    doc.text(`Rs. ${grandTaxAmount.toFixed(2)}`, pageWidth - 20, finalY + 6, { align: 'right' });

    doc.setFont("helvetica", "bold");
    doc.setTextColor(...primaryColor);
    doc.text(`Rs. ${grandTotal.toFixed(2)}`, pageWidth - 20, finalY + 14, { align: 'right' });

    // Footer
    doc.setFontSize(10);
    doc.setTextColor(...secondaryColor);
    doc.setFont("helvetica", "normal");
    doc.text("Thank you for your business!", pageWidth / 2, 280, { align: 'center' });

    doc.save(`invoice_${data.customerName || 'customer'}.pdf`);
};
