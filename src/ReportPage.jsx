import React, { useState } from 'react'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CButton,
  CForm,
  CFormSelect,
  CFormInput,
  CButtonGroup,
  CProgress,
  CBadge,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilCloudDownload, cilFilter, cilReload } from '@coreui/icons'

export const Page = () => {
  const [reportType, setReportType] = useState('sales')
  const [dateRange, setDateRange] = useState('thisMonth')

  // Sample report data
  const salesData = [
    { id: 1, product: 'Toyota Vios 2020', sales: 15, revenue: 9750000, status: 'High' },
    { id: 2, product: 'Honda City 2021', sales: 12, revenue: 9000000, status: 'High' },
    { id: 3, product: 'Mitsubishi Mirage 2019', sales: 8, revenue: 3600000, status: 'Medium' },
    { id: 4, product: 'Nissan Almera 2022', sales: 10, revenue: 7500000, status: 'High' },
    { id: 5, product: 'Suzuki Swift 2021', sales: 6, revenue: 4200000, status: 'Low' },
  ]

  const userActivityData = [
    { id: 1, user: 'John Doe', logins: 45, lastActive: '2 hours ago', engagement: 92 },
    { id: 2, user: 'Jane Smith', logins: 38, lastActive: '5 hours ago', engagement: 78 },
    { id: 3, user: 'Mike Johnson', logins: 52, lastActive: '1 hour ago', engagement: 95 },
    { id: 4, user: 'Sarah Williams', logins: 15, lastActive: '2 days ago', engagement: 45 },
    { id: 5, user: 'David Brown', logins: 41, lastActive: '3 hours ago', engagement: 85 },
  ]

  const handleGenerateReport = () => {
    alert(`Generating ${reportType} report for ${dateRange}...`)
  }

  const handleExport = () => {
    alert('Exporting report to CSV...')
  }

  return (
    <div className="p-4">
      <CRow className="mb-4">
        <CCol>
          <h2 className="mb-0 text-white">Reports Dashboard</h2>
          <p className="text-medium-emphasis">Generate and view detailed business reports</p>
        </CCol>
      </CRow>

      {/* Report Controls */}
      <CCard className="mb-4">
        <CCardHeader className="d-flex justify-content-between align-items-center">
          <strong>Generate Report</strong>
          <CButtonGroup>
            <CButton color="primary" size="sm" onClick={handleGenerateReport}>
              <CIcon icon={cilReload} className="me-1" /> Generate
            </CButton>
            <CButton color="success" size="sm" onClick={handleExport}>
              <CIcon icon={cilCloudDownload} className="me-1" /> Export CSV
            </CButton>
          </CButtonGroup>
        </CCardHeader>
        <CCardBody>
          <CForm>
            <CRow>
              <CCol md={4}>
                <label className="form-label">Report Type</label>
                <CFormSelect 
                  value={reportType} 
                  onChange={(e) => setReportType(e.target.value)}
                >
                  <option value="sales">Sales Report</option>
                  <option value="users">User Activity</option>
                  <option value="revenue">Revenue Analysis</option>
                  <option value="inventory">Inventory Status</option>
                </CFormSelect>
              </CCol>
              <CCol md={4}>
                <label className="form-label">Date Range</label>
                <CFormSelect 
                  value={dateRange} 
                  onChange={(e) => setDateRange(e.target.value)}
                >
                  <option value="today">Today</option>
                  <option value="thisWeek">This Week</option>
                  <option value="thisMonth">This Month</option>
                  <option value="lastMonth">Last Month</option>
                  <option value="thisYear">This Year</option>
                  <option value="custom">Custom Range</option>
                </CFormSelect>
              </CCol>
              <CCol md={4}>
                <label className="form-label">Format</label>
                <CFormSelect>
                  <option value="pdf">PDF</option>
                  <option value="csv">CSV</option>
                  <option value="excel">Excel</option>
                </CFormSelect>
              </CCol>
            </CRow>
          </CForm>
        </CCardBody>
      </CCard>

      {/* Sales Report */}
      {reportType === 'sales' && (
        <CCard className="mb-4">
          <CCardHeader>
            <strong>Sales Performance Report</strong>
            <span className="text-medium-emphasis ms-2">({dateRange})</span>
          </CCardHeader>
          <CCardBody>
            <CTable hover responsive>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>#</CTableHeaderCell>
                  <CTableHeaderCell>Product</CTableHeaderCell>
                  <CTableHeaderCell>Units Sold</CTableHeaderCell>
                  <CTableHeaderCell>Revenue</CTableHeaderCell>
                  <CTableHeaderCell>Status</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {salesData.map((item) => (
                  <CTableRow key={item.id}>
                    <CTableHeaderCell scope="row">{item.id}</CTableHeaderCell>
                    <CTableDataCell>{item.product}</CTableDataCell>
                    <CTableDataCell>{item.sales} units</CTableDataCell>
                    <CTableDataCell>₱{item.revenue.toLocaleString()}</CTableDataCell>
                    <CTableDataCell>
                      <CBadge color={
                        item.status === 'High' ? 'success' : 
                        item.status === 'Medium' ? 'warning' : 'danger'
                      }>
                        {item.status}
                      </CBadge>
                    </CTableDataCell>
                  </CTableRow>
                ))}
              </CTableBody>
            </CTable>
            <div className="mt-3 p-3 bg-light rounded">
              <CRow>
                <CCol md={4}>
                  <h6>Total Sales</h6>
                  <h4 className="text-primary">51 units</h4>
                </CCol>
                <CCol md={4}>
                  <h6>Total Revenue</h6>
                  <h4 className="text-success">₱34,050,000</h4>
                </CCol>
                <CCol md={4}>
                  <h6>Average Price</h6>
                  <h4 className="text-info">₱667,647</h4>
                </CCol>
              </CRow>
            </div>
          </CCardBody>
        </CCard>
      )}

      {/* User Activity Report */}
      {reportType === 'users' && (
        <CCard className="mb-4">
          <CCardHeader>
            <strong>User Activity Report</strong>
            <span className="text-medium-emphasis ms-2">({dateRange})</span>
          </CCardHeader>
          <CCardBody>
            <CTable hover responsive>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>#</CTableHeaderCell>
                  <CTableHeaderCell>User</CTableHeaderCell>
                  <CTableHeaderCell>Total Logins</CTableHeaderCell>
                  <CTableHeaderCell>Last Active</CTableHeaderCell>
                  <CTableHeaderCell>Engagement Score</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {userActivityData.map((item) => (
                  <CTableRow key={item.id}>
                    <CTableHeaderCell scope="row">{item.id}</CTableHeaderCell>
                    <CTableDataCell>{item.user}</CTableDataCell>
                    <CTableDataCell>{item.logins} times</CTableDataCell>
                    <CTableDataCell>{item.lastActive}</CTableDataCell>
                    <CTableDataCell>
                      <CProgress 
                        value={item.engagement} 
                        color={
                          item.engagement >= 80 ? 'success' : 
                          item.engagement >= 60 ? 'warning' : 'danger'
                        } 
                        className="mb-1" 
                      />
                      <small className="text-medium-emphasis">{item.engagement}%</small>
                    </CTableDataCell>
                  </CTableRow>
                ))}
              </CTableBody>
            </CTable>
          </CCardBody>
        </CCard>
      )}

      {/* Quick Stats */}
      <CRow>
        <CCol sm={6} lg={3}>
          <CCard className="text-white bg-primary mb-4">
            <CCardBody>
              <div className="fs-4 fw-semibold">156</div>
              <div>Total Reports Generated</div>
            </CCardBody>
          </CCard>
        </CCol>
        <CCol sm={6} lg={3}>
          <CCard className="text-white bg-success mb-4">
            <CCardBody>
              <div className="fs-4 fw-semibold">89</div>
              <div>Exported This Month</div>
            </CCardBody>
          </CCard>
        </CCol>
        <CCol sm={6} lg={3}>
          <CCard className="text-white bg-warning mb-4">
            <CCardBody>
              <div className="fs-4 fw-semibold">23</div>
              <div>Scheduled Reports</div>
            </CCardBody>
          </CCard>
        </CCol>
        <CCol sm={6} lg={3}>
          <CCard className="text-white bg-info mb-4">
            <CCardBody>
              <div className="fs-4 fw-semibold">12</div>
              <div>Custom Templates</div>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </div>
  )
}