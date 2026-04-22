// src/pages/personal/PersonalExpenses.jsx
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import API from "../../api/axiosInstance";
import AddPersonalExpenseModal from "./AddPersonalExpenseModal";
import { analyseExpenses, clearAnalysis } from "../../store/aiExpenseSlice";

// React-Bootstrap
import { Container, Row, Col, Card, Button, Spinner, Alert, Table, Pagination, Form, Badge } from "react-bootstrap";

import ConfirmModal from "../../components/ConfirmModal";
import BChart from "../../components/BChart";
import PChart from "../../components/PChart";

const PersonalExpenses = () => {
  const dispatch = useDispatch();

  // --- Redux state ---
  const user = useSelector((s) => s.user.user);
  const { analysisLoading, analysisSummary, analysisError } = useSelector((s) => s.aiExpense);

  // --- Local state ---
  const [expenses, setExpenses] = useState([]);
  const [analyticsData, setAnalyticsData] = useState([]);
  const [categoryAnalytics, setCategoryAnalytics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [error, setError] = useState("");

  const [openAdd, setOpenAdd] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 10;

  // Sorting & filtering
  const [sortBy, setSortBy] = useState("date");
  const [order, setOrder] = useState("desc");
  const [filters, setFilters] = useState({
    fromDate: "",
    toDate: "",
    category: "",
    description: "",
  });

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const dt = new Date(dateStr);
    if (isNaN(dt)) return "";
    return dt.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters({
      fromDate: "",
      toDate: "",
      category: "",
      description: "",
    });
    setCurrentPage(1);
  };


  const handleSort = (column) => {
    if (sortBy === column) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setOrder("desc"); // default to descending for a new column
    }
    setCurrentPage(1);
  };


  // State
  const [deleteId, setDeleteId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Trigger delete modal
  const handleDelete = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  // Confirm delete
  const confirmDelete = async () => {
    try {
      await API.delete(`/expenses/${deleteId}`);
      setShowDeleteModal(false);
      setDeleteId(null);
      fetchExpenses();
    } catch {
      alert("Failed to delete expense");
    }
  };

  // --- Data fetching ---
  const fetchExpenses = async () => {
    if (!user?.id) return;

    setLoading(true);
    setError("");
    try {
      // Expenses list with pagination, sorting, filters
      const params = new URLSearchParams({
        page: currentPage,
        limit: pageSize,
        sortBy,
        order,
        ...filters,
      });
      const res = await API.get(`/expenses/personal?${params.toString()}`);
      setExpenses(res.data.expenses || []);
      setTotalPages(res.data.totalPages || 1);

      // Monthly analytics
      const analyticsRes = await API.get("/analytics/personal");
      let analytics = analyticsRes.data || [];
      analytics = analytics
        .map((a) => ({ month: a.month || a.date, totalAmount: Number(a.totalAmount) || 0 }))
        .sort((a, b) => (a.month || "").localeCompare(b.month || ""));
      setAnalyticsData(analytics);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch expenses");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategoryAnalytics = async () => {
    if (!user?.id) return;

    setCategoryLoading(true);
    try {
      const res = await API.get("/analytics/personal/categories");
      setCategoryAnalytics(res.data.analytics || []);
    } catch (err) {
      console.error("Failed to fetch personal category analytics:", err);
      setCategoryAnalytics([]);
    } finally {
      setCategoryLoading(false);
    }
  };

  // --- Effects ---
  useEffect(() => {
    fetchExpenses();
  }, [user, currentPage, sortBy, order, filters]);

  useEffect(() => {
    fetchCategoryAnalytics();
  }, [user]);

  // --- JSX Render ---
  return (
    <div className="bg-light min-vh-100 py-4">
      <Container>
        {/* ANALYTICS CARDS */}
        <Row className="g-4 mb-4">
          {/* Monthly Expenses */}
          <Col lg={6} xs={12}>
            <BChart loading={loading} data={analyticsData.map(a => ({
              groupName: a.month,
              userTotal: a.totalAmount,
            }))}
              title="Monthly Expenses"
            />
          </Col>

          {/* Category Expenses */}
          <Col lg={6} xs={12}>
            <PChart loading={categoryLoading} data={categoryAnalytics} title={"Expenses by Category"} />
          </Col>
        </Row>

        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h1 className="fw-bold">My Personal Expenses</h1>
          <Button onClick={() => setOpenAdd(true)}>+ Add Expense</Button>
        </div>

        {/* AI ANALYSE BUTTON — prominent standalone row */}
        <div className="mb-3">
          <Button
            variant="outline-success"
            className="w-100"
            onClick={() => dispatch(analyseExpenses({ categoryData: categoryAnalytics, monthlyData: analyticsData }))}
            disabled={analysisLoading}
          >
            {analysisLoading
              ? <><Spinner animation="border" size="sm" className="me-1" />Analysing your expenses...</>
              : "✨ AI Analyse My Expenses"}
          </Button>
        </div>

        {/* AI ANALYSIS SUMMARY */}
        {(analysisSummary || analysisError) && (
          <Card className="mb-3 border-success shadow-sm">
            <Card.Body className="d-flex justify-content-between align-items-start gap-3">
              <div>
                <div className="d-flex align-items-center gap-2 mb-1">
                  <Badge bg="success">AI Summary ✨</Badge>
                </div>
                {analysisError
                  ? <p className="text-danger mb-0">{analysisError}</p>
                  : <p className="mb-0" style={{ lineHeight: 1.7 }}>{analysisSummary}</p>
                }
              </div>
              <Button
                variant="outline-secondary"
                size="sm"
                onClick={() => dispatch(clearAnalysis())}
                style={{ flexShrink: 0 }}
              >
                ×
              </Button>
            </Card.Body>
          </Card>
        )}

        {/* FILTERS */}
        <Card className="mb-3 shadow-sm">
          <Card.Body>
            <Row className="g-3">

              {/* From Date */}
              <Col md={3}>
                <Form.Label className="small text-muted">From Date</Form.Label>
                <Form.Control
                  type="date"
                  value={filters.fromDate}
                  onChange={(e) => handleFilterChange("fromDate", e.target.value)}
                />
              </Col>

              {/* To Date */}
              <Col md={3}>
                <Form.Label className="small text-muted">To Date</Form.Label>
                <Form.Control
                  type="date"
                  value={filters.toDate}
                  onChange={(e) => handleFilterChange("toDate", e.target.value)}
                />
              </Col>

              {/* Category */}
              <Col md={3}>
                <Form.Label className="small text-muted">Category</Form.Label>
                <Form.Control
                  type="text"
                  value={filters.category}
                  onChange={(e) => handleFilterChange("category", e.target.value)}
                  placeholder="Category"
                />
              </Col>

              {/* Description */}
              <Col md={3}>
                <Form.Label className="small text-muted">Description</Form.Label>
                <Form.Control
                  type="text"
                  value={filters.description}
                  onChange={(e) => handleFilterChange("description", e.target.value)}
                  placeholder="Description"
                />
              </Col>

            </Row>

            {/* Clear Filters Button */}
            <Row className="mt-3">
              <Col className="d-flex justify-content-end">
                <Button variant="outline-secondary" size="sm" onClick={handleClearFilters}>
                  Clear Filters
                </Button>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        {/* ERROR */}
        {error && <Alert variant="danger">{error}</Alert>}

        {/* EXPENSES TABLE */}
        <Card className="mb-4 shadow-sm">
          <Card.Body>
            {loading ? (
              <div className="text-center py-5">
                <Spinner animation="border" />
              </div>
            ) : expenses.length === 0 ? (
              <p className="text-muted">No personal expenses found.</p>
            ) : (
              <>
                <Table responsive striped hover bordered>
                  <thead>
                    <tr>
                      <th>#</th>

                      {["date", "description", "category", "amount"].map((col) => (
                        <th
                          key={col}
                          style={{ cursor: "pointer", userSelect: "none" }}
                          onClick={() => handleSort(col)}
                        >
                          {col.charAt(0).toUpperCase() + col.slice(1)}
                          <span style={{
                            marginLeft: "5px",
                            color: sortBy === col ? "#000" : "#ccc", // active column black, others grey
                            fontSize: "0.8em"
                          }}>
                            {sortBy === col ? (order === "asc" ? "▲" : "▼") : "▲▼"}
                          </span>
                        </th>
                      ))}

                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {expenses.map((exp, idx) => (
                      <tr key={exp._id}>
                        <td>{(currentPage - 1) * pageSize + idx + 1}</td>
                        <td>{formatDate(exp.date || exp.createdAt)}</td>
                        <td>{exp.description || "—"}</td>
                        <td>{exp.category || "—"}</td>
                        <td className="text-end fw-semibold">₹{Number(exp.amount || 0).toFixed(2)}</td>
                        <td>
                          <Button
                            size="sm"
                            variant="outline-danger"
                            onClick={() => handleDelete(exp._id)}
                          >
                            Delete
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>



                {/* PAGINATION */}
                <div className="d-flex justify-content-between align-items-center">
                  <div className="text-muted small">
                    Showing {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, expenses.length)} of {totalPages * pageSize}
                  </div>
                  <Pagination className="mb-0">
                    <Pagination.Prev
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                    />
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <Pagination.Item
                        key={i + 1}
                        active={currentPage === i + 1}
                        onClick={() => setCurrentPage(i + 1)}
                      >
                        {i + 1}
                      </Pagination.Item>
                    ))}
                    <Pagination.Next
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                    />
                  </Pagination>
                </div>
              </>
            )}
          </Card.Body>
        </Card>

        {/* ADD EXPENSE MODAL */}
        <AddPersonalExpenseModal
          open={openAdd}
          onClose={() => setOpenAdd(false)}
          onAdded={() => { setCurrentPage(1); fetchExpenses(); }}
        />

        {/* DELETE CONFIRM MODAL */}
        <ConfirmModal
          open={showDeleteModal}
          title="Delete Expense"
          message="Are you sure you want to delete this expense? This action cannot be undone."
          onCancel={() => setShowDeleteModal(false)}
          onConfirm={confirmDelete}
          confirmText="Delete"
        />
      </Container>
    </div>
  );
};

export default PersonalExpenses;
