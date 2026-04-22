// src/components/ConfirmModal.jsx
import React from "react";
import { Modal, Button } from "react-bootstrap";

function ConfirmModal({ open, title, message, onCancel, onConfirm, confirmText = "Confirm" }) {
  return (
    <Modal show={open} onHide={onCancel} centered>
      {title && (
        <Modal.Header closeButton>
          <Modal.Title>{title}</Modal.Title>
        </Modal.Header>
      )}
      <Modal.Body>
        <p>{message}</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="primary" onClick={onConfirm}>
          {confirmText}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default ConfirmModal;
