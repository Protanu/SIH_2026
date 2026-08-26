import React from 'react'
import Card from '../../components/Card'
import Button from '../../components/Button'

const SecurityPrivacy = () => {
  return (
    <div className="security-page">
      <h1>Security & Privacy</h1>
      
      <div className="security-content">
        <Card title="Privacy Policy" className="policy-card">
          <div className="policy-content">
            <h3>Data Collection</h3>
            <p>We collect only necessary information to provide government services. This includes personal identification, contact information, and service-related data.</p>
            
            <h3>Data Usage</h3>
            <p>Your data is used solely for processing government service applications and improving service delivery. We never sell your data to third parties.</p>
            
            <h3>Data Security</h3>
            <p>We employ industry-standard encryption and security measures to protect your personal information. Your data is stored securely and accessed only by authorized personnel.</p>
            
            <h3>Your Rights</h3>
            <p>You have the right to access, correct, or delete your personal data. You can also opt-out of non-essential communications.</p>
          </div>
        </Card>

        <Card title="Security Features" className="security-features-card">
          <div className="security-features">
            <div className="security-feature">
              <span className="feature-icon">🔒</span>
              <h3>End-to-End Encryption</h3>
              <p>All communications are encrypted using advanced encryption standards.</p>
            </div>
            
            <div className="security-feature">
              <span className="feature-icon">🛡️</span>
              <h3>Two-Factor Authentication</h3>
              <p>Add an extra layer of security to your account with 2FA.</p>
            </div>
            
            <div className="security-feature">
              <span className="feature-icon">🔐</span>
              <h3>Secure Document Storage</h3>
              <p>Your documents are stored in encrypted, secure storage.</p>
            </div>
            
            <div className="security-feature">
              <span className="feature-icon">👁️</span>
              <h3>Activity Monitoring</h3>
              <p>Track all account activity and get notified of suspicious actions.</p>
            </div>
          </div>
        </Card>

        <Card title="Account Security Settings" className="security-settings-card">
          <div className="security-settings">
            <div className="security-setting">
              <div className="setting-info">
                <h3>Password</h3>
                <p>Last changed 30 days ago</p>
              </div>
              <Button variant="outline">Change Password</Button>
            </div>
            
            <div className="security-setting">
              <div className="setting-info">
                <h3>Two-Factor Authentication</h3>
                <p>Not enabled</p>
              </div>
              <Button variant="outline">Enable 2FA</Button>
            </div>
            
            <div className="security-setting">
              <div className="setting-info">
                <h3>Login Alerts</h3>
                <p>Enabled for new devices</p>
              </div>
              <Button variant="outline">Configure</Button>
            </div>
            
            <div className="security-setting">
              <div className="setting-info">
                <h3>Active Sessions</h3>
                <p>2 active sessions</p>
              </div>
              <Button variant="outline">Manage Sessions</Button>
            </div>
          </div>
        </Card>

        <Card title="Terms of Service" className="terms-card">
          <div className="terms-content">
            <h3>Acceptance of Terms</h3>
            <p>By using GovConnect, you agree to these terms of service and our privacy policy.</p>
            
            <h3>User Responsibilities</h3>
            <p>Users must provide accurate information and use the platform for legitimate government service purposes only.</p>
            
            <h3>Service Availability</h3>
            <p>We strive to maintain high availability but cannot guarantee uninterrupted service due to maintenance or technical issues.</p>
            
            <h3>Limitation of Liability</h3>
            <p>GovConnect is not liable for any damages arising from the use or inability to use our services.</p>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default SecurityPrivacy
