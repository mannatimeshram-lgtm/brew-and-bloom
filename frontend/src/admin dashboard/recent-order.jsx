import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import './recent.css'

function createData(OrderID, Customer, Amount, Status) {
  return { OrderID, Customer, Amount, Status };
}

const rows = [
  createData('#BB101', 'Aditi' , 467 , 'Delivered'),
  createData('#BB102', 'Riya' , 289 , 'Preparing'),
  createData('#BB103', 'Aarav' , 350 , 'Pending'),
];

export default function RecentOrders(){
    return(<>
    <div className="rec-ord">
    <h2>Recent orders</h2>
     <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Order ID</TableCell>
            <TableCell align="right">Customers</TableCell>
            <TableCell align="right">Amount</TableCell>
            <TableCell align="right">Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.OrderID}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.OrderID}
              </TableCell>
              <TableCell align="right">{row.Customer}</TableCell>
              <TableCell align="right">&#x20B9;{row.Amount}</TableCell>
              <TableCell align="right">{row.Status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    </div>
    </>)
}