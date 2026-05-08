const jsonServer = require("json-server");
const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults({ noCors: false });

const PORT = process.env.PORT || 3001;

server.use(middlewares);
server.use(jsonServer.bodyParser);

// ── Auth Routes ─────────────────────────────────────────
// POST /auth/login => Đăng nhập
server.post("/auth/login", (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ code: 400, message: "Thiếu username hoặc password", data: null });
  }
  const db = router.db;
  const users = db.get("users").value() || [];
  const user = users.find(
    (u) => u.username === username && u.password === password
  );
  if (!user) {
    return res.status(401).json({ code: 401, message: "Sai tên đăng nhập hoặc mật khẩu", data: null });
  }
  const { password: _pw, ...userWithoutPassword } = user;
  res.json({
    code: 200,
    message: "Đăng nhập thành công",
    data: {
      user: userWithoutPassword,
      token: `token-${user.role}-${user.id}`,
    },
  });
});

// GET /auth/me => Lấy thông tin user hiện tại từ token
server.get("/auth/me", (req, res) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.replace("Bearer ", "");
  if (!token || token === "null") {
    return res.status(401).json({ code: 401, message: "Chưa đăng nhập", data: null });
  }
  const db = router.db;
  const users = db.get("users").value() || [];
  // token format: "token-ROLE-ID"
  const parts = token.split("-");
  const id = parseInt(parts[parts.length - 1]);
  const user = users.find((u) => u.id === id);
  if (!user) {
    return res.status(401).json({ code: 401, message: "Token không hợp lệ", data: null });
  }
  const { password: _pw, ...userWithoutPassword } = user;
  res.json({ code: 200, message: "Thành công", data: userWithoutPassword });
});

