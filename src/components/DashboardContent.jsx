import React from 'react'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
} from '@coreui/react'

export const DashboardContent = () => {
  return (
    <div className="p-4 text-white">
      <h1>Dashboard Test</h1>
      
      {/* Simple Stats Cards */}
      <CRow className="mb-4">
        <CCol sm={6} lg={3}>
          <CCard className="mb-4 text-white bg-primary">
            <CCardBody>
              <div className="fs-4 fw-semibold">2,548</div>
              <div>Total Users</div>
              <small className="text-white-50">↑ 12.5%</small>
            </CCardBody>
          </CCard>
        </CCol>

        <CCol sm={6} lg={3}>
          <CCard className="mb-4 text-white bg-success">
            <CCardBody>
              <div className="fs-4 fw-semibold">325</div>
              <div>New Users</div>
              <small className="text-white-50">↑ 8.2%</small>
            </CCardBody>
          </CCard>
        </CCol>

        <CCol sm={6} lg={3}>
          <CCard className="mb-4 text-white bg-warning">
            <CCardBody>
              <div className="fs-4 fw-semibold">$12,548</div>
              <div>Revenue</div>
              <small className="text-white-50">↓ 2.1%</small>
            </CCardBody>
          </CCard>
        </CCol>

        <CCol sm={6} lg={3}>
          <CCard className="mb-4 text-white bg-danger">
            <CCardBody>
              <div className="fs-4 fw-semibold">1,248</div>
              <div>Orders</div>
              <small className="text-white-50">↑ 5.4%</small>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

        <br/><br/><br/><br/><br/>
    </div>
  )
}