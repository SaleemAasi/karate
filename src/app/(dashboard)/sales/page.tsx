'use client';

import { useState, useEffect } from 'react';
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';
import { SaleItem, getSales, addSale, updateSale, deleteSale } from "@/services/saleService";

export default function SalesPage() {
  const [sales, setSales] = useState<SaleItem[]>([]);
  const [search, setSearch] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingSale, setEditingSale] = useState<SaleItem | null>(null);
  const [newSale, setNewSale] = useState({
    customer: '',
    product: '',
    quantity: '',
    unitPrice: '',
    paymentStatus: 'Pending',
    shipmentStatus: 'Pending',
    date: '',
  });

  // Fetch sales on load
  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    try {
      const data = await getSales();
      setSales(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddSale = () => {
    setEditingSale(null);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingSale(null);
    setNewSale({
      customer: '',
      product: '',
      quantity: '',
      unitPrice: '',
      paymentStatus: 'Pending',
      shipmentStatus: 'Pending',
      date: '',
    });
  };

  const handleEdit = (sale: SaleItem) => {
    setEditingSale(sale);
    setNewSale({
      customer: sale.customer,
      product: sale.product,
      quantity: sale.quantity.toString(),
      unitPrice: sale.unitPrice.toString(),
      paymentStatus: sale.paymentStatus,
      shipmentStatus: sale.shipmentStatus,
      date: sale.date,
    });
    setOpenDialog(true);
  };

  const handleSaveSale = async () => {
    if (!newSale.customer || !newSale.product || !newSale.quantity || !newSale.unitPrice || !newSale.date) {
      alert("Please fill all fields");
      return;
    }

    const quantity = Number(newSale.quantity);
    const unitPrice = Number(newSale.unitPrice);
    const total = quantity * unitPrice;

    const saleData = {
      customer: newSale.customer,
      product: newSale.product,
      quantity,
      unitPrice,
      total,
      paymentStatus: newSale.paymentStatus as 'Paid' | 'Pending',
      shipmentStatus: newSale.shipmentStatus as 'Shipped' | 'Pending',
      date: newSale.date,
    };

    try {
      if (editingSale && editingSale._id) {
        const updated = await updateSale(editingSale._id, saleData);
        setSales(sales.map((s) => (s._id === updated._id ? updated : s)));
      } else {
        const created = await addSale(saleData);
        setSales([...sales, created]);
      }
      handleCloseDialog();
    } catch (err) {
      alert("Failed to save sale");
      console.error(err);
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    try {
      await deleteSale(id);
      setSales(sales.filter((s) => s._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Safe filtering
  const filteredSales = sales.filter(
    (sale) =>
      sale.customer?.toLowerCase().includes(search.toLowerCase()) ||
      sale.product?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Sales Management
      </Typography>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <TextField
          size="small"
          placeholder="Search by customer or product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ width: '40%' }}
        />
        <Button variant="contained" startIcon={<Add />} onClick={handleAddSale}>
          Add Sale
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ bgcolor: 'grey.200' }}>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Product</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Unit Price</TableCell>
              <TableCell>Total</TableCell>
              <TableCell>Payment Status</TableCell>
              <TableCell>Shipment Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredSales.length > 0 ? (
              filteredSales.map((sale) => (
                <TableRow key={sale._id}>
                  <TableCell>{sale.date}</TableCell>
                  <TableCell>{sale.customer}</TableCell>
                  <TableCell>{sale.product}</TableCell>
                  <TableCell>{sale.quantity}</TableCell>
                  <TableCell>{sale.unitPrice}</TableCell>
                  <TableCell>{sale.total}</TableCell>
                  <TableCell>
                    <Chip
                      label={sale.paymentStatus}
                      color={sale.paymentStatus === 'Paid' ? 'success' : 'warning'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={sale.shipmentStatus}
                      color={sale.shipmentStatus === 'Shipped' ? 'success' : 'info'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton color="primary" onClick={() => handleEdit(sale)}>
                      <Edit />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(sale._id)}>
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={9} align="center">
                  No sales found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>{editingSale ? 'Edit Sale' : 'Add New Sale'}</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Customer Name"
            margin="dense"
            value={newSale.customer}
            onChange={(e) => setNewSale({ ...newSale, customer: e.target.value })}
          />
          <TextField
            fullWidth
            select
            label="Product"
            margin="dense"
            value={newSale.product}
            onChange={(e) => setNewSale({ ...newSale, product: e.target.value })}
          >
            <MenuItem value="Karate Suit (M)">Karate Suit (M)</MenuItem>
            <MenuItem value="Red Belt">Red Belt</MenuItem>
            <MenuItem value="White Cloth Roll">White Cloth Roll</MenuItem>
          </TextField>
          <TextField
            fullWidth
            label="Quantity"
            type="number"
            margin="dense"
            value={newSale.quantity}
            onChange={(e) => setNewSale({ ...newSale, quantity: e.target.value })}
          />
          <TextField
            fullWidth
            label="Unit Price"
            type="number"
            margin="dense"
            value={newSale.unitPrice}
            onChange={(e) => setNewSale({ ...newSale, unitPrice: e.target.value })}
          />
          <TextField
            fullWidth
            label="Date"
            type="date"
            margin="dense"
            InputLabelProps={{ shrink: true }}
            value={newSale.date}
            onChange={(e) => setNewSale({ ...newSale, date: e.target.value })}
          />
          <TextField
            fullWidth
            select
            label="Payment Status"
            margin="dense"
            value={newSale.paymentStatus}
            onChange={(e) => setNewSale({ ...newSale, paymentStatus: e.target.value })}
          >
            <MenuItem value="Paid">Paid</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
          </TextField>
          <TextField
            fullWidth
            select
            label="Shipment Status"
            margin="dense"
            value={newSale.shipmentStatus}
            onChange={(e) => setNewSale({ ...newSale, shipmentStatus: e.target.value })}
          >
            <MenuItem value="Shipped">Shipped</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveSale}>
            {editingSale ? 'Update' : 'Save'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
