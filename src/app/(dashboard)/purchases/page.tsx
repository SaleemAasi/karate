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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';
import { PettyCashItem, getPettyCash, addPettyCash, updatePettyCash, deletePettyCash } from "@/services/pettyCashService";

export default function PettyCashPage() {
  const [list, setList] = useState<PettyCashItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState<PettyCashItem | null>(null);

  const [form, setForm] = useState<PettyCashItem>({
    depositBy: '',
    receivedBy: '',
    amount: 0,
    date: new Date().toISOString().slice(0, 10),
    description: '',
  });

  const load = async () => {
    setLoading(true);
    try {
      const data = await getPettyCash();
      setList(data);
    } catch (err) {
      console.error(err);
      alert('Failed to load petty cash. See console.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleOpenAdd = () => {
    setEditing(null);
    setForm({
      depositBy: '',
      receivedBy: '',
      amount: 0,
      date: new Date().toISOString().slice(0, 10),
      description: '',
    });
    setOpenDialog(true);
  };

  const handleOpenEdit = (item: PettyCashItem) => {
    setEditing(item);
    setForm({
      depositBy: item.depositBy,
      receivedBy: item.receivedBy,
      amount: item.amount,
      date: item.date,
      description: item.description || '',
    });
    setOpenDialog(true);
  };

  const handleSave = async () => {
    if (!form.depositBy || !form.receivedBy || !form.date || !form.amount) {
      alert('Please fill deposit by, received by, date and amount.');
      return;
    }
    setSaving(true);
    try {
      if (editing && editing._id) {
        const updated = await updatePettyCash(editing._id, form);
        setList(list.map((p) => (p._id === updated._id ? updated : p)));
      } else {
        const created = await addPettyCash(form);
        setList([created, ...list]);
      }
      setOpenDialog(false);
    } catch (err) {
      console.error(err);
      alert('Failed to save. See console.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (!confirm('Delete this record?')) return;
    try {
      await deletePettyCash(id);
      setList(list.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete. See console.');
    }
  };

  const filtered = list.filter((i) => {
    const q = search.toLowerCase();
    return (
      i.depositBy?.toLowerCase().includes(q) ||
      i.receivedBy?.toLowerCase().includes(q) ||
      i.description?.toLowerCase().includes(q) ||
      i.date?.toLowerCase().includes(q)
    );
  });

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Petty Cash
      </Typography>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <TextField
          size="small"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ width: '60%' }}
        />
        <Box>
          <Button variant="contained" startIcon={<Add />} onClick={handleOpenAdd}>
            Add Entry
          </Button>
          <Button
            sx={{ ml: 1 }}
            variant="outlined"
            onClick={load}
            disabled={loading}
          >
            {loading ? <CircularProgress size={18} /> : 'Reload'}
          </Button>
        </Box>
      </Box>

      <TableContainer component={Paper}>
        <Table size="small">
          <TableHead sx={{ bgcolor: 'grey.200' }}>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Deposit By</TableCell>
              <TableCell>Received By</TableCell>
              <TableCell align="right">Amount</TableCell>
              <TableCell>Description</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.length === 0 && !loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No records found
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((item) => (
                <TableRow key={item._id}>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>{item.depositBy}</TableCell>
                  <TableCell>{item.receivedBy}</TableCell>
                  <TableCell align="right">Rs. {item.amount.toLocaleString()}</TableCell>
                  <TableCell>{item.description}</TableCell>
                  <TableCell align="right">
                    <IconButton color="primary" onClick={() => handleOpenEdit(item)} size="small">
                      <Edit />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(item._id)} size="small">
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} fullWidth maxWidth="sm">
        <DialogTitle>{editing ? 'Edit Entry' : 'Add Entry'}</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Deposit By"
            margin="dense"
            value={form.depositBy}
            onChange={(e) => setForm({ ...form, depositBy: e.target.value })}
          />
          <TextField
            fullWidth
            label="Received By"
            margin="dense"
            value={form.receivedBy}
            onChange={(e) => setForm({ ...form, receivedBy: e.target.value })}
          />
          <TextField
            fullWidth
            label="Amount"
            type="number"
            margin="dense"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })}
          />
          <TextField
            fullWidth
            label="Date"
            type="date"
            margin="dense"
            InputLabelProps={{ shrink: true }}
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
          <TextField
            fullWidth
            label="Description"
            margin="dense"
            multiline
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} disabled={saving}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleSave} disabled={saving}>
            {saving ? 'Saving...' : editing ? 'Update' : 'Save'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
