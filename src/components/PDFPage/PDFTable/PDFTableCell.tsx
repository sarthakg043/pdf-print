interface CellProps {
  width?: string;
  children: React.ReactNode;
  pdfBodyCellStyles?: React.CSSProperties;
  className?: string;
}

const PDFTableCell: React.FC<CellProps> = ({ width, children, pdfBodyCellStyles, className }) => (
  <td style={{ width: width || "auto", ...pdfBodyCellStyles }} className={className}>
    <div className="pdf-cell-content">
      {children}
    </div>
  </td>
);

export default PDFTableCell;
