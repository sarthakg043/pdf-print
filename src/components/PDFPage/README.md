# **PDFPage & PDFTable Component Documentation**

A specialized React component system designed for generating print-ready PDF tables with:

* **Print-optimized styling** with A4 page support
* **Flexible column widths** with customizable sizing
* **Nested table support** for complex data structures
* **Page break control** with automatic or manual breaks
* **Cell content wrapping** to prevent overflow
* **Modular architecture** with separate header, body, row, and cell components

---

## **Components Overview**

### **PDFPage**
Wrapper component that provides PDF styling context for its children.

### **PDFTable**
Main table component with support for headers, dynamic data, and page breaks.

---

## **Usage**

### **Import**

```tsx
import { PDFPage, PDFTable } from "@/components/PDFPage";
// Or import individual components:
import { PDFPage, PDFTable, PDFTableHeader, PDFTableBody, PDFTableRow, PDFTableCell } from "@/components/PDFPage";
```

### **Basic Example**

```tsx
import { PDFPage, PDFTable } from "@/components/PDFPage";

export default function Example() {
  const columns = ["Name", "Age", "City"];
  const columnWidths = ["150px", "80px", "180px"];

  const data = [
    ["John Doe", 28, "New York"],
    ["Jane Smith", 32, "San Francisco"],
  ];

  return (
    <PDFPage>
      <PDFTable 
        columns={columns} 
        columnWidths={columnWidths}
        data={data} 
      />
    </PDFPage>
  );
}
```

---

## **Props Reference**

### **PDFPage Props**

```ts
interface PDFPageProps {
  children: React.ReactNode;
  pdfStyles?: React.CSSProperties;  // Custom styles for the page container
}
```

### **PDFTable Props**

```ts
interface PDFTableProps {
  columns: any[];              // Array of column headers (strings, JSX, or nested tables)
  columnWidths?: string[];
  data: any[];
  rowsPerPage?: number;
  breakAfterRows?: number[];
  useHeaderGroup?: boolean;
  rowColumnWidths?: Record<number, string[]>;  // Custom column widths per row
  
  // Style Props
  pdfTableStyles?: React.CSSProperties;
  pdfHeaderStyles?: React.CSSProperties;
  pdfHeaderRowStyles?: React.CSSProperties;
  pdfHeaderCellStyles?: React.CSSProperties;
  pdfBodyStyles?: React.CSSProperties;
  pdfBodyRowStyles?: React.CSSProperties;
  pdfBodyCellStyles?: React.CSSProperties;
  
  // ClassName Props
  className?: string;
  pdfHeaderClassName?: string;
  pdfHeaderRowClassName?: string;
  pdfHeaderCellClassName?: string;
  pdfBodyClassName?: string;
  pdfBodyRowClassName?: string;
  pdfBodyCellClassName?: string;
}
```

---

## **Page Break Control**

PDFTable provides two methods for controlling page breaks:

### **Automatic Breaks (rowsPerPage)**

```tsx
<PDFTable 
  columns={["Item", "Price", "Quantity"]}
  data={longDataArray}
  rowsPerPage={20}  // Break after every 20 rows
/>
```

### **Manual Breaks (breakAfterRows)**

```tsx
<PDFTable 
  columns={["Section", "Details"]}
  data={sectionData}
  breakAfterRows={[5, 12, 18]}  // Break after rows 5, 12, and 18
/>
```

### **Combined Approach**

```tsx
<PDFTable 
  columns={["Name", "Value"]}
  data={mixedData}
  rowsPerPage={15}
  breakAfterRows={[7]}  // Break at row 7, then every 15 rows
/>
```

### **Header Repetition on Each Page**

Enable `useHeaderGroup` to repeat table headers on every printed page:

```tsx
<PDFTable 
  columns={["Item", "Description", "Price"]}
  data={longDataArray}
  rowsPerPage={25}
  useHeaderGroup={true}  // Headers will repeat on each page
/>
```

This is especially useful for long reports where context is needed on every page.

---

## **Dynamic Column Widths Per Row**

