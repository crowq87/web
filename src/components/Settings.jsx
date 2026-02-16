import React from 'react'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
} from '@coreui/react'

export const Settings = () => {
  return (
    <div className="p-4 text-white">
      <h1>Settings</h1>

      {/* Profile Settings */}
      <CRow className="mb-4">
        <CCol>
          <CCard>
            <CCardHeader>Profile Information</CCardHeader>
            <CCardBody>
              <form>
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">First Name</label>
                    <input type="text" className="form-control" defaultValue="Prince" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Last Name</label>
                    <input type="text" className="form-control" defaultValue="Niño Boyles" />
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input type="email" className="form-control" defaultValue="admin@gameplus.com" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Phone Number</label>
                  <input type="tel" className="form-control" defaultValue="+63 912 345 6789" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Address</label>
                  <input type="text" className="form-control" defaultValue="Cebu City, Philippines" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Role</label>
                  <select className="form-select" defaultValue="admin">
                    <option value="admin">Administrator</option>
                    <option value="manager">Manager</option>
                    <option value="support">Support</option>
                  </select>
                </div>
                <button type="button" className="btn btn-primary">Save Changes</button>
              </form>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* Security Settings */}
      <CRow className="mb-4">
        <CCol>
          <CCard>
            <CCardHeader>Change Password</CCardHeader>
            <CCardBody>
              <form>
                <div className="mb-3">
                  <label className="form-label">Current Password</label>
                  <input type="password" className="form-control" placeholder="Enter current password" />
                </div>
                <div className="mb-3">
                  <label className="form-label">New Password</label>
                  <input type="password" className="form-control" placeholder="Enter new password" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Confirm New Password</label>
                  <input type="password" className="form-control" placeholder="Confirm new password" />
                </div>
                <button type="button" className="btn btn-primary">Update Password</button>
              </form>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* Active Sessions */}
      <CRow className="mb-4">
        <CCol>
          <CCard>
            <CCardHeader>Active Sessions</CCardHeader>
            <CCardBody>
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Device</th>
                    <th>Location</th>
                    <th>Last Active</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Windows PC - Chrome</td>
                    <td>Cebu City, Philippines</td>
                    <td>Active now</td>
                    <td><span className="badge bg-success">Current</span></td>
                    <td>-</td>
                  </tr>
                  <tr>
                    <td>iPhone - Safari</td>
                    <td>Cebu City, Philippines</td>
                    <td>2 hours ago</td>
                    <td><span className="badge bg-warning">Active</span></td>
                    <td><button className="btn btn-sm btn-danger">Revoke</button></td>
                  </tr>
                  <tr>
                    <td>MacBook - Firefox</td>
                    <td>Manila, Philippines</td>
                    <td>1 day ago</td>
                    <td><span className="badge bg-secondary">Inactive</span></td>
                    <td><button className="btn btn-sm btn-danger">Revoke</button></td>
                  </tr>
                </tbody>
              </table>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* Notification Settings */}
      <CRow className="mb-4">
        <CCol>
          <CCard>
            <CCardHeader>Notification Preferences</CCardHeader>
            <CCardBody>
              <table className="table">
                <thead>
                  <tr>
                    <th>Notification Type</th>
                    <th>Description</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>New Order Alerts</td>
                    <td>Get notified when a new order is placed</td>
                    <td>
                      <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" defaultChecked />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>Daily Sales Report</td>
                    <td>Receive daily summary of sales</td>
                    <td>
                      <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" defaultChecked />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>Low Stock Alerts</td>
                    <td>Alert when game keys are running low</td>
                    <td>
                      <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" defaultChecked />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>Customer Messages</td>
                    <td>Get notified of customer inquiries</td>
                    <td>
                      <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>Security Alerts</td>
                    <td>Important security updates</td>
                    <td>
                      <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" defaultChecked disabled />
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* Payment Gateways */}
      <CRow className="mb-4">
        <CCol>
          <CCard>
            <CCardHeader>Payment Gateways</CCardHeader>
            <CCardBody>
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Gateway</th>
                    <th>Account</th>
                    <th>Status</th>
                    <th>Enabled</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>PayPal</strong></td>
                    <td>merchant@gameplus.com</td>
                    <td><span className="badge bg-success">Active</span></td>
                    <td>
                      <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" defaultChecked />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td><strong>Stripe</strong></td>
                    <td>acct_1MxP***********</td>
                    <td><span className="badge bg-success">Active</span></td>
                    <td>
                      <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" defaultChecked />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td><strong>GCash</strong></td>
                    <td>+63 912 345 6789</td>
                    <td><span className="badge bg-success">Active</span></td>
                    <td>
                      <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" defaultChecked />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td><strong>PayMaya</strong></td>
                    <td>Not Connected</td>
                    <td><span className="badge bg-secondary">Inactive</span></td>
                    <td>
                      <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* System Settings */}
      <CRow className="mb-4">
        <CCol md={6}>
          <CCard>
            <CCardHeader>General Settings</CCardHeader>
            <CCardBody>
              <form>
                <div className="mb-3">
                  <label className="form-label">Store Name</label>
                  <input type="text" className="form-control" defaultValue="Game Plus" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Store Email</label>
                  <input type="email" className="form-control" defaultValue="support@gameplus.com" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Currency</label>
                  <select className="form-select" defaultValue="USD">
                    <option value="USD">USD - US Dollar</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="PHP">PHP - Philippine Peso</option>
                    <option value="GBP">GBP - British Pound</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Timezone</label>
                  <select className="form-select" defaultValue="Asia/Manila">
                    <option value="America/New_York">EST - Eastern Time</option>
                    <option value="America/Los_Angeles">PST - Pacific Time</option>
                    <option value="Asia/Manila">PHT - Philippine Time</option>
                    <option value="Europe/London">GMT - London</option>
                  </select>
                </div>
                <button type="button" className="btn btn-primary">Save Settings</button>
              </form>
            </CCardBody>
          </CCard>
        </CCol>

        <CCol md={6}>
          <CCard>
            <CCardHeader>Store Features</CCardHeader>
            <CCardBody>
              <table className="table">
                <tbody>
                  <tr>
                    <td><strong>Customer Reviews</strong></td>
                    <td>
                      <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" defaultChecked />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td><strong>Wishlist Feature</strong></td>
                    <td>
                      <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" defaultChecked />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td><strong>Gift Cards</strong></td>
                    <td>
                      <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" defaultChecked />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td><strong>Discount Codes</strong></td>
                    <td>
                      <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" defaultChecked />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td><strong>Maintenance Mode</strong></td>
                    <td>
                      <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </td>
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