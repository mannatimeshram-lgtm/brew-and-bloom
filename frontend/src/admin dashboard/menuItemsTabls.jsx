import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import ButtonGroup from '@mui/material/ButtonGroup';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';

function createData( items , category , price , availability , action) {
  return {  items , category , price , availability , action};
}

const rows = [
  createData( 'Oreo Shake' , 'Cold Beverage', 189 , ' Available' , 'E/D Button'),
  createData( 'Grilled Veg Sandwich' , 'Snacks', 129 , ' Available' , 'e/d '),
  createData( 'Chocolate Brownie' , 'Desserts', 129 , ' Available' , 'E/D Button'),
];

export default function MenuTable() {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Items</TableCell>
            <TableCell align="right">Category</TableCell>
            <TableCell align="right">Price</TableCell>
            <TableCell align="right">Availability</TableCell>
            <TableCell align="right">Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.items}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.items}
              </TableCell>
              <TableCell align="right">{row.category}</TableCell>
              <TableCell align="right"> &#x20B9;{row.price}</TableCell>
              <TableCell align="right"><Chip label="Available" color="success" /></TableCell>
              <TableCell align="right"> <ButtonGroup
      disableElevation
      variant="contained"
      aria-label="Disabled button group"
    >
      <Button color="secondary">Edit</Button>
      <Button color="error">Delete</Button>
    </ButtonGroup></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}