import './customers.css';
import Chip from '@mui/material/Chip';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';

function createData(customer , orders , action) {
  return { customer , orders , action};
}

const rows = [
  createData('Aditi Sharma', 5 , 'view'),
  createData('Riya Verma', 3 , 'view'),
  createData('Aarav patel', 8 , 'view'),
];

export default function CustomersPage(){
    return(<>
    <div className="customer-page">
    <div className="cust-head">
        <div>
        <h1>Manage Customers</h1>
        <p><b>View and manage your cafe customers</b></p></div>
        <Chip label="Admin" sx={{
            backgroundColor:'#000000', color: 'white'
        }}/>
        
    </div>
    <div className="search-bar" ><input placeholder='Search by name, email or phone'></input> </div>
    <div className="total-cust">
        <p id='cust'><b>128</b></p>
        <p><b><small>Total Customers</small></b></p>
    </div>
    <div className="cust-table">
        <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Customer</TableCell>
            <TableCell align="right">Orders</TableCell>
            <TableCell align="right">Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.customer}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.customer}
              </TableCell>
              <TableCell align="right">{row.orders}</TableCell>
              <TableCell align="right"><Button variant="outlined">View</Button></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      </TableContainer>
    </div>
    </div>
    </>)

}