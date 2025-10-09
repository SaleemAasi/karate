'use client';

import { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Tabs,
  Tab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';

interface InventoryItem {
  _id?: string;
  type: 'raw' | 'finished';
  name: string;
  category: string;
  quantity: number;
  pricePerUnit: number;
  status?: 'low' | 'ok';
}

export default function InventoryPage() {
  const [tab, setTab] = useState(0);
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [search, setSearch] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [newItem, setNewItem] = useState<InventoryItem>({
    type: 'raw',
    name: '',
    category: 'Raw Material',
    quantity: 0,
    pricePerUnit: 0,
    status: 'ok',
  });

  
  const fetchItems = async () => {
    try {
      const res = await fetch('/api/inventory');
      const data = await res.json();
      setItems(data);
    } catch (error) {
      console.error('Error fetching inventory:', error);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);
  

  // ➕ Add new item
  const handleSave = async () => {
    try {
      const res = await fetch('/api/inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newItem),
      });

      if (res.ok) {
        const createdItem = await res.json();
        setItems((prev) => [...prev, createdItem]);
        setOpenDialog(false);
        setNewItem({
          type: 'raw',
          name: '',
          category: 'Raw Material',
          quantity: 0,
          pricePerUnit: 0,
          status: 'ok',
        });
      }
    } catch (error) {
      console.error('Error saving item:', error);
    }
  };

  // ❌ Delete item (only local for now)
 const handleDelete = async (id?: string) => {
  if (!id) return;
  try {
    const res = await fetch(`/api/inventory/${id}`, { method: "DELETE" });
    if (res.ok) {
      setItems(items.filter((item) => item._id !== id));
    }
  } catch (error) {
    console.error("Error deleting item:", error);
  }
};


  const filteredItems = items.filter(
    (item) =>
      (tab === 0 ||
        (tab === 1 && item.type === 'raw') ||
        (tab === 2 && item.type === 'finished')) &&
      item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Inventory Management
      </Typography>

      {/* Tabs */}
      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}>
        <Tab label="All Inventory" />
        <Tab label="Raw Materials" />
        <Tab label="Finished Products" />
      </Tabs>

      {/* Search and Add */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <TextField
          size="small"
          placeholder="Search items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ width: '40%' }}
        />
        <Button variant="contained" startIcon={<Add />} onClick={() => setOpenDialog(true)}>
          Add Stock
        </Button>
      </Box>

      {/* Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ bgcolor: 'grey.200' }}>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Price per Unit</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <TableRow key={item._id}>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell>{item.pricePerUnit}</TableCell>
                  <TableCell>
                    <Chip
                      label={item.status === 'low' ? 'Low Stock' : 'Available'}
                      color={item.status === 'low' ? 'error' : 'success'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton color="primary">
                      <Edit />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(item._id)}>
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No items found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Dialog for Add Stock */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Add New Stock</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Item Name"
            margin="dense"
            value={newItem.name}
            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
          />
          <TextField
            fullWidth
            select
            label="Category"
            margin="dense"
            value={newItem.category}
            onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
          >
            <MenuItem value="Raw Material">Raw Material</MenuItem>
            <MenuItem value="Finished Product">Finished Product</MenuItem>
          </TextField>
          <TextField
            fullWidth
            label="Quantity"
            type="number"
            margin="dense"
            value={newItem.quantity}
            onChange={(e) => setNewItem({ ...newItem, quantity: Number(e.target.value) })}
          />
          <TextField
            fullWidth
            label="Price per Unit"
            type="number"
            margin="dense"
            value={newItem.pricePerUnit}
            onChange={(e) => setNewItem({ ...newItem, pricePerUnit: Number(e.target.value) })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
