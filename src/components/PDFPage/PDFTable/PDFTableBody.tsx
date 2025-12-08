import PDFPageBreak from "./PDFPageBreak";
import PDFTableRow from "./PDFTableRow";

interface BodyProps {
  rows: any[];
  className?: string;
  columnWidths?: string[];
  columns?: string[];
  rowsPerPage?: number;
  breakAfterRows?: number[];
  rowColumnWidths?: Record<number, string[]>;
  pdfBodyStyles?: React.CSSProperties;
  pdfBodyRowClassName?: string;
  pdfBodyRowStyles?: React.CSSProperties;
  pdfBodyCellClassName?: string;
  pdfBodyCellStyles?: React.CSSProperties;
}

const PDFTableBody: React.FC<BodyProps> = ({ 
  rows, 
  className,
  columnWidths, 
  columns, 
  rowsPerPage, 
  breakAfterRows,
  rowColumnWidths, 
  pdfBodyStyles, 
  pdfBodyRowClassName,
  pdfBodyRowStyles,
  pdfBodyCellClassName,
  pdfBodyCellStyles
}) => {

  const shouldBreakAfter = (index: number) => {
    if (breakAfterRows && breakAfterRows.includes(index)) return true;
    if (rowsPerPage && (index + 1) % rowsPerPage === 0) return true;
    return false;
  };

  return (
    <tbody style={pdfBodyStyles} className={className ? className : ""}>
      {rows.map((row, i) => (
        <>
          <PDFTableRow 
            key={i} 
            row={row} 
            rowIndex={i}
            columnWidths={columnWidths}
            rowColumnWidths={rowColumnWidths}
            totalColumns={columns?.length || row.length}
            pdfBodyRowStyles={pdfBodyRowStyles}
            pdfBodyCellStyles={pdfBodyCellStyles}
            className={pdfBodyRowClassName}
            pdfBodyCellClassName={pdfBodyCellClassName}
          />
          {/* Reliable page break handler */}
          {shouldBreakAfter(i) && (
            <tr>
              <td colSpan={columns?.length || 1} style={{height: 0, padding: 0}}>
                <PDFPageBreak />
              </td>
            </tr>
          )}
        </>
      ))}
    </tbody>
  );
};

export default PDFTableBody;