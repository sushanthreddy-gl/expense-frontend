// src/components/ExpenseItem.jsx
import React from "react";
import { Card, Button, Stack, Badge } from "react-bootstrap";
import { formatCurrency } from "../utils/helpers";

const ExpenseItem = ({ expense, onDelete }) => {
  return (
    <Card className="mb-3 shadow-sm">
      <Card.Body>
        <Stack gap={2}>
          <Stack direction="horizontal" className="justify-content-between align-items-start">
            <Card.Title className="mb-0">{expense.description}</Card.Title>
            <span className="fw-semibold text-primary">
              {formatCurrency(expense.amount)}
            </span>
          </Stack>

          {expense.category && (
            <Badge bg="secondary" className="text-wrap">
              {expense.category}
            </Badge>
          )}

          {expense.date && (
            <small className="text-muted">
              {new Date(expense.date).toLocaleDateString()}
            </small>
          )}

          <div className="d-flex justify-content-end mt-2">
            <Button
              variant="outline-danger"
              size="sm"
              onClick={onDelete}
            >
              Delete
            </Button>
          </div>
        </Stack>
      </Card.Body>
    </Card>
  );
};

export default ExpenseItem;
