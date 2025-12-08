import PDFTableCell from "./PDFTableCell";

interface RowProps {
  className?: string;
  row: any[];
  rowIndex: number;
  columnWidths?: string[];
  rowColumnWidths?: Record<number, string[]>;
  totalColumns: number;
  pdfBodyRowStyles?: React.CSSProperties;
  pdfBodyCellStyles?: React.CSSProperties;
  pdfBodyCellClassName?: string;
}

const PDFTableRow: React.FC<RowProps> = ({ 
  className, 
  row, 
  rowIndex,
  columnWidths, 
  rowColumnWidths,
  totalColumns,
  pdfBodyRowStyles, 
  pdfBodyCellStyles, 
  pdfBodyCellClassName 
}) => {
  // Use custom widths for this row if specified, otherwise use default columnWidths
  const widthsForThisRow = rowColumnWidths?.[rowIndex] || columnWidths;
  
  // Calculate colspan: if row has fewer cells than total columns, span accordingly
  const cellCount = row.length;
  const colspan = cellCount < totalColumns ? Math.ceil(totalColumns / cellCount) : 1;
  
  return (
    <>
      <tr style={pdfBodyRowStyles} className={className}>
        {row.map((cell, j) => (
          <PDFTableCell 
            key={j} 
            width={widthsForThisRow?.[j]} 
            colspan={colspan}
            pdfBodyCellStyles={pdfBodyCellStyles} 
            className={pdfBodyCellClassName}
          >
            {cell}
          </PDFTableCell>
        ))}
      </tr>
    </>
  );
};

export default PDFTableRow;