The `rowColumnWidths` prop allows you to specify custom column widths for specific rows. This is particularly useful when:
- A row has fewer columns than the header and needs proper colspan
- You want different column proportions for certain rows
- You need to create summary or merged rows

### **Basic Usage**

```tsx
<PDFTable 
  columns={["Name", "Email", "Phone", "Status"]}
  columnWidths={["25%", "35%", "20%", "20%"]}  // Default widths for 4 columns
  data={[
    ["John Doe", "john@example.com", "555-1234", "Active"],
    ["Jane Smith", "jane@example.com", "555-5678", "Active"],
    ["Total Users: 2"],  // Only 1 column - will span full width
  ]}
  rowColumnWidths={{
    2: ["100%"]  // Row index 2 uses full width for its single column
  }}
/>
```

### **Multiple Custom Rows**

```tsx
<PDFTable 
  columns={["Q1", "Q2", "Q3", "Q4"]}
  columnWidths={["25%", "25%", "25%", "25%"]}
  data={[
    ["$10K", "$15K", "$20K", "$18K"],
    ["Section Total: $63K"],  // 1 column
    ["$12K", "$14K", "$16K", "$19K"],
    ["Section Total: $61K"],  // 1 column
    ["Annual Total: $124K"],  // 1 column
  ]}
  rowColumnWidths={{
    1: ["100%"],   // Row 1: full width
    3: ["100%"],   // Row 3: full width
    4: ["100%"]    // Row 4: full width
  }}
  pdfBodyRowStyles={{ textAlign: "center" }}
/>
```

### **Custom Widths for Multi-Column Rows**

You can also use `rowColumnWidths` to specify different proportions for rows with multiple columns:

```tsx
<PDFTable 
  columns={["Item", "Details", "Price", "Qty"]}
  columnWidths={["25%", "35%", "20%", "20%"]}
  data={[
    ["Product A", "Description of product A", "$29.99", "5"],
    ["Product B", "Description of product B", "$39.99", "3"],
    ["Subtotal", "$249.90"],  // 2 columns
    ["Tax (10%)", "$24.99"],  // 2 columns
    ["Grand Total", "$274.89"],  // 2 columns
  ]}
  rowColumnWidths={{
    2: ["50%", "50%"],  // Row 2: equal split for 2 columns
    3: ["50%", "50%"],  // Row 3: equal split
    4: ["50%", "50%"]   // Row 4: equal split
  }}
/>
```

### **How It Works**

1. **Default Behavior**: Without `rowColumnWidths`, all rows use the `columnWidths` prop
2. **Custom Widths**: When specified for a row index, that row uses the custom widths instead
3. **Automatic Colspan**: If a row has fewer cells than the total number of columns, each cell automatically gets a colspan to fill the available space
4. **Flexibility**: You can mix and match - some rows use defaults, others use custom widths

---

## **Styling**

### **Custom Page Styles**

Apply custom styles to the PDF page container:

```tsx
<PDFPage pdfStyles={{ padding: "20px", backgroundColor: "#f5f5f5" }}>
  {/* Your content */}
</PDFPage>
```

### **Table Element Styles**

Style the main table element:

```tsx
<PDFTable
  pdfTableStyles={{ 
    border: "2px solid #333",
    marginBottom: "20px" 
  }}
  columns={["Name", "Value"]}
  data={data}
/>
```

### **Header Styles**

Customize the table header appearance:

```tsx
<PDFTable
  columns={["Name", "Email", "Phone"]}
  data={data}
  pdfHeaderStyles={{ backgroundColor: "#2c3e50" }}
  pdfHeaderRowStyles={{ height: "50px" }}
  pdfHeaderCellStyles={{
    color: "#ffffff",
    fontWeight: "bold",
    textAlign: "center",
    padding: "12px"
  }}
/>
```

### **Body Styles**

Style the table body and its rows/cells:

