import { styled } from "@mui/material/styles";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import React, { useRef, useState } from "react";
import Papa from "papaparse";
import { Box, Button, Paper, Table, TableBody, TableContainer, TableHead } from "@mui/material";

type Account = {
  phone: string;
  email: string;
  otpStatus: "error" | "success" | "in-progress";
  oldPass: string;
  newPass: string;
  lastAction: string;
  note: string;
};

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#222831",
    color: theme.palette.common.white,
    fontWeight: "bold",
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 16,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

const OtpStatusCell = styled(StyledTableCell)<{ status: string }>(
  ({ status, theme }) => ({
    color:
      status === "success"
        ? theme.palette.success.main
        : status === "error"
        ? theme.palette.error.main
        : theme.palette.warning.main,
    fontWeight: "bold",
  })
);

function CSVTable() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const data = results.data as Account[];
        setAccounts(data);
      },
    });
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Box  sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <input
        type="file"
        accept=".csv"
        ref={fileInputRef}
        onChange={handleFileUpload}
        style={{ display: "none" }}
      />

      <Button variant="contained" sx={{ backgroundColor: "#9EC6F3" }} onClick={handleButtonClick}>
        Upload CSV
      </Button>

      <TableContainer component={Paper} sx={{ marginTop: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <StyledTableCell>SĐT</StyledTableCell>
              <StyledTableCell>Email</StyledTableCell>
              <StyledTableCell>OTP Status</StyledTableCell>
              <StyledTableCell>Old Pass</StyledTableCell>
              <StyledTableCell>New Pass</StyledTableCell>
              <StyledTableCell>Last Action</StyledTableCell>
              <StyledTableCell>Note</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {accounts.map((acc, index) => (
              <TableRow key={index}>
                <TableCell>{acc.phone}</TableCell>
                <TableCell>{acc.email}</TableCell>
                <TableCell>{acc.otpStatus}</TableCell>
                <TableCell>{acc.oldPass}</TableCell>
                <TableCell>{acc.newPass}</TableCell>
                <TableCell>{acc.lastAction}</TableCell>
                <TableCell>{acc.note}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

export default CSVTable;
