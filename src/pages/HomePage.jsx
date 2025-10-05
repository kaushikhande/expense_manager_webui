import { useEffect, useState } from "react";
import { Container, Typography, List, ListItem, Divider } from "@mui/material";
import client from "../api/client";
import AddTransactionForm from "../components/AddTransactionForm";

export default function HomePage() {
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
    const res = await client.get(`/transactions?date=${today}`);
    setTransactions(res.data);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleAdd = (tx) => {
    setTransactions([tx, ...transactions]);
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        Today's Transactions —{" "}
        {new Date().toLocaleDateString("en-IN", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </Typography>

      <AddTransactionForm onTransactionAdded={handleAdd} />

      <List>
        {transactions.map((tx) => (
          <div key={tx.id}>
            <ListItem>
              {tx.name} — {tx.category_name} — ₹{tx.amount}
            </ListItem>
            <Divider />
          </div>
        ))}
      </List>
    </Container>
  );
}