// GET /statistics/summary => Báo cáo thống kê
server.get("/statistics/summary", (req, res) => {
  try {
    const db = router.db;
  const facilityCode = req.query.facilityCode;
  const dateStr = req.query.date; // YYYY-MM-DD

  const filterByFacility = (arr) => {
    if (!facilityCode) return arr;
    return arr.filter((i) => i.facilityCode === facilityCode);
  };

  const exams = filterByFacility(db.get("medical-exam").value() || []);
  const patients = db.get("patient").value() || [];
  const staff = filterByFacility(db.get("staff").value() || []);
  const doctors = filterByFacility(db.get("doctor").value() || []);
  const invoices = filterByFacility(db.get("invoice").value() || []);
  const payments = db.get("payment").value() || [];

  // Helper: parse any date format to YYYY-MM-DD for comparison
  const toISODate = (dateStr) => {
    if (!dateStr) return null;
    if (dateStr.includes("T")) return dateStr.split("T")[0];
    const parts = dateStr.split("/");
    if (parts.length === 3) return `${parts[2]}-${parts[1].padStart(2, "0")}-${parts[0].padStart(2, "0")}`;
    return dateStr;
  };

  const today = dateStr || new Date().toLocaleString("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).split(",")[0]; // YYYY-MM-DD
  const todayExams = exams.filter((e) => {
    const d = toISODate(e.examDate);
    const status = String(e.status || "").toUpperCase();
    const isCancelled = ["CANCELLED", "ĐÃ HỦY"].includes(status);
    return d === today && !isCancelled;
  });

  const getRevenue = (invList) => {
    const payments = db.get("payment").value() || [];
    return invList
      .filter((inv) => {
        const status = String(inv.status || "").toUpperCase();
        const isPaidStatus = ["PAID", "ĐÃ THANH TOÁN", "THÀNH CÔNG", "SUCCESS"].includes(status);
        
        // Also check if there's a successful payment for this invoice
        const hasSuccessfulPayment = payments.some(p => 
          p.invoiceCode === inv.code && 
          ["THÀNH CÔNG", "SUCCESS", "PAID", "ĐÃ THANH TOÁN"].includes(String(p.status || "").toUpperCase())
        );

        return isPaidStatus || hasSuccessfulPayment;
      })
      .reduce((sum, inv) => {
        const amount = String(inv.totalAmount || "0").replace(/[^0-9.-]/g, "");
        return sum + (parseFloat(amount) || 0);
      }, 0);
  };

  const totalRevenue = getRevenue(invoices);
  const currentMonthISO = today.substring(0, 7); // YYYY-MM
  const monthRevenue = getRevenue(invoices.filter(inv => {
    const d = toISODate(inv.issueDate);
    return d && d.startsWith(currentMonthISO);
  }));

  // Calculate monthly revenue chart (last 12 months)
  const monthlyRevenueChart = [];
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  
  for (let i = 11; i >= 0; i--) {
    const targetDate = new Date(currentYear, currentMonth - i, 1);
    const month = targetDate.getMonth() + 1;
    const year = targetDate.getFullYear();
    const monthStr = String(month).padStart(2, "0");
    const yearStr = String(year);
    const monthISO = `${yearStr}-${monthStr}`; // YYYY-MM
    
    const rev = getRevenue(invoices.filter(inv => {
      const d = toISODate(inv.issueDate);
      return d && d.startsWith(monthISO);
    }));
    
    monthlyRevenueChart.push({
      label: `${monthStr}/${yearStr.slice(-2)}`,
      value: rev / 1000000, // in millions
    });
  }

  // Calculate popular services (based on clinics or tests)
  const serviceCounts = {};
  const allClinics = db.get("clinic").value() || [];
  const allTests = db.get("test-category").value() || [];

  exams.forEach(e => {
    const clinic = allClinics.find(c => c.code === e.clinicCode);
    const name = clinic ? clinic.name : "Khám tổng quát";
    serviceCounts[name] = (serviceCounts[name] || 0) + 1;
  });
  
  const testOrders = db.get("test-order").value() || [];
  testOrders.forEach(to => {
    const test = allTests.find(t => t.code === to.testCode);
    if (test) {
      serviceCounts[test.name] = (serviceCounts[test.name] || 0) + 1;
    }
  });

  const popularServices = Object.entries(serviceCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  const allPrescriptions = db.get("prescription").value() || [];
  const allInvoices = db.get("invoice").value() || [];
  const allPayments = db.get("payment").value() || [];
  const allRecords = db.get("medical-record").value() || [];

  // Prescription is processed if it has a PAID invoice or SUCCESS payment
  const processedPrescriptions = allPrescriptions.filter(p => {
    // 1. Link Prescription -> Medical Record (recordCode)
    const record = allRecords.find(r => r.code === p.recordCode);
    if (!record) return false;
    
    // 2. Link Medical Record -> Invoice (via examCode matching medicalExamCode)
    const inv = allInvoices.find(i => i.medicalExamCode === record.examCode);
    if (!inv) return false;
    
    const status = String(inv.status || "").toUpperCase();
    const isPaid = ["PAID", "ĐÃ THANH TOÁN", "SUCCESS", "THÀNH CÔNG"].includes(status);
    const hasPayment = allPayments.some(pay => 
      pay.invoiceCode === inv.code && 
      ["SUCCESS", "THÀNH CÔNG", "PAID"].includes(String(pay.status || "").toUpperCase())
    );
    return isPaid || hasPayment;
  });

  const revenueToday = getRevenue(invoices.filter(inv => toISODate(inv.issueDate) === today));

  // Get recent medical exams with names
  const allPatients = db.get("patient").value() || [];
  const allDoctors = db.get("doctor").value() || [];

  const recentExams = [...exams]
    .sort((a, b) => {
      const dateA = new Date(toISODate(a.createdAt || a.examDate) || 0).getTime();
      const dateB = new Date(toISODate(b.createdAt || b.examDate) || 0).getTime();
      return dateB - dateA;
    })
    .slice(0, 10)
    .map(exam => {
      const patient = allPatients.find(p => p.code === exam.patientCode);
      const doctor = allDoctors.find(d => d.code === exam.doctorCode);
      return {
        ...exam,
        patientName: patient ? patient.fullName : exam.patientCode,
        doctorName: doctor ? doctor.fullName : exam.doctorCode
      };
    });

  res.json({
    code: 200,
    message: "Thành công",
    data: {
      today: {
        examCount: todayExams.length,
        revenueToday: revenueToday,
        waitingCount: exams.filter((e) => {
          const s = String(e.status || "").toUpperCase();
          return ["WAITING", "CHỜ KHÁM", "ACTIVE", "HOẠT ĐỘNG"].includes(s);
        }).length,
        examingCount: exams.filter((e) => {
          const s = String(e.status || "").toUpperCase();
          return ["EXAMINING", "ĐANG KHÁM"].includes(s);
        }).length,
        doneCount: exams.filter((e) => {
          const s = String(e.status || "").toUpperCase();
          return ["DONE", "ĐÃ KHÁM", "ĐÃ KHÁM XONG", "COMPLETED"].includes(s);
        }).length,
      },
      month: {
        examCount: exams.filter(e => {
          const d = toISODate(e.examDate);
          return d && d.startsWith(currentMonthISO);
        }).length,
        revenue: monthRevenue,
      },
      total: {
        patientCount: db.get("patient").value().length,
        staffCount: db.get("staff").value().length,
        doctorCount: db.get("doctor").value().length,
        invoiceCount: invoices.length,
        revenue: totalRevenue,
        prescriptionProcessedCount: processedPrescriptions.length,
        prescriptionPendingCount: allPrescriptions.length - processedPrescriptions.length,
      },
      recentExams: recentExams,
      monthlyRevenueChart,
      popularServices,
    },
  });
} catch (error) {
  console.error("Statistics error:", error);
  res.status(500).json({
    code: 500,
    message: "Lỗi tính toán thống kê: " + error.message,
    data: null
  });
}
});

// Helper: get resource name from URL (e.g. "/facility/list" => "facility")
function getResource(url) {
  const parts = url.split("/").filter(Boolean);
  return parts[0] || null;
}

// POST /:resource/list => Search/list with pagination
server.post("/:resource/list", (req, res) => {
  const resource = req.params.resource;
  const db = router.db;
  let collection = db.get(resource).value();

  if (!collection) {
    return res.status(404).json({ code: 404, message: "Không tìm thấy tài nguyên", data: null });
  }

  // Support query params: page, size, search
  const page = parseInt(req.query.page) || 1;
  const size = parseInt(req.query.size) || 10;

  // Quick search by name or code
  if (req.body && req.body.quickSearch) {
    const searchTerm = req.body.quickSearch.toLowerCase();
    collection = collection.filter((item) => {
      const name = item.name ? String(item.name).toLowerCase() : "";
      const code = item.code ? String(item.code).toLowerCase() : "";
      return name.includes(searchTerm) || code.includes(searchTerm);
    });
  }

  // Filter by any field in body (except 'quickSearch')
  if (req.body) {
    Object.entries(req.body).forEach(([key, value]) => {
      if (key === "quickSearch" || value === null || value === undefined || value === "") return;
      collection = collection.filter((item) => {
        if (item[key] === undefined) return true;
        return String(item[key]).toLowerCase().includes(String(value).toLowerCase());
      });
    });
  }

  // Sort by updatedAt descending (newest first)
  collection.sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0));

  const totalElements = collection.length;
  const start = (page - 1) * size;
  const paginatedData = collection.slice(start, start + size);

  res.json({
    code: 200,
    message: "Thành công",
    data: {
      list: paginatedData,
      totalElements: totalElements,
    },
  });
});

