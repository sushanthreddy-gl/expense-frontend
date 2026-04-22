// src/pages/Groups/Groups.jsx
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchGroups } from "../../store/groupsSlice";
import { fetchUserGroupAnalytics } from "../../store/analyticsSlice";

import { formatCurrency } from "../../utils/helpers.js";
import GroupCard from "../../components/GroupCard";
import CreateGroupModal from "../../components/CreateGroupModal";
import BChart from "../../components/BChart.jsx";

import { Container, Row, Col, Button, Card, Spinner, Alert } from "react-bootstrap";

const Groups = () => {
  const dispatch = useDispatch();

  const user = useSelector((s) => s.user.user);
  const groups = useSelector((s) => s.groups.list);
  const { groups: analyticsData, loading: analyticsLoading } = useSelector((s) => s.analytics);

  const loading = useSelector((s) => s.groups.loading);
  const error = useSelector((s) => s.groups.error);

  const [openCreate, setOpenCreate] = useState(false);

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchGroups());
      dispatch(fetchUserGroupAnalytics());
    }
  }, [user]);


  return (
    <Container fluid className="min-vh-100 bg-light py-4">
      <main className="container">
        {/* Analytics */}
        {/* Total Expense */}
            <div className="d-flex justify-content-end mb-3">
              <span className="badge bg-primary bg-gradient fs-5 px-4 py-2 shadow-sm">
                Total : {formatCurrency(
                  analyticsData.reduce((sum, g) => sum + g.userTotal, 0)
                )}
              </span>
            </div>

        <BChart loading={analyticsLoading} data={analyticsData} title={"My Group Expenses"} />

        {/* Header */}
        <div className="d-flex justify-content-between mb-3">
          <h1 className="h3 m-0">Your Groups</h1>
          <Button variant="primary" onClick={() => setOpenCreate(true)}>
            + Create Group
          </Button>
        </div>

        {error && <Alert variant="danger">{error}</Alert>}

        {loading ? (
          <div className="d-flex justify-content-center py-5">
            <Spinner animation="border" />
          </div>
        ) : groups.length === 0 ? (
          <Card className="text-center py-4">
            <p className="text-muted m-0">No groups yet. Create one.</p>
          </Card>
        ) : (
          <Row className="g-3">
            {groups.map((g) => (
              <Col key={g._id} xs={12} md={6} lg={4}>
                <GroupCard group={g} onUpdated={() => dispatch(fetchGroups())} onDeleted={() => dispatch(fetchGroups())} />
              </Col>
            ))}
          </Row>
        )}
      </main>

      <CreateGroupModal open={openCreate} onClose={() => setOpenCreate(false)} onCreated={() => dispatch(fetchGroups())} />
    </Container>
  );
};

export default Groups;
