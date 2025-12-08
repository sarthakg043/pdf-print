import React from "react";

interface PrintWrapperProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

const PrintWrapper: React.FC<PrintWrapperProps> = ({ 
  children,
  style = {}
}) => {
  return (
    <>
      <style>{`
        @media print {
          .print-wrapper {
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            background-color: transparent !important;
          }
        }
      `}</style>
      <div
        className="print-wrapper"
        style={style}
      >
        {children}
      </div>
    </>
  );
};

export default PrintWrapper;