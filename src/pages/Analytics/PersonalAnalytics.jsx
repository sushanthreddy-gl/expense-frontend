// src/pages/Analytics/PersonalAnalytics.jsx
import React, { useEffect, useState } from "react";
import API from "../../api/axiosInstance";
import { useSelector } from "react-redux";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

import { Container, Card, Spinner, Alert } from "react-bootstrap";

const PersonalAnalytics = () => {
  const user = useSelector((s) => s.user.user);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAnalytics = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await API.get("/analytics/personal");
      setData(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch analytics");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) fetchAnalytics();
  }, [user]);

  return (
    <Container className="py-4">
      <h2 className="fw-bold mb-4">Personal Analytics</h2>

      {loading ? (
        <div className="d-flex justify-content-center py-5">
          <Spinner animation="border" />
        </div>
      ) : error ? (
        <Alert variant="danger">{error}</Alert>
      ) : data.length === 0 ? (
        <Alert variant="secondary">No analytics data available.</Alert>
      ) : (
        <Card className="p-3 shadow-sm">
          <ResponsiveContainer width="100%" height={400}>
            <LineChart
              data={data}
              margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={(value) => `₹ ${value}`} />
              <Line
                type="monotone"
                dataKey="totalAmount"
                stroke="#0d6efd"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      )}
    </Container>
  );
};

export default PersonalAnalytics;
