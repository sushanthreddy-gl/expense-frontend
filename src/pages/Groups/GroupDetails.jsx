// src/pages/Groups/GroupDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import axios from "../../api/axiosInstance";

import {
  fetchGroupDetails,
  fetchGroupBalances,
  fetchGroupTransactions,
  addSettlement
} from "../../store/groupDetailsSlice";

import AddExpenseModal from "../../components/AddExpenseModal";
import GroupLedger from "../../components/GroupLedger";
import SettlementList from "../Settlements/SettlementList";
import PaymentPopup from "../../components/PaymentPopup";
import ConfirmModal from "../../components/ConfirmModal";
import PChart from "../../components/PChart.jsx";

import { Container, Button, Card, ListGroup, Spinner, Alert } from "react-bootstrap";

const GroupDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const user = useSelector((s) => s.user.user);
  const group = useSelector((s) => s.groupDetails.group);
  const loading = useSelector((s) => s.groupDetails.loading);
  const balances = useSelector((s) => s.groupDetails.balances);
  const settlements = useSelector((s) => s.groupDetails.settlements);
  const transactions = useSelector((s) => s.groupDetails.transactions);

  // UI state only (not server state)
  const [openAdd, setOpenAdd] = useState(false);
  const [paymentPopupOpen, setPaymentPopupOpen] = useState(false);
  const [selectedSettlement, setSelectedSettlement] = useState(null);

  const [showSettlements, setShowSettlements] = useState(false);
  const [confirmSettle, setConfirmSettle] = useState(false);
  const [showSettledModal, setShowSettledModal] = useState(false);

  const [categoryAnalytics, setCategoryAnalytics] = useState([]);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);

  // Load group details
  useEffect(() => {
    dispatch(fetchGroupDetails(id));
    dispatch(fetchGroupBalances(id));
    dispatch(fetchGroupTransactions(id));
  }, [id]);

  const fetchCategoryAnalytics = async () => {
    setAnalyticsLoading(true);
    try {
      const { data } = await axios.get(`/analytics/group/${id}/categories`);
      setCategoryAnalytics(data.analytics || []);
    } catch (err) {
      console.error("Failed to fetch category analytics:", err);
      setCategoryAnalytics([]);
    }
    setAnalyticsLoading(false);
  };

  // Load category analytics
  useEffect(() => {
    if (id) fetchCategoryAnalytics();
  }, [id]);

  // If user expands settlements but there are none, show modal
  useEffect(() => {
    if (showSettlements && settlements.length === 0) {
      setShowSettledModal(true);
    }
  }, [showSettlements, settlements]);

  const handlePayClick = (settlement) => {
    setSelectedSettlement(settlement);
    setPaymentPopupOpen(true);
  };

  const handleSettleNow = () => {
    setShowSettlements(true);
    setConfirmSettle(false);
  };

  const handleAddSettlement = ({ fromUser, toUser, amount }) => {
    if (!fromUser || !toUser || !amount) return;

    dispatch(
      addSettlement({
        groupId: id,
        fromUser,
        toUser,
        amount
      })
    );
  };

  return (
    <Container fluid className="min-vh-100 bg-light py-4">
      {loading ? (
        <div className="d-flex justify-content-center py-5">
          <Spinner animation="border" />
        </div>
      ) : !group ? (
        <Alert variant="danger">Group not found</Alert>
      ) : (
        <Container>
          <h1 className="h3 fw-bold mb-3">{group.name}</h1>

          {/* Members */}
          <Card className="mb-4 shadow-sm">
            <Card.Body>
              <Card.Title>Members</Card.Title>
              <ListGroup horizontal className="flex-wrap">
                {group.members.map((m) => (
                  <ListGroup.Item key={m._id} className="mb-2">
                    {m.username}
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>

          {/* Category Analytics */}
            <PChart loading={analyticsLoading} data={categoryAnalytics} title={"Expenses by Category"} />

          {/* Expenses Header */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="m-0">Expenses</h4>
            <Button variant="primary" onClick={() => setOpenAdd(true)}>
              + Add Expense
            </Button>
          </div>

          {/* Settlement Button */}
          {!showSettlements && (
            <Button
              variant="warning"
              className="mb-4"
              onClick={() => setConfirmSettle(true)}
            >
              Make Final Settlement
            </Button>
          )}

          {/* Outstanding settlements */}
          {showSettlements &&
            settlements.map((s, idx) => (
              <Card key={idx} className="mb-2 shadow-sm">
                <Card.Body className="d-flex justify-content-between align-items-center">
                  <div>
                    <strong className="text-danger">{s.fromName}</strong>
                    {" → "}
                    <strong className="text-success">{s.toName}</strong>
                  </div>

                  <div className="d-flex align-items-center gap-2">
                    <span className="fw-semibold">₹{s.amount}</span>

                    {user?.username === s.fromName && (
                      <Button size="sm" onClick={() => handlePayClick(s)}>
                        Pay
                      </Button>
                    )}
                  </div>
                </Card.Body>
              </Card>
            ))}

          {/* Completed payments */}
          {showSettlements && (
            <Card className="mt-4 shadow-sm">
              <Card.Body>
                <Card.Title>Completed Payments</Card.Title>
                <SettlementList settlements={transactions} />
              </Card.Body>
            </Card>
          )}

          {/* Ledger */}
          {group && (
            <Card className="mt-4 shadow-sm">
              <Card.Body>
                <Card.Title>Ledger</Card.Title>
                <GroupLedger group={group} expenses={group.expenses || []} />
              </Card.Body>
            </Card>
          )}
        </Container>
      )}

      {/* Add Expense Modal */}
      {group && (
        <AddExpenseModal
          open={openAdd}
          onClose={() => setOpenAdd(false)}
          group={group}
          onAdded={() => {
            dispatch(fetchGroupDetails(id));
            dispatch(fetchGroupBalances(id));
          }}
        />
      )}

      {/* Pay Popup */}
      {paymentPopupOpen && (
        <PaymentPopup
          settlement={selectedSettlement}
          onClose={() => setPaymentPopupOpen(false)}
          onPaid={handleAddSettlement}
        />
      )}

      {/* Confirm Settle Warning */}
      <ConfirmModal
        open={confirmSettle}
        title="Warning"
        message="Do you want to settle? Make sure everyone added all their expenses before proceeding further."
        onCancel={() => setConfirmSettle(false)}
        onConfirm={handleSettleNow}
        confirmText="Settle Now"
      />

      {/* Everything Settled Popup */}
      <ConfirmModal
        open={showSettledModal}
        title="💸 Everything is settled!"
        message="Add more expenses to create new settlements."
        onCancel={() => setShowSettledModal(false)}
        onConfirm={() => setShowSettledModal(false)}
        confirmText="Okay"
      />
    </Container>
  );
};

export default GroupDetails;