// POST /:resource/post => Create
server.post("/:resource/post", (req, res) => {
  const resource = req.params.resource;
  const db = router.db;
  const collection = db.get(resource);

  if (!collection.value()) {
    return res.status(404).json({ code: 404, message: "Không tìm thấy tài nguyên", data: null });
  }

  // Auto-generate id
  const maxId = collection.value().reduce((max, item) => Math.max(max, item.id || 0), 0);
  const now = new Date().toISOString();
  const newItem = {
    ...req.body,
    id: maxId + 1,
    createdAt: now,
    updatedAt: now,
    createdBy: "admin",
    updatedBy: "admin",
  };

  collection.push(newItem).write();

  res.status(201).json({
    code: 201,
    message: "Thêm mới thành công",
    data: newItem,
  });
});

// PUT /:resource/put/:id => Update
server.put("/:resource/put/:id", (req, res) => {
  const resource = req.params.resource;
  const id = parseInt(req.params.id);
  const db = router.db;
  const collection = db.get(resource);

  if (!collection.value()) {
    return res.status(404).json({ code: 404, message: "Không tìm thấy tài nguyên", data: null });
  }

  const item = collection.find({ id }).value();
  if (!item) {
    return res.status(404).json({ code: 404, message: "Không tìm thấy bản ghi", data: null });
  }

  const now = new Date().toISOString();
  collection
    .find({ id })
    .assign({
      ...req.body,
      updatedAt: now,
      updatedBy: "admin",
    })
    .write();

  res.json({
    code: 200,
    message: "Cập nhật thành công",
    data: collection.find({ id }).value(),
  });
});

// DELETE /:resource/delete => Delete (body: { ids: [...] } or { id: ... })
server.delete("/:resource/delete", (req, res) => {
  const resource = req.params.resource;
  const db = router.db;
  const collection = db.get(resource);

  if (!collection.value()) {
    return res.status(404).json({ code: 404, message: "Không tìm thấy tài nguyên", data: null });
  }

  const ids = req.body.ids || (req.body.id ? [req.body.id] : []);

  ids.forEach((id) => {
    collection.remove({ id: parseInt(id) }).write();
  });

  res.json({
    code: 200,
    message: "Xóa thành công",
    data: null,
  });
});

// GET /:resource/:id => Get detail (wrap in standard response)
server.get("/:resource/:id", (req, res, next) => {
  const resource = req.params.resource;
  const id = parseInt(req.params.id);
  const db = router.db;
  const collection = db.get(resource);

  if (!collection.value()) {
    return next(); // Let json-server handle it
  }

  const item = collection.find({ id }).value();
  if (!item) {
    return res.status(404).json({ code: 404, message: "Không tìm thấy bản ghi", data: null });
  }

  res.json({
    code: 200,
    message: "Thành công",
    data: item,
  });
});

// Mount json-server router AFTER custom routes
server.use(router);

server.listen(PORT, () => {
  console.log(`\n  🏥 eHospital JSON Server đang chạy tại: http://localhost:${PORT}\n`);
  console.log(`  Các API có sẵn:`);
  console.log(`  ──────────────────────────────────────────`);
  const resources = [
    "users",
    "facility",
    "clinic",
    "doctor",
    "staff",
    "patient",
    "medical-exam",
    "invoice",
    "payment",
    "medical-record",
    "test-category",
    "test-order",
    "test-result",
    "medicine",
    "prescription",
    "prescription-detail",
  ];
  resources.forEach((r) => {
    console.log(`  POST   /${r}/list      => Danh sách (phân trang)`);
    console.log(`  GET    /${r}/:id       => Chi tiết`);
    console.log(`  POST   /${r}/post      => Thêm mới`);
    console.log(`  PUT    /${r}/put/:id   => Cập nhật`);
    console.log(`  DELETE /${r}/delete    => Xóa`);
    console.log(`  ──────────────────────────────────────────`);
  });
});
