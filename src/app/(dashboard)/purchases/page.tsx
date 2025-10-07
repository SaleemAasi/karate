'use client';

import { useEffect, useState } from 'react';
import {
  Box, Typography, Button, TextField, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, IconButton, Chip, Dialog, DialogTitle, DialogContent,
  DialogActions, MenuItem,
} from '@mui/material';
import { Add, Delete } from '@mui/icons-material';

interface PurchaseItem {
  _id?: string;
  supplier: string;
  product: string;
  quantity: number;
  unitPrice: number;
  total: number;
  date: string;
  paymentStatus: 'Paid' | 'Pending';
  deliveryStatus: 'Delivered' | 'Pending';
}

export default function PurchasesPage() {
  const [purchases, setPurchases] = useState<PurchaseItem[]>([]);
  const [search, setSearch] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [newPurchase, setNewPurchase] = useState({
    supplier: '',
    product: '',
    quantity: '',
    unitPrice: '',
    date: '',
    paymentStatus: 'Pending',
    deliveryStatus: 'Pending',
  });

  // ✅ Fetch purchases on load
  useEffect(() => {
    fetch('/api/purchases')
      .then((res) => res.json())
      .then((data) => setPurchases(data))
      .catch((err) => console.error(err));
  }, []);

  const handleAddPurchase = () => setOpenDialog(true);

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setNewPurchase({
      supplier: '',
      product: '',
      quantity: '',
      unitPrice: '',
      date: '',
      paymentStatus: 'Pending',
      deliveryStatus: 'Pending',
    });
  };

  // ✅ Add new purchase (POST)
  const handleSavePurchase = async () => {
    const { supplier, product, quantity, unitPrice, date } = newPurchase;
    if (!supplier || !product || !quantity || !unitPrice || !date) {
      alert('Please fill all fields');
      return;
    }

    const res = await fetch('/api/purchases', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...newPurchase,
        quantity: Number(quantity),
        unitPrice: Number(unitPrice),
      }),
    });

    const data = await res.json();
    if (res.ok) {
      setPurchases([...purchases, data]);
      handleCloseDialog();
    } else {
      alert('Failed to save');
    }
  };

  // ✅ Delete purchase (DELETE)
  const handleDelete = async (id: string | undefined) => {
    if (!id) return;
    const res = await fetch(`/api/purchases/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setPurchases(purchases.filter((p) => p._id !== id));
    }
  };

  // ✅ Safe filtering (no undefined crash)
  const filteredPurchases = purchases.filter((p) => {
    const supplier = p?.supplier?.toLowerCase() || '';
    const product = p?.product?.toLowerCase() || '';
    const searchText = search.toLowerCase();
    return supplier.includes(searchText) || product.includes(searchText);
  });

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Purchases Management
      </Typography>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <TextField
          size="small"
          placeholder="Search by supplier or product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ width: '40%' }}
        />
        <Button variant="contained" startIcon={<Add />} onClick={handleAddPurchase}>
          Add Purchase
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ bgcolor: 'grey.200' }}>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Supplier</TableCell>
              <TableCell>Product</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Unit Price</TableCell>
              <TableCell>Total</TableCell>
              <TableCell>Payment</TableCell>
              <TableCell>Delivery</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredPurchases.length > 0 ? (
              filteredPurchases.map((purchase) => (
                <TableRow key={purchase._id}>
                  <TableCell>{purchase.date}</TableCell>
                  <TableCell>{purchase.supplier}</TableCell>
                  <TableCell>{purchase.product}</TableCell>
                  <TableCell>{purchase.quantity}</TableCell>
                  <TableCell>{purchase.unitPrice}</TableCell>
                  <TableCell>{purchase.total}</TableCell>
                  <TableCell>
                    <Chip
                      label={purchase.paymentStatus}
                      color={purchase.paymentStatus === 'Paid' ? 'success' : 'warning'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={purchase.deliveryStatus}
                      color={purchase.deliveryStatus === 'Delivered' ? 'success' : 'info'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton color="error" onClick={() => handleDelete(purchase._id)}>
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={9} align="center">
                  No purchases found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* ➕ Add Purchase Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>Add New Purchase</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Supplier Name"
            margin="dense"
            value={newPurchase.supplier}
            onChange={(e) => setNewPurchase({ ...newPurchase, supplier: e.target.value })}
          />
          <TextField
            fullWidth
            select
            label="Product"
            margin="dense"
            value={newPurchase.product}
            onChange={(e) => setNewPurchase({ ...newPurchase, product: e.target.value })}
          >
            <MenuItem value="Karate Suit (L)">Karate Suit (L)</MenuItem>
            <MenuItem value="Red Belt">Red Belt</MenuItem>
            <MenuItem value="White Cloth Roll">White Cloth Roll</MenuItem>
          </TextField>
          <TextField
            fullWidth
            label="Quantity"
            type="number"
            margin="dense"
            value={newPurchase.quantity}
            onChange={(e) => setNewPurchase({ ...newPurchase, quantity: e.target.value })}
          />
          <TextField
            fullWidth
            label="Unit Price"
            type="number"
            margin="dense"
            value={newPurchase.unitPrice}
            onChange={(e) => setNewPurchase({ ...newPurchase, unitPrice: e.target.value })}
          />
          <TextField
            fullWidth
            label="Date"
            type="date"
            margin="dense"
            InputLabelProps={{ shrink: true }}
            value={newPurchase.date}
            onChange={(e) => setNewPurchase({ ...newPurchase, date: e.target.value })}
          />
          <TextField
            fullWidth
            select
            label="Payment Status"
            margin="dense"
            value={newPurchase.paymentStatus}
            onChange={(e) => setNewPurchase({ ...newPurchase, paymentStatus: e.target.value })}
          >
            <MenuItem value="Paid">Paid</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
          </TextField>
          <TextField
            fullWidth
            select
            label="Delivery Status"
            margin="dense"
            value={newPurchase.deliveryStatus}
            onChange={(e) => setNewPurchase({ ...newPurchase, deliveryStatus: e.target.value })}
          >
            <MenuItem value="Delivered">Delivered</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button variant="contained" onClick={handleSavePurchase}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