```tsx
<PDFTable
  columns={["Product", "Price", "Stock"]}
  data={data}
  pdfBodyStyles={{ backgroundColor: "#f9f9f9" }}
  pdfBodyRowStyles={{ 
    borderBottom: "1px solid #ddd",
    height: "40px"
  }}
  pdfBodyCellStyles={{
    padding: "10px",
    textAlign: "left"
  }}
/>
```

### **Complete Styling Example**

```tsx
<PDFTable
  columns={["Item", "Category", "Price", "Status"]}
  columnWidths={["30%", "30%", "20%", "20%"]}
  data={inventoryData}
  
  pdfTableStyles={{ border: "3px solid #27ae60" }}
  
  pdfHeaderStyles={{ backgroundColor: "#27ae60" }}
  pdfHeaderRowStyles={{ height: "45px" }}
  pdfHeaderCellStyles={{
    color: "white",
    fontWeight: "bold",
    padding: "12px",
    textAlign: "center"
  }}
  
  pdfBodyStyles={{ backgroundColor: "#ecf0f1" }}
  pdfBodyRowStyles={{ minHeight: "35px" }}
  pdfBodyCellStyles={{
    padding: "10px",
    borderLeft: "1px solid #bdc3c7"
  }}
  
  useHeaderGroup={true}
  rowsPerPage={20}
/>
```

---

## **Column Configuration**

Columns can be simple strings, JSX elements, or even nested tables for complex headers:

### **Simple String Headers**

```tsx
const columns = ["Name", "Email", "Phone"];
```

### **JSX Headers with Custom Styling**

```tsx
const columns = [
  "Product",
  <div style={{ textAlign: "center", fontWeight: "bold" }}>
    <div style={{ fontSize: "14px" }}>Price</div>
    <div style={{ fontSize: "10px", fontWeight: "normal" }}>USD</div>
  </div>,
  <span style={{ color: "#e74c3c" }}>Status</span>
];
```

### **Nested Table Headers**

```tsx
const columns = [
  "Quarter",
  "Budget",
  <PDFTable
    columns={["Revenue", "Expenses"]}
    columnWidths={["50%", "50%"]}
    data={[]}
    pdfHeaderCellStyles={{ 
      fontSize: "11px",
      padding: "4px",
      backgroundColor: "#34495e",
      color: "white"
    }}
  />,
  "Profit"
];
```

### **With Custom Widths**

```tsx
const columns = ["Name", "Email", "Phone"];
const columnWidths = ["200px", "250px", "150px"];

<PDFTable columns={columns} columnWidths={columnWidths} data={data} />
```

**Width Options:**
- Fixed pixels: `"150px"`
- Percentages: `"25%"`
- Auto-sizing: `"auto"` (default if not specified)
- Mix and match: `["200px", "auto", "30%"]`

---

## **Data Format**

PDFTable accepts flexible data formats in the `data` prop:

### **Array of Arrays (Simple)**

```tsx
const data = [
  ["John Doe", "john@example.com", "555-1234"],
  ["Jane Smith", "jane@example.com", "555-5678"],
];
```

### **Array with JSX Elements**

```tsx
const data = [
  ["Product A", <span style={{ color: "green" }}>In Stock</span>, "$29.99"],
  ["Product B", <span style={{ color: "red" }}>Out of Stock</span>, "$39.99"],
];
```

### **Nested Tables**

```tsx
const data = [
  [
    "Category A",
    <PDFTable 
      columns={["Item", "Qty"]}
      data={[["Item 1", "5"], ["Item 2", "3"]]}
    />
  ],
];
```

---

## **Nested Tables (Unlimited Levels)**

PDFTable supports unlimited nesting of tables within cells for complex hierarchical data:

### **Single-Level Nesting**

```tsx
const columns = ["Category", "Items"];
const columnWidths = ["200px", "auto"];

const data = [
  [
    "Electronics",
    <PDFTable 
      columns={["Product", "Price"]}
      columnWidths={["150px", "100px"]}
      data={[
        ["Laptop", "$999"],
        ["Mouse", "$25"],
      ]}
    />
  ],
  [
    "Furniture",
    <PDFTable 
      columns={["Product", "Price"]}
      columnWidths={["150px", "100px"]}
      data={[
        ["Desk", "$299"],
        ["Chair", "$149"],
      ]}
    />
  ],
];

<PDFTable columns={columns} columnWidths={columnWidths} data={data} />
```

