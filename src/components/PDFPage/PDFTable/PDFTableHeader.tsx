interface HeaderProps {
  className?: string;
  columns?: any[];
  columnWidths?: string[];
  useHeaderGroup?: boolean;
  pdfHeaderStyles?: React.CSSProperties;
  pdfHeaderRowStyles?: React.CSSProperties;
  pdfHeaderCellStyles?: React.CSSProperties;
  pdfHeaderCellClassName?: string;
  pdfHeaderRowClassName?: string;
}

const PDFTableHeader: React.FC<HeaderProps> = ({ 
  className,
  columns, 
  columnWidths, 
  useHeaderGroup, 
  pdfHeaderStyles,
  pdfHeaderRowStyles,
  pdfHeaderCellStyles,
  pdfHeaderCellClassName,
  pdfHeaderRowClassName
}) => (
  <thead
    style={{
        display: useHeaderGroup ? "table-header-group" : "table-row-group",
        ...pdfHeaderStyles,
    }}
    className={className ? className : ""}
  >
    <tr style={pdfHeaderRowStyles} className={pdfHeaderRowClassName ? pdfHeaderRowClassName : ""}>
      {columns && columns.map((col, i) => (
        <th key={i} style={{ width: columnWidths?.[i] || "auto", ...pdfHeaderCellStyles }} className={pdfHeaderCellClassName ? pdfHeaderCellClassName : ""}>
          {col}
        </th>
      ))}
    </tr>
  </thead>
);

export default PDFTableHeader;
