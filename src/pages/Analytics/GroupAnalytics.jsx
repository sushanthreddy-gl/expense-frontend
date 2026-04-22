import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Card, Spinner, Table } from "react-bootstrap";
import { fetchUserGroupAnalytics } from "../../store/analyticsSlice";

// Recharts
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const GroupAnalytics = () => {
  const dispatch = useDispatch();

  const { groups, loading, error } = useSelector((state) => state.analytics);

  useEffect(() => {
    dispatch(fetchUserGroupAnalytics());
  }, [dispatch]);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Your Group Expense Analytics</h2>

      {/* Loading */}
      {loading && (
        <div className="text-center p-4">
          <Spinner animation="border" />
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="alert alert-danger">
          Failed to load analytics. {error}
        </div>
      )}

      {/* Empty */}
      {!loading && groups.length === 0 && (
        <p className="text-muted">No analytics data available.</p>
      )}

      {/* Graph */}
      {!loading && groups.length > 0 && (
        <Card className="shadow-sm mb-4">
          <Card.Header>
            <strong>Your Spending Per Group (Graph)</strong>
          </Card.Header>
          <Card.Body>
            <div style={{ width: "100%", height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={groups}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="groupName" />
                  <YAxis />
                  <Tooltip formatter={(value) => `₹ ${value}`} />
                  <Bar dataKey="userTotal" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card.Body>
        </Card>
      )}

      {/* Table */}
      {!loading && groups.length > 0 && (
        <Card className="shadow-sm">
          <Card.Header>
            <strong>Your Spending Across Groups</strong>
          </Card.Header>
          <Card.Body className="p-0">
            <Table striped hover responsive className="mb-0">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Group</th>
                  <th>Total Spent</th>
                </tr>
              </thead>
              <tbody>
                {groups.map((grp, index) => (
                  <tr key={grp.groupId}>
                    <td>{index + 1}</td>
                    <td>{grp.groupName}</td>
                    <td>₹ {grp.userTotal.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      )}
    </div>
  );
};

export default GroupAnalytics;
