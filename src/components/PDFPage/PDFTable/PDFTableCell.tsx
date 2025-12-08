interface CellProps {
  width?: string;
  colspan?: number;
  children: React.ReactNode;
  pdfBodyCellStyles?: React.CSSProperties;
  className?: string;
}

const PDFTableCell: React.FC<CellProps> = ({ width, colspan, children, pdfBodyCellStyles, className }) => (
  <td 
    style={{ width: width || "auto", ...pdfBodyCellStyles }} 
    className={className}
    colSpan={colspan}
  >
    <div className="pdf-cell-content">
      {children}
    </div>
  </td>
);

export default PDFTableCell;
