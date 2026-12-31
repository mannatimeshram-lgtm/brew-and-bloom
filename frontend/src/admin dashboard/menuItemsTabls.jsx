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
import { useState } from 'react';
import { useEffect } from 'react';

export default function MenuTable() {
  const [menuFetch , setMenuFetch ] = useState([]);

  useEffect(() => {
    const FetchMenu = async () => {
      try{
        const response = await fetch("http://localhost:8080/api/menu");
        const data = await response.json();
        setMenuFetch(data);
      } catch  (err) {
          console.log(err);
          alert("Can't fetch the menu!");
      }
    };
    FetchMenu();
  },[])   //without [] menu is fetch again and again 

  const deleteItem = async (id)=>{
    if(!window.confirm("Delete this item.?"));
    try{
      const response = await fetch(`http://localhost:8080/api/menu/${id}` , {
        method: "DELETE",
      })
      if(response.ok){
        setMenuFetch( menuFetch.filter( (i) => i._id !== id));    //filter never removes anything from the old list. It builds a new list, and only items that answer true get into it. Whatever is left out is what looks "removed".
      }

    } catch (err) {
      console.log(err);
      alert(`Can't delete item you clicked!`)

    }
  }


  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Items</TableCell>
            <TableCell align="centre">Category</TableCell>
            <TableCell align="right">Price</TableCell>
            {/* {/* <TableCell align="right">Availability</TableCell> */}
            <TableCell align="right">Action</TableCell> 
          </TableRow>
        </TableHead>
        <TableBody>
          {menuFetch.map((row) => (
            <TableRow
              key={row._id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell align="centre">{row.category}</TableCell>
              <TableCell align="right"> &#x20B9;{row.price}</TableCell>
              {/* {/* <TableCell align="right"><Chip label="Available" color="success" /></TableCell> */}
              <TableCell align="right"> 
      <Button color="error" onClick={() => deleteItem(row._id)}><small>Delete</small></Button>
    </TableCell> 
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}