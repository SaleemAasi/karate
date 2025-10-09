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
  MenuItem,
  CircularProgress,
} from '@mui/material';
import { Add, Delete, Edit } from '@mui/icons-material';

type PettyCashItem = {
  _id?: string;
  depositBy: string;    // who deposited (previously senderName)
  receivedBy: string;   // who received (previously receiverName)
  amount: number;
  date: string;         // YYYY-MM-DD
  description?: string;
  createdAt?: string;
  updatedAt?: string;
};

// Inline service functions so this page works standalone.
// You can move them to /services/pettyCashService.ts if you prefer.
async function getPettyCash(): Promise<PettyCashItem[]> {
  const res = await fetch('/api/pettycash');
  if (!res.ok) throw new Error('Failed to fetch petty cash');
  return res.json();
}

async function createPettyCash(data: PettyCashItem): Promise<PettyCashItem> {
  const res = await fetch('/api/pettycash', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to add petty cash');
  return res.json();
}

async function updatePettyCash(id: string, data: Partial<PettyCashItem>): Promise<PettyCashItem> {
  const res = await fetch(`/api/pettycash/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update petty cash');
  return res.json();
}

async function deletePettyCash(id: string): Promise<{ message?: string }> {
  const res = await fetch(`/api/pettycash/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete petty cash');
  return res.json();
}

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

  // load list
  const load = async () => {
    setLoading(true);
    try {
      const data = await getPettyCash();
      setList(data);
    } catch (err) {
      console.error(err);
      alert('Failed to load petty cash. See console for details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // open dialog to add new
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

  // open dialog to edit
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

  // save (create or update)
  const handleSave = async () => {
    // simple validation
    if (!form.depositBy.trim() || !form.receivedBy.trim() || !form.date.trim() || !form.amount) {
      alert('Please fill deposit by, received by, date and amount.');
      return;
    }
    setSaving(true);
    try {
      if (editing && editing._id) {
        const updated = await updatePettyCash(editing._id, form);
        setList((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));
      } else {
        const created = await createPettyCash(form);
        setList((prev) => [created, ...prev]); // add to top
      }
      setOpenDialog(false);
    } catch (err) {
      console.error(err);
      alert('Failed to save. See console for details.');
    } finally {
      setSaving(false);
    }
  };

  // delete
  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (!confirm('Delete this record?')) return;
    try {
      await deletePettyCash(id);
      setList((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete. See console for details.');
    }
  };

  // safe filtering (avoid crashes if fields missing)
  const q = search.trim().toLowerCase();
  const filtered = list.filter((i) => {
    if (!q) return true;
    const deposit = String(i.depositBy || '').toLowerCase();
    const received = String(i.receivedBy || '').toLowerCase();
    const desc = String(i.description || '').toLowerCase();
    const date = String(i.date || '').toLowerCase();
    return deposit.includes(q) || received.includes(q) || desc.includes(q) || date.includes(q);
  });

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Petty Cash
      </Typography>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <TextField
          size="small"
          placeholder="Search depositBy / receivedBy / description / date..."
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
            title="Reload"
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

      {/* Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} fullWidth maxWidth="sm">
        <DialogTitle>{editing ? 'Edit Entry' : 'Add Petty Cash Entry'}</DialogTitle>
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
