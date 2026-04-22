// src/components/PaymentPopup.jsx
import { useState } from "react";
import { Modal, Button } from "react-bootstrap";

function PaymentPopup({ settlement, onClose, onPaid }) {
  const [loading, setLoading] = useState(false);

  if (!settlement) return null;

  const handlePay = async () => {
    try {
      setLoading(true);

      // call parent handler with settlement data
      await onPaid({
        fromUser: settlement.from,
        toUser: settlement.to,
        amount: settlement.amount,
      });

      onClose(); // close popup
    } catch (err) {
      console.error(err);
      alert("Error processing payment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={true} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Confirm Payment</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p className="mb-2">
          <strong className="text-danger">{settlement.fromName}</strong> will pay{" "}
          <strong className="text-success">{settlement.toName}</strong>
        </p>
        <p className="fs-4 fw-semibold">₹{settlement.amount}</p>
      </Modal.Body>

      <Modal.Footer className="d-flex flex-column">
        <Button
          variant="primary"
          className="w-100 mb-2"
          onClick={handlePay}
          disabled={loading}
        >
          {loading ? "Processing..." : "Pay Now"}
        </Button>
        <Button variant="secondary" className="w-100" onClick={onClose}>
          Cancel
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default PaymentPopup;
