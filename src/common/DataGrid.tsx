import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
interface Props {
  rows: any[];
  columns: any[];
  rowHeight?: number;
  pageSize?: number;
  currentPage?: number;
  onPaginationModalChange?: any;
  rowCount?: number;
  onFilterModelChange?: any;
}
const DataGridTable = ({
  rows,
  columns,
  rowHeight = 70,
  pageSize = 100,
  currentPage = 0,
  onPaginationModalChange,
  rowCount,
  onFilterModelChange,
}: Props) => {
  return (
    <Box>
      <DataGrid
        rowHeight={rowHeight}
        columns={columns}
        rows={rows}
        rowCount={rowCount}
        pageSizeOptions={[10, 20, 50, 100]}
        paginationMode="server"
        pagination
        paginationModel={{ page: currentPage, pageSize: pageSize }}
        onPaginationModelChange={onPaginationModalChange}
        rowSelection={false}
        disableColumnSelector
        disableColumnResize
        disableAutosize
        disableColumnSorting
        disableRowSelectionOnClick
        onFilterModelChange={onFilterModelChange}
        filterMode="server"
        sx={{
          "& .MuiDataGrid-row": {
            "&:nth-of-type(even)": {
              backgroundColor: "#F5F9FF",
            },
            "&:hover": {
              backgroundColor: "rgba(41, 169, 162, 1)",
              color: "white",
            },
          },
          "& .MuiDataGrid-cell": {
            padding: "10px",
            height: "65px",
            fontWeight: "400",
            fontSize: "17px",
            borderBottom: "none",
            display: "flex",
            alignItems: "center",
          },
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: "#F0F0F0",
            fontWeight: "400",
            fontSize: "16px",
          },
          "& .MuiDataGrid-columnHeaderTitle": {
            fontWeight: "bold",
          },
          "& .MuiDataGrid-footerContainer": {
            borderTop: "none",
          },
          "& .MuiDataGrid-toolbarContainer": {
            borderBottom: "none",
          },
          "& .MuiDataGrid-row:hover": {
            backgroundColor: "#29A9A2",
            color: "#ffffff",
          },
          "& .MuiDataGrid-columnHeader": {
            borderBottom: "none",
          },
          "& .MuiDataGrid-cell:focus": {
            outline: "none",
          },
          "& .MuiDataGrid-cell:focus-within": {
            outline: "none",
          },
          "& .MuiDataGrid-cell:focus-visible": {
            outline: "none",
          },
          "& .MuiDataGrid-columnHeader:focus": {
            outline: "none",
          },
          "& .MuiDataGrid-menuIcon": {
            visibility: "visible !important", // Ensures the 3 dots are always visible
            opacity: 1, // Ensure it is fully opaque
            width: "auto !important",
          },
        }}
      />
    </Box>
  );
};

export default DataGridTable;
