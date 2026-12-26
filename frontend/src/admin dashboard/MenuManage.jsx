import './MenuManage.css'
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import MenuTable from './menuItemsTabls';

export default function MenuManage(){
     const [category, setCategory] = React.useState('');

  const handleChange = (event) => {
    setCategory(event.target.value);
  };

    return(<>
    <div className="ManageMenu">
    <div className="heading">
        <h2>Manage Menu</h2>
        <Button variant="outlined" startIcon={<AddIcon />}>
        <small>Add Item</small>
      </Button>
    </div>
    <div className="category">
        <div className="search-bar" ><input placeholder='Search Menu Items...'></input> </div>
         <FormControl variant="filled" sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="All-filter">All-categories</InputLabel>
         <Select
          labelId="All-filter"
          id="All-filter"
          value={category}
          onChange={handleChange}
        >
          <MenuItem value="None">
            <em>None</em>
          </MenuItem>
          <MenuItem value={'coffee'}>Hot Beverage</MenuItem>
          <MenuItem value={'cold beverage'}>Cold Beverages</MenuItem>
          <MenuItem value={'snacks'}>Snacks </MenuItem>
          <MenuItem value={'deserts'}>Deserts</MenuItem>
        </Select>
        </FormControl>
    </div>
    <div className="menu-table"></div>
    <MenuTable/>
    </div>
    </>)
}