import PDFTableCell from "./PDFTableCell";

interface RowProps {
  className?: string;
  row: any[];
  columnWidths?: string[];
  pdfBodyRowStyles?: React.CSSProperties;
  pdfBodyCellStyles?: React.CSSProperties;
  pdfBodyCellClassName?: string;
}

const PDFTableRow: React.FC<RowProps> = ({ className, row, columnWidths, pdfBodyRowStyles, pdfBodyCellStyles, pdfBodyCellClassName }) => (
  <>
    <tr style={pdfBodyRowStyles} className={className}>
      {row.map((cell, j) => (
        <PDFTableCell key={j} width={columnWidths?.[j]} pdfBodyCellStyles={pdfBodyCellStyles} className={pdfBodyCellClassName}>
          {cell}
        </PDFTableCell>
      ))}
    </tr>
  </>
);

export default PDFTableRow;
