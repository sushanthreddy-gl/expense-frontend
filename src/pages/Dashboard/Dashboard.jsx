// src/pages/Dashboard/Dashboard.jsx
import React from "react";
import { Container, Card } from "react-bootstrap";

const Dashboard = () => {
  return (
    <Container className="mt-4">
      <Card className="shadow-sm p-4 text-center">

        <h2 className="fw-bold">👋 Welcome Back!</h2>

        <p className="text-muted" style={{ fontSize: "0.9rem" }}>
          Manage your groups, track your expenses, and keep your settlements clear.
        </p>

        <p className="text-secondary" style={{ fontSize: "0.85rem" }}>
          👉 Use the tabs above to navigate to <strong>Groups</strong> or <strong>Personal Expenses</strong>.
        </p>

      </Card>
    </Container>
  );
};

export default Dashboard;
