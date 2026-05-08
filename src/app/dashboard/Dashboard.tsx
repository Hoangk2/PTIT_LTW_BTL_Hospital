import {
  CalendarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  MedicineBoxOutlined,
  SyncOutlined,
  TeamOutlined,
  BarChartOutlined,
  AreaChartOutlined,
} from "@ant-design/icons";
import { useAuth } from "@shared/base/contexts/auth.context";
import { Button, Table, Tag, Tooltip } from "antd";
import { useEffect, useState } from "react";
import styles from "./Dashboard.module.scss";
import api from "@shared/base/interceptors/authorization";

interface StatsSummary {
  today: {
    examCount: number;
    revenueToday: number;
    waitingCount: number;
    examingCount: number;
    doneCount: number;
  };
  month: { examCount: number; revenue: number };
  total: {
    patientCount: number;
    staffCount: number;
    doctorCount: number;
    invoiceCount: number;
    revenue: number;
    prescriptionProcessedCount: number;
    prescriptionPendingCount: number;
  };
  recentExams: any[];
  monthlyRevenueChart: { label: string; value: number }[];
  popularServices: { name: string; count: number }[];
}

const statusColorMap: Record<string, string> = {
  DONE: "success",
  "Đã khám": "success",
  WAITING: "warning",
  "Chờ khám": "warning",
  EXAMINING: "processing",
  "Đang khám": "processing",
  PAID: "success",
  "Đã thanh toán": "success",
  UNPAID: "error",
  "Chưa thanh toán": "error",
  ACTIVE: "processing",
  "Hoạt động": "processing",
};

const statusLabelMap: Record<string, string> = {
  DONE: "Đã khám",
  WAITING: "Chờ khám",
  EXAMINING: "Đang khám",
  PAID: "Đã thanh toán",
  UNPAID: "Chưa thanh toán",
  ACTIVE: "Hoạt động",
};

const tableColumns = [
  { 
    title: "Mã phiếu", 
    dataIndex: "code", 
    key: "code",
    render: (text: string) => <span style={{ fontWeight: 600, color: "#1677ff" }}>{text}</span>
  },
  { title: "Bệnh nhân", dataIndex: "patientName", key: "patientName" },
  { 
    title: "Ngày khám", 
    dataIndex: "examDate", 
    key: "examDate", 
    render: (v: string) => v?.split("T")[0] || v 
  },
  { title: "Bác sĩ", dataIndex: "doctorName", key: "doctorName" },
  {
    title: "Trạng thái",
    dataIndex: "status",
    key: "status",
    render: (status: string) => (
      <Tag color={statusColorMap[status] || "default"}>{statusLabelMap[status] || status}</Tag>
    ),
  },
];

function fmt(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
  return String(n);
}

export default function Dashboard() {
  const { facilityCode } = useAuth();
  const [stats, setStats] = useState<StatsSummary | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    api.get(`/statistics/summary${facilityCode ? `?facilityCode=${facilityCode}` : ""}`)
      .then((res) => {
        if (res.data?.code === 200) setStats(res.data.data);
      })
      .catch(() => {});
  }, [facilityCode, refreshKey]);

  const s = stats;

  const maxChartValue = Math.max(...(s?.monthlyRevenueChart.map(i => i.value) || [10]), 1);
  const maxServiceCount = Math.max(...(s?.popularServices.map(i => i.count) || [10]), 1);

  return (
    <div className={styles.dashboard}>
      <div className={styles.titleRow}>
        <div className={styles.title}>Tổng quan Dashboard</div>
        <Button
          type="primary"
          shape="round"
          icon={<SyncOutlined />}
          onClick={() => setRefreshKey((k) => k + 1)}
          style={{ background: "#3b82f6", border: "none" }}
        >
          Làm mới dữ liệu
        </Button>
      </div>

      {/* ===== SUMMARY CARDS ===== */}
      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.blue}`}>
            <CalendarOutlined />
          </div>
          <div className={styles.statInfo}>
            <div className={styles.statValue}>{s?.today.examCount ?? 0}</div>
            <div className={styles.statLabel}>Lượt khám hôm nay</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.green}`}>
            <DollarOutlined />
          </div>
          <div className={styles.statInfo}>
            <div className={styles.statValue}>{s ? fmt(s.today.revenueToday) : "0"}</div>
            <div className={styles.statLabel}>Doanh thu hôm nay</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.orange}`}>
            <TeamOutlined />
          </div>
          <div className={styles.statInfo}>
            <div className={styles.statValue}>{s?.total.patientCount ?? 0}</div>
            <div className={styles.statLabel}>Tổng bệnh nhân</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.red}`}>
            <MedicineBoxOutlined />
          </div>
          <div className={styles.statInfo}>
            <div className={styles.statValue}>{s?.total.prescriptionProcessedCount ?? 0}</div>
            <div className={styles.statLabel}>Đơn thuốc đã xử lý</div>
          </div>
        </div>
      </div>

      <div className={styles.mainGrid}>
        {/* ===== CHART CARD ===== */}
        <div className={styles.contentCard}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}>
              <BarChartOutlined style={{ marginRight: 8, color: "#3b82f6" }} />
              Doanh thu theo tháng (triệu VNĐ)
            </div>
          </div>
          <div className={styles.chartContainer}>
            {s?.monthlyRevenueChart.map((item, idx) => (
              <div key={idx} className={styles.barWrapper}>
                <div className={styles.barValue}>{item.value.toFixed(1)}</div>
                <Tooltip title={`${item.label}: ${item.value.toFixed(1)}M`}>
                  <div 
                    className={styles.bar} 
                    style={{ height: `${(item.value / maxChartValue) * 80}%` }}
                  />
                </Tooltip>
                <div className={styles.barLabel}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== POPULAR SERVICES ===== */}
        <div className={styles.contentCard}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}>
              <AreaChartOutlined style={{ marginRight: 8, color: "#f59e0b" }} />
              Dịch vụ phổ biến
            </div>
          </div>
          <div className={styles.serviceList}>
            {s?.popularServices.map((svc, idx) => (
              <div key={idx} className={styles.serviceItem}>
                <div className={`${styles.rank} ${styles[`top${idx + 1}`]}`}>
                  {idx + 1}
                </div>
                <div className={styles.info}>
                  <div className={styles.nameRow}>
                    <div className={styles.name}>{svc.name}</div>
                    <div className={styles.count}>{svc.count.toLocaleString()}</div>
                  </div>
                  <div className={styles.progressTrack}>
                    <div 
                      className={styles.progressBar} 
                      style={{ 
                        width: `${(svc.count / maxServiceCount) * 100}%`,
                        background: idx < 3 ? undefined : "#94a3b8"
                      }} 
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== RECENT EXAMS TABLE ===== */}
      <div className={styles.tableCard}>
        <div className={styles.cardTitle}>Phiếu khám gần đây ({facilityCode || "Tất cả cơ sở"})</div>
        <Table
          dataSource={s?.recentExams || []}
          columns={tableColumns}
          rowKey="id"
          pagination={false}
          size="middle"
        />
      </div>
    </div>
  );
}
