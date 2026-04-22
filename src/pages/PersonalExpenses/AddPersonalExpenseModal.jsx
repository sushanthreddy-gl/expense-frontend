// src/pages/PersonalExpenses/AddPersonalExpenseModal.jsx
import React, { useState } from "react";
import API from "../../api/axiosInstance";
import { Modal, Button, Form } from "react-bootstrap";

const AddPersonalExpenseModal = ({ open, onClose, onAdded }) => {
  const today = new Date().toISOString().split("T")[0];
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(() => today);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!amount || !description) {
      setError("Amount and description are required");
      return;
    }

    if (new Date(date) > new Date(today)) {
      setError("Date cannot be in the future");
      return;
    }

    try {
      await API.post("/expenses", {
        amount: Number(amount),
        description,
        type: "personal",
        category,
        date,
      });

      onAdded();
      onClose();
      setAmount("");
      setDescription("");
      setCategory("");
      setDate(today);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add expense");
    }
  };

  return (
    <Modal show={open} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add Personal Expense</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {error && <p className="text-danger small mb-2">{error}</p>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Amount (₹)</Form.Label>
            <Form.Control
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              type="text"
              placeholder="Grocery, Gym, etc."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Category (optional)</Form.Label>
            <Form.Control
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Date</Form.Label>
            <Form.Control
              type="date"
              value={date}
              max={today}
              onChange={(e) => setDate(e.target.value)}
            />
          </Form.Group>

          <div className="d-flex justify-content-end gap-2 mt-3">
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Add
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default AddPersonalExpenseModal;