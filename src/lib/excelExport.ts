import ExcelJS from "exceljs";

export interface Transaction {
  date: string;
  description: string;
  debit: string;
  credit: string;
  balance: string;
  cheque_number: string;
  category: string;
  uncertain?: string;
}

export interface ExportOptions {
  bankName?: string;
  currencySymbol?: string;
  transactions: Transaction[];
  filename?: string;
}

/**
 * Generate and download Excel file client-side using ExcelJS
 */
export async function downloadExcel(options: ExportOptions): Promise<void> {
  const { bankName, currencySymbol = "₹", transactions, filename } = options;

  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Bank Statement");

  // Set column widths
  worksheet.columns = [
    { key: "date", width: 12 },
    { key: "description", width: 40 },
    { key: "debit", width: 15 },
    { key: "credit", width: 15 },
    { key: "balance", width: 15 },
    { key: "cheque_number", width: 15 },
    { key: "category", width: 20 },
  ];

  // Add title row
  if (bankName) {
    const titleRow = worksheet.addRow([`${bankName} - Bank Statement`]);
    titleRow.font = { bold: true, size: 14 };
    titleRow.alignment = { horizontal: "center" };
    worksheet.mergeCells(`A1:G1`);
    worksheet.addRow([]); // Empty row
  }

  // Add header row
  const headerRow = worksheet.addRow([
    "Date",
    "Description",
    `Debit (${currencySymbol})`,
    `Credit (${currencySymbol})`,
    `Balance (${currencySymbol})`,
    "Cheque No.",
    "Category",
  ]);

  headerRow.font = { bold: true };
  headerRow.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FFE0E0E0" },
  };
  headerRow.border = {
    bottom: { style: "thin" },
  };

  // Add transaction rows
  transactions.forEach((tx) => {
    const row = worksheet.addRow([
      tx.date,
      tx.description,
      tx.debit,
      tx.credit,
      tx.balance,
      tx.cheque_number,
      tx.category,
    ]);

    // Highlight uncertain rows in yellow
    if (tx.uncertain === "true") {
      row.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFFFFF00" },
      };
    }

    // Right-align numeric columns
    [3, 4, 5].forEach((colNum) => {
      const cell = row.getCell(colNum);
      cell.alignment = { horizontal: "right" };
    });
  });

  // Auto-filter
  worksheet.autoFilter = {
    from: { row: bankName ? 3 : 1, column: 1 },
    to: { row: bankName ? 3 : 1, column: 7 },
  };

  // Freeze header row
  worksheet.views = [
    {
      state: "frozen",
      ySplit: bankName ? 3 : 1,
    },
  ];

  // Generate buffer
  const buffer = await workbook.xlsx.writeBuffer();

  // Download file
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download =
    filename || `bank-statement-${new Date().toISOString().slice(0, 10)}.xlsx`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Client-side balance verification
 * Returns array of row indices with balance mismatches
 */
export function verifyBalances(
  transactions: Transaction[]
): { rowIndex: number; expected: number; actual: number }[] {
  const errors: { rowIndex: number; expected: number; actual: number }[] = [];

  for (let i = 1; i < transactions.length; i++) {
    const prev = transactions[i - 1];
    const current = transactions[i];

    // Parse numeric values (remove commas)
    const prevBalance = parseFloat(prev.balance.replace(/,/g, "")) || 0;
    const debit = parseFloat(current.debit.replace(/,/g, "")) || 0;
    const credit = parseFloat(current.credit.replace(/,/g, "")) || 0;
    const currentBalance = parseFloat(current.balance.replace(/,/g, "")) || 0;

    // Calculate expected balance
    const expected = prevBalance - debit + credit;

    // Check if mismatch (allow 0.05 tolerance for rounding)
    if (Math.abs(expected - currentBalance) > 0.05) {
      errors.push({
        rowIndex: i,
        expected,
        actual: currentBalance,
      });
    }
  }

  return errors;
}
