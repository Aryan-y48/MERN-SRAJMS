import React from 'react';
import styled from 'styled-components';

const TableContainer = styled.div`
  overflow-x-auto;
`;

const Table = styled.table`
  min-width: 100%;
  background: white;
  border: 1px solid #e5e7eb;
  
  .dark & {
    background: #1f2937;
    border-color: #374151;
  }
`;

const TableHeader = styled.thead`
  background: #f3f4f6;
  
  .dark & {
    background: #374151;
  }
`;

const TableRow = styled.tr`
  &:hover {
    background: #f9fafb;
  }
  
  .dark &:hover {
    background: #374151;
  }
`;

const TableHeaderCell = styled.th`
  padding: 0.75rem 1.5rem;
  border-bottom: 1px solid #e5e7eb;
  text-align: left;
  font-weight: 600;
  color: #1f2937;
  
  .dark & {
    border-bottom-color: #4b5563;
    color: #f3f4f6;
  }
`;

const TableDataCell = styled.td`
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #e5e7eb;
  color: #374151;
  
  .dark & {
    border-bottom-color: #4b5563;
    color: #d1d5db;
  }
`;

const DataTable = ({ headers, data, renderRow }) => {
  return (
    <TableContainer>
      <Table>
        <TableHeader>
          <TableRow>
            {headers.map((header, index) => (
              <TableHeaderCell key={index}>{header}</TableHeaderCell>
            ))}
          </TableRow>
        </TableHeader>
        <tbody>
          {data.map((item, index) => renderRow(item, index))}
        </tbody>
      </Table>
    </TableContainer>
  );
};

export { DataTable, Table, TableHeader, TableRow, TableHeaderCell, TableDataCell };
