import React from "react";
import PDFTableHeader from "./PDFTableHeader";
import PDFTableBody from "./PDFTableBody";

interface PDFTableProps {
  data: any[];
  breakAfterRows?: number[];
  className?: string;
  columns?: any[];
  columnWidths?: string[];
  pdfBodyCellClassName?: string;
  pdfBodyCellStyles?: React.CSSProperties;
  pdfBodyClassName?: string;
  pdfBodyRowClassName?: string;
  pdfBodyRowStyles?: React.CSSProperties;
  pdfBodyStyles?: React.CSSProperties;
  pdfHeaderCellClassName?: string;
  pdfHeaderCellStyles?: React.CSSProperties;
  pdfHeaderClassName?: string;
  pdfHeaderRowClassName?: string;
  pdfHeaderRowStyles?: React.CSSProperties;
  pdfHeaderStyles?: React.CSSProperties;
  pdfTableStyles?: React.CSSProperties;
  rowColumnWidths?: Record<number, string[]>;
  rowsPerPage?: number;
  useHeaderGroup?: boolean;
}

const PDFTable: React.FC<PDFTableProps> = ({ 
  breakAfterRows = [],
  className,
  columns,
  columnWidths,
  data,
  pdfBodyCellClassName,
  pdfBodyCellStyles,
  pdfBodyClassName,
  pdfBodyRowClassName,
  pdfBodyRowStyles,
  pdfBodyStyles,
  pdfHeaderCellClassName,
  pdfHeaderCellStyles,
  pdfHeaderClassName,
  pdfHeaderRowClassName,
  pdfHeaderRowStyles,
  pdfHeaderStyles,
  pdfTableStyles,
  rowColumnWidths,
  rowsPerPage,
  useHeaderGroup
}) => {
  return (
    <table className={`pdf-table ${className ? className : ""}`} style={pdfTableStyles}>
        <PDFTableHeader 
            className={pdfHeaderClassName}
            columns={columns} 
            columnWidths={columnWidths} 
            useHeaderGroup={useHeaderGroup}
            pdfHeaderStyles={pdfHeaderStyles}
            pdfHeaderRowStyles={pdfHeaderRowStyles}
            pdfHeaderCellStyles={pdfHeaderCellStyles}
            pdfHeaderCellClassName={pdfHeaderCellClassName}
            pdfHeaderRowClassName={pdfHeaderRowClassName}
        />
        <PDFTableBody 
            className={pdfBodyClassName}
            rows={data} 
            columnWidths={columnWidths} 
            columns={columns} 
            rowsPerPage={rowsPerPage} 
            breakAfterRows={breakAfterRows}
            rowColumnWidths={rowColumnWidths}
            pdfBodyStyles={pdfBodyStyles}
            pdfBodyRowStyles={pdfBodyRowStyles}
            pdfBodyCellStyles={pdfBodyCellStyles}
            pdfBodyCellClassName={pdfBodyCellClassName}
            pdfBodyRowClassName={pdfBodyRowClassName}
        />
    </table>
  );
};

export default PDFTable;
