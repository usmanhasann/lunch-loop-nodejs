import React from "react";
import { useNavigate } from "react-router-dom";
import { ClipboardList, ChefHat, Users } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  const cards = [
    {
      title: "Super Admin",
      description: "Manage businesses, locations, and system settings",
      icon: <ClipboardList size={40} color="#f36c0b" strokeWidth={2} />,
      iconBg: "#FFE5D9",
      buttonText: "Access Admin Portal",
      buttonColor: "#FF6B35",
      route: "/signup/admin"
    },
    {
      title: "Restaurant",
      description: "Manage menus, orders, and delivery operations",
      icon: <ChefHat size={40} color="#76eda2"  strokeWidth={2} />,
      iconBg: "#D4F4E7",
      buttonText: "Restaurant Portal",
      buttonColor: "#26D07C",
      route: "/signup/restaurant"
    },
    {
      title: "Customer",
      description: "Browse menus, place orders, and track deliveries",
      icon: <Users size={40} color="#ffdd57" strokeWidth={2} />,
      iconBg: "#FFF4D9",
      buttonText: "Order Lunch",
      buttonColor: "#E8B923",
      route: "/signup/customer"
    }
  ];

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, hsl(25 95% 53%), hsl(48 100% 67%))',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1
          style={{
            fontSize: '48px',
            fontWeight: '700',
            color: '#FFFFFF',
            margin: '0 0 16px 0',
            letterSpacing: '-0.5px',
            textShadow: '0 2px 8px rgba(0,0,0,0.25)'
          }}
        >
          LUUP
        </h1>
        <p
          style={{
            fontSize: '20px',
            color: '#FFFFFF',
            opacity: '0.95',
            margin: '0',
            fontWeight: '400'
          }}
        >
          Streamlining workplace dining for restaurants, employers, and employees
        </p>
      </div>

      <div
        style={{
          display: 'flex',
          gap: '32px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          maxWidth: '1400px'
        }}
      >
        {cards.map((card, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.92)',
              borderRadius: '10px',
              padding: '30px 20px',
              width: '252px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.18)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.3)'
            }}
          >
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: card.iconBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '3px'
              }}
            >
              {card.icon}
            </div>

            <div style={{ flex: 1, textAlign: 'center' }}>
              <h2
                style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  color: '#1A1A1A',
                  marginBottom: '1px',
                  marginTop: '18px'
                }}
              >
                {card.title}
              </h2>
              <p
                style={{
                  fontSize: '14px',
                  color: '#64748b',
                  fontWeight:"500",
                  lineHeight: '1.5',
                  marginTop:"6px",
                }}
              >
                {card.description}
              </p>
            </div>

            <button
              onClick={() => navigate(card.route)}
              style={{
                marginTop: '1px',
                backgroundColor: card.buttonColor,
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '8px',
                height: '40px',
                width: '100%',
                fontSize: '15px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.22s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = `0 8px 20px ${card.buttonColor}4D`;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {card.buttonText}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}