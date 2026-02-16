import React from 'react'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
} from '@coreui/react'

export const ReportPageLayout = () => {
  return (
    <div className="p-4 text-white">
      <h1>Sales Report</h1>
      
      {/* Summary Cards */}
      <CRow className="mb-4">
        <CCol sm={6} lg={3}>
          <CCard className="text-white bg-primary">
            <CCardBody>
              <div className="fs-6 fw-semibold">Total Revenue</div>
              <div className="fs-4 fw-bold">$267,380</div>
              <small>↑ 14.2% vs last week</small>
            </CCardBody>
          </CCard>
        </CCol>
        <CCol sm={6} lg={3}>
          <CCard className="text-white bg-success">
            <CCardBody>
              <div className="fs-6 fw-semibold">Total Sales</div>
              <div className="fs-4 fw-bold">4,605</div>
              <small>↑ 8.7% vs last week</small>
            </CCardBody>
          </CCard>
        </CCol>
        <CCol sm={6} lg={3}>
          <CCard className="text-white bg-warning">
            <CCardBody>
              <div className="fs-6 fw-semibold">Avg Order Value</div>
              <div className="fs-4 fw-bold">$58.07</div>
              <small>↑ 5.1% vs last week</small>
            </CCardBody>
          </CCard>
        </CCol>
        <CCol sm={6} lg={3}>
          <CCard className="text-white bg-info">
            <CCardBody>
              <div className="fs-6 fw-semibold">Orders</div>
              <div className="fs-4 fw-bold">1,248</div>
              <small>↑ 3.4% vs last week</small>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* Top Selling Games */}
      <CRow className="mb-4">
        <CCol>
          <CCard>
            <CCardHeader>Top Selling Games</CCardHeader>
            <CCardBody>
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Game Title</th>
                    <th>Sales</th>
                    <th>Revenue</th>
                    <th>Trend</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>The Last of Us Part II</td>
                    <td>1,245</td>
                    <td>$74,700</td>
                    <td><span className="badge bg-success">+12.5%</span></td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>God of War Ragnarök</td>
                    <td>1,089</td>
                    <td>$65,340</td>
                    <td><span className="badge bg-success">+8.3%</span></td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>Spider-Man: Miles Morales</td>
                    <td>892</td>
                    <td>$44,600</td>
                    <td><span className="badge bg-success">+5.2%</span></td>
                  </tr>
                  <tr>
                    <td>4</td>
                    <td>Horizon Forbidden West</td>
                    <td>756</td>
                    <td>$45,360</td>
                    <td><span className="badge bg-danger">-2.1%</span></td>
                  </tr>
                  <tr>
                    <td>5</td>
                    <td>Elden Ring</td>
                    <td>623</td>
                    <td>$37,380</td>
                    <td><span className="badge bg-success">+3.7%</span></td>
                  </tr>
                  <tr>
                    <td>6</td>
                    <td>Call of Duty: Modern Warfare III</td>
                    <td>589</td>
                    <td>$35,340</td>
                    <td><span className="badge bg-warning">+1.2%</span></td>
                  </tr>
                  <tr>
                    <td>7</td>
                    <td>Cyberpunk 2077</td>
                    <td>512</td>
                    <td>$30,720</td>
                    <td><span className="badge bg-success">+4.8%</span></td>
                  </tr>
                  <tr>
                    <td>8</td>
                    <td>Red Dead Redemption 2</td>
                    <td>478</td>
                    <td>$28,680</td>
                    <td><span className="badge bg-success">+2.3%</span></td>
                  </tr>
                </tbody>
              </table>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* Recent Transactions */}
      <CRow>
        <CCol>
          <CCard>
            <CCardHeader>Recent Transactions</CCardHeader>
            <CCardBody>
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Transaction ID</th>
                    <th>Game</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>#TXN-1001</td>
                    <td>The Last of Us Part II</td>
                    <td>John Doe</td>
                    <td>$59.99</td>
                    <td><span className="badge bg-success">Completed</span></td>
                    <td>2025-02-13 10:45 AM</td>
                  </tr>
                  <tr>
                    <td>#TXN-1002</td>
                    <td>God of War Ragnarök</td>
                    <td>Jane Smith</td>
                    <td>$59.99</td>
                    <td><span className="badge bg-success">Completed</span></td>
                    <td>2025-02-13 10:32 AM</td>
                  </tr>
                  <tr>
                    <td>#TXN-1003</td>
                    <td>Spider-Man: Miles Morales</td>
                    <td>Mike Johnson</td>
                    <td>$49.99</td>
                    <td><span className="badge bg-warning">Pending</span></td>
                    <td>2025-02-13 10:15 AM</td>
                  </tr>
                  <tr>
                    <td>#TXN-1004</td>
                    <td>Horizon Forbidden West</td>
                    <td>Sarah Williams</td>
                    <td>$59.99</td>
                    <td><span className="badge bg-success">Completed</span></td>
                    <td>2025-02-13 09:58 AM</td>
                  </tr>
                  <tr>
                    <td>#TXN-1005</td>
                    <td>Elden Ring</td>
                    <td>Tom Brown</td>
                    <td>$59.99</td>
                    <td><span className="badge bg-danger">Failed</span></td>
                    <td>2025-02-13 09:30 AM</td>
                  </tr>
                  <tr>
                    <td>#TXN-1006</td>
                    <td>Cyberpunk 2077</td>
                    <td>Emily Davis</td>
                    <td>$59.99</td>
                    <td><span className="badge bg-success">Completed</span></td>
                    <td>2025-02-13 09:12 AM</td>
                  </tr>
                  <tr>
                    <td>#TXN-1007</td>
                    <td>Red Dead Redemption 2</td>
                    <td>David Martinez</td>
                    <td>$59.99</td>
                    <td><span className="badge bg-success">Completed</span></td>
                    <td>2025-02-13 08:45 AM</td>
                  </tr>
                </tbody>
              </table>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* Sales by Platform */}
      <CRow className="mb-4">
        <CCol>
          <CCard>
            <CCardHeader>Sales by Platform</CCardHeader>
            <CCardBody>
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Platform</th>
                    <th>Sales</th>
                    <th>Revenue</th>
                    <th>Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>PlayStation</td>
                    <td>1,934</td>
                    <td>$112,342</td>
                    <td><span className="badge bg-primary">42%</span></td>
                  </tr>
                  <tr>
                    <td>Xbox</td>
                    <td>1,289</td>
                    <td>$74,826</td>
                    <td><span className="badge bg-success">28%</span></td>
                  </tr>
                  <tr>
                    <td>PC</td>
                    <td>1,013</td>
                    <td>$58,824</td>
                    <td><span className="badge bg-info">22%</span></td>
                  </tr>
                  <tr>
                    <td>Nintendo</td>
                    <td>368</td>
                    <td>$21,388</td>
                    <td><span className="badge bg-warning">8%</span></td>
                  </tr>
                </tbody>
              </table>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </div>
  )
}