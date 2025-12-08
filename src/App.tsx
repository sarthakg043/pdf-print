import './App.css'
import { PDFPage, PDFTable, PrintWrapper } from './components/PDFPage';

function App() {
  const handlePrint = () => {
    window.print();
  };

  const employeeData = [
    ["Alice Johnson", "Engineering", "$120,000", "Active"],
    ["Bob Smith", "Marketing", "$85,000", "Active"],
    ["David Brown", "Engineering", "$115,000", "Active"],
    ["Eva Green", "HR", "$75,000", "Active"],
    ["Carol White", "Sales", "$95,000", "On Leave"],
    ["Carol White", "Sales", "$95,000", "On Leave"],
    ["Carol White", "Sales", "$95,000", "On Leave"],
    ["Carol White", "Sales", "$95,000", "On Leave"],
    ["Carol White", "Sales", "$95,000", "On Leave"],
    ["Carol White", "Sales", "$95,000", "On Leave"],
    [<>
      <div style={{display: 'flex', justifyContent: 'space-around', alignItems: 'center', width: "100%"}}>
        <div>Ola</div>
        <div>Games</div>
        <div>$95,000</div>
      </div>
    </> ],
    ["Carol White", "Sales", "$95,000", "On Leave"],
    ["Carol White", "Sales", "$95,000", "On Leave"],
    ["Carol White", "Sales", "$95,000", "On Leave"],
    ["Carol White", "Sales", "$95,000", "On Leave"],
    ["Carol White", "Sales", "$95,000", "On LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn LeaveOn Leave"],
    ["Carol White", "Sales", "$95,000", "On Leave"],
    ["Carol White", "Sales", "$95,000", "On Leave"],
    ["Carol White", "Sales", "$95,000", "On Leave"],
    ["Carol White", "Sales", "$95,000", "On Leave"],
    ["Carol White", "Sales", "$95,000", "On Leave"],
    ["Carol White", "Sales", "$95,000", "On Leave"],
  ];
  
  const quarterlyData = [
    ["Q1 2024", "$1.2M", "$850K", "$350K"],
    ["Q2 2024", "$1.5M", "$920K", "$580K"],
    ["Q3 2024", "$1.8M", "$1.1M", "$700K"],
    ["Q4 2024", "$2.1M", "$1.3M", "$800K"],
  ];

  return (
    <>
      {/* TopBar */}
      <div 
        className="no-print"
        style={{
          position: "sticky",
          top: 0,
          left: 0,
          right: 0,
          backgroundColor: "#ffffff",
          borderBottom: "2px solid #e0e0e0",
          padding: "15px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          zIndex: 1000
        }}
      >
        <h1 style={{ margin: 0, fontSize: "24px", color: "#2c3e50" }}>
          PDF Report Generator
        </h1>
        <button 
          onClick={handlePrint}
          style={{
            backgroundColor: "#3498db",
            color: "white",
            border: "none",
            borderRadius: "6px",
            padding: "12px 24px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
            transition: "all 0.3s ease"
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = "#2980b9";
            e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.3)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = "#3498db";
            e.currentTarget.style.boxShadow = "0 2px 4px rgba(0,0,0,0.2)";
          }}
        >
          🖨️ Print PDF
        </button>
      </div>
      <PrintWrapper 
        style={{ 
          backgroundColor: "#ecf0f1",
          width: "60%",
          margin: "30px auto",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          borderRadius: "8px"
        }}
      >
        <PDFPage pdfStyles={{ backgroundColor: "#fff" }}>
          <PDFTable
            columnWidths={["100%"]}
            pdfTableStyles={{ width: "100%" }}
            pdfBodyCellStyles={{height:"100vh"}}
            rowsPerPage={1}
            data={[
              [
                <PDFTable
                  columns={["Employee Name", "Department", "Salary", "Status"]}
                  columnWidths={["35%", "25%", "20%", "20%"]}
                  data={employeeData}
                  pdfTableStyles={{ width: "100%" }}
                  pdfHeaderStyles={{ backgroundColor: "#27ae60"}}
                  pdfHeaderRowStyles={{ height: "35px", color: "#fff" }}
                  pdfHeaderCellStyles={{textAlign: "center"}}
                  pdfBodyStyles={{ backgroundColor: "#e9f7ef", textAlign: "center" }}
                  useHeaderGroup={true}
                />
              ], 
              [
                <PDFTable
                  columns={["Quarter", "Revenue", "Expenses", "Profit"]}
                  columnWidths={["25%", "25%", "25%", "25%"]}
                  data={quarterlyData}
                  pdfTableStyles={{ width: "100%"}}
                  pdfHeaderStyles={{ backgroundColor: "#8e44ad" }}
                  pdfHeaderRowStyles={{ height: "35px", color: "#fff" }}
                  pdfBodyStyles={{textAlign: "center", backgroundColor: "#faefffff"}}
                  useHeaderGroup={true}
                  className=''
                />
              ]
  
            ]}
          />
        </PDFPage>
      </PrintWrapper>
    </>
  )
}

export default App