### **Multi-Level Nesting**

```tsx
const nestedData = [
  [
    "Department A",
    <PDFTable 
      columns={["Team", "Members"]}
      data={[
        [
          "Team 1",
          <PDFTable 
            columns={["Name", "Role"]}
            data={[
              ["Alice", "Developer"],
              ["Bob", "Designer"],
            ]}
          />
        ],
      ]}
    />
  ],
];
```

**Note:** HTML tables support unlimited nesting depth, making this component suitable for complex hierarchical reports.

---

## **Print Styling**

PDFStyles component provides optimized CSS for PDF generation:

### **Key Features**

- **A4 Page Size:** Configured via `@page { size: A4; }`
- **Border Collapse:** Tables use `border-collapse: collapse`
- **Page Break Prevention:** `break-inside: avoid` on table cells
- **Text Wrapping:** `word-break: break-word` and `overflow-wrap: break-word`
- **Zero Margins:** Print layout with `margin: 0` for precise control

### **Print-Specific Styles**

```css
@media print {
  @page {
    margin: 0;
    size: A4;
  }

  .page-break {
    display: block;
    break-after: page;
    page-break-after: always;
  }

  tr, td, th {
    break-inside: avoid;
    page-break-inside: avoid;
  }
}
```

### **Cell Content Styling**

All cell content is wrapped in `.pdf-cell-content` divs with:
- Normal white space handling
- Word breaking at boundaries
- Overflow wrapping
- Page break avoidance

---

## **Architecture**

The component system is modular with clear separation of concerns:

```
PDFPage/
├── PDFPage.tsx          # Wrapper component
├── PDFStyles.tsx        # Print-optimized CSS
└── PDFTable/
    ├── PDFTable.tsx         # Main table component
    ├── PDFTableHeader.tsx   # Header row renderer
    ├── PDFTableBody.tsx     # Body with page break logic
    ├── PDFTableRow.tsx      # Individual row renderer
    └── PDFTableCell.tsx     # Cell with content wrapper
```

### **Component Responsibilities**

- **PDFPage:** Provides styling context via `<PdfStyles />`
- **PDFTable:** Orchestrates header and body rendering
- **PDFTableHeader:** Renders column headers with widths
- **PDFTableBody:** Manages rows and page break insertion
- **PDFTableRow:** Renders individual table rows
- **PDFTableCell:** Wraps cell content with proper div structure

---

## **Complete Example**

### **Employee Report with Custom Styling**

```tsx
import { PDFPage, PDFTable } from "@/components/PDFPage";

export default function EmployeeReport() {
  const employeeData = [
    ["Alice Johnson", "Engineering", "$120,000", "Active"],
    ["Bob Smith", "Marketing", "$85,000", "Active"],
    ["Carol White", "Sales", "$95,000", "On Leave"],
  ];

  return (
    <PDFPage pdfStyles={{ padding: "20px" }}>
      <h1>Employee Directory</h1>
      <PDFTable 
        columns={["Name", "Department", "Salary", "Status"]}
        columnWidths={["25%", "25%", "25%", "25%"]}
        data={employeeData}
        
        pdfTableStyles={{ marginBottom: "30px" }}
        pdfHeaderStyles={{ backgroundColor: "#2c3e50" }}
        pdfHeaderCellStyles={{
          color: "#ffffff",
          fontWeight: "bold",
          textAlign: "center",
          padding: "10px"
        }}
        pdfBodyCellStyles={{ 
          padding: "8px",
          textAlign: "center"
        }}
        
        useHeaderGroup={true}
      />
    </PDFPage>
  );
}
```

### **Nested Department Overview**

