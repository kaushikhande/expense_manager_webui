// src/components/AddTransactionForm.jsx
import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Box,
} from "@mui/material";
import client from "../api/client";

export default function AddTransactionForm({ onTransactionAdded }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 16));
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [useNewCategory, setUseNewCategory] = useState(false);

  useEffect(() => {
    client.get("/categories").then((res) => setCategories(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name,
      amount,
      date,
      ...(useNewCategory
        ? { category_name: newCategory }
        : { category_id: categoryId }),
    };

    try {
      const res = await client.post("/transactions", payload);
      onTransactionAdded(res.data);
      setName("");
      setAmount("");
      setNewCategory("");
      setCategoryId("");
      setUseNewCategory(false);
    } catch (err) {
      alert("Error adding transaction");
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ p: 2 }}>
      <TextField
        label="Transaction Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        fullWidth
        margin="normal"
        required
      />

      <TextField
        label="Amount"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        fullWidth
        margin="normal"
        required
      />

      <TextField
        label="Date"
        type="datetime-local"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        fullWidth
        margin="normal"
        InputLabelProps={{ shrink: true }}
        required
      />

      {!useNewCategory ? (
        <FormControl fullWidth margin="normal">
          <InputLabel>Category</InputLabel>
          <Select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
          >
            {categories.map((cat) => (
              <MenuItem key={cat.id} value={cat.id}>
                {cat.name}
              </MenuItem>
            ))}
            <MenuItem value="__new" onClick={() => setUseNewCategory(true)}>
              ➕ Create New Category
            </MenuItem>
          </Select>
        </FormControl>
      ) : (
        <TextField
          label="New Category Name"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          fullWidth
          margin="normal"
          required
        />
      )}

      <Button type="submit" variant="contained" color="primary" fullWidth>
        Add Transaction
      </Button>
    </Box>
  );
}
