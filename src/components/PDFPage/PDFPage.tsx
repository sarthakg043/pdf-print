import React from "react";
import PdfStyles from "./PDFStyles";

const PDFPage: React.FC<{ children: React.ReactNode, pdfStyles?: React.CSSProperties }> = ({ children, pdfStyles }) => {

  return (
    <div className="pdf-page">
      {children}
      <PdfStyles style={pdfStyles} />
    </div>
  );
};

export default PDFPage;

