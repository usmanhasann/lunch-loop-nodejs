import React, { useState } from 'react';
import { Building2, Eye, ArrowLeft } from 'lucide-react';
import { useNavigate } from "react-router-dom";


export default function SignUp() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('http://localhost:4000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        // on success navigate to Hello page
        navigate('/hello');
      } else {
        setError(data.message || 'Sign in failed');
      }
    } catch (err) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#F5F5F5',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    }}>
      <div style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        padding: '48px 40px',
        width: '100%',
        maxWidth: '480px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
        border: '1px solid #E5E5E5'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '24px'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            backgroundColor: '#FFE5D9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Building2 size={40} color="#FF6B35" strokeWidth={2} />
          </div>
        </div>

       
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{
            fontSize: '28px',
            fontWeight: '700',
            color: '#1A1A1A',
            margin: '0 0 8px 0'
          }}>
            Sign Up
          </h1>
          <p style={{
            fontSize: '15px',
            color: '#666666',
            margin: '0'
          }}>
            Sign in to manage your restaurant
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '600',
            color: '#1A1A1A',
            marginBottom: '8px'
          }}>
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            style={{
              width: '100%',
              padding: '12px 16px',
              fontSize: '15px',
              border: '1px solid #D1D5DB',
              borderRadius: '8px',
              outline: 'none',
              boxSizing: 'border-box',
              color: '#9CA3AF'
            }}
          />
        </div>

        <div style={{ marginBottom: '24px' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '8px'
          }}>
            <label style={{
              fontSize: '14px',
              fontWeight: '600',
              color: '#1A1A1A'
            }}>
              Password
            </label>
            <span style={{
              fontSize: '14px',
              color: '#FF6B35',
              fontWeight: '500'
            }}>
              Forgot password?
            </span>
          </div>
          <div style={{ position: 'relative' }}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              style={{
                width: '100%',
                padding: '12px 16px',
                paddingRight: '48px',
                fontSize: '15px',
                border: '2px solid #FF6B35',
                borderRadius: '8px',
                outline: 'none',
                boxSizing: 'border-box',
                color: '#9CA3AF'
              }}
            />
            <div style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              display: 'flex',
              alignItems: 'center',
              color: '#9CA3AF'
            }}>
              <Eye size={20} />
            </div>
          </div>
        </div>
        {error && (
          <div style={{ color: '#b00020', marginBottom: '12px', textAlign: 'center' }}>{error}</div>
        )}

        <button disabled={loading} type="submit" style={{
          width: '100%',
          padding: '14px',
          fontSize: '16px',
          fontWeight: '600',
          color: '#FFFFFF',
          backgroundColor: '#FF6B35',
          border: 'none',
          borderRadius: '8px',
          cursor: loading ? 'default' : 'pointer',
          marginBottom: '20px'
        }}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>

        </form>

       
        <p style={{
          textAlign: 'center',
          fontSize: '14px',
          color: '#666666',
          margin: '0 0 32px 0'
        }}>
          New restaurant?{' '}
          <span style={{
            color: '#FF6B35',
            fontWeight: '500'
          }}>
            Apply to partner with us
          </span>
        </p>

        <div
          role="button"
          tabIndex={0}
          onClick={() => navigate('/')}
          onKeyDown={(e) => { if (e.key === 'Enter') navigate('/'); }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            fontSize: '15px',
            color: '#1A1A1A',
            fontWeight: '500',
            cursor: 'pointer'
          }}
        >
          <ArrowLeft size={18} />
          Back to Home
        </div>
      </div>
    </div>
  );
}