```tsx
import { PDFPage, PDFTable } from "@/components/PDFPage";

export default function DepartmentOverview() {
  return (
    <PDFPage>
      <PDFTable
        columns={["Department", "Team Details"]}
        columnWidths={["200px", "auto"]}
        data={[
          [
            "Engineering",
            <PDFTable
              columns={["Employee", "Role", "Experience"]}
              columnWidths={["40%", "30%", "30%"]}
              data={[
                ["Alice Johnson", "Senior Dev", "5 years"],
                ["David Brown", "Tech Lead", "8 years"],
              ]}
              pdfHeaderCellStyles={{ 
                backgroundColor: "#3498db",
                color: "white",
                padding: "8px"
              }}
              pdfBodyCellStyles={{ padding: "6px" }}
            />
          ],
          [
            "Marketing",
            <PDFTable
              columns={["Employee", "Role", "Experience"]}
              data={[["Bob Smith", "Manager", "6 years"]]}
              pdfHeaderCellStyles={{ 
                backgroundColor: "#e74c3c",
                color: "white",
                padding: "8px"
              }}
            />
          ],
        ]}
        pdfHeaderCellStyles={{
          backgroundColor: "#34495e",
          color: "white",
          padding: "10px"
        }}
      />
    </PDFPage>
  );
}
```

### **Long Report with Page Breaks**

```tsx
import { PDFPage, PDFTable } from "@/components/PDFPage";

export default function DetailedReport() {
  const longData = Array.from({ length: 50 }, (_, i) => [
    `Item ${i + 1}`,
    `Category ${(i % 5) + 1}`,
    `$${(Math.random() * 1000).toFixed(2)}`,
  ]);

  return (
    <PDFPage>
      <PDFTable 
        columns={["Item", "Category", "Price"]}
        columnWidths={["40%", "30%", "30%"]}
        data={longData}
        
        rowsPerPage={20}
        useHeaderGroup={true}
        
        pdfHeaderStyles={{ backgroundColor: "#9b59b6" }}
        pdfHeaderCellStyles={{
          color: "white",
          padding: "12px",
          fontWeight: "bold"
        }}
        pdfBodyRowStyles={{ height: "35px" }}
        pdfBodyCellStyles={{ padding: "8px" }}
      />
    </PDFPage>
  );
}
```

---

## **Best Practices**

### **Styling**
- Use style props for consistent theming across tables
- Background colors and images now print correctly (via `print-color-adjust`)
- Apply padding/spacing at cell level for better control
- Use contrasting colors for headers to improve readability

### **Page Breaks**
- Use `rowsPerPage` for consistent pagination across long reports
- Use `breakAfterRows` for logical section breaks (e.g., after subtotals)
- Combine both methods for maximum control
- Enable `useHeaderGroup={true}` for multi-page tables to repeat headers

### **Column Widths**
- Define explicit widths to prevent layout shifts during print
- Use fixed pixel values for predictable PDF output
- Percentages work well for responsive layouts (e.g., `"25%"`)
- Reserve `"auto"` for flexible content columns

### **Data & Content**
- Table cells can contain strings, numbers, or JSX elements
- Mix data types freely within the same row array
- Use JSX for styled content, icons, or custom formatting
- Keep cell content concise for cleaner PDFs

### **Nested Tables**
- Apply different styles to nested tables for visual hierarchy
- Keep nested table widths defined to maintain alignment
- Consider total width when nesting to avoid overflow
- Limit nesting depth for readability (2-3 levels recommended)

### **Performance**
- For very large datasets (1000+ rows), consider pagination
- Break large reports into multiple PDFPage instances
- Use `rowsPerPage` to manage memory during rendering

---

## **Print Color Support**

All CSS color-related properties are preserved during print:
- ✅ Background colors
- ✅ Background images
- ✅ Gradients
- ✅ Box shadows
- ✅ Text colors

This is achieved using `print-color-adjust: exact` in the print media query.

---

## **Browser Compatibility**

Print features are tested and work in:
- Chrome/Edge (Chromium)
- Firefox
- Safari

**Recommended:** Use Chrome/Edge for best PDF generation results with `Cmd+P` (Mac) or `Ctrl+P` (Windows).