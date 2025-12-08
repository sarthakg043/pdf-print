interface PDFStylesProps {
  style?: React.CSSProperties;
}

const PDFStyles = ({style}: PDFStylesProps) => {
  const formatCSSProperty = (key: string): string => {
    return key.replace(/([A-Z])/g, '-$1').toLowerCase();
  };

  const customStyles = style
    ? Object.entries(style)
        .map(([key, value]) => `  ${formatCSSProperty(key)}: ${value};`)
        .join('\n')
    : '';

  return (
    <style>{`
    .pdf-table {
      border-collapse: collapse;
      box-sizing: border-box;
    }

    tr, td, th {
      font-size: 14px;
      break-inside: avoid;
      page-break-inside: avoid;
      box-sizing: border-box;
    }

    td {
      vertical-align: top;
    }

    th {
      position: relative;
      height: 100%;
      text-align: left;
    }

    th > .pdf-table {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
    }

    th > div:not(.pdf-cell-content) {
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .pdf-cell-content {
      white-space: normal;
      word-break: break-word;
      overflow-wrap: break-word;
      break-inside: avoid;
      page-break-inside: avoid;
      height: 100%;
      width: 100%;
      box-sizing: border-box;
    }

    ${customStyles ? `.pdf-page {\n${customStyles}\n}\n` : ''}

    @media print {
      @page {
        margin: 0;
        size: A4;
      }

      body, html {
        margin: 0 !important;
        padding: 0 !important;
        width: 100%;
      }

      .page-break {
        display: block;
        break-after: page;
        page-break-after: always;
      }

      * {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
        color-adjust: exact !important;
      }
    }
  `}</style>
  );
};

export default PDFStyles;
