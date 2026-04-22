// src/pages/Settlements/SettlementList.jsx
import React from "react";
import { Card, Row, Col } from "react-bootstrap";

function SettlementList({ settlements }) {
  return (
    <div className="d-flex flex-column gap-2">
      {settlements.map((s) => (
        <Card key={s._id} className="shadow-sm">
          <Card.Body>
            <Row className="align-items-center">
              <Col>
                <strong className="text-danger">{s.fromUser?.username || "Unknown"}</strong>
                {" → "}
                <strong className="text-success">{s.toUser?.username || "Unknown"}</strong>
              </Col>
              <Col xs="auto" className="fw-semibold">
                ₹{s.amount}
              </Col>
            </Row>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
}

export default SettlementList;